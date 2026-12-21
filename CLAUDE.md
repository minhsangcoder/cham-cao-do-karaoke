# Cảm âm (vocal-gym): ghi chú cho AI

Web luyện hát và học nhạc tiếng Việt. React 19 + Vite + TypeScript, HashRouter, deploy GitHub Pages khi đẩy lên `main` (`.github/workflows/deploy.yml`). Mọi xử lý âm thanh chạy trên trình duyệt. Đọc file này trước, chỉ mở file khác khi cần sửa đúng chỗ đó.

## Bản đồ thư mục
- `src/sections.tsx`: **danh sách mục** (menu + đường dẫn + trang). Trang tải lười (lazy).
- `src/App.tsx`: khung web (menu, vùng nội dung, chân trang). Ít khi cần sửa.
- `src/pages/<Trang>.tsx`: mỗi mục một trang. CSS riêng của trang để ở `<Trang>.module.css` cạnh trang.
- `src/components/`: thành phần dùng chung: `Piano` (bàn phím), `FileDrop` (thả file), `Account` (đăng nhập), `Icons` (icon SVG).
- `src/content/`: **nội dung dạng dữ liệu**, không có giao diện.
  - `lessons/*.ts` + `index.ts` + `types.ts`: khóa "Nhạc lý" (bài, ví dụ nghe, câu hỏi).
  - `vocalises.ts`: mẫu luyện thanh. `genres.ts`: dòng nhạc (mục Kiến thức âm nhạc).
  - `hocNhac.ts`: nhóm của mục "Học nhạc". `hocNhac.gen.ts` là file sinh tự động.
- `src/lib/`: logic không có giao diện.
  - `audio.ts`: AudioContext dùng chung, phát nốt, YIN đo cao độ, tên nốt. `mic.ts`: mở/tắt micro.
  - `pitchCore.js`: lõi chấm bài hát (có test `npm run test:core`). `vocalScore.ts`: chấm luyện thanh. `singerCompare.ts` + `sepWorker.ts`: so với ca sĩ (tách giọng AI).
  - `storage.ts`: lưu localStorage, `KEYS` (tên khóa) và `MERGE` (cách gộp khi đồng bộ). `sync.ts` + `backend/`: đồng bộ Firebase.
  - `progress.ts`, `hocNhacProgress.ts`: tiến độ học.
  - `sfx/`: mục "Tạo SFX" (tiếng hiệu ứng cho game). `params.ts` khai báo mọi thông số (thanh trượt đọc từ đây), `synth.ts` tạo tiếng từng mẫu, `presets.ts` các kiểu tiếng có sẵn, `wav.ts` xuất WAV, `useSfxEditor.ts` trạng thái trang, `library.ts` thư viện đã lưu. Giao diện con ở `components/sfx/`.
- `public/hoc-nhac/`: mục "Học nhạc" (trang HTML nhúng iframe, ảnh, video). Sinh bằng `scripts/hoc-nhac/import.py`.
- `DESIGN.md`: quy tắc giao diện. Biến CSS ở đầu `src/index.css`.

## Không cần đọc
`public/hoc-nhac/index.html` (khoảng 200 KB), `src/content/hocNhac.gen.ts`, `package-lock.json`, `dist/`, file ảnh/video. Muốn đổi nội dung "Học nhạc": sửa web gốc rồi chạy lại `python3 scripts/hoc-nhac/import.py <web-goc.html>`, không sửa tay file sinh ra.

## Làm việc thường gặp
- **Thêm mục mới**: tạo `src/pages/TenPage.tsx` (export default), thêm icon vào `components/Icons.tsx` nếu cần, thêm một dòng vào `SECTIONS` trong `src/sections.tsx`.
- **Thêm bài Nhạc lý**: tạo file trong `src/content/lessons/` theo kiểu `Lesson` (`content/types.ts`), thêm vào `LESSONS` ở `content/index.ts`.
- **Lưu dữ liệu người dùng**: thêm khóa vào `KEYS` trong `lib/storage.ts` (tự đồng bộ khi đăng nhập), chọn cách gộp trong `MERGE` nếu là tiến độ. Dùng `useStored` / `useStoredList`. **Không đổi tên khóa cũ** (mất dữ liệu người dùng).
- **Cần micro**: dùng `openMic()` / `closeMic()` / `MIC_ERROR` ở `lib/mic.ts`, không gọi `getUserMedia` trực tiếp.
- **Phát nốt**: dùng `playNote`, `audioCtx` ở `lib/audio.ts`, không tạo AudioContext mới.

## Quy ước
- Chữ trên giao diện và chú thích code viết tiếng Việt, câu đầy đủ, dễ hiểu cho người mới.
- Mỗi file nên dưới khoảng 250 dòng. Trang dài thì tách logic ra `lib/` hoặc hook riêng, tách phần giao diện con ra component.
- Nội dung (bài học, danh sách, bảng) để trong `src/content/` dưới dạng `.ts` có khai báo kiểu, không nhét vào trang. Mỗi file một chủ đề.
- CSS: `index.css` chỉ giữ biến, khung và thành phần dùng chung. Style riêng một trang để ở CSS module cạnh trang. Tránh `style={{...}}` cho thứ lặp lại.
- Không thêm thư viện mới nếu tự viết được gọn. Không gửi âm thanh của người dùng lên server.
- Trước khi mở PR: `npm run build` và `npm run lint` phải qua. Mỗi PR một việc.
