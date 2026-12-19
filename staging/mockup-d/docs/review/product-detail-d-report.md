# Product Detail D — handoff report

Internal prototype module for Owner review. MESI-V1, MGWI-V1 and MGAW-V1 remain candidate products; this module does not approve publication, lifecycle, specifications or asset rights.

## Files created

- `prototype/product-detail-d.js` — defines global `productDetailD(id)` and returns the product detail HTML.
- `prototype/product-detail-d.css` — light industrial layout; all styles use the `pd-` prefix.

## Content sources used

- `MEIKO_IOT_MARKETING_FOUNDATION/04_PRODUCT_SOLUTION_CATALOG.md`: candidate status and product roles; no inferred lifecycle or compatibility.
- `MEIKO_IOT_MARKETING_FOUNDATION/05_CONTENT_ARCHITECTURE.md`: product detail content slots, language and CTA requirements.
- `MEIKO_IOT_MARKETING_FOUNDATION/07_EVIDENCE_APPROVAL_REGISTER.md`: P01/P03/P04, E05/E07/E09/E10–E16 and claim gates C-MESI-01/02, C-MGWI-01, C-MGAW-04.
- `MEIKO_IOT_MARKETING_FOUNDATION/09_OWNER_APPROVAL_MINUTES.md`: O03/O04/O06/O07/O08; candidates can be prepared internally, images need labels, VI/EN are drafts, demo remains conditional.
- `products/mesi-v1/docs/mesi-v1.md` and `_data/products/mesi-v1.json`: source describes CT current sensing and a LoRa-to-gateway architecture. §5 values were deliberately not repeated as verified specifications; source is internal and has no accompanying approved release/test record.
- `_data/products/mgwi-v1.json`, `products/mgwi-v1/index.html`, images under `products/mgwi-v1/images/`: role/connectivity summaries and device/install imagery. JSON's `Technical_Spec.pdf` reference is missing per register E05; values and claimed integration are held for review.
- `products/mgaw-v1/catalogue/MEIKO_MGAW-V1_Catalogue_VI.pdf`, its HTML rendering, `_data/products/mgaw-v1.json`, `products/mgaw-v1/index.html`: catalogue has revision text v1.0/2025 and alert descriptions. Catalogue values were not elevated to verified specs. Kit imagery and the single-device catalogue description conflict; BOM/model relationship remains explicit review item.
- Mockup's existing `products[].img` assets only: `mesi-cad.jpg`, `gateway-board.jpg`, `mgaw-kit.jpg`. Labels identify CAD, PCB render and kit image; no extra/generated visuals or downloads were added.

## Items for Owner / Product / R&D review

- Confirm commercial lifecycle and public scope independently for each candidate.
- MESI: identify released document/revision, test records, CT model/ratio and publishable measurement/configuration claims. Do not expose the internal Markdown as a download.
- MGWI: recover or replace the missing technical specification and system overview; verify device revision, power, interfaces, protection, integration and image identity.
- MGAW: resolve catalogue v1.0/2025 against current revision, single device vs kit, BOM, source/power/dimensions/latency, and allowed application claims. Confirm whether the field image depicts this model.
- Approve image origin, identity, derivative and rights; current labels describe media type, not product identity approval.
- Confirm locale reviewers, document release metadata, contact owner and demo configuration before public CTAs.
- No certification, customer case, safety/PCCC claim, performance outcome, lifecycle badge, tested compatibility, approved spec or downloadable technical file is asserted.

## Integration contract

- Load `product-detail-d.js` before `app.js`; it reads `t`, `a`, `products`, `scene`, and `reviewNote` only when `productDetailD(id)` is called.
- The coordinator/integrator should call `productDetailD(id)` for product routes and include `product-detail-d.css`; no shared route/script/stylesheet files were edited here.
- Supported IDs: `mesi-v1`, `mgwi-v1`, `mgaw-v1`. Unknown IDs return a small unavailable state.
- Uses existing `t(...)`, `a(...)`, `reviewNote()`, `products`, `data-doc` and delegated `data-scroll` behavior. Section targets are prefixed (`pd-overview`, `pd-specs`, etc.).
- CTA hrefs retain the existing `#contact/<product-id>` and `#contact/<product-id>/demo` convention, keeping model and intent in the route. The UI copy stays focused on the simulated form and the requirement to confirm a demo configuration/owner.
- MESI and MGAW related links map their content keys to the existing `#solution/signals` and `#solution/alerts` routes. MGWI's related link points to the existing `#capabilities` route; no new `system` route is introduced.
- Sidebar enquiry copy is customer-facing: it asks the visitor to share the configuration context and does not describe route implementation.
- `ja` follows existing product-route behavior: caller sets `pageLocale` to English fallback and the mockup's locale notice remains responsible for explaining it.

## Checks and limits

- `node --check .scratch/meiko-iot-mockup/prototype/product-detail-d.js` — passed.
- Browser review is deferred until integration, as requested. No screenshot was created.
- No source assets were copied or modified. Existing mockup imagery still carries the noted model/revision/right risks.
