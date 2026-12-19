# Capabilities D — review report

**Date:** 13/12/2026  
**Preview:** `http://127.0.0.1:8765/?variant=D&lang=vi#capabilities`  
**Scope:** Capabilities D module and its routing integration only. No production site, home/product/solution/contact modules or assets were edited. No backend, network requests, lead storage, real submission, install, commit or deploy.

## Implementation

- Added `prototype/capabilities-d.js` and `prototype/capabilities-d.css`, linked from `index.html`; `app.js` selects the new module only for variant D. A/B/C retain the legacy capabilities view.
- The page introduces Meiko IoT as Meiko Automation’s product ecosystem, a conceptual field → connectivity → platform diagram, and explicit optional cloud deployment and AI-by-use-case layers. It states that signals/alerts need not go through cloud or AI.
- Platform, cloud, AI and end-to-end each have distinct role, inputs, outputs, use context and specific validation questions. Platform distinguishes the functional concept from a confirmed product/demo. Cloud covers deployment location, data/access and operating responsibility. AI covers use case, data, evaluation, limits and human decisions. End-to-end is identified as a proposed coordination process; a blank responsibility matrix asks how Meiko, the customer and third parties divide work.
- Includes anchors, signal/alert solution routes, candidate product profiles where relevant, four practical FAQs, and Contact capability/demo CTAs. Contact route checks returned context `Năng lực: Platform / Cloud / AI / End-to-end`; consultation defaults to `consultation` and demo to `demo`.
- Updated the internal mockup README. Existing Contact form behavior remains simulated and uses no persistence or backend.

## Evidence and wording boundaries

- O05 decision and restrictions: `MEIKO_IOT_MARKETING_FOUNDATION/09_OWNER_APPROVAL_MINUTES.md` (O05 and application conditions). The marketing scope includes all four topics; this does not establish delivery, ownership or a roadmap.
- Audience and use context: `MEIKO_IOT_MARKETING_FOUNDATION/02_AUDIENCE_POSITIONING.md` (factory/IT-OT questions, data boundaries and system requirements). Value statements are conditional use contexts, not measured outcomes.
- Product and solution cross-links: `MEIKO_IOT_MARKETING_FOUNDATION/04_PRODUCT_SOLUTION_CATALOG.md` (candidate components and signal/alert use cases). SKU links are explicitly candidate profiles; no compatibility is claimed.
- Page architecture and CTA rules: `MEIKO_IOT_MARKETING_FOUNDATION/05_CONTENT_ARCHITECTURE.md` (O05 capability scope; demo only after conditions, no backend implied).
- Claim structure and required questions: `MEIKO_IOT_MARKETING_FOUNDATION/03_MESSAGING_FRAMEWORK.md` (capability verification section). The page labels its roles/flows as proposed discussion content and keeps validation questions concise.
- Platform evidence boundary: `MEIKO_IOT_MARKETING_FOUNDATION/07_EVIDENCE_APPROVAL_REGISTER.md` (Web-IoT/cloud/mobile/AI and capability rows). No verified platform inventory, release, demo, ownership, security or deployment evidence was inferred.
- Cloud and deployment statements are framed as questions/options, including on-premise/hybrid as topics to discuss only. No cloud provider, partnership or mandatory-cloud claim appears.
- AI statements do not name a model, accuracy, predictive maintenance, OEE, ROI or shipped AI function. The existing AI illustration is not used as evidence of solution AI.
- The end-to-end sequence is a proposed workflow, not a service history or claim that Meiko performs every stage. Responsibility cells remain blank.
- Contact context/intent expectations were taken from `review/contact-d-report.md`; no Contact implementation was changed.
- Design/layout is a prototype proposal; copy is VI/EN draft, not approved production copy.

## Browser checks

- `node --check prototype/app.js` and `node --check prototype/capabilities-d.js`: pass.
- Orca embedded browser, loopback preview: VI/EN capabilities render with one H1. JA capabilities keeps the existing English fallback and Japanese/English draft banner.
- Responsive DOM checks: 390, 768 and 1440 CSS px had matching document/client widths and one H1. At 320px an initial check found a 6px header overflow and a too-narrow connectivity node; scoped CSS now fits the header to 320px and stacks all three diagram nodes (260px each). Recheck: `innerWidth`, `clientWidth` and `scrollWidth` are all 320px. Mobile architecture is stacked vertically so each node label remains legible.
- Anchor navigation initially exposed a hash-router collision. `app.js` now treats `#cap-*` as capabilities anchors and preserves the page; clicked the Cloud anchor and confirmed the heading remains below the sticky header (section top 206px, header bottom 87px). FAQ disclosure opened successfully.
- Contact capability and demo routes were checked in-browser for their selected context and intent. Candidate MESI route was also checked. Console returned no entries during the recorded route smoke; logo request returned HTTP 200.
- This is a prototype smoke check, not a full regression of every previously reviewed route, an accessibility audit, physical-device review or cross-browser test. Orca screenshot capture timed out transiently at narrow sizes, then succeeded after reload; final mobile captures were obtained.

## Follow-up corrections — diagram and hash routing

- Repositioned the desktop/tablet Cloud, AI and Operator boxes into disjoint columns and moved their row down slightly. Orca `getBoundingClientRect()` checks found no intersections among all six diagram boxes (field, connectivity, platform, cloud, AI, operator) at 768 or 1440px. At 768px the closest row gap is 7px; at 1440px the option boxes have clear horizontal gaps.
- Mobile shows both flow arrows, each in a 20×20px box rotated to point down. The 390px geometry check confirmed arrows lie between the 78px field/connectivity/platform cards; cloud, optional AI and operator boxes are also disjoint. The screenshot shows the full sequence and clear arrows.
- Anchor clicks now add a history entry with `pushState`; router resolution maps a `#cap-*` fragment to the capabilities page. On hashchange from another route, the handler renders the page if the anchor is not present. Render defers scrolling to a capabilities anchor for two animation frames, preventing browser reload restoration from overriding it, and skips the global scroll-to-top in that case.
- Verified in Orca: direct URL and reload at `#cap-cloud`; Cloud nav click; EN locale change at the anchor; clicking Contact then browser Back to `#cap-cloud`; and changing hash to `#cap-cloud` from the MESI route. Each ended on the capabilities page with one H1 and Cloud below the sticky header (top 206px, header bottom 87px at the tested desktop viewport). Existing `#solution/signals` and `#product/mesi-v1` still render their respective pages.
- Follow-up PNGs: `diagram-desktop-1440x1000.png`, `diagram-tablet-768x900.png` and `diagram-mobile-390x844.png`; verified actual PNG dimensions and inspected each image.
- Reload/restoration is also re-anchored after resize while a `#cap-*` section is active, including responsive header changes.

## Screenshots

Actual Orca browser PNGs are in `review/capabilities-d-screenshots/`:

| File | Pixels | Content |
|---|---:|---|
| `desktop-hero-diagram-1440x1000.png` | 1440×1000 | Hero and top of conceptual architecture |
| `desktop-platform-1440x1000.png` | 1440×1000 | Platform/Cloud sections with sticky header |
| `desktop-full-1440.png` | 1440×5164 | Full page including all capability sections, responsibility questions, FAQ and CTA |
| `mobile-hero-diagram-390x844.png` | 390×844 | Mobile hero and start of architecture section |
| `mobile-architecture-390x844.png` | 390×844 | Mobile conceptual architecture |
| `mobile-platform-390x844.png` | 390×844 | Mobile Platform section |
| `mobile-hero-diagram-320x800.png` | 320×800 | Narrow mobile hero/architecture at the extra viewport used to resolve overflow |
| `diagram-desktop-1440x1000.png` | 1440×1000 | Corrected architecture: all six boxes separated |
| `diagram-tablet-768x900.png` | 768×900 | Corrected tablet geometry; no box intersections |
| `diagram-mobile-390x844.png` | 390×844 | Corrected vertical flow and both downward arrows |

## Limitations

Specific function, ownership, delivery capability, cloud responsibility, AI use case/evaluation and project role assignment remain unconfirmed per Foundation. No new evidence or approval was created by the prototype. Japanese translation remains intentionally partial/fallback. Demo availability and actual form intake are not configured.

## SHA-256

Values below are generated from the files after implementation and screenshot capture.

| File | SHA-256 |
|---|---|
| `prototype/capabilities-d.js` | `b502291171b08222e16b602040fc919606c5ce874dc4f8cf2c3d7501f4c943b8` |
| `prototype/capabilities-d.css` | `25ddea6f7dc15b701709d5a80abf7c39d3817db2317ec507328b94047da5e470` |
| `prototype/app.js` | `25aa8b3041bfcfc373956af1973e5cc3bb8963e667f5dd854ef8fc8c96175406` |
| `prototype/index.html` | `613d2408dd81a36db07113b084228811c194e74e1583015e40056341c651a07b` |
| `review/capabilities-d-screenshots/desktop-full-1440.png` | `ed9ed074d153133e99b1f02397f19411df7d4814f13928dedb177eac92922df8` |
| `review/capabilities-d-screenshots/desktop-hero-diagram-1440x1000.png` | `5536df1457c1abc53cf2c421fec5899e0d3f3201e573df0c0af84671ad367bba` |
| `review/capabilities-d-screenshots/desktop-platform-1440x1000.png` | `a95d86bc0cca0d52daedf7ecb5172f774380ee47bdfbbc4305194ef408968344` |
| `review/capabilities-d-screenshots/mobile-architecture-390x844.png` | `ce9d75b65f7f89c3db09b96c05aa448057b1dae63748a2188086ba46e7b3eaa9` |
| `review/capabilities-d-screenshots/mobile-hero-diagram-320x800.png` | `da35832d5a0eefec7ebae3710d023da3dc5a2998bad8a3375e59a38db7200499` |
| `review/capabilities-d-screenshots/mobile-hero-diagram-390x844.png` | `4c46cd43f0646338934d76de8d99ddafb92b73fe9d3aced2285035e82a05d543` |
| `review/capabilities-d-screenshots/mobile-platform-390x844.png` | `dfa66f0da1a04d5557c04df9c25147e6da27be7a8aede1aaa869e771ecef27c7` |
| `review/capabilities-d-screenshots/diagram-desktop-1440x1000.png` | `565ff1fddf72c33edd1c09e331629de4a487b8642a0e2182a76c289e6ddf5f27` |
| `review/capabilities-d-screenshots/diagram-tablet-768x900.png` | `62f9b442936f2c16a2c2edc6bee6e3f31968d8f0e7067d522b1709017fd27c8b` |
| `review/capabilities-d-screenshots/diagram-mobile-390x844.png` | `18d1da7a21035ab7cdb74d6c26b875911362b270be8a097bd359e3a063ad4bea` |
