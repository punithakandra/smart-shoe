import "leaflet/dist/leaflet.css";
import { useMemo } from "react";
import { CircleMarker, MapContainer, Polyline, TileLayer } from "react-leaflet";
import { useTelemetry } from "@/hooks/use-telemetry";
import { routePoint } from "@/lib/telemetry/simulator";

const LAP = Array.from({ length: 121 }, (_, i) => routePoint((i / 120) * 1240));
const NIGHT = "[&_.leaflet-tile-pane]:[filter:invert(1)_hue-rotate(180deg)_brightness(.75)_contrast(.9)_saturate(.35)]";

export default function RouteMap() {
  const metres = useTelemetry((state) => Math.floor(state.distance));
  const travelled = useMemo(() => {
    const from = Math.max(0, metres - 1240);
    return Array.from({ length: 61 }, (_, i) => routePoint(from + ((metres - from) * i) / 60));
  }, [metres]);
  return (
    <MapContainer bounds={LAP} boundsOptions={{ padding: [24, 24] }} scrollWheelZoom={false} className={`isolate h-full min-h-[300px] w-full !bg-background ${NIGHT}`}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap contributors" />
      <Polyline positions={LAP} pathOptions={{ color: "#dbeafe", weight: 2, opacity: 0.4, dashArray: "3 7" }} />
      <Polyline positions={travelled} pathOptions={{ color: "#1fa8ff", weight: 4 }} />
      <CircleMarker center={routePoint(metres)} radius={7} pathOptions={{ color: "#ffffff", weight: 2, fillColor: "#1fa8ff", fillOpacity: 1 }} />
    </MapContainer>
  );
}