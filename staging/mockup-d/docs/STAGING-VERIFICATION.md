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
