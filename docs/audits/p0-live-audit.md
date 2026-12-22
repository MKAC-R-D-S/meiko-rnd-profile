# P0 live-site audit remediation — 2026-12-21

**KHÔNG MERGE khi chưa được chủ duyệt: merge = deploy Pages công khai**

Baseline: `origin/main` at `5671288`. Worktree: `p0-live-audit`; branch: `fix/p0-live-audit`. This change is independent of PR #7 / mockup D. No merge, deployment, global dependency installation, or real form submission was performed. One code-fix round; no additional code-fix round was needed. The follow-up Jekyll check installed its bundle only in a temporary directory outside the repository, using Docker.

Sources read: `AUDIT_FREEBUFF_DeepSeek.md`, `MEIKO_IOT_MARKETING_WEBSITE_MASTER_AUDIT.md`, `AUDIT_CODEX.md` in the owner's Meiko-Knowledge project folder. These reports are inputs, not approval to publish product claims. Findings below were checked against the current baseline code. `verified` describes repository/test evidence, `inferred` an interpretation, and `unknown` information requiring the owner. Current production HTTP responses were not retested; the PR does not claim a production fix before merge.

| P0 | Status / evidence | Files changed | Risk / remaining decision |
| --- | --- | --- | --- |
| 1 — MESI Markdown | **verified, fixed and Jekyll-tested**: tracked `products/mesi-v1/docs/mesi-v1.md` had no `_config.yml` exclusion; MESI JSON has no published document link. Exclude the whole docs directory. | `_config.yml` | The Markdown remains byte-for-byte at its original Git path on this branch, now outside the Pages build; no permanent deletion. Pages exclusion does not make this public Git repository or previously cached copies private. Actual Jekyll comparison confirms both raw Markdown and generated HTML are excluded; see below. |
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
- **Jekyll build: PASS** for main and PR #8 using isolated `github-pages` 232 / Jekyll 3.10.0; see the artifact comparison below. The earlier filtered static preview was followed by a real Jekyll build and browser smoke check of its output.
- PASS with one existing finding: parse `href/src/poster/object data` across **14 HTML pages / 517 internal references**, including fragments: **0 missing files or excluded targets**. One pre-existing broken fragment remains outside this P0 scope: `products/mgaw-v1/catalogue/MEIKO-AUTOMATION_MGAW-V1_Catalogue_VI.html` → `../index.html#projects`. Confirmed also present at baseline; no new broken link was introduced.
- PASS in browser on a temporary loopback-only static server: **14 query presets** (11 products + retained generic category + 2 short-name aliases), unknown preset stays general, both homepage short-name tile clicks, **11 catalogue consultation links**, and selection retained during VI/EN/JA changes. No submit was clicked and no form email was sent.
- PASS: view homepage form at 390 px and BiPAP at 390/1440 px; inspect screenshots. Both tested mobile pages have `scrollWidth = innerWidth = 390`. BiPAP loads only its existing shell CSS, has correct `#products` backlink and `?product=BiPAP#contact` CTA. No JS page errors or local resource errors during this runtime suite. PDF embed presence was viewed; PDF rendering in the browser was not validated.
- PASS in filtered preview: MESI and IOTPLC pages return 200 with no broken loaded images; MESI Markdown returns 404 while its source is retained; removed-image sample returns 404; BiPAP shell CSS returns 200. This verifies the filtered preview, not production or an actual Jekyll artifact.
- PASS: removed images have no full-repository reference before deletion, including case-insensitive recheck; existing product source/provenance images and IOTPLC assets remain. Full inventory records baseline SHA-256 hashes, bytes and references.
- Browser screenshots and local verification outputs are under `.scratch/p0-live-audit/`, ignored and not part of the public build. No full visual regression, Safari/Firefox check, real EmailJS delivery, or cache/CDN purge was performed.

## Jekyll / GitHub Pages artifact comparison — PASS

Checked on 2026-12-21 against main `567128827c5ce8366f3a1e3faf8d34a1b92b0902` and PR content `9932bc6f70cb8f3d245a4a61295e7765776d0ded`. The Pages API reports legacy build mode, branch `main`, source path `/`. Both source snapshots were exported with `git archive`; the checkout and `main` were not changed. This follow-up edits only this excluded audit document, so it does not change the verified publish output.

Environment: Docker `ruby:3.3.4-bookworm` on Linux arm64, digest `sha256:d4233f4242ea25346f157709bb8417c615e7478468e2699c8e86a4e1f0156de8`; Ruby 3.3.4, Bundler 2.5.11, `github-pages` 232, Jekyll 3.10.0, Nokogiri 1.16.7. Versions match the [GitHub Pages dependency table](https://pages.github.com/versions/). The bundle, lockfile, configuration overlay, source exports and both output directories are outside the repo in the task's temporary directory. No host/global gems were installed and no credentials were passed into Docker. `Gemfile.lock` SHA-256: `a31591b9622d690591c0c11feba64036a781ad0c66244eeebbdf4a17a77f4386`.

Temporary Gemfile:

```ruby
source "https://rubygems.org"
gem "github-pages", "= 232", group: :jekyll_plugins
gem "nokogiri", "= 1.16.7"
```

Both runs use `JEKYLL_ENV=production`, `PAGES_ENV=production`, `PAGES_REPO_NWO=MKAC-R-D-S/meiko-rnd-profile`, and `JEKYLL_BUILD_REVISION` set to the respective commit. `BUNDLE_GEMFILE=/audit/Gemfile`, `BUNDLE_PATH=/audit/vendor/bundle` and `BUNDLE_APP_CONFIG=/audit/bundle-config` keep dependencies isolated. `/audit/hosting.yml` adds only `url: https://mkac-r-d-s.github.io` and `baseurl: /meiko-rnd-profile`; each source's `_config.yml` remains unchanged. The GitHub Pages hooks were explicitly confirmed active for both sites: `safe: true`, production environment, all 10 default Pages plugins, default Primer theme, Kramdown and Rouge. This checks Pages gem configuration as well as Jekyll file exclusion, rather than plain Jekyll defaults alone.

Inside the Docker environment, the successful build commands were:

```sh
bundle exec jekyll build --source /audit/main-src --destination /audit/main-site --config /audit/main-src/_config.yml,/audit/hosting.yml --trace
bundle exec jekyll build --source /audit/branch-src --destination /audit/branch-site --config /audit/branch-src/_config.yml,/audit/hosting.yml --trace
```

Both commands exited **0**. Every output file was inventoried with byte size and SHA-256, then the manifests were compared:

| Metric | main | PR #8 |
| --- | ---: | ---: |
| Output files | 124 | 103 |
| Uncompressed output bytes | 63,139,166 | 43,624,311 |
| HTML pages | 15 | 14 |
| Internal HTML references checked, including same-origin canonical links and fragments | 532 | 529 |
| Missing file targets | 0 | 0 |
| Broken fragments | 2 | 1 |

The branch removes exactly **21 output files**: the **19 images / 19,498,264 bytes** listed in the inventory, plus `products/mesi-v1/docs/mesi-v1.md` (6,026 bytes) and the Pages-generated `products/mesi-v1/docs/mesi-v1.html` (10,654 bytes). The entire MESI docs output directory is absent. Source Markdown remains byte-for-byte identical in the two source exports. This confirms the actual Pages plugins would publish both Markdown and HTML on main, and the new exclusion blocks both.

There are **0 added files, 0 unexpected missing files, 99 byte-identical retained files, and 4 changed files**: `assets/home.js`, `index.html`, `products/bipap/index.html`, `products/shared/product-shell.js`. Those four match the intentional PR edits. The total uncompressed output reduction is **19,514,855 bytes**, including removed MESI outputs and the net size change of the four edited files; this is not a page-load/bandwidth benchmark. The audit report, inventory, scripts and other excluded docs do not appear in output. IOTPLC remains present as requested.

Full-path, URL-encoded-path, basename and encoded-basename searches, case-insensitively across all textual build output (HTML/CSS/JS/MJS/SVG/JSON/XML/text/Markdown/YAML), find **0 references to any of the 19 removed images**. All 11 product names from the repo have matching rendered form options; the existing generic category and short-name compatibility code are also present. BiPAP HTML, existing shell CSS, PDF catalogue and consultation path are retained; the missing `product-road.css` injection is absent. HTML reference checks find no missing file or new broken fragment. The pre-existing MGAW catalogue → `../index.html#projects` fragment remains; BiPAP's former `../../index.html#projects` fragment is fixed.

The real branch artifact was served temporarily on loopback under `/meiko-rnd-profile/`. Browser checks passed for **all 14 presets** (11 products, generic Sensor IoT, two old short names), with **0 JavaScript page errors and 0 failed local resource requests** during those page loads. BiPAP loads its shell stylesheet, points home to `#products`, and routes consultation to `?product=BiPAP#contact`. Explicit checks return 404 for both excluded MESI document URLs and a removed-image sample. No form was submitted.

Warnings and limits: final builds have no fatal/build errors. The default metadata plugin warns that no GitHub API authentication was supplied, and Faraday prints an optional retry-middleware notice; neither stops a build. An initial harness invocation used unsupported Jekyll 3 `--url` and was corrected to the external config overlay; a Git-revision lookup diagnostic from archived snapshots was removed by supplying `JEKYLL_BUILD_REVISION`. Neither required website changes. The environment uses the Pages gem/version set and production configuration, but is not a hosted GitHub Pages runner or a deployment; authenticated GitHub metadata fields and production/CDN behavior were not validated. Local manifests, final logs, effective configs, lockfile and comparison script are saved under `.scratch/p0-live-audit/jekyll/` (ignored); the dependency bundle and source/output snapshots remain in the temporary directory outside the repo.

## Questions for the owner (blocking merge approval)

1. Is IOTPLC-A02 approved for public publication? If internal, approve removal from Pages, catalogue, sitemap, related links and public image assets as a separate explicit decision; this PR leaves them available.
2. Supply the approved Company Profile March 2026 source (or another approved record), scope and publication permission for 2019 founded / 170 company-wide employees / 14 EMS SMT lines. Proposal: retain numbers until reviewed as requested; if evidence cannot be supplied, approve hiding the entire facts block rather than substituting invented numbers.
3. Review the inventory's retained source/provenance-only assets before any further removal. Confirm whether the legacy MGAW catalogue and its referenced generated imagery remain approved for publication.
4. Review the proposed changes and the completed local Pages/Jekyll artifact comparison before authorizing merge. The technical build check has passed; publication/content approval is still required. Merge is the public deployment gate.
