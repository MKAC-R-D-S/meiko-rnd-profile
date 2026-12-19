# Meiko IoT — Mockup nội bộ

## Cập nhật: hướng D đã được Owner chọn

Owner xác nhận “Đồng ý theo khuyến nghị D”. [Mở mockup D](http://127.0.0.1:8765/?variant=D&lang=vi). D là mặc định khi URL không có variant; A/B/C giữ để đối chiếu. Các đề xuất chọn C bên dưới là lịch sử, đã được thay thế.

D dẫn từ hệ sinh thái → bài toán nhà máy → năng lực → sản phẩm → ứng dụng → tài liệu/tư vấn. Hero ghép thiết bị nguồn với dashboard HTML/CSS minh họa, không số liệu vận hành thật. Học cách kể chuyện từ Vinergy và phân lớp kiến thức từ Advantech; không sao chép tài sản hoặc nhận diện hai website. Nguồn tham khảo: https://vinergy.vn/ và https://www.advantech.com/en.

Kiểm tra bổ sung D: syntax app.js/home-d.js đạt; DOM VI/EN/JA tại 390 px không tràn ngang, một H1 và không ảnh lỗi; 1440 px không tràn ngang; ngữ cảnh demo giữ `mesi-v1`/`demo`. Đã xem ảnh giao diện D ở chiều rộng browser thực tế; chưa kiểm tra thiết bị thật hoặc audit accessibility đầy đủ. Không thay form/backend, không commit/deploy.

Ngày review: 12/12/2026. Owner đã cho phép bắt đầu Mockup theo Foundation và O01–O08. Đây là prototype để chọn hướng giao diện, chưa phải website production hoặc nội dung được phép công bố.

## Mở bản tương tác

Từ thư mục gốc dự án:

```sh
python3 .scratch/meiko-iot-mockup/serve.py
```

Server chỉ lắng nghe loopback; chỉ phục vụ thư mục `prototype/`, không phục vụ Foundation hoặc kho tài liệu.

- [A — Sản phẩm & kỹ thuật](http://127.0.0.1:8765/?variant=A&lang=vi): ảnh thiết bị và đường vào hồ sơ sản phẩm dẫn dắt.
- [B — Hệ sinh thái end-to-end](http://127.0.0.1:8765/?variant=B&lang=vi): bốn lớp thiết bị, kết nối, platform/cloud, AI dẫn dắt.
- [C — Bài toán nhà máy](http://127.0.0.1:8765/?variant=C&lang=vi): chọn vấn đề, sau đó khám phá giải pháp và thiết bị.
- [D — Hệ sinh thái & sản phẩm](http://127.0.0.1:8765/?variant=D&lang=vi): hướng đã được Owner chọn; trang chủ và chi tiết dùng module D.

### Năm trang chi tiết hướng D

- [MESI-V1](http://127.0.0.1:8765/?variant=D&lang=vi#product/mesi-v1)
- [MGWI-V1](http://127.0.0.1:8765/?variant=D&lang=vi#product/mgwi-v1)
- [MGAW-V1](http://127.0.0.1:8765/?variant=D&lang=vi#product/mgaw-v1)
- [Theo dõi tín hiệu](http://127.0.0.1:8765/?variant=D&lang=vi#solution/signals)
- [Cảnh báo tại hiện trường](http://127.0.0.1:8765/?variant=D&lang=vi#solution/alerts)

### Danh mục D

- [Danh mục sản phẩm — D](http://127.0.0.1:8765/?variant=D&lang=vi#products): tìm kiếm và lọc ba sản phẩm ứng viên.
- [Danh mục giải pháp — D](http://127.0.0.1:8765/?variant=D&lang=vi#solutions): hai bài toán tín hiệu và cảnh báo cùng cấu phần ứng viên.

Dùng thanh nổi hoặc phím ← → để đổi hướng. Các trang bên trong dùng cùng hệ thống component để so sánh cách dẫn khách ở Homepage. Không đổi hướng khi đang nhập liệu.

## Phạm vi tương tác

Homepage; Product Listing có tìm kiếm/lọc; ba trang ứng viên MESI/MGWI/MGAW; Solution Listing và hai Solution Detail; Capabilities có platform/cloud/AI/end-to-end; Applications; Technical Library có bộ lọc và hộp xem tài liệu mô phỏng; Company; Contact/Support và demo giữ ngữ cảnh sản phẩm.

Form kiểm tra trường bắt buộc và định dạng email, hiển thị kết quả mô phỏng; không gửi mail, không gọi API, không lưu dữ liệu. Tài liệu là UI mẫu, không phải datasheet tải xuống. Không có backend, authentication, analytics hoặc tracking.

VI/EN là bản copy nháp. JA chỉ minh họa chọn lọc, có phần fallback EN và thông báo rõ; chưa đáp ứng toàn bộ phạm vi JA dự kiến. Reviewer ngôn ngữ phải duyệt trước production.

## Cơ sở và giới hạn

- Foundation `00`–`09`, đặc biệt biên bản O01–O08 v0.3, là nguồn quyết định.
- Giữ logo Meiko Automation nguyên bản; Meiko IoT là tên hệ sinh thái.
- Ba SKU chỉ là ứng viên nội bộ; vòng đời, claim và quyền xuất bản chưa được tự phê duyệt.
- Phần năng lực thể hiện phạm vi nội dung theo O05; không xác nhận đã bàn giao platform/cloud/AI/end-to-end.
- Màu xanh/neutral, typography hệ thống và bố cục là đề xuất thiết kế, chưa phải brand guideline chính thức.
- Dùng HTML/CSS/JS thuần để thử UX nhanh, không thay quyết định Astro + React cho production. Khi duyệt thiết kế, chuyển component sang Astro/React; không mang nguyên SPA hash routing này làm cấu trúc SEO production.
- Header noindex, CSP chặn kết nối/form và server loopback giảm nguy cơ xuất bản nhầm; không coi đây là bảo vệ truy cập nếu ai đó tự sao chép lên hosting. Không deploy thư mục này.

## Nguồn tài sản

Các file được sao chép nguyên bản phục vụ nội bộ; việc tồn tại trong repo không chứng minh quyền công bố.

| File prototype | Nguồn trong workspace | Loại / lưu ý |
|---|---|---|
| assets/logo.png | company/brand/MEIKO_AUTOMATION_LOGO.png | Logo hiện hữu; không chỉnh sửa |
| assets/mesi-cad.jpg | assets/products/mesi-v1-cad.jpg | CAD; cần duyệt nhận diện model/revision |
| assets/gateway-board.jpg | assets/home/pcb-board.jpg | PCB render minh họa; không bằng chứng thiết bị nghiệm thu |
| assets/mgaw-kit.jpg | assets/products/mgaw-v1-kits.jpg | Hình kit từ nguồn cũ; nhận diện kit cần xác nhận |
| assets/ai-alert.jpg | assets/products/ai-mgaw-v1-alert.jpg | Minh họa AI có nhãn, không phải triển khai thực tế |

## Kết quả kiểm tra tích hợp D

- `node --check` đạt cho `app.js`, `product-detail-d.js` và `solution-detail-d.js`.
- Browser smoke trên cả 5 detail ở VI/EN và JA fallback, viewport thực tế 390×844 và 1440×900: mỗi trang có một H1, không tràn ngang, không ảnh lỗi sau khi ảnh tải xong. Trang solution và form cũng được thử ở tiếng Nhật; nội dung trang fallback sang EN theo thiết kế.
- Kiểm tra route ID không hợp lệ, giữ lại detail cũ khi variant A, chuyển variant, solution FAQ/section anchor, hộp preview tài liệu và CTA context/demo. Submit chỉ hiển thị kết quả mô phỏng trong trang; không gọi API, không lưu dữ liệu.
- Đã đóng lỗi sidebar MESI-V1/MGAW-V1: liên kết tới `#solution/signals` / `#solution/alerts`. Worker đã click thật trong VI/EN, xác nhận context form và browser Back. Xem [kiểm tra sau sửa](review/product-detail-d-route-verification.md); kết quả này thay trạng thái lỗi mở trong report tích hợp trước đó.
- Ảnh browser Orca: [MESI mobile 390×844](review/detail-d-mesi-mobile-390x844.png), [Signals mobile 390×844](review/detail-d-signals-mobile-390x844.png). Screenshot được chụp ở viewport mobile đã đặt và xác nhận; ảnh có switcher cố định của mockup ở cạnh dưới.
- Báo cáo chi tiết, hash file và các giới hạn còn lại: [detail-d-integration-report.md](review/detail-d-integration-report.md).
- Không commit, deploy, sửa source website cũ hoặc duyệt claim/evidence. Đây là smoke test prototype; chưa audit WCAG đầy đủ, Core Web Vitals, thiết bị thật hay mọi browser.

## Feedback header, liên hệ và footer — 13/12/2026

- Hướng D tiếp tục là hướng Owner đã chọn. CTA `Liên hệ` có kiểu riêng cho header, không dùng selector phụ thuộc vị trí; header sticky chỉ ghim phần điều hướng, banner nội bộ cuộn đi. Menu mobile giới hạn chiều cao theo viewport, có cuộn nội bộ, đóng sau khi chọn liên kết hoặc nhấn Escape. Offset anchor lấy từ chiều cao header đang render.
- Footer dùng logo hiện hữu, mô tả Meiko IoT là hệ sinh thái sản phẩm của Meiko Automation theo Foundation, tên công ty tiếng Việt và thông tin liên hệ tham khảo từ homepage công ty. Email nhà máy được tách nhãn Nhà máy / ODM-OEM; không coi đó là đầu mối IoT/demo.
- Nguồn website và bảng đối chiếu, giới hạn, kiểm tra VI/EN/JA ở 390/768/1440 px, ảnh browser và SHA-256: [report header/footer](review/header-footer-feedback-report.md).
- Ảnh nghiệm thu: [header mobile](review/header-scrolled-mobile-390x844.png), [header desktop](review/header-scrolled-desktop-1440x900.png), [footer mobile — brand/address](review/footer-mobile-390x844.png), [footer mobile — contact](review/footer-contact-mobile-390x844.png), [footer desktop](review/footer-desktop-1440x900.png). Kích thước file PNG được ghi trong report; ảnh mobile cho thấy switcher cố định thuộc mockup.

## Contact D — thông tin công ty và form tư vấn — 13/12/2026

- Trang Contact D có kênh kinh doanh/hotline, nhà máy ODM-OEM riêng, website công ty, tên pháp nhân và địa chỉ tiếng Việt; phần sau khi gửi mô tả quy trình chưa cấu hình, không hứa SLA. Dữ liệu tham khảo và giới hạn công bố ở [contact-d-report.md](review/contact-d-report.md).
- Form có intent tư vấn/báo giá, demo, hỗ trợ; context chung, ba SKU ứng viên, hai giải pháp và năng lực. Draft giữ trong bộ nhớ khi đổi VI/EN/JA; submit chỉ mô phỏng; không gửi hoặc lưu dữ liệu.
- Ảnh browser Orca: [Contact desktop 1440×900](review/contact-d-desktop-1440x900.png), [Contact mobile 390×844](review/contact-d-mobile-390x844.png), [cuối form và success mobile](review/contact-d-mobile-form-success-390x844.png), [kênh liên hệ và công ty mobile](review/contact-d-mobile-contact-channels-390x844.png). Trên mobile, form xuất hiện ngay sau đoạn giới thiệu ngắn; thông tin công ty và các kênh được xếp sau form, với gutter ngang nhất quán.
- Kiểm tra: syntax JS đạt; 390/768/1440 px không tràn ngang, một H1 và sticky header; route context, validation native, mô phỏng, sửa sau success, reset, đổi locale giữ nội dung và không có fetch/XHR/storage đã được thử trong browser Orca. Không kích hoạt liên kết tel/mailto.
- Tiếp nhận form/demo chưa được cấu hình, đầu mối và reviewer bản dịch cần xác nhận trước production. Xem [báo cáo Contact D](review/contact-d-report.md) để biết đầy đủ kết quả, nguồn, hash và giới hạn.

## Capabilities D — platform, cloud, AI và end-to-end — 13/12/2026

- Trang năng lực D có sơ đồ khái niệm hiện trường → kết nối → platform, cùng lựa chọn vị trí triển khai cloud, lớp AI tùy use case và người vận hành. Bốn phần nêu riêng vai trò, đầu vào/đầu ra, tình huống sử dụng và nội dung cần Meiko xác nhận; có khối câu hỏi phân công Meiko/khách hàng/bên thứ ba và FAQ.
- Anchor bốn năng lực, solution signals/alerts, hồ sơ SKU ứng viên và CTA Contact giữ context `capabilities`; intent demo đi tới `contact/capabilities/demo`. A/B/C vẫn dùng trang capabilities legacy. Không thêm backend.
- VI/EN là bản nháp; JA capabilities tiếp tục fallback EN với banner. Báo cáo, nguồn claim, giới hạn kiểm tra và ảnh browser: [capabilities-d-report.md](review/capabilities-d-report.md); ảnh PNG trong [capabilities-d-screenshots](review/capabilities-d-screenshots/).

## Quyết định cần sau review

Chọn A/B/C hoặc kết hợp cụ thể; đánh giá đường đi từ vấn đề → giải pháp → thiết bị → tài liệu → tư vấn. Đề xuất C làm điểm vào cho nhóm vận hành theo O02, dùng phần mô tả hệ sinh thái của B và hồ sơ kỹ thuật của A. Chưa chọn thay Owner.

Sau khi Owner chọn hướng mới hoàn thiện mockup theo hướng đó. Việc chọn UI không thay thế duyệt claim, tài sản, lifecycle, bản dịch hoặc production deployment.

## Technical Library D — 13/12/2026

Technical Library D is integrated at `?variant=D&lang=vi#library`. It lists only the three candidate records MESI-V1, MGWI-V1 and MGAW-V1 from the inventory, with source/release state and no download links. Search, filters, record metadata dialogs and document-request context to Contact D work in the internal preview. The language switch affects interface copy only; it does not imply document translations. See [library D report](review/library-d-report.md) for provenance, browser checks, screenshots and remaining approval gates.

### Library D review follow-up — 14/12/2026

Fixed library gutters at 320/390/768 px, reset the library hero from inherited global header styling, styled the metadata dialog controls, and clarified the no-filter state. Contact D now keeps the requested record through route reset, clears it when product context changes, and preserves the selected state through locale changes; JA uses a Japanese request label while the English document title stays marked EN. See updated [library D report](review/library-d-report.md) for browser QA and replacement screenshots.
