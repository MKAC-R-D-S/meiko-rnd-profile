# Contact D — review report

**Ngày:** 13/12/2026  
**Preview:** `http://127.0.0.1:8765/?variant=D&lang=vi#contact`  
**Phạm vi:** Contact variant D, dữ liệu công ty, contact channels, context/intent routing, form mô phỏng và responsive browser check. A/B/C vẫn gọi form legacy. Không sửa production, cài dependency, commit, deploy, gửi form thật, gọi điện, mở mail client hoặc tải tài liệu nội bộ.

## Kết quả triển khai

- Tạo `prototype/contact-d.js` và `prototype/contact-d.css`; thêm chúng vào `index.html` và chỉ render Contact D khi variant hiện hành là D. Header sticky, footer mới và các module Homepage/Product/Solution giữ nguyên.
- Ẩn switcher A/B/C cố định chỉ trên Contact D để control của mockup không che input; các trang khác vẫn giữ switcher. Ở mobile, gutter dùng khoảng 21 px tại 390 px và co về khoảng 17 px tại 320 px; tablet 768 px theo lề 52 px của layout D.
- Hero ngắn giải thích các nội dung có thể trao đổi; desktop chia thông tin/liên hệ và form thành cột cân đối. Mobile đưa form lên ngay sau phần giới thiệu ngắn, rồi mới tới thông tin công ty và kênh liên hệ.
- Kênh hotline `0904881652`, kinh doanh `business@meiko.vn`, nhà máy / ODM-OEM `odm_oemcooperate@meiko.vn` và website công ty có link `tel:`, `mailto:` hoặc website đúng. Email nhà máy không được gắn với demo/IoT.
- Tên công ty và địa chỉ giữ nguyên tiếng Việt, trùng nội dung footer. Phần tiếp nhận mô tả rằng form thật cần cấu hình, đầu mối và quy trình do Meiko xác nhận; không hứa SLA, giờ làm việc, người phụ trách hoặc lịch demo.
- Form có họ tên/email/nội dung bắt buộc; công ty/điện thoại tùy chọn; intent tư vấn/báo giá, demo, hỗ trợ; context chung, 3 SKU, 2 giải pháp, capabilities. Danh sách context luôn đủ, không trùng; chọn được Nhu cầu chung. Route `contact/<id>` và `contact/<id>/demo`, `contact/support` có context/intent mặc định chính xác, không hiển thị ID route cho khách.
- Native HTML validation chặn trường bắt buộc và email sai. Nút submit chỉ hiển thị thành công mô phỏng, không echo nội dung người dùng. Thông báo nêu rõ dữ liệu thử nghiệm không gửi/lưu; không có marketing consent hoặc policy link. Reset xóa dữ liệu và phục hồi context/intent từ route; sửa trường sau submit xóa trạng thái thành công.
- VI/EN đầy đủ; Contact JA có bản dịch cho label, hint, intent, context và state. Tên pháp nhân/địa chỉ giữ tiếng Việt như nguồn. Banner draft ngôn ngữ dùng chung tiếp tục báo JA là bản nháp. Đổi locale giữ giá trị, context, intent và trạng thái trong bộ nhớ của trang; không dùng local/sessionStorage, cookie, backend hoặc analytics.

## Nguồn và giới hạn phê duyệt

Thông tin công ty được đối chiếu theo [báo cáo header/footer ngày 13/12/2026](header-footer-feedback-report.md), trong đó ghi nguồn homepage [meiko-auto.vn](https://meiko-auto.vn/) và bảng đối chiếu từng trường. Tên pháp nhân, địa chỉ, hotline và email trong báo cáo được chép từ website công ty để tham khảo; nguồn public **không phải** phê duyệt pháp lý, quyền công bố, hoặc xác nhận các đầu mối dành riêng cho Meiko IoT.

Foundation `05_CONTENT_ARCHITECTURE.md` quy định Contact cần intent tư vấn/báo giá/hỗ trợ, context sản phẩm/solution và tối thiểu thông tin liên hệ; không hứa SLA. `09_OWNER_APPROVAL_MINUTES.md` ghi O07 VI/EN đầy đủ, JA chọn lọc và O08 cho phép intent demo có điều kiện, nhưng không tự xác nhận người nhận, privacy, demo configuration hay quy trình thực tế. Bản này chỉ là mockup nội bộ. Trước khi cấu hình/đưa vào production cần đầu mối xử lý form, routing, privacy review, xác nhận cấu hình demo và reviewer dịch JA.

## Kiểm tra Orca browser

- Variant D được mở trong tab Orca riêng, giữ preview loopback sống. Ở 320×780, 390×844, 768×1024 và 1440×900, VI/EN/JA đều có một H1, không tràn ngang; header có `position: sticky`. Tại 390 px, hero và panel form cùng bắt đầu x≈21 px, panel rộng 348 px và input rộng 312 px. Tại 320 px, header co lại theo Contact D; viewport/document width đều 320 px, input rộng 249 px. Tại 768 px, panel form rộng 664 px, input 296 px. Đo trực tiếp DOM: thứ tự mobile hero → form → contact channels → thông tin công ty; DOM order hiển thị form tại bước 2.
- Đã mở route của cả ba sản phẩm và hai solution ở intent tư vấn và `/demo`, capabilities và support; context/intent mặc định đúng. Thay đổi context/intent rồi đổi route cũng trả về mặc định cho route mới. Context options không trùng; ID như `mgaw-v1` không hiện trong nội dung trang.
- Đã thử đổi VI→EN/JA và kiểm tra nội dung form còn trong bộ nhớ; native validation từ chối email sai, trường hợp hợp lệ cho kết quả mô phỏng. Sửa input sau success xóa state; nút bắt đầu mới reset fields và giữ intent support cho route support.
- Browser network chỉ ghi nhận GET cho HTML, CSS, JS và logo preview; không thấy fetch/XHR/API request. `sessionStorage.length` và `localStorage.length` bằng 0. Không click link tel/mailto.
- `node --check prototype/app.js` và `node --check prototype/contact-d.js`: đạt. Không chạy suite tự động hay cài package.
- Footer trong snapshot giữ đúng legal name, địa chỉ, hotline, business email và factory email như Contact.

## Ảnh browser Orca

- [Desktop 1440×900](contact-d-desktop-1440x900.png) — PNG viewport thực, đầu trang và khối hero/contact/form.
- [Mobile 390×844](contact-d-mobile-390x844.png) — PNG viewport thực; form được đặt trước các khối thông tin công ty và kênh liên hệ.
- [Mobile cuối form và success 390×844](contact-d-mobile-form-success-390x844.png) — PNG viewport thực; thể hiện form kết thúc, success mô phỏng và kênh liên hệ.
- [Mobile kênh liên hệ/công ty 390×844](contact-d-mobile-contact-channels-390x844.png) — PNG viewport thực; các kênh kinh doanh, nhà máy và thông tin công ty.

## SHA-256

| File | SHA-256 |
|---|---|
| `prototype/app.js` | `abe82babbffca835deb9cf874cb037ee9a3758e956be6a962eb73d448b6c8e51` |
| `prototype/contact-d.js` | `fc3cf5754a28856524cf1009afb9a7346bf48d5e4d1969ffbf72199dd1559409` |
| `prototype/contact-d.css` | `5a5995d16cddb3c707b3be2ac91f2c376a5e143258589eef9127aade03a83345` |
| `prototype/index.html` | `d2c3d065aa9efa7142f321c28b3c9cee99d028cc89213804ee480999a2145d58` |
| `README.md` | `2938282e9e6c360079f8f90d47be49c3cf36b24b593ea30e93000a3d54f41583` |
| `review/contact-d-desktop-1440x900.png` | `98d4401a563ec32d6c800fb5727b0d099b5a556ae40af921f2af8ce82de131af` |
| `review/contact-d-mobile-390x844.png` | `c65a03fb7adc59b323df55e9af2588d8e9a46f1897ac0862b82ce471bdb507ff` |
| `review/contact-d-mobile-form-success-390x844.png` | `cc6b05a5e9d5279aea677789c5726850792588963486b93a7e79cc631e2f8338` |
| `review/contact-d-mobile-contact-channels-390x844.png` | `0e32b3848ff9d38b2e18d49bc419948521e31882f10440310c54dcf3c20ba26a` |

## Trạng thái

Mockup Contact D và browser evidence hoàn tất. Production submission, recipient routing, privacy text/policy, demo configuration/owner, legal confirmation and JA translation review remain outside this prototype and need owner-team confirmation before implementation or publication.
