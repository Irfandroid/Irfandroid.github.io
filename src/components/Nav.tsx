import { MagnifyingGlass } from "@phosphor-icons/react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "../data/content";

const links = [
  { label: "Work", to: "/#work" },
  { label: "Apps", to: "/#apps" },
  { label: "CV", to: "/cv" },
];

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="font-mono text-[11px] tracking-[0.02em] text-ink">
          <span className="sm:hidden">Irfan</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main navigation" className="flex items-center">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`inline-flex h-11 items-center px-3 text-[13px] transition-colors duration-150 ease-out hover:text-accent ${
                  link.to === pathname ? "text-accent" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command menu"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors duration-150 ease-out hover:border-ink"
          >
            <MagnifyingGlass size={15} weight="regular" />
          </button>

          <a
            href={`mailto:${profile.email}`}
            className="hidden h-11 items-center border border-line px-4 text-[13px] text-ink transition-colors duration-150 ease-out hover:border-ink hover:text-accent sm:inline-flex"
          >
            Email
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
