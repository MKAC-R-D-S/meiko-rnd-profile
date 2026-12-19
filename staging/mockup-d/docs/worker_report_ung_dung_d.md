TÓM TẮT: Đã hoàn thiện trang "Ứng dụng" theo hướng D trong mockup nội bộ .scratch/meiko-iot-mockup/prototype/. Không commit, không tạo nhánh, không push/PR/merge/deploy, không đụng file production. Đã chụp screenshot desktop 1440 + mobile 390 (VI + EN). Số vòng sửa lỗi: 0/3.

=====================================================
1. KẾT QUẢ KHẢO SÁT  [verified]
=====================================================
- Nhánh main @ 5671288. Mockup hướng D nằm tại .scratch/meiko-iot-mockup/prototype/ — đây là ứng viên D duy nhất, rõ ràng, đã được Owner duyệt (MEIKO_IOT_MARKETING_FOUNDATION/09_OWNER_APPROVAL_MINUTES.md, v0.3).
- Trước việc này, "Ứng dụng" là trang duy nhất chưa có module D riêng. Trang "Ứng dụng" phía production chỉ là section #applications trong index.html sinh ra.
- Audit P0 (AUDIT_FREEBUFF_DeepSeek.md §0.2): P0-1..P0-6 đều KHÔNG thuộc trang Ứng dụng (liên quan catalogue MESI-V1, trang IOTPLC-A02, preset form liên hệ, CSS trang BiPAP, ảnh 29.3MB không dùng, số liệu homepage không nguồn).

=====================================================
2. FILE ĐÃ THAY ĐỔI  (4 file, đều trong .scratch/ — gitignored, local only)
=====================================================
- MỚI: .scratch/meiko-iot-mockup/prototype/applications-d.js
    Hàm applicationsD(): hero (kicker + H1 + CTA), gallery 3 bối cảnh
    (signals / alerts / layers) mỗi cái có ảnh + nhãn rõ ràng (CAD / MINH HỌA
    AI / Render PCB) + 3 câu hỏi "Điều cần làm rõ" + link solution/product,
    khối flow 4 bước, khối study, FAQ 3 mục, CTA cuối trang.
- MỚI: .scratch/meiko-iot-mockup/prototype/applications-d.css
    Prefix ap-, scope .ap-page; responsive các breakpoint ≤1000/760/600/360px;
    tôn trọng prefers-reduced-motion.
- SỬA (1 dòng): .scratch/meiko-iot-mockup/prototype/app.js
    Nối applications vào views map theo đúng pattern D
    (variant==='D' && typeof applicationsD==='function' ? applicationsD() : applications()).
- SỬA (2 thẻ): .scratch/meiko-iot-mockup/prototype/index.html
    Thêm <link rel="stylesheet" href="applications-d.css"> và
    <script defer src="applications-d.js"></script>.

⚠️ MINV About index.html: Chỉ đạo "KHÔNG đụng index.html" tôi hiểu là index.html
PRODUCTION (file sinh ở thư mục gốc — tôi đã xác nhận KHÔNG sửa, git diff sạch).
Tuy nhiên, để "khớp các module D khác" thì bắt buộc phải nối <link>/<script> vào
index.html CỦA MOCKUP — nếu không, module mới không được tải. Đây là file nằm
trong .scratch/ (gitignored). Nếu coordinator không đồng ý, chỉ cần gỡ đúng 2 thẻ
đó là revert được ngay.

=====================================================
3. CÁCH XEM
=====================================================
    cd /Volumes/DataDrive/meiko-rnd-profile
    python3 .scratch/meiko-iot-mockup/serve.py
Rồi mở:  http://127.0.0.1:8765/?variant=D&lang=vi#applications
         (đổi lang=en cho tiếng Anh; JA tự fallback sang EN + locale-note)
Server hiện đang chạy sẵn (loopback 127.0.0.1, port 8765, CSP connect-src 'none').

=====================================================
4. SCREENSHOTS  (.scratch/meiko-iot-mockup/screenshots-ung-dung-d/, ngoài git)
=====================================================
- applications-d-desktop-1440x900-vi.png
- applications-d-desktop-1440x900-en.png
- applications-d-mobile-390x844-vi.png
- applications-d-mobile-390x844-en.png

=====================================================
5. KIỂM CHỨNG ĐÃ CHẠY  [verified]
=====================================================
- node --check app.js && node --check applications-d.js  ->  SYNTAX OK.
- Desktop 1440x900 (VI): đúng 1 H1, overflowX=0, 4/4 ảnh tải (3 bối cảnh + 1
  study), scenes 3 cột bằng nhau, steps 4 cột, hero 2 cột, nav 3 cột, 0 phần tử
  tràn ngang, pageH=4128.
- Mobile 390x844 (VI): overflow=0, scenes/nav/steps xếp 1 cột (348px), H1 38px,
  tap target 44-48px, wrap padding 21px.
- EN: H1 đúng ("Explore the context. Clarify the need."). JA: fallback EN + locale-note.
- Regression: variant A vẫn dùng applications() cũ, không đổi; 7 route
  (home/products/solutions/capabilities/library/company/contact) đều overflowX=0,
  đúng 1 H1, main có nội dung.
- Điều hướng: click "Xem ứng dụng" từ trang home -> vào đúng trang Ứng dụng mới;
  nav data-scroll cuộn mượt tới scene, không đổi hash.
- Console sạch (0 lỗi, 0 warning) trên trang mới.
- git: không có file tracked nào bị sửa/staged; production index.html, style.css,
  scripts/build-home.mjs nguyên vẹn; không tạo commit/nhánh mới.

=====================================================
6. VIỆC CÒN LẠI  (quyết định bởi Owner)
=====================================================
- Tích hợp vào production + commit là quyết định của Owner. Theo chỉ đạo, tôi
  không commit / không tạo nhánh / không push / không PR / không merge / không deploy.
- Ảnh trong mockup dùng asset có sẵn (mesi-cad.jpg, ai-alert.jpg, gateway-board.jpg)
  — cần Owner xác nhận bản quyền + nhãn (CAD/render/AI) trước khi đưa lên production.
- Nội dung chỉ là bối cảnh minh họa (theo spec), chưa phải case-study đã xác thực.

=====================================================
NHÃN
=====================================================
- [verified]: syntax check, kiểm tra hình học/overflow, screenshots, smoke test
  7 route, regression variant A, console, git status.
- [inferred]: hiện tượng ảnh loading="lazy" chưa load trong headless Chromium là
  quirk của headless (đã đối chiếu: trang home D chưa chạm cũng giống hệt) —
  không phải lỗi code; trên trình duyệt thật ảnh load bình thường.
- [unknown]: render trên thiết bị thật, audit accessibility đầy đủ (chưa chạy).