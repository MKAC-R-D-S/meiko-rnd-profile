# Mockup D — staging nội bộ

Chỉ dùng để review nội bộ. Không merge nhánh `feat/mockup-d-staging` vào `main`, không publish, không deploy. Bước đóng gói này chỉ commit cục bộ; push hoặc mở PR cần lệnh riêng của Dev_Coordinator.

## Chạy local

Từ thư mục gốc repository, chạy bằng Python 3 có sẵn, không cài dependency:

```sh
python3 staging/mockup-d/serve.py --port 8876
```

- VI, trang chủ: <http://127.0.0.1:8876/?variant=D&lang=vi#home>
- EN, trang chủ: <http://127.0.0.1:8876/?variant=D&lang=en#home>
- VI, Ứng dụng: <http://127.0.0.1:8876/?variant=D&lang=vi#applications>
- EN, Applications: <http://127.0.0.1:8876/?variant=D&lang=en#applications>

Dừng bằng Ctrl+C. Server chỉ nghe `127.0.0.1`, chỉ phục vụ `prototype/`, tắt directory listing; không phục vụ thư mục docs hoặc toàn repo. Giữ nguyên server nguồn, header noindex và CSP chặn kết nối/form. Noindex không phải cơ chế xác thực; không đưa server này lên hosting công khai.

## Nguồn và tài liệu

`prototype/` và bốn ảnh `docs/screenshots-ung-dung-d/` được `git mv` từ commit `febd1d4`, không chỉnh nội dung. `serve.py`, README/spec và báo cáo review được sao chép nguyên bản từ `.scratch/meiko-iot-mockup/` của checkout gốc vì chúng chưa được track trong commit nguồn.

[README gốc](docs/README.md), [spec gốc](docs/spec.md), [review](docs/review/), [báo cáo Ứng dụng](docs/worker_report_ung_dung_d.md) là hồ sơ lịch sử: lệnh chạy và đường dẫn `.scratch` trong đó là vị trí cũ; dùng lệnh ở trên cho staging. Các nhận định production/Astro/React lịch sử không mở rộng phạm vi staging HTML thuần đã duyệt.

Giữ bốn ảnh Ứng dụng VI/EN ở desktop/mobile, ảnh D-browser, hai ảnh detail mobile và bốn ảnh nghiệm thu listing D. Không đóng gói ảnh A/B/C, log/receipt worker hoặc các bộ ảnh lặp lại của Contact/Header/Capabilities/Library; chúng vẫn còn nguyên tại checkout gốc. Một số link ảnh trong báo cáo lịch sử vì vậy chỉ tra được ở nguồn gốc. Dung lượng chính xác nằm trong [báo cáo đóng gói](docs/STAGING-VERIFICATION.md).

`_config.yml` exclude `staging` để Jekyll bỏ qua toàn bộ thư mục này. Quy tắc đó không bảo vệ nếu dùng một host hoặc server khác tự xuất toàn repo.

Form chỉ mô phỏng, bản dịch và claim chưa được duyệt cho production. Không có backend gửi form; JA vẫn là bản minh họa theo mockup nguồn.
