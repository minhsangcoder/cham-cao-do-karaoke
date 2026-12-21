# Cảm âm

Web chấm cao độ giọng hát, luyện cảm âm và học nhạc lý. Chạy hoàn toàn trên trình duyệt: video, micro và tiến độ học đều ở trên máy người dùng, không gửi đi đâu.

## Tính năng
- **Chấm bài hát** (`/`): thả video tự hát và video karaoke, nhập phút bắt đầu, trang so cao độ với tông của beat và chấm từng câu.
- **Luyện thanh** (`/thanh`): 6 mẫu luyện thanh lên dần theo lượt, nốt chạy theo thời gian, đàn hát cùng, chấm từng nốt bằng micro và cho điểm % cuối bài. Thêm mẫu ở `src/content/vocalises.ts`.
- **Hát theo nốt** (`/hat`): phát một nốt, nghe micro, kim chỉ lệch bao nhiêu cent. Micro cần HTTPS (GitHub Pages là được).
- **Đoán nốt** (`/dan`): phát một nốt, bấm phím đàn để trả lời.
- **Nhạc lý** (`/hoc`): bài học có ví dụ nghe được và bài kiểm tra cuối bài.
- **Học nhạc** (`/hoc-nhac`): sổ tay nhạc lí cho người tự làm nhạc, 31 bài chia 7 phần (nhạc lí nền tảng; quãng, âm giai, hợp âm; sáng tác; mix, master; dạy dùng Ableton; thực hành hát theo). Bấm “Đánh dấu đã học” để lưu tiến độ, đăng nhập thì đồng bộ qua Firebase.

## Chạy và build
```bash
npm install
npm run dev      # chạy thử ở máy
npm run build    # xuất ra thư mục dist/
```
Đẩy lên nhánh `main` thì GitHub Actions tự build và deploy lên GitHub Pages (Settings → Pages → Source: GitHub Actions).

## Cấu trúc
Chi tiết bản đồ thư mục, cách thêm mục, bài học, khóa lưu trữ và quy ước code: xem `CLAUDE.md`.
- `src/lib/pitchCore.js`: lõi chấm cao độ (YIN + so phổ 10 cent). Kiểm thử: `npm run test:core -- giong.f32 karaoke.f32 155`.
- `src/lib/audio.ts`: tiếng đàn tổng hợp, đo cao độ thời gian thực.
- `src/content/`: bài học. **Thêm bài mới**: tạo file trong `src/content/lessons/` theo kiểu `Lesson` ở `src/content/types.ts`, rồi thêm vào danh sách trong `src/content/index.ts`.
- `src/pages/`: các trang. `src/components/Piano.tsx`: bàn phím đàn dùng chung.
- `public/hoc-nhac/`: nội dung mục Học nhạc (trang tĩnh, nhúng bằng iframe, mở `?muc=<id>` chỉ hiện một bài). Sinh từ web gốc 1 file bằng `python3 scripts/hoc-nhac/import.py web-goc.html [thu-muc-hat-theo]`; tên các phần ở `src/content/hocNhac.ts`.
- `DESIGN.md`: hệ thiết kế (tối, kiểu trình phát nhạc, màu nhấn san hô). Biến CSS ở `src/index.css`.

## Giới hạn
- Karaoke không có giọng mẫu nên chấm bài hát là so với tông và hợp âm của beat, chưa chấm nhịp.
- Chế độ một video có cả giọng và beat chỉ là ước lượng.

### Luyện thanh: âm cần hát và tự điều chỉnh
- Dưới mỗi nốt hiện âm cần hát (Na a á a, Nồ ô ố ô, Mi a á a...), đổi ở ô "Âm để hát".
- "Tự điều chỉnh": trượt liên tiếp mấy nốt cao khi đang đi lên thì lượt sau tự hạ xuống; trượt liên tiếp mấy nốt trầm khi đang đi xuống thì tự nâng lên. Dừng sau 3 lần đổi hướng.

### So với ca sĩ
- Đưa bài gốc và bản bạn hát vào, trang lấy giọng ca sĩ rồi so từng nốt (lệch bao nhiêu cent) và lúc vào nốt (sớm/trễ).
- Ba cách lấy giọng ca sĩ: AI tách giọng (htdemucs của Meta, giấy phép MIT, qua thư viện `demucs-web` + `onnxruntime-web`, mô hình ~180 MB tải từ Hugging Face một lần rồi trình duyệt giữ lại), file acapella có sẵn, hoặc bài gốc trừ bản karaoke cùng bản phối.
- Chạy hoàn toàn trên máy người dùng. Máy có WebGPU tách nhanh; máy chỉ có CPU khoảng 3–4 giây xử lý cho mỗi giây nhạc, nên điền giây bắt đầu để chỉ tách đúng đoạn cần.

### Đăng nhập và đồng bộ (Firebase)
- Điền cấu hình web của project Firebase vào `src/lib/firebaseConfig.ts`. Để `null` thì web ẩn nút đăng nhập, dữ liệu chỉ lưu trên máy như cũ.
- Đăng nhập Google, dữ liệu ở Firestore `users/{uid}/kv/{khóa}`. Firestore Rules phải chỉ cho chính chủ đọc/ghi:
```
match /users/{uid}/{document=**} { allow read, write: if request.auth != null && request.auth.uid == uid; }
```
- Lần đầu đăng nhập trên một máy, dữ liệu máy đó được gộp với dữ liệu trên tài khoản; sau đó bản sửa mới nhất thắng và máy khác nhận ngay.
- Mã đồng bộ (`src/lib/sync.ts`) không gọi Firebase trực tiếp mà đi qua giao diện `SyncBackend` (`src/lib/backend/types.ts`). Đổi sang Supabase hay server riêng: viết `src/lib/backend/<ten>.ts` cài đặt 4 hàm `onAuth/login/logout/watch/put` rồi đổi một dòng trong `sync.ts`. Dữ liệu chỉ là 7 cặp khóa → chuỗi JSON nên chuyển dữ liệu cũ sang rất đơn giản.
- Lượt dùng Firestore cho mỗi người: mở web khi đã đăng nhập tốn tối đa 7 lượt đọc (mở lại trong vòng 30 phút gần như 0); lưu được gom lại, đẩy lên sau 10 giây yên lặng hoặc khi ẩn tab, nên một buổi luyện chỉ vài lượt ghi.
