# Solution Detail D — implementation report

## Delivered files

- `prototype/solution-detail-d.js` exports the global `solutionDetailD(id)` and returns the HTML for `signals` or `alerts`. The function reads `t`, `a`, and `bread` only when invoked, so the script can load before `app.js`.
- `prototype/solution-detail-d.css` styles the module using only the `sd-` prefix.
- `review/solution-detail-d-report.md` records evidence, integration contract, and review needs.

No app shell, routing, product records, index, or production files were changed. The integration worker should load the CSS and load this script before `app.js`, then call `solutionDetailD(id)` from the solution route. This is presentation-only HTML; contact links use the existing hash route and simulated form, while `data-scroll` and `data-doc` rely on existing delegated handlers. Integration follow-up in shared `app.js` is required: add `solution-signals` and `solution-alerts` options to the form context select so those routes have explicit context labels; this module does not edit the shared app. No form submission, API, persistence, or backend behavior is added.

## Content sources by group

| Page content | Foundation source | How represented |
|---|---|---|
| Signals problem and survey approach | `04_PRODUCT_SOLUTION_CATALOG.md`, SOL01; `05_CONTENT_ARCHITECTURE.md`, solution page slots; `03_MESSAGING_FRAMEWORK.md`, MESI-V1 description | Measurement point, signal, site conditions, data destination, intended users; no energy-use or predictive-maintenance claim. |
| Alerts problem and workflow | `04_PRODUCT_SOLUTION_CATALOG.md`, SOL02; `05_CONTENT_ARCHITECTURE.md`, SOL02 outline | Event source → recipients/channel → acknowledgement and escalation → response; no safety or PCCC promise. |
| Candidate device roles and limits | `04_PRODUCT_SOLUTION_CATALOG.md`, SOL01/SOL02 and P01/P03/P04; `07_EVIDENCE_APPROVAL_REGISTER.md`, P01, P03, P04 | Only MESI-V1, MGWI-V1 and MGAW-V1 appear as v1 candidate products, in line with O03. Alerts describe indicator/speaker outputs as needs to assess; any kit BOM and compatibility require verification, without presenting MGLB/MGSP as v1 products. Measurement range/CT, gateway evidence and compatibility/BOM/lifecycle remain unverified. |
| Field-to-platform/cloud/AI/response concept | Owner decision `09_OWNER_APPROVAL_MINUTES.md`, O05 and D; `03_MESSAGING_FRAMEWORK.md`, capability evidence tiers; `07_EVIDENCE_APPROVAL_REGISTER.md`, platform/cloud/AI/end-to-end status | All four capability areas are included in the concept and are not demoted to roadmap. Copy explicitly says status, ownership, operation, configuration, delivery and evidence need verification; no claim of acceptance or deployment. |
| Integration scope and questions | `05_CONTENT_ARCHITECTURE.md`, solution slots and SOL02 outline; `07_EVIDENCE_APPROVAL_REGISTER.md`, E16 and P01/P03/P04 | Questions cover source, interfaces, environment, recipients, responsibilities, data use, and Meiko/third-party boundaries. No protocol or compatibility is invented. |
| Illustration labels | `09_OWNER_APPROVAL_MINUTES.md`, O06; mockup README asset register | `mesi-cad.jpg` identified as design CAD with revision needing confirmation; `ai-alert.jpg` identified as AI-generated illustration, not deployment evidence. |
| Resources, FAQ, CTA | `05_CONTENT_ARCHITECTURE.md`, resource/contact slots; `09_OWNER_APPROVAL_MINUTES.md`, O08; `GLOSSARY.md` | Candidate documents are preview-only with release approval pending. Solution-to-product links point to the relevant MESI-V1/MGWI-V1 or MGAW-V1 routes. Consultation/quotation CTA includes the use-case context; demo is phrased as an enquiry subject to configuration and owner confirmation, with no SLA. |

The VI/EN strings are draft copy. JA follows app behavior: solution routes fall back to English; Japanese strings are included where the shared component uses JA explicitly, but this is not a complete JA translation.

## Validation and review

- `node --check .scratch/meiko-iot-mockup/prototype/solution-detail-d.js` — passed.
- Rendered both routes with an EN `t()` stub: product links resolve to MESI-V1/MGWI-V1 and MGAW-V1 respectively, no Vietnamese device copy leaked, and MGLB/MGSP do not appear.
- CSS selectors were checked to use the `sd-` namespace.
- Browser check intentionally deferred until the integration worker wires route, script, and stylesheet, as requested.

Before publication, Owner/Product should confirm lifecycle and allowed candidate names; R&D/QA should verify device revisions, measurements, interfaces, compatibility, architecture, AI scope and delivery evidence; Sales/Support should confirm demo configuration and owner; Marketing/Legal and locale reviewers should approve copy, images, translations, and release rights. The report does not represent those approvals.
