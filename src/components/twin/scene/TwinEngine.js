import * as THREE from "three";
import { telemetry } from "@/lib/telemetry/simulator";
import { VIEW_CONFIG } from "@/lib/twin/layers";
import { createEnergy, isRelated } from "./energy";
import { createHardware } from "./hardware";
import { AMBER, BLUE } from "./materials";
import { loadShell } from "./shell";
import { createComposer, createControls, createRenderer, createStage } from "./stage";

const { damp, degToRad, clamp } = THREE.MathUtils;

function setOpacity(material, opacity) {
  const faded = opacity < 0.985;
  if (material.transparent !== faded) {
    material.transparent = faded;
    material.needsUpdate = true;
  }
  material.opacity = opacity;
}

export class TwinEngine {
  constructor(host, { state, interactive, onHover, onSelect, onProgress, onReady }) {
    this.host = host;
    this.events = { onHover, onSelect };
    this.state = state;
    this.labels = new Map();
    this.explode = 0;
    this.cut = 0;
    this.wiresAt = null;
    this.shift = { x: 0, y: 0 };
    this.renderer = createRenderer(host);
    Object.assign(this, createStage(this.renderer));
    Object.assign(this, createComposer(this.renderer, this.scene, this.camera));
    this.controls = createControls(this.camera, this.renderer.domElement, interactive);
    this.controls.autoRotate = Boolean(state.autoRotate);
    this.controls.addEventListener("start", () => { this.flight = null; this.dragging = true; });
    this.controls.addEventListener("end", () => { this.dragging = false; });
    this.cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.47);
    this.raycaster = new THREE.Raycaster();
    this.clock = new THREE.Clock();
    this.resize();
    this.fly(true);
    this.observe();
    if (interactive) this.listen();
    loadShell(this.cutPlane, onProgress).then((layers) => {
      if (this.disposed) return;
      this.build(layers);
      onReady();
    });
  }

  build(layers) {
    this.modules = createHardware();
    Object.values(layers).forEach((layer) => this.shoe.add(layer.group));
    for (const module of Object.values(this.modules)) (module.layer ? layers[module.layer].group : this.shoe).add(module.group);
    this.energy = createEnergy(Object.keys(this.modules));
    this.shoe.add(this.energy.group);
    this.layers = layers;
  }

  setState(next) {
    const previous = this.state;
    this.state = next;
    this.controls.autoRotate = Boolean(next.autoRotate);
    if (previous.mode !== next.mode) this.fly();
    else if (previous.inset !== next.inset) this.zoom(this.fit(next.inset) / this.fit(previous.inset));
  }

  // Camera distance at which the shoe fits the width left between the panels.
  fit({ left = 0, right = 0 }) {
    const { clientWidth: w, clientHeight: h } = this.host;
    return Math.max(4.35, (4.57 * h) / Math.max(1, w - left - right));
  }

  // Slides the view so the shoe sits in the middle of the uncovered area.
  frameShoe(dt) {
    const { clientWidth: w, clientHeight: h } = this.host;
    const { left = 0, right = 0, bottom = 0, top = 0 } = this.state.inset;
    this.shift.x = damp(this.shift.x, (right - left) / 2, 5, dt);
    this.shift.y = damp(this.shift.y, (bottom - top) / 2, 5, dt);
    this.camera.setViewOffset(w, h, this.shift.x, this.shift.y, w, h);
  }

  fly(instant = false) {
    const { camera, distance } = VIEW_CONFIG[this.state.mode];
    const reach = this.fit(this.state.inset) * distance;
    const goal = new THREE.Vector3(...camera).setLength(clamp(reach, 1.5, 14));
    if (instant) this.camera.position.copy(goal);
    this.flight = instant ? null : goal;
  }

  zoom(factor) {
    const from = this.flight ?? this.camera.position;
    this.flight = from.clone().setLength(clamp(from.length() * factor, 1.5, 14));
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this.frameShoe(1);
  }

  observe() {
    let width = this.host.clientWidth;
    this.sizes = new ResizeObserver(() => {
      this.resize();
      if (Math.abs(this.host.clientWidth - width) > 40) this.fly(true);
      width = this.host.clientWidth;
    });
    this.sizes.observe(this.host);
    this.views = new IntersectionObserver(([entry]) => this.renderer.setAnimationLoop(entry.isIntersecting ? () => this.frame() : null));
    this.views.observe(this.host);
  }

  pick(event) {
    if (!this.modules || this.state.mode === "exterior") return null;
    const area = this.host.getBoundingClientRect();
    const pointer = new THREE.Vector2(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2);
    this.raycaster.setFromCamera(pointer, this.camera);
    const [hit] = this.raycaster.intersectObjects(Object.values(this.modules).map((module) => module.group), true);
    return hit?.object.userData.moduleId ?? null;
  }

  listen() {
    const canvas = this.renderer.domElement;
    let start = null;
    const hover = (id) => {
      if (id === this.hovered) return;
      this.hovered = id;
      canvas.style.cursor = id ? "pointer" : "grab";
      this.events.onHover(id);
    };
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", (event) => { start = [event.clientX, event.clientY]; });
    canvas.addEventListener("pointermove", (event) => {
      if (!this.dragging && event.pointerType !== "touch") hover(this.pick(event));
    });
    canvas.addEventListener("pointerleave", () => hover(null));
    canvas.addEventListener("pointerup", (event) => {
      const still = start && Math.hypot(event.clientX - start[0], event.clientY - start[1]) < 6;
      const id = still && this.pick(event);
      if (id) this.events.onSelect(id);
    });
  }

  frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (this.flight) {
      const length = damp(this.camera.position.length(), this.flight.length(), 4, dt);
      this.camera.position.lerp(this.flight, 1 - Math.exp(-4 * dt)).setLength(length);
      if (this.camera.position.distanceTo(this.flight) < 0.01) this.flight = null;
    }
    this.frameShoe(dt);
    this.controls.update(dt);
    if (this.layers) this.animate(dt);
    this.composer.render(dt);
  }

  animate(dt) {
    const view = VIEW_CONFIG[this.state.mode];
    this.explode = damp(this.explode, view.explode, 4, dt);
    this.cut = damp(this.cut, view.cut, 4, dt);
    this.cutPlane.constant = 0.47 - this.cut * 0.45;
    this.floor.position.y = -0.478 - this.explode * 0.62;
    this.animateLayers(dt, view);
    this.animateModules(dt);
    this.move(dt);
    this.shoe.updateMatrixWorld(true);
    this.animateWires(dt);
    this.placeLabels();
  }

  animateLayers(dt, view) {
    const { mode, hidden = [], activeId } = this.state;
    const dimmed = mode === "sensors" ? 0 : 0.3;
    for (const [id, layer] of Object.entries(this.layers)) {
      const shown = hidden.includes(id) ? 0 : 1;
      const glassy = mode === "interior" && id === "film"; // Keeps the bay under the film visible in the cutaway.
      layer.solid = damp(layer.solid, activeId || glassy ? 0 : view.solid * shown, 7, dt);
      layer.haze = damp(layer.haze, (activeId ? dimmed : glassy ? 1 : view.ghost) * shown, 7, dt);
      layer.group.position.copy(layer.offset).multiplyScalar(this.explode);
      setOpacity(layer.mesh.material, layer.solid);
      layer.mesh.material.depthWrite = layer.solid > 0.4;
      layer.mesh.visible = layer.solid > 0.02;
      layer.mesh.castShadow = layer.solid > 0.5;
      layer.ghost.visible = layer.haze > 0.01;
      layer.ghost.material.uniforms.uAmount.value = layer.haze;
    }
  }

  animateModules(dt) {
    const { activeId } = this.state;
    for (const [id, module] of Object.entries(this.modules)) {
      module.level = damp(module.level, !activeId || activeId === id ? 1 : 0.07, 8, dt);
      for (const material of module.materials) {
        setOpacity(material, module.level);
        material.depthWrite = module.level >= 0.985;
        material.emissiveIntensity = material.userData.emissive * module.level;
      }
    }
    const { pressure } = telemetry.get();
    this.modules.pressure.pads.forEach((material, i) => {
      const load = Math.min(1, pressure[i] / 340);
      material.emissive.copy(BLUE).lerp(AMBER, load * load);
      material.emissiveIntensity = (0.35 + load * 2.2) * this.modules.pressure.level;
    });
    const active = activeId ? this.modules[activeId].group : null;
    if (this.outlined !== active) {
      this.outlined = active;
      this.outline.selectedObjects = active ? [active] : [];
    }
  }

  // Mirrors the simulated foot angle so the model walks or runs along with the data.
  move(dt) {
    const { motion } = this.state;
    const { pitch, roll, phaseLabel } = telemetry.get();
    const { rotation, position } = this.shoe;
    rotation.z = damp(rotation.z, motion ? degToRad(pitch * 0.7) : 0, 12, dt);
    rotation.x = damp(rotation.x, motion ? degToRad(-roll) : 0, 12, dt);
    const lift = motion ? Math.abs(Math.sin(rotation.z)) * 0.55 + (phaseLabel === "Swing" ? 0.14 : 0) : 0;
    position.y = damp(position.y, lift, 12, dt);
  }

  animateWires(dt) {
    const { flow, activeId, mode } = this.state;
    if (this.wiresAt === null || Math.abs(this.wiresAt - this.explode) > 0.002) {
      this.wiresAt = this.explode;
      const points = {};
      for (const [id, module] of Object.entries(this.modules)) points[id] = this.shoe.worldToLocal(module.group.localToWorld(module.anchor.clone()));
      this.energy.rebuild(points);
    }
    for (const link of this.energy.links) {
      const { uAmount, uTime } = link.mesh.material.uniforms;
      uAmount.value = damp(uAmount.value, flow && isRelated(link, activeId) ? (activeId ? 1.2 : 0.8) : 0, 7, dt);
      uTime.value += dt;
      link.mesh.visible = uAmount.value > 0.01;
      link.mesh.material.depthTest = mode !== "exterior"; // Lets the flow shine through the finished shoe.
    }
  }

  placeLabels() {
    const { clientWidth: w, clientHeight: h } = this.host;
    const point = new THREE.Vector3();
    this.camera.updateMatrixWorld();
    for (const [id, element] of this.labels) {
      const module = this.modules[id];
      module.group.localToWorld(point.copy(module.anchor)).project(this.camera);
      element.style.transform = `translate(${((point.x + 1) * w) / 2}px, ${((1 - point.y) * h) / 2}px)`;
    }
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.sizes.disconnect();
    this.views.disconnect();
    this.controls.dispose();
    this.scene.traverse((node) => {
      node.geometry?.dispose();
      node.material?.map?.dispose();
      node.material?.dispose();
    });
    this.scene.environment.dispose();
    this.outline.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}