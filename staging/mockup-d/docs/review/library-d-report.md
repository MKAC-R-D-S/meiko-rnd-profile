# Thư viện kỹ thuật D — báo cáo triển khai

**Ngày cập nhật:** 14/12/2026  
**Preview:** `http://127.0.0.1:8765/?variant=D&lang=vi#library`  
**Phạm vi:** prototype nội bộ. Không mở/đọc/copy file tài liệu nguồn, không tải xuống, không backend hoặc form thật.

## Nội dung và dữ liệu

Đã thêm `prototype/library-d.js` và `prototype/library-d.css` (namespace `tl-`), tích hợp vào `index.html` và `app.js`. Library D có tìm kiếm nổi bật, ba bộ lọc kết hợp AND, số kết quả, chip xóa filter, reset, empty state/support, ba record, đường về sản phẩm, dialog metadata theo từng record, cùng đường yêu cầu tài liệu vào Contact D. VI/EN là copy nháp; JA dùng fallback tiếng Anh kèm banner. State tìm kiếm/lọc được giữ trong biến bộ nhớ khi đổi locale, không ghi browser storage.

| Record | Provenance đã đối chiếu | Metadata hiển thị | Trạng thái |
|---|---|---|---|
| MESI-V1 — Ghi chú sản phẩm (Markdown nội bộ) | Foundation 07 P01/E11; `_data/products/mesi-v1.json` và `products/mesi-v1/docs/mesi-v1.md` được inventory trỏ tới. Foundation xác nhận Markdown chưa có revision phát hành và không được public tự động. | Loại ghi chú nội bộ; revision/ngôn ngữ chưa xác nhận. | Nguồn nội bộ |
| MGWI-V1 — Thông số kỹ thuật | Foundation 07 P03/E05; `_data/products/mgwi-v1.json` dẫn Technical_Spec, nhưng register xác nhận hồ sơ PDF không có trong nguồn kiểm kê. Chỉ dùng thông tin inventory, không mở file hoặc URL tài liệu. | Loại thông số kỹ thuật; revision/ngôn ngữ chưa xác nhận. | Thiếu hồ sơ |
| MGAW-V1 — Catalogue sản phẩm | Foundation 07 P04/E12; `_data/products/mgaw-v1.json`; inventory ghi catalogue VI v1.0/2025 có nguồn, nhưng chưa duyệt phát hành; mâu thuẫn BOM/model cần giải quyết. Nguồn PDF không được mở trong task này. | Loại catalogue; revision v1.0 / 2025; VI. | Chờ duyệt phát hành |

Foundation 04/05 giới hạn library vào hồ sơ đúng revision và yêu cầu chỉ tải tài liệu sau public approval; Owner minutes 09 O07/O08 giữ VI/EN draft, JA chọn lọc, và intake có điều kiện. Locale của UI không được dùng để suy ra ngôn ngữ tài liệu. Không có file downloadable hoặc giả lập PDF page.

## Hành vi đã kiểm tra

- Orca browser tab riêng, viewport 1440×900, 768×1024, 390×844 và 320×780: mỗi trang có một H1. Document/viewport width bằng nhau tại 320, 390 và 768 px. Hero/cards/tools cùng lề 20px tại 320px, 21px tại 390px và 52px tại 768px; controls không tràn. Ở 320px brand header co riêng trong library để tránh overflow.
- Search `mesi v1` khớp MESI-V1; normalization bỏ dấu và tương đương dấu gạch/khoảng trắng. Search `nomatch xyz` cho 0 kết quả, giữ focus ở input và hiển thị thao tác sửa/reset. Không có rerender trang khi gõ.
- Thực hiện tổ hợp filter sản phẩm/loại/ngôn ngữ và reset thông qua UI; state cập nhật danh sách và count. Count bắt đầu là 3, không duplicate record.
- Dialog MESI và MGWI hiển thị đúng record, type, revision, language và trạng thái; nút Đóng dùng secondary styling, metadata/description có phân cách rõ; Escape đóng dialog và focus về đúng trigger. Không tạo trang PDF giả.
- Click “Yêu cầu tài liệu” giữ đúng model/support. Summary dùng title localized theo VI/EN; JA dùng display title EN theo fallback. Ngôn ngữ tài liệu là trường riêng lấy trực tiếp từ record: MESI/MGWI “Chưa xác nhận”, MGAW “VI”. Title là nhãn hiển thị đã dịch, không được mô tả như source title. Kiểm tra đủ 3 record × 3 locale; model, context và intent đúng ở cả 9 trường hợp. Submit mô phỏng rồi “Bắt đầu yêu cầu mới” reset trường nhập nhưng giữ MGWI document summary, context và support intent. Đổi context sang MESI xóa document notice/state; locale change không gán lại hồ sơ sai. Một request mới từ library khôi phục đúng record; nhãn JA là “資料請求：” và “資料の言語”. Route chỉ nhận ID thuộc dataset.
- Filter header gọn hiển thị “Chưa lọc” khi rỗng. Hero không còn nền/viền/position kế thừa từ selector global `header`. VI/EN locale giữ query/filter state và đúng count. Browser network chỉ ghi nhận GET asset/HTML; không fetch/XHR/storage. Smoke route demo giữ context MESI và intent demo; capability anchor `#cap-platform` vẫn tới đúng section với một H1.
- `node --check` đạt cho `library-d.js`, `app.js`, `contact-d.js`. Preview server hiện vẫn chạy.

## Ảnh Orca browser

- `library-d-desktop-1440x900.png` — desktop mặc định.
- `library-d-mobile-390x844.png` — mobile, card kết quả và CTA nhìn thấy.
- `library-d-dialog-mgwi-1440x900.png` — metadata MGWI đúng record.
- `library-d-empty-390x844.png` — mobile empty state có zero count và recovery actions.

## Giới hạn còn lại

Summary Contact hiển thị title theo locale của giao diện và label “Ngôn ngữ tài liệu” theo metadata thật; không suy ra language từ title. Với JA, title tiếng Anh chỉ là display fallback và language vẫn “未確認” cho MESI/MGWI hoặc “VI” cho MGAW. Nguồn public hoặc file tồn tại trong workspace không tự đồng nghĩa Meiko đã duyệt phát hành. Cần Product/R&D/QA xác nhận revision, nội dung và trạng thái; Marketing/Pháp chế duyệt public scope; reviewer xác nhận bản dịch. MGWI cần hồ sơ thay thế được cấp đúng quyền; MGAW cần chốt catalogue/BOM/model. Form Contact vẫn là mô phỏng.

## File evidence

SHA-256 and byte sizes below reflect the final follow-up fixes and screenshots.

| File | Size / dimensions | SHA-256 |
|---|---:|---|
| `prototype/library-d.js` | — | 9665214b964e8f27a098f8b8e701dccc7df5e08ebb37c76ae97989bc561dd737 |
| `prototype/library-d.css` | — | d266daf938789bcfe3444448c03e9e03816ff4b5fc496cf295534f0c9492f3fa |
| `prototype/app.js` | — | 17cc6b3d17bf87059f13eefb9df5cde36464b595cd938c23ca18f795a0f97852 |
| `prototype/contact-d.js` | — | 3a6bbddeda45f6d6240d4fe6333d0d1a1ca3a609a4521c3b75a14fd3620464df |
| `review/library-d-desktop-1440x900.png` | 103,069 bytes; 1440×900 | 6ab45f5e0cc36ee11a2efecceccbc09ca9d0b0a035ebd0da3594dd08f4a04cf1 |
| `review/library-d-mobile-390x844.png` | 59,964 bytes; 390×844 | cba5c32636dd070afab681c70d431915bf739f402dfb31a13a37820cf15d0e4c |
| `review/library-d-dialog-mgwi-1440x900.png` | 139,659 bytes; 1440×900 | 45338847f26f8837724c318363ea2ddbe41bb9473a475ff1c6e27550c71d9cef |
| `review/library-d-empty-390x844.png` | 50,921 bytes; 390×844 | 2a2a37224b391f2e9f145fb112cad481451026345df4cf09f80ad4cccc83a067 |
