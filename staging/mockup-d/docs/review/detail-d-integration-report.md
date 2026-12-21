# Detail D integration and QA report

Internal mockup review only. This report records rendered behavior; it does not approve product claims, evidence, translations, publication, asset rights, or production readiness.

## Integration delivered

- `prototype/index.html` loads `product-detail-d.css` and `solution-detail-d.css` after `style.css`. It loads both detail modules before `app.js`.
- `app.js` calls `productDetailD(id)` and `solutionDetailD(id)` only for variant D. Variants A/B/C continue to use the legacy `detail()` and `solution()` renderers.
- The contact form now offers both solution contexts with VI/EN labels and keeps the route's context and intent selected, including `/demo`. The active route context appears once in the option list; product contexts remain selectable. Form submit only renders an in-page simulation.
- `README.md` links to variant D and all five detail routes and records current review limits.
- The existing loopback server is still running at [http://127.0.0.1:8765/](http://127.0.0.1:8765/), PID 69353. No server was started by this worker.

## Browser and syntax checks

`node --check` passed on `app.js`, `product-detail-d.js`, and `solution-detail-d.js` after integration.

Using an Orca browser tab opened separately for this worker, I checked all five routes below in VI and EN, plus JA fallback to English, at both 390×844 mobile and 1440×900 desktop:

- `#product/mesi-v1`
- `#product/mgwi-v1`
- `#product/mgaw-v1`
- `#solution/signals`
- `#solution/alerts`

Each of the 30 route/locale/viewport renders had exactly one main H1, `scrollWidth` equal to viewport width, and no broken images after image decode. JA detail routes rendered with document language `en`, matching the app's fallback behavior. The browser console had no entries/errors.

Additional checks:

- A/B/C cycle changed the home route and retained the legacy product detail. The app returned correctly to D.
- Unknown product and solution IDs showed the existing unavailable/404 states.
- Solution → product links worked. Product → solution sidebar links did not; see open module issue below.
- Solution FAQ expanded, section anchors targeted their sections, and document preview opened the UI-only dialog. The dialog explicitly states that no source document is loaded.
- `#contact/solution-signals/demo` and `#contact/solution-alerts/demo` preselected the correct solution and `demo` intent. A simulated submission showed the matching context and intent; resource count did not change, and the browser recorded no console errors or form/network request.
- `#contact/mgaw-v1/demo` preselected MGAW-V1 and `demo`, with no unrelated SKU selected.
- Browser back returned from the solution route to the preceding product route.

Screenshots were taken with Orca's actual browser screenshot command after explicitly setting a 390×844 mobile viewport (Orca confirmed `mobile: true`; PNG dimensions are 390×844). Both show JA selected and the intended English fallback. The fixed variant switcher appears at the bottom of the captured viewport.

- [MESI-V1 mobile, 390×844](detail-d-mesi-mobile-390x844.png)
- [Signal monitoring mobile, 390×844](detail-d-signals-mobile-390x844.png)

## Open issue in product detail module

The product module's `data.related[0]` values are `signals` for MESI-V1 and `alerts` for MGAW-V1, but the module passes those values directly to `a(...)`. This creates `#signals` and `#alerts`; neither is an application route. Clicking those links renders the not-found page instead of `#solution/signals` or `#solution/alerts`. MGWI-V1 correctly routes to `#capabilities`. I did not edit the product module because it is owned by the product worker; coordinator was notified. This is the outstanding integration issue for product ↔ solution navigation.

## File signatures at QA time

SHA-256 below identifies the exact module/shared files inspected. Times are local Asia/Ho_Chi_Minh (UTC+07). The module reports are the workers' handoff reports as read during final review; their pre-integration note that browser checks were deferred is superseded by this report.

| File | Modified | SHA-256 |
|---|---|---|
| `prototype/app.js` | 2026-12-12 16:44:19 +07 | `a124457b39ba131c88180d80e1eab58734952fdbe5bef2dec65083806559efc3` |
| `prototype/index.html` | 2026-12-12 16:40:58 +07 | `ffe890eeee6aad0346921030262960deb8e996d1d2d022b4cc1f45e99be0dd65` |
| `prototype/product-detail-d.js` | 2026-12-12 16:41:15 +07 | `d3b7e3c69873d018b3d3291bebe1691bada881889ad3daafc47d17f7f230a294` |
| `prototype/product-detail-d.css` | 2026-12-12 16:37:53 +07 | `71520e2a748c3be4109a01857eaf83854f2e4d7c993f1f75b1164b9ce6a3800a` |
| `prototype/solution-detail-d.js` | 2026-12-12 16:39:17 +07 | `dcc6b385b487064e21de2cf98d9212b516dd648cf6870c3e0606ddc72ffdaa43` |
| `prototype/solution-detail-d.css` | 2026-12-12 16:39:30 +07 | `d6f5dd79dd71c939c4a568bcb59f5fdaa00b111c49457ba3dc9b85981cfad04a` |
| `review/product-detail-d-report.md` | 2026-12-12 16:41:25 +07 | `e4468303154c5497d0257954c75c1f8a2a19c098b43f8e7bcfea5cc99be35203` |
| `review/solution-detail-d-report.md` | 2026-12-12 16:39:49 +07 | `7d07d0c1dc9dad3627aa5570864e19541fed5b5775142ad1092853f364908af6` |

## Limits

All products remain candidates. Claims, specifications, asset identity/rights, lifecycle, translations, capabilities, demo configuration, and release permissions remain subject to their reviewers. This was a browser smoke check, not a full accessibility, performance, device, or cross-browser audit. No commit, deploy, production/backend change, network form submission, or persistence was performed.
