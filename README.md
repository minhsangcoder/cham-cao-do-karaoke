# Cảm âm

Web chấm cao độ giọng hát, luyện cảm âm và học nhạc lý. Chạy hoàn toàn trên trình duyệt: video, micro và tiến độ học đều ở trên máy người dùng, không gửi đi đâu.

## Tính năng
- **Chấm bài hát** (`/`): thả video tự hát và video karaoke, nhập phút bắt đầu, trang so cao độ với tông của beat và chấm từng câu.
- **Luyện thanh** (`/thanh`): 6 mẫu luyện thanh lên dần theo lượt, nốt chạy theo thời gian, đàn hát cùng, chấm từng nốt bằng micro và cho điểm % cuối bài. Thêm mẫu ở `src/content/vocalises.ts`.
- **Hát theo nốt** (`/hat`): phát một nốt, nghe micro, kim chỉ lệch bao nhiêu cent. Micro cần HTTPS (GitHub Pages là được).
- **Đoán nốt** (`/dan`): phát một nốt, bấm phím đàn để trả lời.
- **Nhạc lý** (`/hoc`): bài học có ví dụ nghe được và bài kiểm tra cuối bài.

## Chạy và build
```bash
npm install
npm run dev      # chạy thử ở máy
npm run build    # xuất ra thư mục dist/
```
Đẩy lên nhánh `main` thì GitHub Actions tự build và deploy lên GitHub Pages (Settings → Pages → Source: GitHub Actions).

## Cấu trúc
- `src/lib/pitchCore.js`: lõi chấm cao độ (YIN + so phổ 10 cent). Kiểm thử: `npm run test:core -- giong.f32 karaoke.f32 155`.
- `src/lib/audio.ts`: tiếng đàn tổng hợp, đo cao độ thời gian thực.
- `src/content/`: bài học. **Thêm bài mới**: tạo file trong `src/content/lessons/` theo kiểu `Lesson` ở `src/content/types.ts`, rồi thêm vào danh sách trong `src/content/index.ts`.
- `src/pages/`: các trang. `src/components/Piano.tsx`: bàn phím đàn dùng chung.
- `DESIGN.md`: hệ thiết kế (tối, kiểu trình phát nhạc, màu nhấn san hô). Biến CSS ở `src/index.css`.

## Giới hạn
- Karaoke không có giọng mẫu nên chấm bài hát là so với tông và hợp âm của beat, chưa chấm nhịp.
- Chế độ một video có cả giọng và beat chỉ là ước lượng.

### Luyện thanh: âm cần hát và tự điều chỉnh
- Dưới mỗi nốt hiện âm cần hát (Na a á a, Nồ ô ố ô, Mi a á a...), đổi ở ô "Âm để hát".
- "Tự điều chỉnh": trượt liên tiếp mấy nốt cao khi đang đi lên thì lượt sau tự hạ xuống; trượt liên tiếp mấy nốt trầm khi đang đi xuống thì tự nâng lên. Dừng sau 3 lần đổi hướng.
