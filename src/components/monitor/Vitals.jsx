import Ring from "./Ring";

export default function Vitals() {
  return (
    <div className="flex flex-1 flex-col justify-around gap-5">
      <Ring label="Heart rate" unit="bpm" tone="danger" read={(s) => s.hr.toFixed(0)} share={(s) => s.hr / 195} note="Share of a 195 bpm reference maximum" />
      <Ring label="Shoe temperature" unit="°C" tone="warning" read={(s) => s.temp.toFixed(1)} share={(s) => (s.temp - 24) / 16} note="Climbs slowly as effort continues" />
      <Ring label="Battery" unit="%" tone="success" read={(s) => s.battery.toFixed(0)} share={(s) => s.battery / 100} note="Drains with the modelled current" />
    </div>
  );
}