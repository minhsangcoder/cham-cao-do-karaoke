# MV Gym (Music-Voice Gym)

Web chấm cao độ giọng hát, luyện cảm âm và học nhạc lý. Chạy hoàn toàn trên trình duyệt: video, micro và tiến độ học đều ở trên máy người dùng, không gửi đi đâu.

## Tính năng
- **Trang chủ** (`/`): các mục chia 4 nhóm, kèm mục mới dùng gần đây. Mỗi mục có nút **Hướng dẫn** giải thích cách dùng.
- **Chấm bài hát** (`/cham-bai`): thả video tự hát và video karaoke, nhập phút bắt đầu, trang so cao độ với tông của beat và chấm từng câu.
- **Luyện thanh** (`/thanh`): 6 mẫu luyện thanh lên dần theo lượt, nốt chạy theo thời gian, đàn hát cùng, chấm từng nốt bằng micro và cho điểm % cuối bài. Thêm mẫu ở `src/content/vocalises.ts`.
- **Hát theo nốt** (`/hat`): phát một nốt, nghe micro, kim chỉ lệch bao nhiêu cent. Micro cần HTTPS (GitHub Pages là được).
- **Đoán nốt** (`/dan`): phát một nốt, bấm phím đàn để trả lời.
- **Đệm guitar** (`/guitar`): quạt theo 10 điệu, micro chấm từng nhát đúng, sớm, chậm, thiếu; đưa file nhạc vào để lấy hợp âm theo ô nhịp, gợi ý capo, điệu và 4 bước tập theo bài.
- **Học nhạc** (`/hoc-nhac`): sổ tay nhạc lí cho người tự làm nhạc, 30 bài chia 7 phần (nhạc lí nền tảng; quãng, âm giai, hợp âm; sáng tác; mix, master; dạy dùng Ableton; thực hành hát theo), cộng **Lộ trình nhạc lý 7 bậc** (23 bài từ nốt nhạc tới hợp âm, 2 chế độ Người mới và Có nền tảng, có bản nhạc nghe được và bài kiểm tra). Bấm “Đánh dấu đã học” để lưu tiến độ, đăng nhập thì đồng bộ qua Firebase. Link cũ `/hoc` tự chuyển sang lộ trình này.
- **Kiến thức âm nhạc** (`/kien-thuc`): các dòng nhạc Việt Nam và Mỹ, Anh, Hàn, Trung, Nhật, tìm không cần dấu.
- **Phòng thu** (`/phong-thu`): chỉnh giọng rồi trộn với nhạc nền. Thu ngay trên beat, dùng bản đã ghi hoặc file (cả video); giảm ồn, bỏ tiếng lặt vặt, đóng tune (sửa được từng nốt), mix, master, 8 kiểu có sẵn; tải M4A, WAV, riêng giọng hoặc video đã thay tiếng. Chạy hết trên trình duyệt.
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
- `src/lib/`: phần dùng chung (âm thanh, micro, lưu trữ). `src/lib/pitchCore.js` là lõi chấm cao độ (YIN + so phổ 10 cent), kiểm thử: `npm run test:core -- giong.f32 karaoke.f32 155`. Phần âm thanh của Phòng thu: `npm run test:studio`.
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
- **Nhịp và hợp âm:** AI dò từng phách và phách đầu ô nhịp (Beat This! bản nhỏ, 4,9 MB), AI dò hợp âm (BTC, 6,5 MB) rồi web sửa lại theo tông, nốt bass và vị trí trong ô nhịp. Trên 89 đoạn nhạc GTZAN không dùng lúc chỉnh, điểm khớp phách (F1, sai số 70 ms) là 0,87 so với 0,42 của cách cũ, phách đầu ô 0,75. Trên 15 beat mẫu của web, hợp âm ba nốt đúng 87% thời gian so với 59%. Yếu ở lo-fi, R&B, funk và slow rock (hay đếm thành nhịp chia ba). Không tải được AI thì tự lùi về cách cũ. Giấy phép: `public/nhan-dien/GIAY-PHEP.txt`. Kiểm tra: `npm run test:nghe`.
- **Bài đã phân tích:** 20 bài gần nhất cất trên máy (IndexedDB) kèm tiếng và các lớp đã tách, mở lại không cần file.
- **Nhạc cụ trong bài:** AI (EfficientAT, dạy thêm trên OpenMIC-2018, 8,6 MB, nằm sẵn trong web) liệt kê nhạc cụ và đoạn xuất hiện. Trên phần dữ liệu kiểm tra chưa học, báo đúng khoảng 90% và bắt được khoảng 80%; yếu ở bass, organ, sáo, clarinet, accordion. Chưa biết nhạc cụ dân tộc Việt Nam. Giấy phép: `public/nhan-dien/GIAY-PHEP.txt`. Kiểm tra: `npm run test:nhac-cu`.

### Giọng của bạn
- **Khám phá giọng:** hát vào micro, đàn piano đủ phím (hoặc bảng quãng giọng) sáng theo nốt đang hát, hiện tên nốt (tùy chọn Đô Rê Mi / C D E), lệch bao nhiêu cent, nốt đó thuộc quãng những loại giọng nào; hát nhiều nốt thì đoán dần tông và loại giọng. Chọn Nam/Nữ để lọc.
- Đo quãng giọng bằng micro (trượt xuống nốt thấp nhất, trượt lên nốt cao nhất; chỉ nhận nốt giữ vững khoảng nửa giây), đoán loại giọng, bản đồ giọng trên piano.
- Gợi ý tông: nhập nốt thấp/cao nhất và tông gốc của bài, trang tính nên nâng/hạ bao nhiêu nửa cung. Phân tích bài hát cũng tự gợi ý khi đã đo quãng.

### Lưu dữ liệu
- Không có đăng nhập. Mọi kết quả nằm trong localStorage của máy đang dùng.
- Từ 21/12/2026 đến 24/12/2026 web từng có đăng nhập Google và đồng bộ bằng Firebase (Firestore `users/{uid}/kv/{khóa}`). `src/lib/oldAccount.ts` tải kết quả cũ về máy và xóa tài khoản, không ghi gì lên. Khi trên Firebase không còn tài khoản nào thì gỡ được: `oldAccount*.ts`, `firebaseConfig.ts`, `OldAccountNotice`, `DeleteAccountPage` và thư viện `firebase`.
