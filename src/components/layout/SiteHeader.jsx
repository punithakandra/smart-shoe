import { Link } from "@tanstack/react-router";
import { NAV_ITEMS } from "./navItems";

const linkClass =
  "rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-background via-background/85 to-transparent px-4 pb-8 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between [&>*]:pointer-events-auto">
        <Link to="/" className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span aria-hidden="true" className="flex w-6 flex-col gap-[3px]">
            <span className="h-[3px] w-4 rounded-full bg-foreground" />
            <span className="h-[3px] w-6 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
            <span className="h-[3px] w-5 rounded-full bg-foreground/50" />
          </span>
          <span className="font-display text-base font-semibold [font-stretch:120%]">Smart Shoe</span>
        </Link>
        <nav aria-label="Main" className="glass hidden !rounded-full p-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "bg-primary/15 !text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
          Simulated data
        </span>
      </div>
    </header>
  );
}