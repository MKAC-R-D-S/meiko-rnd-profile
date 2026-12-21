# Mockup D — staging nội bộ

Chỉ dùng để review nội bộ. Không merge nhánh `feat/mockup-d-staging` vào `main`, không publish website, không deploy production. Chủ đã cho phép QA, mở server LAN và push nhánh/mở PR draft ngày 21/12/2026; PR vẫn phải giữ draft, không merge.

Repo GitHub là PUBLIC: source/tài liệu trên nhánh và PR có thể được đọc công khai sau push. “Nội bộ” ở đây là phạm vi sử dụng bản xem LAN, không có nghĩa mã nguồn trên GitHub được bảo mật.

## Chạy local

Từ thư mục gốc repository, chạy bằng Python 3.9+ có sẵn, không cài dependency cho server:

```sh
python3 staging/mockup-d/serve.py --port 8876
```

- VI, trang chủ: <http://127.0.0.1:8876/?variant=D&lang=vi#home>
- EN, trang chủ: <http://127.0.0.1:8876/?variant=D&lang=en#home>
- VI, Ứng dụng: <http://127.0.0.1:8876/?variant=D&lang=vi#applications>
- EN, Applications: <http://127.0.0.1:8876/?variant=D&lang=en#applications>

Dừng bằng Ctrl+C. Mặc định server chỉ nghe `127.0.0.1`, chỉ phục vụ `prototype/`, tắt directory listing; không phục vụ thư mục docs hoặc toàn repo. Giữ header noindex và CSP chặn kết nối/form. Noindex không phải cơ chế xác thực; không đưa server này lên hosting công khai.

## Review trên LAN

URL: <http://192.168.10.99:8765/?variant=D&lang=vi#home> (đổi `lang=en`, hoặc `#applications`). Cổng 8765 chỉ dành cho preview này; server hiện chạy nền, PID/log ở `/tmp/meiko-mockup-d-8765.pid` và `/tmp/meiko-mockup-d-8765.log`.

Lệnh chạy từ root repo khi cổng chưa dùng:

```sh
nohup python3 staging/mockup-d/serve.py --bind 0.0.0.0 --port 8765 > /tmp/meiko-mockup-d-8765.log 2>&1 &
echo $! > /tmp/meiko-mockup-d-8765.pid
```

Kiểm tra PID trước khi dừng để tránh nhầm process nếu PID đã được dùng lại:

```sh
ps -p "$(cat /tmp/meiko-mockup-d-8765.pid)" -o pid=,command=
kill "$(cat /tmp/meiko-mockup-d-8765.pid)"
```

Bind `0.0.0.0` mở trên mọi interface IPv4 của máy, không chỉ một subnet; chỉ dùng trong mạng nội bộ đã duyệt, không cấu hình port forwarding. Root phục vụ vẫn chỉ là `staging/mockup-d/prototype/`, hẹp hơn toàn bộ staging; GET/HEAD được hỗ trợ, POST/PUT/DELETE không được hỗ trợ (501), không có backend ghi file. Symlink thoát khỏi root bị chặn. Chưa kiểm từ thiết bị LAN thứ hai; đã truy cập IP LAN từ chính máy host.

## Nguồn và tài liệu

Ở bước đóng gói `de2a656`, `prototype/` và bốn ảnh `docs/screenshots-ung-dung-d/` được `git mv` từ commit `febd1d4`, không chỉnh nội dung. `serve.py`, README/spec và báo cáo review được sao chép nguyên bản từ `.scratch/meiko-iot-mockup/` của checkout gốc vì chúng chưa được track trong commit nguồn. Bước QA ngày 21/12 có sửa lỗi accessibility trong prototype và thêm bind LAN/giới hạn đường dẫn cho server; các thay đổi được ghi riêng trong báo cáo.

[README gốc](docs/README.md), [spec gốc](docs/spec.md), [review](docs/review/), [báo cáo Ứng dụng](docs/worker_report_ung_dung_d.md) là hồ sơ lịch sử: lệnh chạy và đường dẫn `.scratch` trong đó là vị trí cũ; dùng lệnh ở trên cho staging. Các nhận định production/Astro/React lịch sử không mở rộng phạm vi staging HTML thuần đã duyệt.

Giữ bốn ảnh Ứng dụng VI/EN ở desktop/mobile, ảnh D-browser, hai ảnh detail mobile và bốn ảnh nghiệm thu listing D. Không đóng gói ảnh A/B/C, log/receipt worker hoặc các bộ ảnh lặp lại của Contact/Header/Capabilities/Library; chúng vẫn còn nguyên tại checkout gốc. Một số link ảnh trong báo cáo lịch sử vì vậy chỉ tra được ở nguồn gốc. Dung lượng chính xác nằm trong [báo cáo đóng gói](docs/STAGING-VERIFICATION.md).

`_config.yml` exclude `staging` để Jekyll bỏ qua toàn bộ thư mục này. Quy tắc đó không bảo vệ nếu dùng một host hoặc server khác tự xuất toàn repo.

Form chỉ mô phỏng, bản dịch và claim chưa được duyệt cho production. Không có backend gửi form; JA vẫn là bản minh họa theo mockup nguồn.
