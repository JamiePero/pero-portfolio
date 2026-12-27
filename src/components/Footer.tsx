import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="endline">
      <Link to="/">© {new Date().getFullYear()} Pero · {site.location}</Link>
      {pathname === "/" ? <Link to="/about">More about me ↗</Link> :
        pathname === "/contact" ? <Link to="/work">View work ↗</Link> :
        <Link to="/contact">Get in touch ↗</Link>}
    </footer>
  );
}
