# Solution Listing D — review report

**Preview target:** `http://127.0.0.1:8765/?variant=D&lang=vi#solutions`  
**Scope:** `prototype/solution-listing-d.js`, `prototype/solution-listing-d.css`, and this report.  
**Status:** Prototype module complete; integration and browser review remain with the integration worker.

## Delivered module and integration contract

- `solution-listing-d.js` exports the global `solutionListingD()` and returns a content `<div>` for the existing `#main` container. It reads the shared `t()`, `a()`, and `bread()` helpers only when called, so the script can load before `app.js`.
- `solution-listing-d.css` scopes styles to `.sl-*` selectors. No initialization function or new interaction handler is required: solution, capabilities, and contact links use existing hash routes; FAQ uses native `<details>` disclosure.
- Integrate by loading this stylesheet and script in the prototype shell, then calling `solutionListingD()` for the D `solutions` route. The module does not change routing or shared files.
- Links lead to `#solution/signals`, `#solution/alerts`, `#capabilities`, general `#contact`, and the solution-context routes `#contact/solution-signals` / `#contact/solution-alerts`. Platform/Cloud/AI/End-to-end capability exploration remains linked to `#capabilities`. The demo question is informational; there is no booking behavior.
- Each solution card includes a compact direct product link for its candidate components: signals → MESI-V1 and MGWI-V1; alerts → MGAW-V1. The surrounding copy labels them as candidates and states that configuration/compatibility needs review; links do not imply compatibility.

## Content and source alignment

| Page content | Source | Representation and boundary |
|---|---|---|
| Two solution entries only | `MEIKO_IOT_MARKETING_FOUNDATION/04_PRODUCT_SOLUTION_CATALOG.md`, SOL01/SOL02 and post-O03 scope; `05_CONTENT_ARCHITECTURE.md`, Solutions slots | Signal monitoring and on-site notifications each have a distinct need, audience, conceptual flow, candidate components, detail route and contextual contact route. No other solution is introduced. |
| Factory audience and questions | `03_MESSAGING_FRAMEWORK.md`, message hierarchy and short-copy guidance; `05_CONTENT_ARCHITECTURE.md`, solution journey | Starts from operational need and known site information, then points to components, review questions and discussion. No assumed industry, customer, deployment or measured outcome. |
| Candidate devices and limits | `04_PRODUCT_SOLUTION_CATALOG.md`, P01/P03/P04 and SOL01/SOL02; `07_EVIDENCE_APPROVAL_REGISTER.md`, P01/P03/P04/E14/E16 | MESI-V1, MGWI-V1 and MGAW-V1 are called candidates. Measurement range, revision, interfaces, BOM, compatibility, lifecycle and delivery status are not asserted. No MGLB/MGSP compatibility is implied. |
| Platform / Cloud / AI / End-to-end | `09_OWNER_APPROVAL_MINUTES.md`, O05; `07_EVIDENCE_APPROVAL_REGISTER.md`, E24 and E14; `03_MESSAGING_FRAMEWORK.md`, capability evidence tiers | Linked as capability topics to `#capabilities`, not listed as solutions or systems. Copy keeps all four within O05 content scope while stating that actual status, components, ownership and delivery evidence require confirmation. Cloud and AI are conditional. |
| Discovery inputs, FAQ and CTA | `05_CONTENT_ARCHITECTURE.md`, contact and solution journey; `09_OWNER_APPROVAL_MINUTES.md`, O08; `07_EVIDENCE_APPROVAL_REGISTER.md`, E19/E21 | Short survey prompts cover equipment/process, signal/event, environment/connectivity and user/response. General consultation is available for visitors who are unsure. Demo availability is a question only; no appointment or response-time promise. |
| Locale and interaction | `09_OWNER_APPROVAL_MINUTES.md`, O07; `GLOSSARY.md`; UI/UX Pro Max UX search, `keyboard focus readable cards industrial responsive` | UI copy is provided in VI and EN, with Japanese strings in this draft. Existing shell behavior uses its EN fallback for JA solution routes. Interactive links and FAQ summaries have visible keyboard focus; disclosures are native. |

All wording and translations remain prototype drafts. The module makes no case-study, certification, customer, OEE, ROI, predictive-maintenance, safety/PCCC, or performance claim. It uses no product or AI-generated image, so image labels/provenance are not needed on this listing page.

## Checks performed

- `node --check .scratch/meiko-iot-mockup/prototype/solution-listing-d.js` — passed.
- Rendered the function in Node with shared-helper stubs for `vi`, `en`, and `ja` shell fallback modes. Confirmed one H1, two solution IDs, generic CTAs to `#contact`, solution-context CTAs, product links only in the relevant card, capability links to `#capabilities`, no malformed `##` route, and all four capability labels.
- Reviewed stylesheet selectors; they are scoped under `.sl-*` and do not add global element, header, or shared button rules.
- Browser checks were not run. The shell route/script/style integration is intentionally left to the integration worker, as required by the task.

## Review and approval still needed

- Integration worker: load module files and wire the existing D `solutions` route; then inspect desktop/mobile rendering, links, focus visibility and JA fallback in the preview.
- Product and R&D/QA: confirm lifecycle, revisions, measurements, interfaces, BOM, compatibility and candidate naming before publication.
- IT/R&D/Product: confirm Platform/Cloud/AI/End-to-end status, ownership, operation, delivery scope and evidence; this page does not resolve those items.
- Marketing and locale reviewers: approve VI/EN/JA copy and terminology. Sales/Support: confirm the real consultation and demo intake process before enabling production CTAs.

No shared app, index, global stylesheet, Contact module, product/solution detail module, production source, or backend was changed. No form was submitted, and there was no dependency install, commit or deployment.
