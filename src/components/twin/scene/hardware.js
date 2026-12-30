import * as THREE from "three";
import { footbedY } from "./profile";
import { batteryCell, bluetoothRadio, chip, flexStrip, gpsReceiver, heartSensor, pressureFilm, processorBoard } from "./modules";

const BAY = 0.085; // Depth of the electronics bay below the footbed.

function place(group, layer, position, rotation = [0, 0, 0], scale = 1) {
  group.position.set(...position);
  group.scale.setScalar(scale);
  group.rotation.set(...rotation);
  return { group, layer, anchor: [0, 0.02, 0] };
}

// `layer` is the shoe layer a module is mounted on, so it travels with that layer when exploded.
export function createHardware() {
  const flat = Math.PI / 2;
  const modules = {
    pressure: { ...pressureFilm(), layer: "film", anchor: [0.36, footbedY(0.36), 0] },
    accelerometer: place(chip("ACCEL", "±16 g"), null, [-0.69, footbedY(-0.69) - BAY, 0]),
    gyroscope: place(chip("GYRO", "±2000"), null, [0.16, footbedY(0.16) - BAY, -0.03]),
    temperature: place(chip("TEMP", "0.1 °C", 0.062), "film", [0.79, footbedY(0.79) - 0.045, 0]),
    gps: place(gpsReceiver(), "upper", [-0.195, 0.358, 0.012], [0, 0, -0.66], 0.76),
    heart: place(heartSensor(), "upper", [-0.66, 0.075, -0.137], [flat, 0, 0]),
    flex: { group: flexStrip(), layer: "film", anchor: [0.48, footbedY(0.48) - 0.03, 0.09] },
    bluetooth: place(bluetoothRadio(), "clip", [-0.62, -0.155, 0.228], [-flat, 0, 0], 0.9),
    battery: place(batteryCell(), null, [-0.4, footbedY(-0.4) - BAY, 0]),
    mcu: place(processorBoard(), null, [-0.08, footbedY(-0.08) - BAY, 0]),
  };
  for (const [id, module] of Object.entries(modules)) {
    module.level = 1;
    module.anchor = new THREE.Vector3(...module.anchor);
    module.materials = new Set();
    module.group.traverse((node) => {
      if (!node.isMesh) return;
      node.userData.moduleId = id;
      node.material.userData.emissive = node.material.emissiveIntensity;
      module.materials.add(node.material);
    });
  }
  return modules;
}