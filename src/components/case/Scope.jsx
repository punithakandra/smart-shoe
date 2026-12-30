import { SCOPE } from "./content";

const Column = ({ title, items, dot }) => (
  <div>
    <h3 className="font-medium">{title}</h3>
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 text-foreground/80">
          <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function Scope() {
  return (
    <>
      <p className="mb-8 max-w-2xl leading-relaxed text-muted-foreground">Smart Shoe is a simulation-only concept. No physical shoe has been built. The next step would be recording real walking data to test the model against.</p>
      <div className="grid gap-10 sm:grid-cols-2">
        <Column title="Working in this project" items={SCOPE.working} dot="bg-success" />
        <Column title="Simulated" items={SCOPE.simulated} dot="bg-warning" />
      </div>
    </>
  );
}