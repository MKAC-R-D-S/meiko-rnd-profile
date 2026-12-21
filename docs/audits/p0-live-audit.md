# P0 live-site audit remediation — 2026-12-21

**KHÔNG MERGE khi chưa được chủ duyệt: merge = deploy Pages công khai**

Baseline: `origin/main` at `5671288`. Worktree: `p0-live-audit`; branch: `fix/p0-live-audit`. This change is independent of PR #7 / mockup D. No merge, deployment, dependency installation, or real form submission was performed. One code-fix round; no additional code-fix round was needed.

Sources read: `AUDIT_FREEBUFF_DeepSeek.md`, `MEIKO_IOT_MARKETING_WEBSITE_MASTER_AUDIT.md`, `AUDIT_CODEX.md` in the owner's Meiko-Knowledge project folder. These reports are inputs, not approval to publish product claims. Findings below were checked against the current baseline code. `verified` describes repository/test evidence, `inferred` an interpretation, and `unknown` information requiring the owner. Current production HTTP responses were not retested; the PR does not claim a production fix before merge.

| P0 | Status / evidence | Files changed | Risk / remaining decision |
| --- | --- | --- | --- |
| 1 — MESI Markdown | **verified, fixed in proposed build config**: tracked `products/mesi-v1/docs/mesi-v1.md` had no `_config.yml` exclusion; MESI JSON has no published document link. Exclude the whole docs directory. | `_config.yml` | The Markdown remains byte-for-byte at its original Git path on this branch, now outside the Pages build; no permanent deletion. Pages exclusion does not make this public Git repository or previously cached copies private. Actual Jekyll build NOT TESTED. |
| 2 — IOTPLC public | **verified conflict; publication permission unknown; unchanged**: `.gitignore:49-53` says internal/unreleased but explicitly retains `index.html`; `_data/products/iotplc-a02.json`, catalogue, sitemap and assets expose it. **inferred**: ignore comments alone cannot establish publication approval. | None for publication (the form now correctly accepts its existing CTA). | Owner must confirm whether it is approved for publication. Do not remove it without that answer. |
| 3 — 5/10 presets | **verified, fixed**: baseline options reject `TingBox Pro`, `Tool / JIG ICT & FCT`, `MGLB-V1`, `MGSP-V1`, `IOTPLC-A02`. Options now derive from existing product JSON + legacy BiPAP data; retain `Sensor IoT`. Short names from existing homepage/shared URLs resolve to their canonical repo names. | `scripts/build-home.mjs`, `index.html`, `assets/home.js` | Uses existing names only; no invented specifications. No real email delivery tested. Stable product IDs across the entire website remain a possible later improvement. |
| 4 — BiPAP 404 | **verified, fixed**: the page itself exists; the missing resource is JS-injected `product-road.css`. Remove that injection; existing `product-shell.css` already styles the page. Also fix its stale home `#projects` anchor to `#products`. | `products/shared/product-shell.js`, `products/bipap/index.html`, `docs/website-maintenance.md` | Preserves the existing legacy styling; this does not redesign BiPAP. Browser confirms CSS 200 and no local resource failures on tested pages. |
| 5 — unused images | **verified inventory; audit's 29.3 MB not reproduced**: 87 tracked images total 60,117,059 bytes (86 under products/assets: 59,986,626 bytes). Whole-repository reference search leaves **19 files / 19,498,264 bytes (19.50 MB / 18.60 MiB)** with no reference. Remove only those with `git rm`. Other files have HTML, JS, JSON, build-source or provenance references and remain. | 19 images below; `docs/audits/p0-live-image-inventory.tsv` | These bytes describe files removed from publish inventory, not a measured page-load or bandwidth improvement. Exact baseline hashes and keep/remove decisions are in the inventory; Git history retains removed content. |
| 6 — 2019/170/14 | **verified locations; factual accuracy unknown; unchanged**: `scripts/build-home.mjs:42` renders the values; generated `index.html:18` displays them. `assets/home-copy.mjs:35-36` defines their meanings/translations and names Company Profile March 2026. No Company Profile evidence file is tracked; `research/` is ignored. | None | Ask for the approved source, scope, revision/date and permission; do not silently replace figures. |

## Image removal evidence

Inventory was captured before editing code or adding this report. For every tracked image (including company brand assets), search all repository files with `rg --files-with-matches --hidden --no-ignore --fixed-strings`, excluding Git internals and local `.scratch/` verification outputs, using full path, URL-encoded full path, basename and URL-encoded basename. Ignore a file's own self-reference. This includes HTML/JSON, CSS/JS/module imports, generators, service worker and provenance docs. Inspect image-loading code: builders use explicit data paths, not directory globbing. For the 19 candidates, repeat full-path/basename searches case-insensitively before removal; all return no references. The new inventory/report naturally mentions removed names and is excluded from Pages through the existing `docs` exclusion.

The following files were removed only from the current tree. Recover any file from baseline `5671288` with `git restore --source=5671288 -- <path>`; no history rewrite was done.

| Removed file | Bytes |
| --- | ---: |
| `products/bipap/images/BiPAP_Full.png` | 2,398,207 |
| `products/mesi-v1/images/MESI-V1.webp` | 185,168 |
| `products/mesi-v1/images/MESI-V1_setup_factory.JPG` | 801,356 |
| `products/mesi-v1/images/Max_a_Use_my_actual_PCB_im.png` | 1,961,465 |
| `products/mesi-v1/images/Realistic_industrial_installation_scene_mesi-v1.png` | 1,187,939 |
| `products/mesi-v1/images/Smart_Factory_visualization.jpeg` | 485,507 |
| `products/mesi-v1/images/premium_industrial_product_hero_mesi-v1.jpeg` | 1,328,480 |
| `products/mesi-v1/images/realistic_industrial_installation_scene_mesi-v1_alt.png` | 2,285,407 |
| `products/mgaw-v1/mgsp-v1/images/Render_Black_Product_Images_MGSP-V1.png` | 1,429,307 |
| `products/mgwi-v1/images/Industrial_IoT_gateway.jpeg` | 266,337 |
| `products/mgwi-v1/images/Render_LightGrey_Product_Images_MGWI-V1.png` | 287,837 |
| `products/mtsi-v1/images/MTSI-V1_3D_1.jpg` | 63,583 |
| `products/mtsi-v1/images/MTSI-V1_3D_2.jpg` | 43,253 |
| `products/mtsi-v1/images/MTSI-V1_SanPham_IoT_Camera.jpg` | 373,584 |
| `products/mtsi-v1/images/MTSI-V1_SanPham_IoT_Camera_1.jpg` | 282,861 |
| `products/tingbox/images/Bo_Tingbox_Loa_Thanh_Toan_MeikoAutomation.jpeg` | 3,804,193 |
| `products/tingbox/images/Bo_Tingbox_Loa_Thanh_Toan_MeikoAutomation_2.JPG` | 1,554,436 |
| `products/tingbox/images/Bo_Tingbox_Loa_Thanh_Toan_MeikoAutomation_2.webp` | 379,672 |
| `products/tingbox/images/tingboxpro_2.webp` | 379,672 |

## Referenced assets kept conservatively

The complete inventory lists every retained asset and its references. In particular, keep source/provenance-only assets below: their current page use is uncertain, but deleting them could break source lineage, legacy code or rebuild work. Also keep `products/mgaw-v1/images/Industrial_IoT*.png`: the legacy public catalogue references them. Keep nested MGLB/MGSP source images referenced by `_data/products/*.json`; the blanket audit assertion that these folders have no references is no longer supported by current code. The original 29.3 MB removal target is therefore not accepted as a safe deletion list.

| Retained file requiring care | Source/provenance references |
| --- | --- |
| `assets/Logo_Meiko.png` | `docs/homepage-image-provenance.md` |
| `assets/home/bipap.jpg` | `docs/homepage-image-provenance.md` |
| `assets/home/mesi-v1.jpg` | `docs/homepage-image-provenance.md` |
| `assets/home/pcb-mgwi-v1.jpg` | `docs/homepage-image-provenance.md` |
| `assets/home/tingbox-studio.jpg` | `docs/homepage-image-provenance.md` |
| `assets/home/tingbox.jpg` | `docs/homepage-image-provenance.md` |
| `products/bipap/images/BiPAP_01.webp` | `scripts/build-site.mjs` |
| `products/mesi-v1/images/MESI-V1_Studio.png` | `_data/products/mesi-v1.json`, `assets/site-copy.mjs` |
| `products/mesi-v1/images/MESI-V1_setup_factory_1.JPG` | `_data/products/mesi-v1.json` |
| `products/mesi-v1/images/mesi-v1.jpg` | `docs/homepage-image-provenance.md` |
| `products/mesi-v1/images/mesi-v1_1.png` | `_data/products/mesi-v1.json` |
| `products/mgaw-v1/mglb-v1/images/Product_Images_MGLB-V1.png` | `_data/products/mgaw-v1.json`, `_data/products/mglb-v1.json` |
| `products/mgaw-v1/mglb-v1/images/Render_MGLB-V1.jpeg` | `_data/products/mglb-v1.json` |
| `products/mgaw-v1/mgsp-v1/images/Product_Images_MGSP-V1.png` | `_data/products/mgaw-v1.json`, `_data/products/mgsp-v1.json` |
| `products/mgaw-v1/mgsp-v1/images/Render_LightGrey_Product_Images_MGSP-V1.png` | `_data/products/mgsp-v1.json` |
| `products/mgwi-v1/images/MGWI-V1_1.png` | `_data/products/mgwi-v1.json` |
| `products/mgwi-v1/images/MGWI-V1_2.png` | `_data/products/mgwi-v1.json` |
| `products/mgwi-v1/images/MGWI-V1_3.png` | `_data/products/mgwi-v1.json` |
| `products/mgwi-v1/images/MGWI-V1_PCBA.png` | `_data/products/mgwi-v1.json`, `docs/homepage-image-provenance.md` |
| `products/mgwi-v1/images/Setup_in_factory.jpg` | `_data/products/mgwi-v1.json`, `docs/homepage-image-provenance.md` |
| `products/tingbox/images/tingboxpro_1.jpg` | `_data/products/tingbox.json` |
| `products/tingbox/images/tingboxpro_1.webp` | `scripts/build-site.mjs` |
| `products/tingbox/images/tingboxpro_2.JPG` | `_data/products/tingbox.json`, `docs/homepage-image-provenance.md` |
| `products/tool-jig/images/tool_jig.jpg` | `_data/products/tool-jig.json`, `docs/homepage-image-provenance.md` |
| `products/tool-jig/images/tool_jig.webp` | `docs/homepage-image-provenance.md`, `scripts/build-site.mjs` |

## Verification and limits

- PASS: `node scripts/build-home.mjs`; homepage diff changes only form options. `node scripts/build-products.mjs` validates all referenced product images/documents and produces no additional changes to generated product pages/catalogue/sitemap.
- **Jekyll build: NOT TESTED**. No Jekyll executable or installed Jekyll gem was available. No dependencies were installed. Static preview uses a filtered copy of tracked public files, honoring explicit `_config.yml` excludes and default hidden/underscore paths; it is not proof of Jekyll's build behavior.
- PASS with one existing finding: parse `href/src/poster/object data` across **14 HTML pages / 517 internal references**, including fragments: **0 missing files or excluded targets**. One pre-existing broken fragment remains outside this P0 scope: `products/mgaw-v1/catalogue/MEIKO-AUTOMATION_MGAW-V1_Catalogue_VI.html` → `../index.html#projects`. Confirmed also present at baseline; no new broken link was introduced.
- PASS in browser on a temporary loopback-only static server: **14 query presets** (11 products + retained generic category + 2 short-name aliases), unknown preset stays general, both homepage short-name tile clicks, **11 catalogue consultation links**, and selection retained during VI/EN/JA changes. No submit was clicked and no form email was sent.
- PASS: view homepage form at 390 px and BiPAP at 390/1440 px; inspect screenshots. Both tested mobile pages have `scrollWidth = innerWidth = 390`. BiPAP loads only its existing shell CSS, has correct `#products` backlink and `?product=BiPAP#contact` CTA. No JS page errors or local resource errors during this runtime suite. PDF embed presence was viewed; PDF rendering in the browser was not validated.
- PASS in filtered preview: MESI and IOTPLC pages return 200 with no broken loaded images; MESI Markdown returns 404 while its source is retained; removed-image sample returns 404; BiPAP shell CSS returns 200. This verifies the filtered preview, not production or an actual Jekyll artifact.
- PASS: removed images have no full-repository reference before deletion, including case-insensitive recheck; existing product source/provenance images and IOTPLC assets remain. Full inventory records baseline SHA-256 hashes, bytes and references.
- Browser screenshots and local verification outputs are under `.scratch/p0-live-audit/`, ignored and not part of the public build. No full visual regression, Safari/Firefox check, real EmailJS delivery, or cache/CDN purge was performed.

## Questions for the owner (blocking merge approval)

1. Is IOTPLC-A02 approved for public publication? If internal, approve removal from Pages, catalogue, sitemap, related links and public image assets as a separate explicit decision; this PR leaves them available.
2. Supply the approved Company Profile March 2026 source (or another approved record), scope and publication permission for 2019 founded / 170 company-wide employees / 14 EMS SMT lines. Proposal: retain numbers until reviewed as requested; if evidence cannot be supplied, approve hiding the entire facts block rather than substituting invented numbers.
3. Review the inventory's retained source/provenance-only assets before any further removal. Confirm whether the legacy MGAW catalogue and its referenced generated imagery remain approved for publication.
4. Review the proposed changes and arrange an actual Jekyll/Pages artifact check before authorizing merge. Merge is the public deployment gate.
