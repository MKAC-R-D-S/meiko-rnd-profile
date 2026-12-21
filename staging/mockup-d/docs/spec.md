# Mockup nội bộ Meiko IoT

Ngày: 12/12/2026. Owner cho phép bắt đầu mockup theo Foundation O01–O08.

Thử ba cách dẫn người dùng: A sản phẩm/kỹ thuật; B hệ sinh thái; C bài toán nhà máy. Website mới độc lập, vì vậy không nhúng mockup vào route production cũ. Bản throwaway nằm tại `prototype/`, dùng HTML/CSS/JS thuần để review trước triển khai Astro + React; không thay stack production.

Đầu vào: `MEIKO_IOT_MARKETING_FOUNDATION/09_OWNER_APPROVAL_MINUTES.md` v0.2 và O01–O08. Ghi nhận quyền bắt đầu mockup trong hội thoại ngày 12/12, thay các câu “chưa có lệnh bắt đầu” trước đó; quyền public vẫn riêng.

Scope: 3 homepage variants, product listing/filter, ba detail ứng viên MESI/MGWI/MGAW, solution listing/detail, capabilities platform/cloud/AI/end-to-end, applications, technical library, company, contact/demo simulation, responsive. Candidate lifecycle chưa xác nhận, chỉ dùng nội bộ. Không claim số liệu, không Tool/JIG, không tải tài liệu nội bộ, không gửi form thật. Ảnh AI có caption; logo giữ nguyên. Giao diện VI và EN bản nháp, JA chọn lọc home/company/contact; trang chưa có JA hiện EN và thông báo rõ.

Chạy: `python3 .scratch/meiko-iot-mockup/serve.py`. Server loopback, root chỉ prototype; không expose toàn repo. Không dependencies, không commit/deploy, không copy hồ sơ nhạy cảm vào prototype. Capture local screenshots thay yêu cầu commit throwaway của skill vì Owner chưa cho phép commit.
