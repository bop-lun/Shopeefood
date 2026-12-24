---
name: shopeefood-tracker
description: Quy tắc bảo trì và phát triển ứng dụng theo dõi thu nhập ShopeeFood single-file (index.html) trên GitHub Pages và iOS Safari.
---

# ShopeeFood Tracker

Áp dụng các quy tắc sau mỗi khi phân tích, sửa lỗi hoặc thêm tính năng cho dự án này:

## 1. Kiến trúc, render động & tương thích
- Giữ toàn bộ dự án là **single-file** `index.html` (HTML, CSS, JS nội tuyến, không thêm build step hay phụ thuộc ngoài).
- Đảm bảo chạy ổn định trên **GitHub Pages** và **iOS Safari** (lưu ý `safe-area-inset`, `100dvh`, input/picker trên iOS và `FileReader` khi nhập file).
- **Render động**: Với các danh sách nút/phần tử được render lại bằng JS (như `#quickChipsGrid`), luôn dùng **event delegation** trên phần tử cha thay vì gắn listener trực tiếp lên từng nút.

## 2. Phong cách giao diện & Motion
- Giữ thiết kế **minimalist monochrome** (nền sáng `#F2F2F7`, card trắng `#FFFFFF`, chữ trung tính) với màu nhấn duy nhất **`#FF6600`**.
- **Tối giản tuyệt đối (Apple/Swiss minimalism)**: Không tự ý thêm logo, nhãn phụ, icon trang trí hoặc trường nhập rườm rà (như ghi chú, phụ phí) làm chậm thao tác nhập đơn 1 tay trên iPhone.
- **Định dạng số liệu Việt Nam**: Luôn phân tách hàng nghìn bằng dấu chấm (`.`), giữ các ô nhập tiền mặc định trống khi mở form mới, và giữ gọn quy đổi đơn vị cạnh mục tiêu nếu có (ví dụ: `¥`).
- Giữ bố cục gọn gàng, bo góc đồng nhất (`--radius-card`, `--radius-btn`, `--radius-chip`), phân cấp chữ rõ ràng và dùng `tabular-nums` cho số liệu.
- **UI & Motion trên iOS Safari**: Khi làm animation SVG/CSS, luôn khai báo `transform-box: view-box`, `transform-origin` rõ ràng theo tọa độ `viewBox`, và đồng bộ `transition` cùng `var(--dur-sync) var(--ease-out)`.

## 3. An toàn dữ liệu, `localStorage` & Import/Export
- Mọi thao tác đọc/ghi `localStorage` và import/export JSON phải bọc trong `try/catch` và thông báo lỗi rõ ràng cho người dùng khi thất bại (không làm treo giao diện hoặc mất dữ liệu hiện tại).
- **Không đổi tên key lưu trữ cũ**:
  - `STORAGE_KEY = 'shopeefood_minimal_v1'`
  - `LEGACY_KEY = 'shopeefood_pro_v2'`
- Giữ nguyên cơ chế migrate từ `LEGACY_KEY` và bảo toàn các trường dữ liệu cũ (như `bonus` của đơn hàng) khi chuẩn hóa, sửa hoặc gộp dữ liệu.
- **Sao lưu & Import**: Luôn xử lý ký tự BOM (`\uFEFF`), JSON bị bọc chuỗi (double-encoded) và các wrapper phổ biến (`data`, `backup`, `state`, `payload`, `content`, hoặc dump theo key `STORAGE_KEY`/`LEGACY_KEY`) trước khi báo lỗi định dạng; chỉ ghi đè `localStorage` sau khi người dùng xác nhận (**Gộp dữ liệu** hoặc **Ghi đè**).

## 4. Quy trình làm việc & kiểm thử bắt buộc
- **Tiết kiệm ngữ cảnh (Token)**: Chỉ tìm kiếm từ khóa và đọc đúng các hàm/khối HTML/CSS/JS liên quan trong `index.html`, tránh đọc lặp lại toàn bộ file nếu không cần thiết.
- Trước khi sửa code chính (`index.html`), luôn đọc toàn bộ phần code liên quan và liệt kê ngắn gọn:
  1. Nguyên nhân / phần code liên quan.
  2. Những chỗ dự kiến sẽ sửa (tên hàm, khối HTML/JS).
  3. Cách đảm bảo giữ nguyên key `localStorage` và dữ liệu cũ.
- **Giao tiếp & Câu hỏi mở**: Ở cuối bước lập kế hoạch (trước khi sửa code), nếu có điểm chưa rõ hoặc có nhiều cách triển khai, luôn chủ động đặt 2–3 câu hỏi mở/ngắn gọn (kèm gợi ý mặc định hợp lý) để người dùng dễ chọn và trả lời nhanh trước khi duyệt.
- Chờ người dùng duyệt kế hoạch rồi mới thực hiện chỉnh sửa.
- **Kiểm thử bắt buộc**: Sau mỗi lần sửa `index.html`, phải tự kiểm tra cú pháp JS bằng `node` (`new Function`) và test nhanh các edge case (dữ liệu rỗng, trùng lặp, dữ liệu cũ), sau đó tóm tắt ngắn gọn các thay đổi.
