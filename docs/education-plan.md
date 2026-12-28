# Kế hoạch bổ sung mục Học vấn

**Trạng thái** Đã triển khai ngày 28/12/2026.

## Mục tiêu và vị trí

Đặt **Học vấn** sau **Kỹ năng**, trước **Liên hệ** trên trang chủ. Người xem đọc được toàn bộ thông tin mà không cần thao tác, và có thể đi đến trang CodeLab từ dòng đồ án.

## Nội dung hiển thị

### Trường Đại học Bách khoa – Đại học Đà Nẵng

- Công nghệ thông tin – Ngoại ngữ Nhật, 2022 – 2026
- Bốn kết quả dạng chữ lớn: GPA 3.40/4.0, Đồ án tốt nghiệp 8.50/10, JLPT N3, English B1
- Dưới điểm đồ án là liên kết CodeLab đến trang dự án theo ngôn ngữ đang dùng. Mô tả đồ án nằm ở trang đó.

### Trường THPT Nguyễn Trãi

- Chỉ có logo, tên trường và 2020 – 2022

## Bố cục

- Con số là điểm nhấn. Không khung, không nhãn màu, không đóng/mở. Hai trường ngăn cách bằng một đường kẻ mảnh, đại học trước.
- Logo 48 × 48 px bên trái, nền trắng ở cả hai giao diện. Rộng tối đa 768 px.
- Desktop: thời gian bên phải, bốn kết quả trên một hàng.
- Điện thoại: thời gian xuống dưới tên trường, kết quả xếp lưới 2 × 2.
- Màu nhấn chỉ dùng cho liên kết CodeLab.

## Các bước triển khai

- [x] Lấy hai logo từ Wikipedia tiếng Việt, kiểm tra đúng trường và độ nét. Lưu tại `public/education/dut.webp` và `public/education/nguyen-trai.webp`.
- [x] Lưu dữ liệu dùng chung trong `content/site.ts`. Bổ sung nội dung tiếng Việt, Anh và Nhật trong `content/dictionaries/`. Giữ nguyên điểm số và tên chứng chỉ ở cả ba bản.
- [x] Tạo `components/sections/education.tsx`, tái sử dụng `Section`.
- [x] Dùng slug `codelab` hiện có và hàm `projectPath` trong `content/seo.ts` để tạo liên kết theo ngôn ngữ hiện tại.
- [x] Chèn `Education` với ID `education` giữa `Skills` và `Contact` trong `app/[lang]/page.tsx`. Thêm mục này vào thanh điều hướng, sau Kỹ năng.

## Tiêu chí nghiệm thu

- [x] Hai trường hiển thị đúng dữ liệu, logo và thứ tự.
- [x] Liên kết mở đúng `/vi/projects/codelab`, `/en/projects/codelab` hoặc `/ja/projects/codelab` theo ngôn ngữ của trang.
- [x] Kiểm tra ba ngôn ngữ ở giao diện sáng và tối trên desktop và điện thoại. Không có chữ bị cắt hoặc cuộn ngang.
- [x] Chạy kiểm tra lint và build của dự án trước khi hoàn tất triển khai.
