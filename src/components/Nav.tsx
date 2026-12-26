import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navRoutes } from "../data/site";
import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "../hooks/useTheme";

export function Nav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const mark = "/brand/mark-" + theme;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg" onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }}>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <nav className="section-shell flex h-16 items-center justify-between md:h-20" aria-label="Primary">
        <Link to="/" onClick={() => setOpen(false)}>
          <img src={mark + ".webp"} srcSet={mark + "@2x.webp 2x"} width="50" height="44" alt="Pero home" />
        </Link>
        <div className="flex items-center gap-3 lg:order-last">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button id="menu-toggle" className="size-10 lg:hidden" aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"} aria-controls="links" onClick={() => setOpen(!open)}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M2 7h20M2 16h20"} />
            </svg>
          </button>
        </div>
        <div id="links" className={(open ? "flex" : "hidden") + " absolute inset-x-0 top-full max-h-[80dvh] flex-col overflow-auto border-b border-line bg-bg px-6 py-4 lg:static lg:flex lg:flex-row lg:gap-8 lg:border-0"}>
          {navRoutes.map(route => <NavLink key={route.path} to={route.path} onClick={() => setOpen(false)}
            className="py-3 text-sm font-medium text-muted hover:text-ink aria-[current=page]:text-accent lg:py-1">
            {route.label}
          </NavLink>)}
        </div>
      </nav>
    </header>
  );
}
