import { Link } from "@tanstack/react-router";
import { NAV_ITEMS } from "./navItems";

export default function MobileNav() {
  return (
    <nav aria-label="Main" className="glass fixed inset-x-3 bottom-3 z-40 flex justify-between p-1.5 md:hidden">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact: to === "/" }}
          className="flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] text-muted-foreground transition-colors"
          activeProps={{ className: "bg-primary/15 !text-foreground" }}
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
          {label}
        </Link>
      ))}
    </nav>
  );
}