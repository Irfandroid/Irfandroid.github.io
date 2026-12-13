import assert from "node:assert/strict";
import { PRESETS, contrast, makePalette, normalizeHex, relativeLuminance } from "../src/lib/palette.ts";

assert.equal(normalizeHex("#abc"), "#AABBCC");
assert.equal(normalizeHex("1b36d6"), "#1B36D6");
assert.equal(normalizeHex("#12345"), null);
assert.ok(Math.abs(contrast("#000000", "#FFFFFF") - 21) < 0.01);

for (const preset of PRESETS) {
  const palette = makePalette(preset.hex);
  assert.equal(palette.scale.length, 10, `${preset.name}: 10 steps`);
  assert.equal(new Set(palette.scale.map((swatch) => swatch.hex)).size, 10, `${preset.name}: unique steps`);

  for (const swatch of palette.scale) {
    assert.match(swatch.hex, /^#[0-9A-F]{6}$/, `${preset.name}: valid hex`);
  }

  const first = relativeLuminance(palette.scale[0].hex);
  const last = relativeLuminance(palette.scale[9].hex);
  assert.ok(first > last, `${preset.name}: scale darkens`);

  for (const [name, tokens] of [
    ["light", palette.light],
    ["dark", palette.dark],
  ]) {
    assert.ok(contrast(tokens.primary, tokens.primaryText) >= 4.5, `${preset.name} ${name}: button text`);
    assert.ok(contrast(tokens.text, tokens.bg) >= 7, `${preset.name} ${name}: body text`);
    assert.ok(contrast(tokens.muted, tokens.bg) >= 4.5, `${preset.name} ${name}: muted text`);
    assert.ok(contrast(tokens.tintText, tokens.tint) >= 4.5, `${preset.name} ${name}: badge`);
  }
}

console.log(`ok: ${PRESETS.length} presets, contrast checks pass`);
