import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site, navRoutes } from "../data/site";
import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "../hooks/useTheme";

const order = ["/work", "/design", "/about", "/services", "/tools", "/youtube", "/pricing", "/contact"];
const links = order.map(path => navRoutes.find(route => route.path === path)!);

export function Nav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const mark = "/brand/mark-" + theme;
  return (
    <header className="mast" onKeyDown={event => {
      if (open && event.key === "Escape") {
        close();
        document.getElementById("menu-toggle")?.focus();
      }
    }}>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <div className="status-bar">
        <Link to="/contact" onClick={close}>Available for freelance work</Link>
        <div>
          <a href={site.x.url} target="_blank" rel="noreferrer">{site.x.handle} ↗</a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
      <nav aria-label="Primary">
        <Link className="brand" to="/" onClick={close}>
          <img src={mark + ".webp"} srcSet={mark + "@2x.webp 2x"} width="60" height="53" alt="Pero home" />
        </Link>
        <button id="menu-toggle" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
          {open ? "Close　×" : "Menu　☰"}
        </button>
        <div id="links" className={open ? "expanded" : ""}>
          {links.map(route => <NavLink key={route.path} to={route.path} onClick={close}>{route.label}</NavLink>)}
        </div>
      </nav>
    </header>
  );
}
