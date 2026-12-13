# Loom

Live route: `/demos/loom`

## What it is

A concept storefront for six songket archive pieces. The catalog is sample data; the cart is real. Add, remove, change quantity, see the subtotal, close the drawer, reload, and the cart is still there.

## Research

- Baymard's 2026 cart abandonment dataset puts the average documented abandonment rate at 70.22%. The fixable reasons that matter here: 12% could not see the total up front and 18% did not want to create an account. Source: https://baymard.com/lists/cart-abandonment-rate
- Cart UX implication: show subtotal, shipping, and total inside the drawer before checkout. Do not hide costs on a later page and do not require an account.
- WAI-ARIA modal dialog pattern: focus moves into the dialog, Tab and Shift+Tab stay inside, Escape closes, focus returns to the trigger. Source: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

## Behavior

- Cart is an array of `{ id, qty }`, capped at 9 per line, stored in `localStorage` under `loom-cart-v1`.
- Add shows a status message and updates the header count.
- The drawer traps focus, locks body scroll, closes on Escape or the close button, and restores focus.
- Quantity minus is disabled at 1; Hapus removes the line.
- Subtotal, free shipping, and total are visible together.
- Empty state explains what to do and returns to the collection.
- Checkout is intentionally inactive; it reports that the catalog is a concept.

## Verification

- Added two lots, opened the drawer, changed quantity, removed a line, saw the empty state.
- Reloaded with items in storage; the count and subtotal survived.
- Keyboard: focus moved to close, Tab stays inside, Escape closed, focus returned to the cart button.
- 360 px: single-column products, full-width drawer, no overflow.

## Limits

- Sample prices and lots. No product detail pages, payment, inventory, or backend.
- The store uses a fixed light palette; it does not follow the portfolio theme toggle.
- Product images are archive crops, not individual product photography.
