# Product Listing D — implementation report

**Status:** implementation complete; integrated browser QA recorded 14/12/2026. This is an internal prototype, not approval to publish or sell these products.

## Files and integration contract

- `prototype/product-listing-d.js` exposes global `productListingD()` (returns the listing HTML) and `initProductListingD()` (installs namespaced delegated input/click handlers once).
- `prototype/product-listing-d.css` styles only the `pl-` namespace, including a reset for the inherited global `header` rules on the listing hero.
- Load the script before `app.js`, and the stylesheet after shared `style.css`. On variant D's `products` route, render `productListingD()` and call `initProductListingD()` after the app shell exists. Preserve the existing listing for A/B/C.
- The integrator must skip legacy `filterProducts()` rendering on variant D. The module uses `.pl-query`, `data-pl-group`, `data-pl-clear` and `data-pl-reset`; it does not use legacy `#product-search`, `data-filter` or `filterProducts`.
- Module reads `locale`, `products` and `esc` at call time where available. The product array supplies current model labels and image filenames; role descriptions, group assignments and search keywords are constrained to the three records below. Search/filter state is module memory only, so it survives a locale rerender while this script instance remains loaded. No browser storage or network calls are used.
- Product profile links use `#product/<id>`, library links use `#library/<id>`, and consultation links use `#contact/<id>`. MESI links to `#solution/signals`; MGAW links to `#solution/alerts`. MGWI links to `#capabilities` with a capability-scope label; this does not assert a verified solution/system mapping.

## Scope and content sources

Only MESI-V1, MGWI-V1 and MGAW-V1 appear. The taxonomy and candidate-only scope follow Foundation 04 and Owner decisions O03/O04 in Foundation 09. Their source roles are short summaries of P01/P03/P04 in Foundation 04 and the product detail report; claims of lifecycle readiness, technical specifications, tested compatibility or commercial availability are not inferred. Each card states “Internal candidate” and “Supply readiness unconfirmed” (localized) to distinguish internal review status from a released offering.

Image files are the existing prototype records in `products[].img`: `mesi-cad.jpg` labelled CAD/design model; `gateway-board.jpg` labelled PCB render/design model; `mgaw-kit.jpg` labelled kit image with model/BOM under review. The descriptions follow README provenance and O06 in Foundation 09. Labels do not assert approved model identity or usage rights. No new assets, public download, price, stock, certification, protocol, lifecycle claim, Tool/JIG or extra model was introduced. Role grouping/search scope follows Foundation 04; signal/alert solution cross-links are limited to SOL01/SOL02 and the existing detail routes.

VI/EN strings are included. JA intentionally renders English copy and a shell-language fallback notice, matching the requested listing behavior.

## Checks actually performed

- `node --check prototype/product-listing-d.js` passed.
- A Node VM render and delegated-event smoke used the three app product IDs/image names: confirmed exactly three cards, expected product/library/contact and signals/alerts/capabilities hrefs, no nested `<main>`, no duplicate model heading, and the JA fallback notice.
- Vietnamese normalization smoke confirmed `dong dien` matches MESI-V1; search input and role-filter nodes remain stable during updates, with no focus call or page replacement while typing. Filter/reset focus recovery was also exercised in the event harness.
- Confirmed all three referenced image assets exist and are non-empty.
- Integrated preview at `http://127.0.0.1:8765/?variant=D&lang=vi#products` was checked in Chrome via Orca computer-use. Each role selection (signals, connectivity, alerts) reported exactly one `Value: 1` toggle and matching `Value: 0` on the other role toggles; individual counts matched each group. Search `gateway` + connectivity showed MGWI only; search `gateway` + alerts showed 0. Clearing the group preserved the query and focused All roles; Clear all emptied the search input in place and restored all three results with All roles selected.
- Locale switch VI → EN → VI retained the connectivity filter and `gateway` query. Opening MGWI detail then browser Back returned to the listing with the same filter/query. Keyboard Tab moved through group buttons; Space selected Connectivity, kept focus on that button, and the accessibility value changed to 1. Clear All's input value and result reset were verified; Orca's accessibility focus report after that click pointed at the web document container, so reset focus was not independently confirmed in browser. No screenshot artifact was saved for this run.
- Final `node --check prototype/product-listing-d.js` passed. Browser review was desktop only; responsive viewport/overflow and full accessibility audit remain outstanding.
- Final module SHA-256: `1509121f77cf0af24ec9ac5015a4fbb603a935150a7fde73d52b6f320dde4334`.

## Review still needed

The integrator should verify that the existing router handles `#library/<id>` as intended, legacy `filterProducts()` is bypassed for D, and layouts do not overflow at 320/390/768/1440 px. Product/R&D/Marketing/legal still need to review candidate scope, claims, image identity/rights and translations before any public release. Contact/demo behavior remains the existing simulated form flow.
