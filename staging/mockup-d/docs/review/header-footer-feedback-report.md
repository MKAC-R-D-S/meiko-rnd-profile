# Header, contact CTA and footer — Owner feedback report

**Ngày kiểm tra:** 13/12/2026  
**Phạm vi:** mockup nội bộ tại `http://127.0.0.1:8765/`, hướng D đã được Owner chọn. Không sửa production, không commit/deploy, không gửi form, email hoặc cuộc gọi thật.

## Thay đổi

- CTA header có style riêng: chiều cao 44 px desktop, padding và radius cân đối, icon mũi tên ngang, trạng thái hover/focus hiển thị rõ. Style không dùng `.btn` toàn cục và không bị quy tắc `.nav a` ghi đè.
- Header dùng `position: sticky; top: 0` với nền trắng đục, viền/shadow nhẹ và z-index 40. Banner review vẫn ở luồng trang bình thường nên cuộn khỏi màn hình; cao khoảng 31 px ở viewport mobile 390 px.
- Menu mobile nằm dưới header sticky, giới hạn theo `100dvh - chiều cao header`, cuộn nội bộ khi cần. Chọn một liên kết đóng menu; Escape đóng và trả focus về nút Menu. Nút giữ `aria-expanded` và `aria-controls`.
- `ResizeObserver` cập nhật custom property theo chiều cao header thực tế; anchor trong `main` nhận `scroll-margin-top` theo chiều cao đó cộng 16 px. Reduced-motion vẫn tắt transition/scroll animation như trước.
- Footer dùng logo nguyên trạng và mô tả theo Foundation: “Meiko IoT là hệ sinh thái sản phẩm của Meiko Automation.” Có tên công ty tiếng Việt, địa chỉ, hotline, email kinh doanh, email nhà máy với nhãn riêng, website công ty và navigation tới các route hiện có. Email nhà máy được ghi “Nhà máy / ODM-OEM”, không gán làm đầu mối demo/IoT.
- Footer-bottom ghi “Meiko Automation · Meiko IoT” và link `meiko-auto.vn`. Không tạo pháp nhân tiếng Anh/Nhật, policy/company-profile giả, tagline hoặc claim mới; không chép copyright của đơn vị khác và không tải logo mới.

## Nguồn và đối chiếu thông tin

Đã mở trực tiếp homepage chính thức [meiko-auto.vn](https://meiko-auto.vn/) trong browser Orca ngày 13/12/2026; đọc khu vực footer và nội dung trang. Các nội dung pháp nhân/địa chỉ/contact bên dưới được chép đúng tiếng Việt như trên trang để tham khảo cho mockup. Nguồn public không tự thay thế xác nhận pháp lý hoặc duyệt quyền công bố.

| Footer item | Nguồn trực tiếp | Cách dùng trong mockup |
|---|---|---|
| CÔNG TY CỔ PHẦN MEIKO AUTOMATION | Footer website công ty | Giữ nguyên tiếng Việt, không tự dịch tên pháp nhân. |
| Tầng 1, nhà EMS2, Lô CN9, Khu công nghiệp Thạch Thất - Quốc Oai, Xã Tây Phương, Thành phố Hà Nội, Việt Nam | Footer website công ty | Giữ nguyên địa chỉ tiếng Việt. |
| 0904881652 | Hotline trong footer website công ty | Link `tel:+84904881652`; không gọi khi kiểm tra. |
| business@meiko.vn | Mục “Business Content” trong footer | Link `mailto:`; đây là liên hệ kinh doanh tham khảo, không giả định riêng cho sản phẩm IoT. |
| odm_oemcooperate@meiko.vn | Mục “Nhà máy” trong footer | Tách riêng với nhãn “Nhà máy / ODM-OEM”; không gán thành đầu mối demo. |
| https://meiko-auto.vn/ | Homepage chính thức đã mở | Link website công ty mở tab mới. |
| Quan hệ Meiko IoT / Meiko Automation | Foundation `00_FOUNDATION_OVERVIEW.md` và `01_BRAND_FOUNDATION.md`, gồm lựa chọn Owner | Dùng mô tả hệ sinh thái sản phẩm đã có trong Foundation, không diễn đạt thành pháp nhân hoặc brand độc lập. |

Homepage mô tả các chủ đề tự động hóa công nghiệp, R&D/sản phẩm IoT và ICT/AGV/AI; report chỉ ghi nhận để kiểm tra ngữ cảnh nguồn. Những mô tả năng lực này không được thêm thành claim trong footer. Không sao chép slogan, nội dung ISO, quan hệ tập đoàn hay copyright `MEIKO ELECTRONICS 2020–2025`.

## Kiểm tra browser

Preview được mở bằng browser Orca tại loopback.

| Trang / thao tác | VI | EN | JA |
|---|---:|---:|---:|
| Home D tại 390 / 768 / 1440 px | Không tràn ngang | Không tràn ngang | Không tràn ngang |
| Product MESI-V1 tại 390 / 768 / 1440 px | Không tràn ngang; route và H1 đúng | — | — |
| Solution “Theo dõi tín hiệu” tại 390 / 768 / 1440 px | Không tràn ngang; route và H1 đúng | — | — |

- Header ở `top: 0` sau cuộn tại mobile; banner review đã cuộn khỏi viewport. Chiều cao header quan sát được: 76 px mobile/tablet, 87 px desktop.
- Mở menu tại vị trí cuộn giữa trang trên mobile; menu hiển thị cả CTA Liên hệ, không tràn ngang. Chọn liên kết trong menu Vietnamese đóng menu và đặt route đúng. Kiểm tra JA xác nhận nhãn điều hướng fallback EN hiện đúng thiết kế và CTA vẫn nằm trong panel.
- Product-detail CTA giữ context `mesi-v1`; route demo chọn đúng intent `demo`. Solution CTA giữ `solution-signals`. Chỉ kiểm tra DOM/state; không submit form hoặc kích hoạt tel/mailto.
- Kiểm tra anchor dùng scroll margin lấy từ chiều cao header đang render cộng 16 px; focus ring global vẫn có cho link, button và control.
- Console Orca: không có lỗi ở lượt đọc cuối. `node --check prototype/app.js`: đạt. Không chạy test tự động/dependency install.

## Ảnh browser

PNG được chụp từ browser Orca với viewport ghi đúng theo pixel thực.

- Header scrolled mobile 390×844: [header-scrolled-mobile-390x844.png](header-scrolled-mobile-390x844.png)
- Header scrolled desktop 1440×900: [header-scrolled-desktop-1440x900.png](header-scrolled-desktop-1440x900.png)
- Footer mobile 390×844, brand/address/navigation: [footer-mobile-390x844.png](footer-mobile-390x844.png)
- Footer mobile 390×844, contact rows/footer-bottom: [footer-contact-mobile-390x844.png](footer-contact-mobile-390x844.png)
- Footer desktop 1440×900: [footer-desktop-1440x900.png](footer-desktop-1440x900.png)

Switcher cố định ở đáy là công cụ của mockup hiện hữu và che một phần nội dung trong ảnh mobile. Hai ảnh footer mobile bổ sung nhau để đọc được cả brand/address lẫn phần liên hệ.

## Giới hạn và trạng thái

Thông tin công ty là tham khảo public cho prototype, chưa phải phê duyệt pháp lý, nội dung công bố hay xác nhận rằng các địa chỉ/email dành riêng cho Meiko IoT. VI/EN/JA được kiểm tra ở homepage; Product và Solution được kiểm tra ở VI tại đủ ba viewport, còn JA detail theo thiết kế fallback EN. Chưa thực hiện audit WCAG đầy đủ, kiểm tra thiết bị thật, mọi trình duyệt hoặc xác minh tuyến thực tế của số điện thoại/email. Preview vẫn chạy ở loopback; không triển khai ra ngoài.

## SHA-256

| File | SHA-256 |
|---|---|
| `prototype/app.js` | `3d94fe4ae13bcad2c17633d2533ef39a061c01884820589eede4fce5f77d2927` |
| `prototype/style.css` | `7c8d4d16776e25037f9a930b0007355b6406216ad5449128f933899a8754a66b` |
| `README.md` | `c05dfdfa27ebc8acbe44fe64397ebec08205ac57b06c758eb8ab766417c0eb37` |
| `review/header-scrolled-mobile-390x844.png` | `759022a934830395d99f4ac64656339eec4802911ba99c8044255a5d9f7304c1` |
| `review/header-scrolled-desktop-1440x900.png` | `ded9dd248f49b4b522df5aa5a2a0daab0d33f8fb60038cbc59642d8f6de08ebf` |
| `review/footer-mobile-390x844.png` | `99bb0bbd4ac4f95e9288e1424e2c68f12431d6121c322172aaf42a7f8dfa47e1` |
| `review/footer-contact-mobile-390x844.png` | `b5f7ba3bb3a861b35c3eb107e0d0b1df7394889658c5c8e7f6e4bfdbac3d8f7e` |
| `review/footer-desktop-1440x900.png` | `63813fd3de45c2d718d389ad2ff7426b1107d0c8eb605e6c74ddb96ab073c4f9` |
