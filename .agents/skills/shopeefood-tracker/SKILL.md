---
name: shopeefood-tracker
description: Quy tắc bảo trì và phát triển ứng dụng theo dõi thu nhập ShopeeFood single-file (index.html) trên GitHub Pages và iOS Safari.
---

# ShopeeFood Tracker

Áp dụng các quy tắc sau mỗi khi phân tích, sửa lỗi hoặc thêm tính năng cho dự án này:

## 1. Kiến trúc & tương thích
- Giữ toàn bộ dự án là **single-file** `index.html` (HTML, CSS, JS nội tuyến, không thêm build step hay phụ thuộc ngoài).
- Đảm bảo chạy ổn định trên **GitHub Pages** và **iOS Safari** (lưu ý `safe-area-inset`, `100dvh`, input/picker trên iOS và `FileReader` khi nhập file).

## 2. Phong cách giao diện
- Giữ thiết kế **minimalist monochrome** (nền sáng `#F2F2F7`, card trắng `#FFFFFF`, chữ trung tính) với màu nhấn duy nhất **`#FF6600`**.
- Giữ bố cục gọn gàng, bo góc đồng nhất (`--radius-card`, `--radius-btn`, `--radius-chip`), phân cấp chữ rõ ràng và dùng `tabular-nums` cho số liệu.

## 3. An toàn dữ liệu & `localStorage`
- Mọi thao tác đọc/ghi `localStorage` và import/export JSON phải bọc trong `try/catch` và thông báo lỗi rõ ràng cho người dùng khi thất bại (không làm treo giao diện hoặc mất dữ liệu hiện tại).
- **Không đổi tên key lưu trữ cũ**:
  - `STORAGE_KEY = 'shopeefood_minimal_v1'`
  - `LEGACY_KEY = 'shopeefood_pro_v2'`
- Giữ nguyên cơ chế migrate từ `LEGACY_KEY` và bảo toàn các trường dữ liệu cũ (như `bonus` của đơn hàng) khi chuẩn hóa, sửa hoặc gộp dữ liệu.
- Khi import JSON, giữ bước loại bỏ ký tự BOM (`\uFEFF`), hỗ trợ an toàn các wrapper/định dạng backup cũ và chỉ ghi đè `localStorage` sau khi người dùng xác nhận (**Gộp dữ liệu** hoặc **Ghi đè**).

## 4. Quy trình làm việc
- Trước khi sửa code chính (`index.html`), luôn đọc toàn bộ phần code liên quan và liệt kê ngắn gọn:
  1. Nguyên nhân / phần code liên quan.
  2. Những chỗ dự kiến sẽ sửa (tên hàm, khối HTML/JS).
  3. Cách đảm bảo giữ nguyên key `localStorage` và dữ liệu cũ.
- Chờ người dùng duyệt kế hoạch rồi mới thực hiện chỉnh sửa.
- Sau khi sửa xong, tự kiểm tra lại cú pháp JS và tóm tắt ngắn gọn các thay đổi.
