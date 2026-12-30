export default function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-foreground/10 py-14 lg:py-20">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}