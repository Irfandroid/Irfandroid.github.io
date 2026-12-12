import {
  siCss,
  siGit,
  siHtml5,
  siJavascript,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons";

const stack = [
  { label: "React", icon: siReact },
  { label: "TypeScript", icon: siTypescript },
  { label: "JavaScript", icon: siJavascript },
  { label: "HTML5", icon: siHtml5 },
  { label: "CSS", icon: siCss },
  { label: "Tailwind CSS", icon: siTailwindcss },
  { label: "Vite", icon: siVite },
  { label: "Git", icon: siGit },
];

export function StackLogos() {
  return (
    <ul aria-label="Core technologies" className="flex flex-wrap items-center gap-x-5 gap-y-4">
      {stack.map(({ label, icon }) => (
        <li key={label} title={label} className="text-muted transition-colors duration-150 ease-out hover:text-ink">
          <svg
            role="img"
            aria-label={label}
            viewBox="0 0 24 24"
            className="h-6 w-6 fill-current"
          >
            <path d={icon.path} />
          </svg>
        </li>
      ))}
    </ul>
  );
}
