export default function FlowLegend() {
  return (
    <ul className="flex gap-5 text-xs text-foreground/75">
      <li className="flex items-center gap-2"><span className="h-0.5 w-5 rounded-full bg-primary" /> Data to processor</li>
      <li className="flex items-center gap-2"><span className="h-0.5 w-5 rounded-full bg-warning" /> Power from battery</li>
    </ul>
  );
}