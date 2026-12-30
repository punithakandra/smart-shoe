const SECTIONS = [["architecture", "Architecture"], ["method", "Methodology"], ["technology", "Technologies"], ["features", "Key features"], ["benefits", "Benefits"], ["scope", "Scope"]];

export default function Contents() {
  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <ul className="sticky top-28 space-y-1">
        {SECTIONS.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className="block rounded py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}