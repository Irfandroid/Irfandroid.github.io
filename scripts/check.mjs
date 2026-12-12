import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const errors = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const sources = [...walk(join(root, "src")), join(root, "index.html")];

for (const file of sources) {
  const text = readFileSync(file, "utf8");
  if (/[\u2014\u2013]/.test(text)) {
    errors.push(`${file}: contains an em dash or en dash`);
  }
}

const referenced = new Set();
for (const file of sources) {
  for (const match of readFileSync(file, "utf8").matchAll(/\/img\/[\w.-]+/g)) {
    referenced.add(match[0]);
  }
}
for (const asset of referenced) {
  if (!existsSync(join(root, "public", asset))) errors.push(`missing image: ${asset}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${sources.length} files, ${referenced.size} images, no em/en dashes`);
