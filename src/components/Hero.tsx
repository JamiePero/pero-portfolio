import { flashxUrl } from "../data/flashx";
import { Link } from "react-router-dom";

const highlights = [
  { name: "Jexi", description: "Smart waste bin", image: "work/jexi/in-context", to: "/work#jexi" },
  { name: "FlashX", description: "Wi-Fi hotspot platform", image: "work/flashx/mobile-app", to: flashxUrl },
  { name: "4C Curls 22", description: "Brand & packaging", image: "gallery/curls-29", to: "/design" },
];

export function Hero() {
  return (
    <>
      <section className="cover">
        <h1 aria-label="Pero">
          <svg viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
<path fillRule="evenodd" d="M0 4H117Q224 4 224 108Q224 216 117 216H79V316H0ZM79 69V151H108Q145 151 145 109Q145 69 108 69Z"/>
<path d="M246 4H444V70H325V126H431V191H325V250H447V316H246Z"/>
<path fillRule="evenodd" d="M475 4H596Q706 4 706 105Q706 171 655 193L719 316H630L578 207H554V316H475ZM554 69V144H589Q626 144 626 105Q626 69 589 69Z"/>
<path fillRule="evenodd" d="M865 0C955 0 1000 56 1000 160S955 320 865 320S730 264 730 160S775 0 865 0ZM865 67C825 67 813 99 813 160S825 253 865 253S917 221 917 160S905 67 865 67Z"/>
</svg>
        </h1>
        <div className="bio-line">
          <p>I’m a developer and designer in Ghana. I build websites, brands and connected devices.</p>
          <div className="cover-actions">
            <Link to="/work">View work　↗</Link>
            <Link to="/contact">Get in touch　→</Link>
          </div>
        </div>
      </section>
      <section aria-label="Featured work" className="highlights">
        {highlights.map(item => (
          <Link key={item.name} to={item.to} target={item.to === flashxUrl ? "_blank" : undefined} rel={item.to === flashxUrl ? "noopener noreferrer" : undefined}>
            <img alt="" src={"/" + item.image + ".webp"} />
            <div>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <span>View project　↗</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
