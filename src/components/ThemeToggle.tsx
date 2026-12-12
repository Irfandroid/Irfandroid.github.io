import { Moon, Sun } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
  const [dark, setDark] = useState(isDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((value) => !value)}
      aria-label={dark ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
      aria-pressed={dark}
      className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors duration-150 ease-out hover:border-ink"
    >
      {dark ? <Sun size={15} weight="regular" /> : <Moon size={15} weight="regular" />}
    </button>
  );
}
