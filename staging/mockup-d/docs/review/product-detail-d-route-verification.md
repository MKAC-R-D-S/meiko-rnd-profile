# Product Detail D route verification

Internal mockup route smoke check after repairing product-to-solution links. Browser: Orca embedded browser, isolated tab `a15eae37-7b5a-42f1-b9b0-47212e2df08d`, local mockup at `127.0.0.1:8765`. No screenshot was needed for these route checks.

## Changes checked

- MESI-V1 and MGAW-V1 `data.related[0]` values now map to `#solution/signals` and `#solution/alerts`.
- MGWI-V1 links directly to existing `#capabilities`.
- Sidebar enquiry text now asks customers to share the configuration context; no implementation detail appears in the UI.
- Updated module syntax: `node --check .scratch/meiko-iot-mockup/prototype/product-detail-d.js` passed.

## Browser actions and results

| Start / locale | Real click | Result |
|---|---|---|
| `#product/mesi-v1`, VI | “Xem hướng giải pháp” | `#solution/signals`, VI route rendered |
| `#solution/signals`, VI | “Trao đổi bài toán này” | `#contact/solution-signals`; context option showed “Bài toán: theo dõi tín hiệu” |
| `#product/mgaw-v1`, VI | “Xem hướng giải pháp” | `#solution/alerts`, VI route rendered |
| `#solution/alerts`, VI | “Trao đổi bài toán này” | `#contact/solution-alerts`; context option selected “Bài toán: cảnh báo” |
| `#product/mesi-v1`, EN | “Explore solution” | `#solution/signals`, EN route rendered |
| `#product/mgaw-v1`, EN | “Explore solution” | `#solution/alerts`, EN route rendered |
| `#solution/alerts`, EN | “Discuss this use case” | `#contact/solution-alerts`; context option showed “Use case: notifications” |
| `#product/mgwi-v1`, EN | “Explore capabilities” | `#capabilities`, existing page rendered |

Browser Back from `#contact/solution-alerts` returned to `#solution/alerts`. Browser console had no entries at the end of the check. Form was not submitted; these were navigation/context checks only.

## Module signature

SHA-256 of updated `prototype/product-detail-d.js`:

`adcc0854517f9e86e46e9eec793d3353f8ee8e9ac08de87065ba4400891a3960`

No shared files, screenshots, production files, or release artifacts were changed.
