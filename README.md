# Chấm cao độ karaoke

Web tự chấm cao độ giọng hát so với beat karaoke, kèm 2 chế độ luyện cảm âm: hát theo nốt (dùng micro) và đoán nốt trên đàn. Chạy hoàn toàn trong trình duyệt: video được đọc ngay trên máy người dùng, không tải lên đâu.

## Cách dùng
1. Chọn video bạn hát và video karaoke (hoặc một video có cả giọng và beat).
2. Điền phút trên karaoke nơi chữ đầu tiên bạn hát bắt đầu (ví dụ `2:35`).
3. Bấm **Chấm điểm**.

Kết quả: mức lệch tông (cent), tỉ lệ nốt giữ đều, tầm giọng, đường cao độ, bảng chấm từng câu và bảng so sánh các bài đã chấm (lưu trong trình duyệt).

## Cách hoạt động
- `core.js`: đo cao độ giọng bằng YIN (khung 20 ms), đọc phổ beat bằng FFT, so phổ 10 cent để tìm độ lệch tông (trong ±120 cent), chấm từng câu.
- Chế độ một file dùng dải bass 50–200 Hz của beat làm mốc nên chỉ là ước lượng.
- `test/`: kiểm thử bằng Node với âm thanh float32 mono 22050 Hz xuất từ ffmpeg.

## Giới hạn
- Karaoke không có giọng mẫu nên đây là so với tông và hợp âm của beat, không so từng nốt với ca sĩ.
- Chưa chấm nhịp.
- Giới hạn dung lượng là RAM máy người dùng.
