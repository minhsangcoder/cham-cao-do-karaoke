# Thiết kế Cảm âm

Gốc: "Design System Inspired by Spotify" (VoltAgent/awesome-design-md), đã chỉnh cho tiếng Việt. Mọi giá trị là biến CSS ở đầu `src/index.css`; dùng biến, không viết mã màu mới.

## Cảm giác chung
- Nền tối kiểu trình phát nhạc: giao diện lùi lại, nội dung (nốt nhạc, biểu đồ, bài học) nổi lên.
- Một màu nhấn duy nhất là san hô `--accent` (#ff6b4a), chỉ dùng cho việc có chức năng: nút chính, nút phát, mục đang chọn, tiến độ, đáp án đúng. Không dùng để trang trí hay làm nền lớn.
- Còn lại là thang xám: `--bg` #121212 → `--surface` #181818 → `--surface-2` #1f1f1f → `--card` #252525. Tạo chiều sâu bằng độ sáng nền, không dùng viền xám thô.
- Màu trạng thái: `--negative` (lỗi, sai), `--warning`, `--info`.

## Chữ
- Font Be Vietnam Pro (đủ dấu tiếng Việt). Đậm 800 cho tiêu đề trang, 700 cho nút và nhấn mạnh, 600 cho tiêu đề phụ, 400 cho thân bài.
- Chữ trên nút **không viết hoa toàn bộ** (tiếng Việt có dấu viết hoa khó đọc).
- Bài học đọc dài (`.lesson-body`, `.prose`) dùng dòng thưa 1.65, chữ `--muted-2`, phần đậm màu trắng.

## Hình khối
- Nút hình viên thuốc (`--pill`); nút phát tròn (`.btn-play`). Lớp có sẵn: `.btn-primary`, `.btn-outline`, `.seg` (nhóm nút chọn một).
- Thẻ `.card` bo `--r-card` (8px); khung lớn bo `--r-panel` (16px). Ô nhập và select cũng hình viên thuốc.
- Bóng: `--shadow-md` cho thẻ khi rê chuột, `--shadow-lg` cho menu nổi.
- Vùng bấm tối thiểu 44px (điện thoại).

## Bố cục
- Máy tính: thanh menu trái 240px + vùng nội dung. Dưới 896px: menu thành thanh dưới đáy.
- Trang bọc trong `.page` (rộng tối đa 1200px), đầu trang `.page-head` gồm `h1` và một câu mô tả `.muted`.
- Lưới có sẵn: `.grid2` (cột cài đặt bên trái, kết quả bên phải), `.grid-cards`, `.stats` / `.stat` cho ô số liệu.
- Bảng nhiều cột trên điện thoại dùng `.rtable` (mỗi ô có `data-l` làm nhãn).

## Không nên
- Không thêm màu thương hiệu thứ hai.
- Không dùng nền sáng cho vùng chính.
- Không làm nút vuông.
- Không viết style trong code (`style={{...}}`) cho thứ lặp lại; thêm lớp CSS.
