# Product and Solution Listing D — integration report

**Status:** integrated; browser QA completed on 14/12/2026. One product filter accessibility/state-display defect remains open and was reported to the coordinator. This is an internal prototype, not approval to publish products, solutions, claims, translations or assets.

## Integration

- `prototype/index.html` loads both listing stylesheets after shared `style.css`; both listing scripts load before `app.js`.
- On variant D, `#products` renders `productListingD()` and calls `initProductListingD()` after the shared main element is populated. `#solutions` renders `solutionListingD()`. A/B/C still render the legacy listing functions.
- The legacy `filterProducts()` call and legacy product-search input handler are skipped on D; D does not render their DOM. Legacy filter-chip events are ignored on D. A/B/C smoke confirms the old cards and search remain available.
- Existing hash routes remain in use for product, solution, library, contact and capabilities. README now links to both D listing routes.

## Browser QA

Tested in a separate Orca browser tab at `http://127.0.0.1:8765/`. Both listing pages were checked in VI, EN and JA (JA falls back to EN with the shell notice) at requested viewport widths 320, 390, 768 and 1440 px. Every checked state had one `<main>` and one H1, and no document-level horizontal overflow. All three product cards remained present; their image resources loaded successfully. At 390 px the measured content gutter was 21 px on both listings; product-list gutter at requested 320 px was 20 px. Orca's mobile browser runtime reported `innerWidth` 326 px for the requested 320 px viewport in VI/EN and 328 px in JA, with document width equal to `innerWidth` and no overflow.

Additional interaction checks:

- Product search returned MESI-V1 for `mesi v1`, `MESI-V1` and `dong dien`, and MGAW-V1 for `canh bao`.
- AND behavior: the Alerts group combined with `MESI-V1` returned the empty state; reset restored all three records and cleared the query.
- Real key input retained the search input node, focus and caret while result cards updated. Tab from search reached the first group chip with a visible 3 px outline. Locale changes kept query/group state; browser Back from a product detail restored the product route and query.
- Product → library opened the matching model filter (`#library/mesi-v1`); Request document opened `#contact/mesi-v1/support/doc-mesi-source` with context MESI-V1 and intent support. Product contact opened `#contact/mesi-v1` with MESI-V1 context.
- Solution → detail and product links opened the corresponding routes. General consultation opened `#contact` with `general` context; signal consultation opened `#contact/solution-signals` with `signals` context. Capability link and `#cap-cloud` anchor both resolved.
- Solution listing rendered two cards and two diagrams. Diagram nodes did not overlap at desktop or 320 px mobile; diagrams fit their containers, and solution buttons remained inside the viewport at all four sizes.
- A/B/C home and products routes each rendered one H1 and one main, three legacy product cards, and the legacy search control, with no horizontal overflow.
- Orca Console reported no errors on the D listing/capability route. Product image checks found no failed image resources. No contact form was submitted.

### Open issue

Clicking a D product group chip updates the matching products and moves keyboard focus to the selected group, but the module leaves the visible active class and `aria-pressed` value stale. Reproduction: click `[data-pl-group="alerts"]`; the MGAW-V1 result is correct, while that chip still reports `aria-pressed="false"` and lacks `.is-active`. Reported to the coordinator; the module is owned by another worker and was not changed here. This can make the current selection unclear to visual and assistive-technology users.

## Screenshots

PNG files were captured from the Orca browser with full-page screenshots at the named viewport widths/heights; intrinsic file dimensions are listed below. Source: local loopback preview, variant D, VI.

| Page | Requested browser viewport | PNG dimensions | Evidence |
|---|---:|---:|---|
| Products | 1440×900 | 1440×1789 | [products desktop](listing-d-screenshots/products-desktop-1440x900-full.png) |
| Products | 390×844 | 390×2797 | [products mobile](listing-d-screenshots/products-mobile-390x844-full.png) |
| Solutions | 1440×900 | 1440×4195 | [solutions desktop](listing-d-screenshots/solutions-desktop-1440x900-full.png) |
| Solutions | 390×844 | 390×6748 | [solutions mobile](listing-d-screenshots/solutions-mobile-390x844-full.png) |

## Files and hashes tested

`node --check` passed for `prototype/app.js`, `prototype/product-listing-d.js` and `prototype/solution-listing-d.js`. Browser test signatures (SHA-256):

| File | SHA-256 |
|---|---|
| `prototype/app.js` | `3bf0892e42ed59c1980a90005a78cac798caa49697d21978c19b893ad8e6b006` |
| `prototype/index.html` | `4b2c41d067b32ef0425d297a95a5a0d98f05ca17a153e386f299d6eabd603a3b` |
| `prototype/product-listing-d.js` | `c3c7176cd8eda4273a0e2f6fc68c17a178fd74b847dd52afaf793fb522c6b5a8` |
| `prototype/product-listing-d.css` | `b0d75cbd7cfe9562e84fa891ec6d0ba982035c63bce1b531e72cc8b9a34ca5f0` |
| `prototype/solution-listing-d.js` | `42a9ba0cbe06c1b0311f064e378e675a0fd0e34d63935861ce634dab085b4be5` |
| `prototype/solution-listing-d.css` | `3f1ff7b09f02425c342a6a8de867282c44117d2c990c86f421038cade4bb6619` |

The loopback preview was already serving on port 8765 and remained available during QA. This integration adds no backend or dependencies and does not change production source, submit real forms, commit or deploy. Full accessibility, content, lifecycle, claims and asset-rights approval remain outside this integration QA.
