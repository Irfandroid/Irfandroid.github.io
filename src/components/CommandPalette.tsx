import { MagnifyingGlass } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { profile } from "../data/content";

type Command = {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<Element | null>(null);

  const commands = useMemo<Command[]>(
    () => [
      { id: "work", label: "View selected work", hint: "Home", run: () => navigate("/#work") },
      { id: "cv", label: "Read the CV", hint: "Page", run: () => navigate("/cv") },
      {
        id: "ai-lab",
        label: "AI Portfolio Lab",
        hint: "Case study",
        run: () => navigate("/work/ai-lab"),
      },
      {
        id: "tint",
        label: "Tint palette lab",
        hint: "Live tool",
        run: () => navigate("/demos/tint"),
      },
      {
        id: "loom",
        label: "Loom storefront",
        hint: "Live demo",
        run: () => navigate("/demos/loom"),
      },
      {
        id: "brief",
        label: "Brief form",
        hint: "Live demo",
        run: () => navigate("/demos/brief"),
      },
      {
        id: "circle",
        label: "Circle feed",
        hint: "Live demo",
        run: () => window.open("/demos/circle/", "_blank", "noreferrer"),
      },
      {
        id: "kios",
        label: "Kios checkout",
        hint: "Live demo",
        run: () => window.open("/demos/kios/", "_blank", "noreferrer"),
      },
      {
        id: "reel",
        label: "Reel catalogue",
        hint: "Live demo",
        run: () => window.open("/demos/reel/", "_blank", "noreferrer"),
      },
      {
        id: "relay",
        label: "Relay messenger",
        hint: "Live demo",
        run: () => window.open("/demos/relay/", "_blank", "noreferrer"),
      },
      {
        id: "slate",
        label: "Slate notes",
        hint: "Live demo",
        run: () => window.open("/demos/slate/", "_blank", "noreferrer"),
      },
      {
        id: "motif",
        label: "Motif Explorer",
        hint: "Live demo",
        run: () => navigate("/demos/motif-explorer"),
      },
      {
        id: "dataset",
        label: "Dataset Explorer",
        hint: "Live demo",
        run: () => window.open("/demos/dataset-explorer/index.html", "_blank", "noreferrer"),
      },
      {
        id: "components",
        label: "Component Lab",
        hint: "Live demo",
        run: () => navigate("/demos/components"),
      },
      { id: "github", label: "GitHub profile", hint: "External", run: () => window.open(profile.github, "_blank", "noreferrer") },
      { id: "linkedin", label: "LinkedIn profile", hint: "External", run: () => window.open(profile.linkedin, "_blank", "noreferrer") },
      { id: "email", label: "Send an email", hint: profile.email, run: () => window.location.assign(`mailto:${profile.email}`) },
    ],
    [navigate],
  );

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ""}`.toLowerCase().includes(term),
    );
  }, [commands, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) onClose();
        else onOpen();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpen, onClose]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    setQuery("");
    setIndex(0);
    inputRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
    };
  }, [open]);

  if (!open) return null;

  const active = results[index];

  const run = (command: Command) => {
    onClose();
    command.run();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-[#0b0d10]/45 p-4 pt-16 backdrop-blur-sm md:pt-24"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="h-fit w-full max-w-xl border border-line bg-paper"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          }
          if (event.key === "Tab") {
            onClose();
          }
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setIndex((value) => (results.length ? (value + 1) % results.length : 0));
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setIndex((value) =>
              results.length ? (value - 1 + results.length) % results.length : 0,
            );
          }
          if (event.key === "Enter" && active) {
            event.preventDefault();
            run(active);
          }
        }}
      >
        <div className="flex h-14 items-center gap-3 border-b border-line px-4 focus-within:border-accent">
          <MagnifyingGlass size={16} weight="regular" className="text-muted" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={active ? `command-${active.id}` : undefined}
            aria-autocomplete="list"
            placeholder="Jump to a page or profile"
            aria-label="Search commands"
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="hidden border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            Esc
          </kbd>
        </div>

        <ul id="command-list" role="listbox" aria-label="Commands" className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-sm text-muted">
              No results. Try "CV", "work", or "Motif".
            </li>
          ) : (
            results.map((command, position) => (
              <li
                key={command.id}
                role="option"
                aria-selected={position === index}
                id={`command-${command.id}`}
                onMouseEnter={() => setIndex(position)}
                onClick={() => run(command)}
                className={`flex cursor-pointer items-baseline justify-between gap-4 px-4 py-3 text-sm transition-colors duration-100 ${
                  position === index ? "bg-ink text-paper" : "text-ink"
                }`}
              >
                <span>{command.label}</span>
                {command.hint ? (
                  <span
                    className={`font-mono text-[10px] ${
                      position === index ? "text-paper/70" : "text-muted"
                    }`}
                  >
                    {command.hint}
                  </span>
                ) : null}
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
          <span>Up and down to move, enter to open</span>
          <span className="hidden sm:block">Ctrl K</span>
        </div>
      </div>
    </div>
  );
}
