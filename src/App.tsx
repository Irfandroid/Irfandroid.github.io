import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { CommandPalette } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

const CV = lazy(() => import("./pages/CV").then((module) => ({ default: module.CV })));
const CaseStudyPage = lazy(() =>
  import("./pages/CaseStudyPage").then((module) => ({ default: module.CaseStudyPage })),
);
const MotifExplorer = lazy(() =>
  import("./pages/MotifExplorer").then((module) => ({ default: module.MotifExplorer })),
);
const Komponen = lazy(() =>
  import("./pages/Komponen").then((module) => ({ default: module.Komponen })),
);
const Tint = lazy(() => import("./pages/Tint").then((module) => ({ default: module.Tint })));
const Loom = lazy(() => import("./pages/Loom").then((module) => ({ default: module.Loom })));
const Brief = lazy(() => import("./pages/Brief").then((module) => ({ default: module.Brief })));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function Shell({ children, onOpenPalette }: { children: React.ReactNode; onOpenPalette: () => void }) {
  return (
    <>
      <Nav onOpenPalette={onOpenPalette} />
      <div id="konten">{children}</div>
      <Footer />
    </>
  );
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = () => setPaletteOpen(true);

  return (
    <BrowserRouter>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-ink focus:bg-paper focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <CommandPalette
        open={paletteOpen}
        onOpen={openPalette}
        onClose={() => setPaletteOpen(false)}
      />
      <ScrollManager />
      <Suspense fallback={<div className="shell py-24"><p className="meta">Loading</p></div>}>
        <Routes>
        <Route
          path="/"
          element={
            <Shell onOpenPalette={openPalette}>
              <Home onOpenPalette={openPalette} />
            </Shell>
          }
        />
        <Route path="/cv" element={<CV />} />
        <Route
          path="/demos/motif-explorer"
          element={
            <Shell onOpenPalette={openPalette}>
              <MotifExplorer />
            </Shell>
          }
        />
        <Route
          path="/demos/components"
          element={
            <Shell onOpenPalette={openPalette}>
              <Komponen />
            </Shell>
          }
        />
        <Route
          path="/demos/tint"
          element={
            <Shell onOpenPalette={openPalette}>
              <Tint />
            </Shell>
          }
        />
        <Route path="/demos/loom" element={<Loom />} />
        <Route path="/demos/brief" element={<Brief />} />
        <Route
          path="/work/:slug"
          element={
            <Shell onOpenPalette={openPalette}>
              <CaseStudyPage />
            </Shell>
          }
        />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
