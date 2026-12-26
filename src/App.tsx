import { lazy, Suspense, useLayoutEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { CapabilityDebug } from "./components/CapabilityDebug";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { HomePage } from "./pages/HomePage";
import { useTheme } from "./hooks/useTheme";
import { usePageMeta } from "./lib/usePageMeta";

import { SectionPage } from "./pages/SectionPage";

const AboutPage = lazy(() => import("./components/About").then(m => ({ default: m.About })));
const WorkPage = lazy(() => import("./components/Projects").then(m => ({ default: m.Projects })));
const DesignPage = lazy(() => import("./components/Gallery").then(m => ({ default: m.Gallery })));
const ServicesPage = lazy(() => import("./components/Services").then(m => ({ default: m.Services })));
const PricingPage = lazy(() => import("./components/PricingBuilder").then(m => ({ default: m.PricingBuilder })));
const ContactPage = lazy(() => import("./components/Contact").then(m => ({ default: m.Contact })));
const YouTubePage = lazy(() => import("./pages/YouTubePage").then(m => ({ default: m.YouTubePage })));
const ToolsPage = lazy(() => import("./pages/ToolsPage").then(m => ({ default: m.ToolsPage })));
const DcaBotPage = lazy(() => import("./pages/DcaBotPage").then(m => ({ default: m.DcaBotPage })));

function ScrollToTopOnRouteChange() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const { theme, toggle } = useTheme();
  // One place, so no route can ship the wrong title, description or canonical.
  usePageMeta();

  return (
    <>

      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Suspense fallback={<div role="status" className="section-shell min-h-screen pt-36">Loading…</div>}>
          <ScrollToTopOnRouteChange />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<SectionPage><AboutPage /></SectionPage>} />
          <Route path="/work" element={<SectionPage><WorkPage /></SectionPage>} />
          <Route path="/design" element={<SectionPage><DesignPage /></SectionPage>} />
          <Route path="/services" element={<SectionPage><ServicesPage /></SectionPage>} />
          <Route path="/pricing" element={<SectionPage><PricingPage /></SectionPage>} />
          <Route path="/contact" element={<SectionPage><ContactPage /></SectionPage>} />
          <Route path="/youtube" element={<YouTubePage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/dca-bot" element={<DcaBotPage />} />
          {/* Anything unrecognised falls back to the main page rather than a
              dead end. */}
          <Route path="*" element={<HomePage />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      {/* Renders only for ?debug=caps */}
      <CapabilityDebug />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
