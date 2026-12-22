# Thiết kế MV Gym

Gốc: "Design System Inspired by Spotify" (VoltAgent/awesome-design-md), đã chỉnh cho tiếng Việt. Mọi giá trị là biến CSS ở đầu `src/index.css`; dùng biến, không viết mã màu mới.

## Cảm giác chung
- Nền tối kiểu trình phát nhạc: giao diện lùi lại, nội dung (nốt nhạc, biểu đồ, bài học) nổi lên.
- Một màu nhấn duy nhất là san hô `--accent` (#ff6b4a), chỉ dùng cho việc có chức năng: nút chính, nút phát, mục đang chọn, tiến độ, đáp án đúng. Không dùng để trang trí hay làm nền lớn.
- Còn lại là thang xám: `--bg` #121212 → `--surface` #181818 → `--surface-2` #1f1f1f → `--card` #252525. Tạo chiều sâu bằng độ sáng nền, không dùng viền xám thô.
- Màu trạng thái: `--negative` (lỗi, sai), `--warning`, `--info`.

## Gọn và ít chữ
- Mở một mục ra là thấy ngay chỗ để làm: nút, ô nhập, kết quả. Không có đoạn giải thích trên trang.
- Giải thích nằm sau nút **Hướng dẫn** cạnh tên trang (chấm cam báo chưa đọc, đọc rồi thì mất). Cách đọc một thẻ kết quả nằm sau dấu **?** cạnh tên thẻ.
- Tùy chọn ít dùng gom vào **Tùy chọn thêm**. Bảng trống thì ẩn.
- Nhãn nút và nhãn ô ngắn, 1 đến 4 chữ.

## Chuyển động
- Bấm là có phản hồi: sóng lan từ chỗ bấm, nút lún xuống, viên trắng của `.seg` trượt sang mục mới, ô chọn là công tắc gạt.
- Đổi trang: các thẻ trượt lên lần lượt. Có kết quả: số đếm lên. Làm đúng: nốt nhạc bay lên (`burst`), chỉ dùng cho lúc làm đúng hoặc điểm cao.
- Nhanh và nhẹ: `--fast` cho phản hồi bấm, `--mid` cho ngăn kéo và chuyển trang, cùng một nhịp `--ease`. Không có gì tự chạy mãi, trừ hình chờ kết quả.
- Máy bật giảm chuyển động thì tắt hết.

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
- Máy tính: thanh menu trái 240px chia 4 nhóm + vùng nội dung. Dưới 896px: thanh dưới đáy 5 ô (Trang chủ và 4 nhóm), bấm một nhóm thì ngăn kéo hiện các mục trong nhóm.
- Trang bọc trong `.page` (rộng tối đa 1200px), đầu trang là `PageHead`: tên trang và nút Hướng dẫn, không có câu mô tả.
- Lưới có sẵn: `.grid2` (cột cài đặt bên trái, kết quả bên phải), `.grid2.play` (chỗ chơi bên trái, cài đặt bên phải), `.grid-cards`, `.stats` / `.stat` cho ô số liệu.
- Bảng nhiều cột trên điện thoại dùng `.rtable` (mỗi ô có `data-l` làm nhãn).

## Không nên
- Không thêm màu thương hiệu thứ hai.
- Không dùng nền sáng cho vùng chính.
- Không làm nút vuông.
- Không viết style trong code (`style={{...}}`) cho thứ lặp lại; thêm lớp CSS.
