# MV Gym (Music-Voice Gym)

Web chấm cao độ giọng hát, luyện cảm âm và học nhạc lý. Chạy hoàn toàn trên trình duyệt: video, micro và tiến độ học đều ở trên máy người dùng, không gửi đi đâu.

## Tính năng
- **Trang chủ** (`/`): các mục chia 4 nhóm, kèm mục mới dùng gần đây. Mỗi mục có nút **Hướng dẫn** giải thích cách dùng.
- **Chấm bài hát** (`/cham-bai`): thả video tự hát và video karaoke, nhập phút bắt đầu, trang so cao độ với tông của beat và chấm từng câu.
- **Luyện thanh** (`/thanh`): 6 mẫu luyện thanh lên dần theo lượt, nốt chạy theo thời gian, đàn hát cùng, chấm từng nốt bằng micro và cho điểm % cuối bài. Thêm mẫu ở `src/content/vocalises.ts`.
- **Hát theo nốt** (`/hat`): phát một nốt, nghe micro, kim chỉ lệch bao nhiêu cent. Micro cần HTTPS (GitHub Pages là được).
- **Đoán nốt** (`/dan`): phát một nốt, bấm phím đàn để trả lời.
- **Học nhạc** (`/hoc-nhac`): sổ tay nhạc lí cho người tự làm nhạc, 31 bài chia 7 phần (nhạc lí nền tảng; quãng, âm giai, hợp âm; sáng tác; mix, master; dạy dùng Ableton; thực hành hát theo), cộng nhóm **Kiểm tra nhạc lý** (4 bài Nhạc lý căn bản có ví dụ nghe và bài kiểm tra cuối bài). Bấm “Đánh dấu đã học” để lưu tiến độ, đăng nhập thì đồng bộ qua Firebase. Link cũ `/hoc` tự chuyển sang nhóm Kiểm tra nhạc lý.
- **Kiến thức âm nhạc** (`/kien-thuc`): các dòng nhạc Việt Nam và Mỹ, Anh, Hàn, Trung, Nhật, tìm không cần dấu.
- **Tạo SFX** (`/sfx`): tạo tiếng hiệu ứng cho game (nhảy, nhặt xu, bắn, nổ...), chỉnh bằng thanh trượt, xuất WAV, lưu thư viện.

## Chạy và build
```bash
npm install
npm run dev      # chạy thử ở máy
npm run build    # xuất ra thư mục dist/
```
Đẩy lên nhánh `main` thì GitHub Actions tự build và deploy lên GitHub Pages (Settings → Pages → Source: GitHub Actions).

## Cấu trúc
Chi tiết bản đồ thư mục, cách thêm mục, bài học, khóa lưu trữ và quy ước code: xem `CLAUDE.md`. Tóm tắt:
- `src/features/<muc>/`: mỗi mục một thư mục (trang, phần xử lý, CSS riêng).
- `src/content/`: nội dung dạng dữ liệu (bài Nhạc lý, mẫu luyện thanh, dòng nhạc, nhóm Học nhạc).
- `src/lib/`: phần dùng chung (âm thanh, micro, lưu trữ, đồng bộ). `src/lib/pitchCore.js` là lõi chấm cao độ (YIN + so phổ 10 cent), kiểm thử: `npm run test:core -- giong.f32 karaoke.f32 155`.
- `public/hoc-nhac/`: nội dung sổ tay Học nhạc (trang tĩnh nhúng iframe), sinh bằng `python3 scripts/hoc-nhac/import.py web-goc.html [thu-muc-hat-theo]`.
- `DESIGN.md`: quy tắc giao diện. Biến CSS ở `src/index.css`.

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

### Phân tích bài hát
- **Bản ca sĩ hát:** AI tách bài thành 4 lớp (giọng, trống, bass, còn lại), chép giai điệu và bass thành nốt (Đô Rê Mi và C D E), đo giọng hát lệch nhạc nền bao nhiêu cent (đúng tông chưa), kèm tông, BPM, hợp âm theo thời gian. Cuộn nốt và piano sáng phím chạy theo bản nhạc để bấm thử.
- **Karaoke:** tông, BPM, vòng hợp âm, cách lấy tông trước khi hát; thử chép giai điệu nếu bản karaoke có đàn dẫn. Tách lớp bằng AI là tùy chọn.
- **Giọng hát mộc:** tự hát một ý tưởng không cần nhạc, trang chép nốt, đoán tông, gợi ý nhịp và hợp âm đệm (có nút đàn thử), nhận xét khung giai điệu và nút chép kết quả để hỏi AI.
- Tải được file MIDI (giai điệu, bass, hợp âm) và WAV từng lớp đã tách. Mọi thứ chạy trên trình duyệt, cùng mô hình AI với So với ca sĩ.
- Giới hạn: hợp âm chỉ phân biệt trưởng/thứ, nhịp và tông là ước lượng; trang chưa tự gọi tên từng nhạc cụ trong lớp "Còn lại".

### Giọng của bạn
- **Khám phá giọng:** hát vào micro, đàn piano đủ phím (hoặc bảng quãng giọng) sáng theo nốt đang hát, hiện tên nốt (tùy chọn Đô Rê Mi / C D E), lệch bao nhiêu cent, nốt đó thuộc quãng những loại giọng nào; hát nhiều nốt thì đoán dần tông và loại giọng. Chọn Nam/Nữ để lọc.
- Đo quãng giọng bằng micro (trượt xuống nốt thấp nhất, trượt lên nốt cao nhất; chỉ nhận nốt giữ vững khoảng nửa giây), đoán loại giọng, bản đồ giọng trên piano.
- Gợi ý tông: nhập nốt thấp/cao nhất và tông gốc của bài, trang tính nên nâng/hạ bao nhiêu nửa cung. Phân tích bài hát cũng tự gợi ý khi đã đo quãng.

### Đăng nhập và đồng bộ (Firebase)
- Điền cấu hình web của project Firebase vào `src/lib/firebaseConfig.ts`. Để `null` thì web ẩn nút đăng nhập, dữ liệu chỉ lưu trên máy như cũ.
- Đăng nhập Google, dữ liệu ở Firestore `users/{uid}/kv/{khóa}`. Firestore Rules phải chỉ cho chính chủ đọc/ghi:
```
match /users/{uid}/{document=**} { allow read, write: if request.auth != null && request.auth.uid == uid; }
```
- Lần đầu đăng nhập trên một máy, dữ liệu máy đó được gộp với dữ liệu trên tài khoản; sau đó bản sửa mới nhất thắng và máy khác nhận ngay.
- Mã đồng bộ (`src/lib/sync.ts`) không gọi Firebase trực tiếp mà đi qua giao diện `SyncBackend` (`src/lib/backend/types.ts`). Đổi sang Supabase hay server riêng: viết `src/lib/backend/<ten>.ts` cài đặt 4 hàm `onAuth/login/logout/watch/put` rồi đổi một dòng trong `sync.ts`. Dữ liệu chỉ là 7 cặp khóa → chuỗi JSON nên chuyển dữ liệu cũ sang rất đơn giản.
- Lượt dùng Firestore cho mỗi người: mở web khi đã đăng nhập tốn tối đa 7 lượt đọc (mở lại trong vòng 30 phút gần như 0); lưu được gom lại, đẩy lên sau 10 giây yên lặng hoặc khi ẩn tab, nên một buổi luyện chỉ vài lượt ghi.
