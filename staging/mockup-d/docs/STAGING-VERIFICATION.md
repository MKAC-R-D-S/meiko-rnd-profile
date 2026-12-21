# Báo cáo đóng gói staging D — 19/12/2026

Nhánh: `feat/mockup-d-staging`, tạo từ `febd1d49268e3a86664719dbc4be97837365d4bd`. Baseline `origin/main`: `567128827c5ce8366f3a1e3faf8d34a1b92b0902`. Commit đóng gói dùng thông điệp tiếng Việt; lấy ID bằng `git log -1 --oneline` trên nhánh này.

## Thay đổi

- `git mv` nguyên 25 file `prototype/` và 4 ảnh trang Ứng dụng sang `staging/mockup-d/`; kiểm chứng 29/29 file giống từng byte với commit nguồn.
- Sao chép nguyên `serve.py` từ checkout gốc; giữ cấu trúc `prototype/` nên không phải sửa server. Kiểm chứng server giống từng byte với nguồn.
- `docs/`: README/spec gốc, báo cáo worker Ứng dụng, toàn bộ 13 báo cáo Markdown review và 11 ảnh nghiệm thu D được chọn; thêm kết quả browser JSON và báo cáo này. Các tài liệu lịch sử giữ nguyên nội dung/đường dẫn gốc.
- Thêm `README-STAGING.md` ghi phạm vi nội bộ, cấm merge/publish/deploy và lệnh chạy local.
- `_config.yml`: chỉ thêm `  - staging` vào danh sách exclude; so sánh nguyên file với `origin/main` xác nhận không có thay đổi khác.
- Không chỉnh nội dung source mockup. Không đổi file live, main hoặc nhánh khác; không push, mở PR, merge hoặc deploy.

## Kết quả từng bước kiểm

1. Nhánh riêng: đạt; checkout ban đầu sạch, nhánh mới được tạo từ HEAD `febd1d4`.
2. Đóng gói: đạt; source/ảnh dùng git mv, docs/server lấy bằng bản sao từ checkout gốc, không thay đổi/xóa dữ liệu tại checkout gốc. Không đóng gói A/B/C, log/receipt hoặc bộ ảnh lặp lại; xem README-STAGING về các link ảnh lịch sử chỉ còn tại nguồn.
3. Phạm vi diff: đạt; so sánh với `origin/main` chỉ có `staging/` và đúng một dòng `_config.yml`. Danh sách đầy đủ dùng `git diff --name-status origin/main HEAD`; thống kê dùng `git diff --stat origin/main HEAD`.
4. Jekyll exclude: xác nhận cấu hình `exclude` có mục `staging` và diff đúng một dòng. Máy không có lệnh/gem Jekyll; chưa chạy Jekyll build, chưa kiểm chứng output `_site/` thực tế. Không cài dependency hoặc tạo build giả để thay thế.
5. Browser: đạt 8/8 lượt qua Playwright Chromium; VI/EN × home/applications × 1440×900/390×844. Mỗi lượt tải document mới có HTTP 200, đúng locale, một H1, main có nội dung và không tràn ngang; 0 pageerror, 0 console error, 0 console warning, 0 requestfailed. Dữ liệu chi tiết: [browser-smoke.json](browser-smoke.json). Hash route không gửi lên HTTP; điều hướng document được tách bằng about:blank để mỗi lượt có response HTTP thật.
6. Noindex/CSP: đạt ở cả 8 response, `X-Robots-Tag: noindex, nofollow` và meta robots `noindex,nofollow`; CSP nguyên bản `default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'`.
7. Server local: `python3 staging/mockup-d/serve.py --port 8876`; chỉ bind loopback, root chỉ prototype. Thử `/docs/README.md`, `/serve.py` và listing `/assets/` đều HTTP 404; không phục vụ docs/server hoặc liệt kê asset. Server kiểm tra được dừng sau khi hoàn tất.
8. Vệ sinh diff: source staging mới, server, README staging, báo cáo này, JSON và config qua `git diff --cached --check` có giới hạn path. Kiểm tra toàn bộ staged diff báo 9 vị trí trailing whitespace trong 5 báo cáo lịch sử (Markdown hard break); giữ nguyên byte với nguồn theo phạm vi đóng gói.

## Dung lượng và giới hạn

Trước khi thêm chính báo cáo này, staging có 55 file, tổng nội dung 7.361.198 byte (~7,02 MiB); 11 ảnh nghiệm thu chiếm 6.172.262 byte (~5,89 MiB). Không nén/chỉnh ảnh nguồn. Tổng cuối cùng và thống kê commit được đo lại trong báo cáo kết thúc coordinator.

Chỉ smoke test phạm vi đóng gói; chưa audit WCAG, Lighthouse/CWV, JA, thiết bị thật, mọi browser hoặc mọi route. Không có bước LAN/public hosting, backend hay phê duyệt nội dung production trong công việc này. Các kiểm thử/nguồn claim trong tài liệu gốc là hồ sơ lịch sử, không phải kết quả chạy lại hôm nay.

Số vòng sửa source mockup: 0/3. Lần chạy harness đầu gặp response null khi chỉ đổi hash; harness được sửa để tải document mới, không chỉnh mockup.


## Tiếp tục QA, LAN và PR draft — 21/12/2026

Phạm vi mới được Chủ/Dev_Coordinator duyệt tại task `task_ff71451ca23f`: QA, sửa lỗi staging tối đa 3 vòng, chạy LAN, push nhánh và mở PR draft vào main. Phần ngày 19/12 ở trên là biên bản đóng gói ban đầu; trạng thái “không push/PR” và “server nguyên byte” trong phần đó đã được thay thế bởi phạm vi mới. Không merge hoặc deploy production.

### Playwright và axe-core

- Công cụ thực chạy: Node 22.22.0, Python 3.14.2, Chrome 159.0.8154.108, Playwright 1.66.1, axe-core 4.14.1, Lighthouse 13.9.1. Dependency chỉ cài vào `/tmp/meiko-staging-qa.98E3oV`, không cài toàn cục hoặc sửa package/dependency của repo.
- Tự khám phá link hash và seed các route con: **36 route × VI/EN × 1440×900/390×844 = 144 lượt**, mỗi lượt tải document mới, HTTP 200, locale đúng, đúng 1 H1, main có nội dung, không trang not-found, không tràn ngang. Đã ép tải/giải mã toàn bộ ảnh lazy trước khi kiểm; **0 ảnh hỏng**, **0 console error/warning**, **0 pageerror**, **0 requestfailed**, **0 response >=400**.
- Kiểm 4.400 link-instance trong DOM: route nội bộ được đưa vào tập khám phá, anchor cuộn trỏ đến phần tử có thật; website ngoài duy nhất `https://meiko-auto.vn/` trả HTTP 200 sau redirect. Không kích hoạt `tel:`/`mailto:`. Danh sách route và link thực tế: [qa-final.json](qa-20261221/qa-final.json).
- Baseline: **214 serious + 144 moderate rule-instance**, tổng 638 node-instance (cùng lỗi có thể lặp qua route/locale/viewport), **0 critical**; skip link đổi hash thành `#main` và render not-found, favicon mặc định gây một console 404. Bằng chứng trước sửa: [baseline-summary.json](qa-20261221/baseline-summary.json).
- Sau sửa: **0 critical, 0 serious, 0 moderate, 0 minor violations** trên 144 lượt; axe có 39–47 rules pass mỗi lượt. Có 100 rule-instance cần đánh giá thủ công: color-contrast=60, label-content-name-mismatch=40. Contrast không tự xác định được trên gradient/ảnh; label/name của nút mũi tên cần người đánh giá. Đây là kiểm tự động, **không chứng nhận WCAG đầy đủ**.
- **3/3 vòng sửa**: (1) bỏ aria-label ghi đè chữ hiển thị ở brand/card/liên kết, tăng tương phản chữ nhỏ, gạch chân breadcrumb, sửa skip link giữ route và focus main, thêm landmark cho banner, cho bảng ngang focus bằng bàn phím, khai báo favicon rỗng; (2) tăng specificity hai selector ở trang Giải pháp để không bị CSS module ghi đè; (3) thêm role group cho bộ chọn ngôn ngữ sau khi xem xét axe incomplete. Không đổi claim/spec, backend hoặc dữ liệu form.
- Interaction smoke 4 tổ hợp locale/viewport: lọc MESI còn đúng 1 card; mở/đóng dialog tài liệu bằng Escape; context MESI/intent demo đúng; form rỗng bị chặn; submit dữ liệu `qa@example.invalid` chỉ hiện mô phỏng, **0 request khi submit và localStorage/sessionStorage đều 0**; menu mobile mở, điều hướng rồi đóng đúng. Skip link kiểm bằng Enter ở 4 tổ hợp giữ `#home`, focus `main`. [interactions.json](qa-20261221/interactions.json).
- Ảnh browser thực đã xem: [home VI mobile](qa-20261221/home-vi-390.png), [home VI desktop](qa-20261221/home-vi-1440.png), [applications EN mobile](qa-20261221/applications-en-390.png), [applications EN desktop](qa-20261221/applications-en-1440.png).

### Lighthouse — số liệu lab thực

Chạy tuần tự 8 lượt trên loopback, không chạy cùng vòng Playwright/axe cuối. Desktop dùng desktop preset (CPU 1×, RTT 40 ms, 10.240 Kbps), mobile dùng throttling mặc định Lighthouse (CPU 4×, RTT 150 ms, 1.638,4 Kbps), viewport tương ứng 1440×900/390×844, device scale 1. Mỗi trường hợp là một mẫu lab, không phải field data hoặc phân vị Core Web Vitals. Raw metrics/settings/warnings: [lighthouse-final.json](qa-20261221/lighthouse-final.json).

| Thiết bị | Locale | Route | LCP (s) | CLS | TBT (ms) | Performance /100 |
|---|---|---|---:|---:|---:|---:|
| desktop | VI | home | 0.329 | 0.00580 | 0.0 | 100 |
| desktop | VI | applications | 0.328 | 0.00580 | 0.0 | 100 |
| desktop | EN | home | 0.416 | 0.00000 | 0.0 | 100 |
| desktop | EN | applications | 0.330 | 0.00530 | 0.0 | 100 |
| mobile | VI | home | 1.506 | 0.00000 | 0.0 | 100 |
| mobile | VI | applications | 1.894 | 0.00000 | 17.0 | 98 |
| mobile | EN | home | 1.895 | 0.00574 | 35.0 | 98 |
| mobile | EN | applications | 1.507 | 0.00000 | 0.0 | 100 |

Đợt đo sơ bộ giữ ở [lighthouse-preliminary.json](qa-20261221/lighthouse-preliminary.json): desktop chưa áp dụng desktop preset, vẫn mang UA emulation mobile; mẫu đầu desktop VI home có TBT 1.320,1 ms và score 68. Không dùng đợt này để kết luận regression hoặc che số đo; đã sửa cấu hình harness và đo lại bảng trên sau khi QA dừng. Không sửa source chỉ để tối ưu điểm Lighthouse.

### Server LAN chỉ đọc

- URL: **http://192.168.10.99:8765/**; ví dụ `/?variant=D&lang=vi#applications`, đổi `lang=en` cho EN. Truy cập thành công qua IP LAN từ host, không phải chỉ localhost. Server nền Python PID **85980**, bind `0.0.0.0:8765`; PID/log: `/tmp/meiko-mockup-d-8765.pid`, `/tmp/meiko-mockup-d-8765.log`.
- Server chỉ phục vụ `staging/mockup-d/prototype/` (hẹp hơn toàn staging), không có upload/backend/ghi file qua HTTP. GET/HEAD `/` và asset logo trả 200; POST/PUT/DELETE trả 501. Directory listing, `/docs/STAGING-VERIFICATION.md`, `/serve.py`, `/_config.yml`, Foundation, audit, traversal thô/encoded đều 404; kiểm thêm symlink trỏ file QA ngoài root trả 404. Noindex và CSP giữ nguyên, gồm `connect-src 'none'`, `form-action 'none'`, `frame-ancestors 'none'`. [lan-check.json](qa-20261221/lan-check.json).
- Cách chạy/dừng: [README-STAGING.md](../README-STAGING.md#review-trên-lan). Mặc định server vẫn loopback; bind mọi interface chỉ khi truyền `--bind 0.0.0.0`. Không cấu hình router, firewall hoặc port forwarding; chưa kiểm từ thiết bị LAN thứ hai.

### Tái lập QA

Giữ server loopback cổng 8876 chạy ở terminal riêng, rồi dùng thư mục tạm cho dependency:

```sh
python3 staging/mockup-d/serve.py --port 8876
```

```sh
mkdir -p /tmp/meiko-qa
npm install --prefix /tmp/meiko-qa --ignore-scripts --no-audit --no-fund playwright@1.66.1 axe-core@4.14.1 lighthouse@13.9.1
node staging/mockup-d/docs/qa.mjs /tmp/meiko-qa/node_modules /tmp/meiko-qa/qa.json
node staging/mockup-d/docs/lighthouse.mjs /tmp/meiko-qa/node_modules /tmp/meiko-qa/lighthouse.json
```

Chrome có sẵn trên máy; không tải thêm browser. Syntax tất cả JS/Python và `git diff --check` của đợt mới đều đạt; không sửa whitespace ở báo cáo lịch sử. `origin/main` vẫn `5671288`, file live không thay đổi; `_config.yml` vẫn chỉ có một dòng thêm `- staging`.

### Các phần NOT TESTED / chờ duyệt

- **NOT TESTED:** Jekyll build/output `_site/` (không có Jekyll), screen reader/audit WCAG thủ công đầy đủ, JA, thiết bị thật, Safari/Firefox, thiết bị LAN thứ hai, hiệu năng các route ngoài home/applications, field CWV. Không đánh dấu các mục này là đã đạt.
- Chờ duyệt claim/spec/vòng đời SKU, quyền ảnh/tài sản, bản dịch VI/EN/JA, đầu mối demo/liên hệ và backend gửi form thật; P0 live vẫn chưa xử lý. Không hoàn thiện trang Công ty hoặc tự phê duyệt nội dung production trong bước QA này.
- PR phải **DRAFT**, base `main`, nhánh `feat/mockup-d-staging`: **KHÔNG MERGE: staging nội bộ, Pages build từ main nên merge sẽ công khai**. Vẫn giữ Jekyll exclude staging như lớp phòng ngừa; không dùng merge để publish preview. Repo là **PUBLIC**, nên source/tài liệu nhánh và PR sau push có thể đọc công khai, dù website staging chỉ xem qua LAN.
