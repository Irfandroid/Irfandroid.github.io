# Component Lab

Live route: `/demos/components`

## What it is

A small lab for states that demos usually skip: disabled buttons, invalid fields, a switch, a segmented control, and a streaming answer panel.

## Controls

- Counter: `Remove` is disabled at zero. Count is announced.
- Email field: label above input, helper text, validation on submit, `aria-invalid`, error text with an icon, success status. No native validation bubble.
- Switch: `role="switch"`, `aria-checked`, 44 px hit area, visible on/off text.
- Text size: segmented control with `aria-pressed`; updates a live sample.
- Answer panel: a simulated request with idle, loading, streaming, stop, done, and error states. `Simulate error` forces the failure path. `Try again` clears the flag and reruns.

## Answer panel design

- The answer block and the sources block reserve height, so state changes do not shift the page.
- The question stays visible during loading and after an error.
- Sources render only when the stream finishes. They are real documents, not model output.
- The panel is labeled as an interface study. It does not call a model.
- Timers are cleared on unmount.

## Accessibility

- Every control has a label or an accessible name.
- The answer region is `aria-live="polite"` and `aria-busy` during work.
- Error uses text and an icon, not color alone.
- Touch targets are at least 44 px.

## Verification

- Run, stop, error, retry, and source rendering were exercised in the browser.
- Keyboard focus states and the 360 px layout were checked.

## Limits

- The stream is simulated word by word; it is not a real token stream.
- No tests cover the timers yet. The states are verified manually.
