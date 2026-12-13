import { Link } from "react-router-dom";
import { profile } from "../data/content";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-8">
        <div className="flex flex-col gap-3 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">Muhamad Irfan Afriyansyah, 2026</p>
          <div className="flex items-center gap-5 font-mono">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted transition-colors duration-150 ease-out hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-muted transition-colors duration-150 ease-out hover:text-accent"
            >
              LinkedIn
            </a>
            <Link
              to="/cv"
              className="text-muted transition-colors duration-150 ease-out hover:text-accent"
            >
              CV
            </Link>
          </div>
        </div>

        <details className="mt-6 max-w-[68ch] text-xs leading-relaxed text-muted">
          <summary className="cursor-pointer font-mono text-[11px]">Build notes</summary>
          <p className="mt-2">
            React, TypeScript, Tailwind CSS, and Vite. Fonts self-hosted and preloaded. Phosphor
            icons. CC0 photography. No UI kit and no runtime data fetching. Scroll reveals are CSS
            only. The CV page ships with print styles. Mobile Lighthouse in Dec 2026: 98
            performance, 100 accessibility, 100 best practices, 100 SEO, with a 104.8 kB gzip app
            bundle.
          </p>
        </details>
      </div>
    </footer>
  );
}
