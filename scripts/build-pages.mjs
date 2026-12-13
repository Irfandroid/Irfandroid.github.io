import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";

// GitHub Pages has no rewrites. Give each SPA route its own entry file so
// direct links return 200 instead of 404. Do not add demos/dataset-explorer:
// that path holds the original static app and must not be overwritten.
const routes = [
  "cv",
  "demos/tint",
  "demos/loom",
  "demos/brief",
  "demos/motif-explorer",
  "demos/components",
  "work/tint",
  "work/ai-lab",
  "work/loom",
  "work/brief",
  "work/motif-explorer",
  "work/components",
  "work/dataset-explorer",
];

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${route}/index.html`);
}

copyFileSync("dist/index.html", "dist/404.html");
writeFileSync("dist/.nojekyll", "");
console.log(`pages build ready: ${routes.length} routes, 404.html, .nojekyll`);
