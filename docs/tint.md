# Tint

Live tool: `/demos/tint`

## What it is

A palette lab. One seed color becomes ten steps, light and dark semantic tokens, a component preview, a WCAG contrast report, and copyable CSS variables.

## Research

- Figma variables: design tokens and modes are the model for one token set with light and dark values. Source: https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma
- Radix color scales: each step has a job (backgrounds, borders, solid, text). Tint uses a 10-step scale and maps those roles rather than shipping 12 Radix steps. Source: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
- WCAG 2.2 contrast: every preview pair is computed, not eyeballed.

## Generation

- Seed hex is normalized, parsed to HSL, and expanded to lightness steps 97 to 20.
- Saturation is clamped to 38-82 and shaped per step.
- Neutrals are tinted with the seed hue at low saturation.
- The primary picks step 600, then 700 or 800 if the button label would fail 4.5:1. Dark mode starts at 400 and steps brighter if needed.
- Tokens: bg, surface, text, muted, border, primary, primaryText, tint, tintText.

## Behavior

- Native color picker plus a hex field. Invalid hex keeps the last valid seed and shows an inline error.
- Four presets. Default is Clay.
- Light and dark previews use the same generated tokens.
- Copy CSS writes `:root` and `.dark` blocks. Clipboard failure is reported.
- Contrast cards show the ratio and AAA, AA, or Fail.

## Verification

```bash
npm run test:palette
```

The test checks all four presets: ten unique valid steps, a darkening scale, and at least 4.5:1 for button, muted text, and badge pairs in both themes. Current result: `ok: 4 presets, contrast checks pass`.

Manual checks: seed change updates scale, preview, contrast, and CSS together; keyboard and 360 px layout tested.

## Limits

- The scale is generated in HSL, not OKLCH. Steps are usable but not perceptually uniform.
- Only one hue is generated. Secondary and accent scales are out of scope.
- Contrast is WCAG 2.x; APCA is not computed.
- The preview is a real component preview, not a screenshot.
