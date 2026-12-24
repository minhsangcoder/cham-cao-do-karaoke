# MV Gym (repo vocal-gym): ghi chú cho AI

Web luyện hát và học nhạc tiếng Việt. React 19 + Vite + TypeScript, HashRouter, deploy GitHub Pages khi đẩy lên `main` (`.github/workflows/deploy.yml`). Mọi xử lý âm thanh chạy trên trình duyệt. Đọc file này trước, chỉ mở file khác khi cần sửa đúng chỗ đó.

## Bản đồ thư mục
- `src/sections.tsx`: **danh sách mục** theo 4 nhóm `GROUPS` (Bài hát, Luyện tập, Học, Công cụ), dùng chung cho menu, Trang chủ và đường dẫn. `HOME` là Trang chủ (`/`). Cũng chứa chuyển hướng link cũ.
- `src/App.tsx`: khung web (ghép `SideNav`, vùng nội dung, `MobileNav`). Ít khi cần sửa.
- `src/fx.css` + `src/lib/fx.ts`: **toàn bộ hiệu ứng** (sóng khi bấm, trang trượt lên, viên trắng của `.seg`, công tắc, nốt nhạc bay). `burst(phanTu)` gọi khi người dùng làm đúng. Tự tắt khi máy bật giảm chuyển động.
- `src/features/<muc>/`: **mỗi mục một thư mục**, tự chứa trang, phần xử lý và CSS riêng (`<Muc>.module.css`). Sửa một mục thì chỉ cần mở thư mục đó.
  - `trang-chu/` (`/`): `HomePage` (ô các mục theo nhóm, mục mới dùng lấy từ `lib/recent.ts`).
  - `cham-bai/` (`/cham-bai`): `ScorePage` (form), `PitchChart`, `PhraseTable`, `HistoryTable`, `ListenCard` (nghe lại, đàn sáng theo nốt), `advice.ts` (lời nhận xét).
  - `so-voi-ca-si/` (`/ca-si`): `SingerPage` (form), `runCompare.ts` (cả quy trình), `ResultCard`, `ListenCard` (nghe lại, nốt bạn và nốt ca sĩ 2 màu). Phần so nốt dùng chung với Song ca: `lib/compare.ts`, `lib/compareReview.ts`, `components/CompareChart`, `components/ComparePhrases`.
  - `song-ca/` (`/song-ca`): hát cùng lúc với bản ca sĩ, 2 chế độ (vừa hát vừa so, hát xong so). `SongCaPage` (form), `prepare.ts` (lấy giọng ca sĩ, đo nốt, tông), `useDuet.ts` (phát file + micro, ghi nốt theo giây, cuối bài chấm), `match.ts` (trùng tên nốt / cả quãng tám), `review.ts`; giao diện `DuetSession`, `DuetLive` (2 bảng nốt), `DuetResult`.
  - `phan-tich/` (`/phan-tich`): Phân tích bài hát (bản ca sĩ hát, karaoke, hoặc giọng hát mộc). `AnalyzePage` (form), `runAnalyze.ts` (cả quy trình), `spectrum.ts` (chroma, onset, độ lệch dây), `tempo.ts` (BPM), tông ở `lib/key.ts`, `chords.ts` (hợp âm), `melody.ts` (chép giai điệu), `midi.ts` (xuất MIDI), `summary.ts` (câu nhận xét), `voice.ts` (giọng mộc: tông, nhịp, gợi ý hợp âm), `voiceReview.ts` (nhận xét khung giai điệu + chữ chép hỏi AI), `playback.ts` (đàn thử giai điệu kèm hợp âm); giao diện `SummaryCard`, `MelodyView` (cuộn nốt + piano), `ChordView`, `ExportCard` (tải lớp đã tách, MIDI), `VoiceTypeCard` (đoán loại giọng), `KeyFitNote` (tông hợp giọng theo quãng đã đo), `LiveCard` (đàn sáng theo giây đang phát, karaoke thì nốt hợp âm).
  - `giong/` (`/giong`): Giọng của bạn, 2 chế độ. **Khám phá giọng** (mặc định): `VoiceExplorer`, `useVoiceExplorer.ts` (nghe micro liên tục, gom nốt đã giữ), `explore.ts` (tông, loại giọng đoán dần). **Đo quãng** (`?che-do=do-quang`): `GiongPage`, `useRangeTest.ts` (đo quãng bằng micro, lưu ở `KEYS.range`), `RangeTest`, `KeyFitTool` (gợi ý tông).
  - `luyen-thanh/` (`/thanh`): `VocalPage` (ghép), `useVocalSession.ts` (chạy buổi luyện: micro, hẹn giờ đàn, chấm, đổi hướng), `settings.ts` (cài đặt + giá trị suy ra), `score.ts` (lịch nốt, chấm điểm), `draw.ts` (vẽ canvas), `SettingsPanel`, `ResultCard`, `HistoryTable`.
  - `hat-theo-not/` (`/hat`), `doan-not/` (`/dan`): mỗi mục một trang.
  - `hoc-nhac/` (`/hoc-nhac`): trang đầu cho chọn 1 trong 2 khóa (`HocNhacPage`). Khóa **Sổ tay** (`/hoc-nhac/so-tay`: `SoTayOverview`, `GroupView`, `HocNhacLessonPage` nhúng iframe tự cao theo nội dung) và khóa **Nhạc lý căn bản** (`/hoc-nhac/kiem-tra`) (`KiemTraPage`, `KiemTraLessonPage`, `LessonBlocks`, `QuizQuestion`). Bài tập cuối mỗi bài sổ tay: `ExerciseSection`; **Ôn tập** (`/hoc-nhac/on-tap`): `OnTapPage` + `reviewPool.ts`. `QuizRunner` làm một bộ câu hỏi (dùng chung), `shuffle.ts` xáo đáp án. `paths.ts`: đường dẫn. `progress.ts`: tiến độ (đọc, kiểm tra, bài tập).
  - `nhac-cu/` (`/nhac-cu`): Học chơi nhạc cụ. `NhacCuPage` (chọn khóa Piano/Guitar, và `/nhac-cu/:khoa` danh sách bài), `NhacCuLessonPage` (`/nhac-cu/:khoa/:bai`, đọc + kiểm tra). `InstrumentBlocks` hiện khối bài (khối thường mượn `hoc-nhac/LessonBlocks`, thêm `ChordDiagram` sơ đồ hợp âm, tab, `Staff` khuông nhạc). Dùng lại `QuizRunner`, `ProgressCard` của hoc-nhac. `progress.ts`: điểm lưu ở khóa `KEYS.instrument`, mã bài dạng `piano/<bai>`.
  - `kien-thuc/` (`/kien-thuc`): `KnowledgePage` (2 chủ đề: dòng nhạc, loại giọng `?chu-de=giong`), `GenreCard`, `VoiceTypes` (phần loại giọng), `search.ts` (tìm không dấu), `sort.ts` (sắp xếp theo năm `start` hoặc tên).
  - `sfx/` (`/sfx`): tạo tiếng hiệu ứng cho game. `params.ts` khai báo mọi thông số (thanh trượt đọc từ đây), `synth.ts` tạo tiếng từng mẫu, `presets.ts` các kiểu tiếng có sẵn (nhóm hành động / puzzle), `sequence.ts` chuỗi combo và nhạc ngắn, `pack.ts` + `zip.ts` tải cả bộ ZIP, `wav.ts` xuất WAV, `useSfxEditor.ts` trạng thái trang, `library.ts` thư viện đã lưu (khóa `sfx-thu-vien`); giao diện `SfxPage`, `ParamSliders`, `WaveView`, `SeriesPanel`, `SfxLibrary`.
  - `rieng-tu/` (`/rieng-tu`): chính sách quyền riêng tư; `DeleteAccountPage` (`/xoa-tai-khoan`): người từng đăng nhập tải kết quả cũ về máy và xóa tài khoản.
- `src/components/`: thành phần dùng chung nhiều mục. Khung trang: `PageHead` (tên trang + nút Hướng dẫn), `GuidePanel` (nội dung hướng dẫn), `Sheet` (ngăn kéo: trượt từ phải, điện thoại thì từ dưới lên), `CardHead` (tên thẻ + dấu ? mở giải thích), `More` (Tùy chọn thêm), `EmptyResult` (chỗ chờ kết quả), `Legend` (chú giải màu), `CountUp` (số đếm lên), `SideNav`, `MobileNav`. Còn lại: `Piano`, `FileDrop`, `SettingsButton` (nút bánh răng), `Settings` (ô Cài đặt), `OldAccountNotice` (lời báo cho người từng đăng nhập), `Icons`, `StepProgress` (thanh tiến trình xử lý file), `DevBar` (thanh lệch cent trong bảng), `TolSelect` (ô độ khắt khe), `VoiceMap` (bản đồ loại giọng trên piano), `LiveNotes` (xem nốt trực tiếp: đàn C2–C7 hoặc bảng quãng, 2 giọng 2 màu, nốt hợp âm), `PlaybackNotes` (trình phát file + LiveNotes theo giây đang phát).
- `src/content/`: **nội dung dạng dữ liệu**, không có giao diện, mỗi mục một thư mục con.
  - `huong-dan/`: **hướng dẫn sử dụng từng mục** (`bai-hat.ts`, `luyen-tap.ts`, `hoc.ts`), kiểu `Guide` ở `types.ts`.
  - `nhac-ly/`: bài Nhạc lý căn bản (`lessons/*.ts`, `index.ts`, `types.ts`), hiện trong nhóm Kiểm tra nhạc lý.
  - `hoc-nhac/`: tên và thứ tự 7 nhóm sổ tay (`index.ts`); `muc.gen.ts` là file sinh tự động. `bai-tap/`: bài tập và câu hỏi của từng bài sổ tay, mỗi phần một file, soạn bằng `chon()` / `bam()` ở `tao.ts` (đáp án đúng đặt đầu, lúc hiện tự xáo).
  - `nhac-cu/`: khóa Piano (`piano/`) và Guitar (`guitar/`), mỗi bài một file, thứ tự ở `index.ts` của từng khóa. Kiểu ở `types.ts` (thêm khối `chords`, `tab`, `staff`). `tao.ts`: `chon`/`bam` cho câu hỏi, `nghe` câu hỏi có tiếng, `notes`/`quat`/`tiet`/`rai` tạo âm thanh guitar. Thế bấm hợp âm ở `guitar/hop-am.ts`.
  - `kien-thuc/`: dòng nhạc, mỗi nước một file (`viet-nam.ts`, `my.ts`...), kiểu ở `types.ts`.
  - `giong-hat.ts`: các loại giọng (quãng, vùng thoải mái, đệm hợp âm).
  - `vocalises.ts`: mẫu luyện thanh, âm để hát, tầm giọng.
- `src/lib/`: phần dùng chung, không có giao diện. `theme.ts`: chế độ sáng/tối (lưu trên máy, khóa `giao-dien`).
  - `audio.ts`: AudioContext dùng chung, phát nốt, YIN đo cao độ, tên nốt. `mic.ts`: mở/tắt micro. `canvas.ts`: canvas sắc nét + vẽ lại khi đổi cỡ.
  - `separate.ts` + `sepWorker.ts`: AI htdemucs tách giọng hoặc cả 4 lớp (giọng, trống, bass, còn lại). `notes.ts`: cắt đường cao độ thành nốt, `pitchAt`/`notesUntil` đọc nốt ở một giây. `usePlayhead.ts`: giây đang phát của thẻ audio. `voiceType.ts`: đoán loại giọng từ nốt đã hát hoặc từ quãng đo được. `key.ts`: đoán tông từ phân bố 12 nốt. `keyFit.ts`: nên nâng/hạ tông bao nhiêu cho vừa quãng giọng. `recorder.ts`: ghi âm khi micro đang mở, `takes.ts`: kho bản ghi (IndexedDB, chỉ trên máy).
  - `pitchCore.js`: lõi chấm cao độ (dùng ở Chấm bài và So với ca sĩ, có test `npm run test:core`). `time.ts`: đọc/ghi phút:giây.
  - `storage.ts`: lưu localStorage, `KEYS` (tên khóa). **Web không có đăng nhập**, dữ liệu chỉ nằm trên máy đang dùng. `oldAccount.ts` + `oldAccountServer.ts` (Firebase): tải kết quả của tài khoản cũ về máy rồi xóa tài khoản, không ghi lên.
- `public/hoc-nhac/`: nội dung sổ tay (trang HTML nhúng iframe, ảnh, video). Sinh bằng `scripts/hoc-nhac/import.py`; câu chữ riêng của web gốc được đổi sang bản công khai ở `scripts/hoc-nhac/ban_cong_khai.py`.
- `android/`, `capacitor.config.ts`: app Android đóng gói từ web, cách dựng ở `ANDROID.md`. `lib/native.ts`: phần chỉ chạy trong app (`IS_APP`, lưu file qua bảng chia sẻ, nút quay lại, màu thanh trạng thái). Tải file thì dùng `<a download>` hoặc `download()` ở `sfx/wav.ts`, cả hai đã chạy được trong app.
- `DESIGN.md`: quy tắc giao diện. Biến CSS và lớp dùng chung ở `src/index.css`.

## Không cần đọc
`public/hoc-nhac/index.html` (khoảng 200 KB), `src/content/hoc-nhac/muc.gen.ts`, `package-lock.json`, `dist/`, file ảnh/video. Muốn đổi nội dung sổ tay Học nhạc: sửa web gốc rồi chạy lại `python3 scripts/hoc-nhac/import.py <web-goc.html>`, không sửa tay file sinh ra.

## Làm việc thường gặp
- **Thêm mục mới**: tạo `src/features/<muc>/<Ten>Page.tsx` (export default) và `<Muc>.module.css`, thêm icon vào `components/Icons.tsx` nếu cần, thêm một dòng vào nhóm hợp nhất trong `GROUPS` ở `src/sections.tsx` (`short` là câu ngắn dưới tên ở Trang chủ), viết hướng dẫn trong `content/huong-dan/` rồi mở đầu trang bằng `<PageHead title guide />`.
- **Thêm bài Nhạc lý (có kiểm tra)**: tạo file trong `src/content/nhac-ly/lessons/` theo kiểu `Lesson` (`content/nhac-ly/types.ts`), thêm vào `LESSONS` ở `content/nhac-ly/index.ts`. Bài tự hiện trong nhóm Kiểm tra nhạc lý.
- **Thêm dòng nhạc**: thêm vào mảng `genres` trong file nước đó ở `src/content/kien-thuc/`, nhớ điền `start` (năm ra đời) để sắp xếp đúng.
- **Lưu dữ liệu người dùng**: thêm khóa vào `KEYS` trong `lib/storage.ts` rồi dùng `useStored` / `useStoredList`. **Không đổi tên khóa cũ** (mất dữ liệu người dùng).
- **Đổi đường dẫn**: giữ link cũ chạy được bằng một chuyển hướng trong `HIDDEN_ROUTES` (`sections.tsx`), như `/hoc` → `/hoc-nhac/kiem-tra`.
- **Cần micro**: dùng `openMic()` / `closeMic()` / `MIC_ERROR` ở `lib/mic.ts`, không gọi `getUserMedia` trực tiếp. Hát xong một lượt phải `closeMic()` để bản ghi âm được cất. Mục nào dùng micro cũng cho ghi âm (`components/Recorder`): đặt `<RecordToggle from="<muc>" />` cạnh nút bật micro và `<TakeList from="<muc>" />` ở trang.
- **Phát nốt**: dùng `playNote`, `audioCtx` ở `lib/audio.ts`, không tạo AudioContext mới.
- **Thêm hiệu ứng**: viết trong `fx.css`, dùng `--ease`, `--fast`, `--mid`, và nhớ phần `prefers-reduced-motion` ở cuối file.
- **Vẽ canvas**: dùng `fitCanvas` / `useResizeDraw` ở `lib/canvas.ts`; viết hàm vẽ thuần (nhận canvas + dữ liệu) tách khỏi component.

## Quy ước
- **Web cho mọi người dùng**: không viết câu chỉ đúng với chủ web (thư mục, file PDF, video khóa học trên máy riêng, "tài liệu của bạn", "bài của bạn"), không dẫn người đọc tới thứ họ không mở được.
- **Ít chữ trên màn hình** (chủ web chọn): trang chỉ có nút, ô nhập và kết quả. Cách dùng, giải thích, mẹo thì để trong `content/huong-dan/`; cách đọc một thẻ kết quả thì để trong `info` của `CardHead`. Tùy chọn ít dùng cho vào `More`. Chỉ giữ trên trang câu người dùng cần biết ngay lúc bấm (ví dụ sắp tải 180 MB).
- Chữ trên giao diện và chú thích code viết tiếng Việt, câu đầy đủ, dễ hiểu cho người mới. Mỗi file mở đầu bằng một dòng chú thích nói file làm gì.
- Mỗi file nên dưới khoảng 200 dòng. Trang chỉ ghép các phần; logic không cần giao diện để trong file `.ts` riêng (hook `useXxx.ts`, `advice.ts`, `draw.ts`...), phần giao diện lớn tách thành component cùng thư mục.
- Thứ chỉ một mục dùng thì để trong thư mục mục đó. Hai mục trở lên dùng thì chuyển lên `components/` hoặc `lib/`.
- Nội dung (bài học, danh sách, bảng) để trong `src/content/` dạng `.ts` có khai báo kiểu, không nhét vào trang. Mỗi file một chủ đề.
- CSS: `index.css` chỉ giữ biến, khung, thành phần và lớp tiện ích dùng chung (`.stack`, `.stack.tight`, `.row`, `.center`, `.hint`, `.steps`, `.bullets`...). Style riêng một mục để ở CSS module của mục. Không dùng `style={{...}}`, trừ giá trị tính lúc chạy (chiều rộng %, vị trí kim).
- Màu: dùng biến CSS trong `index.css`, không viết mã màu cứng, vì web có chế độ sáng (`:root[data-theme=light]`). Thêm màu mới thì khai báo ở cả hai bảng. Riêng biểu đồ canvas giữ nền tối cố định.
- Không thêm thư viện mới nếu tự viết được gọn. Không gửi âm thanh của người dùng lên server.
- Trước khi mở PR: `npm run build` và `npm run lint` phải qua. Mỗi PR một việc.
