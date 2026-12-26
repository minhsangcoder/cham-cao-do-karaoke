// Kiểu dữ liệu cho bài học nhạc lý. Khối (Block) và câu hỏi (Question) dùng chung cho mọi khóa trong web.
// Thêm bài mới: tạo file trong src/content/nhac-ly/bac-<số>/, thêm vào bậc tương ứng ở index.ts và mã bài vào info.ts.
export type Seq = (number | number[])[]; // số MIDI (60 = Đô giữa C4); mảng con = hợp âm

/** sol: khóa Sol, fa: khóa Fa, alto và tenor: khóa Đô dòng 3 và dòng 4. */
export type Clef = 'sol' | 'fa' | 'alto' | 'tenor';

/** Một đoạn bản nhạc. Cách viết chuỗi `v` xem ở components/score/parse.ts. */
export interface ScoreSpec {
  v: string;
  clef?: Clef;        // mặc định khóa Sol
  time?: string;      // số chỉ nhịp, ví dụ '3/4'
  key?: number;       // hóa biểu: số dấu thăng (dương) hoặc giáng (âm)
  bpm?: number;       // số nốt đen mỗi phút khi nghe, mặc định 90
  click?: boolean;    // gõ nhịp kèm lúc nghe
  heads?: boolean;    // chỉ vẽ đầu nốt, không đuôi (bài chưa học trường độ)
  names?: boolean;    // ghi tên nốt bên dưới
}

/** nho: mẹo nhớ, nham: chỗ dễ nhầm, hinh: ví dụ đời thường, lam: tự làm thử. */
export type NoteKind = 'nho' | 'nham' | 'hinh' | 'lam';

export type Block =
  | { type: 'text'; md: string; title?: string }                              // đoạn văn, **đậm**, dòng bắt đầu "- " là gạch đầu dòng
  | { type: 'note'; kind: NoteKind; md: string }                              // ô ghi nhớ
  | { type: 'listen'; items: { label: string; seq: Seq; gap?: number }[]; caption?: string } // nút bấm để nghe
  | { type: 'piano'; from: number; to: number; highlight?: number[]; caption?: string }      // bàn phím có tô sáng
  | { type: 'table'; head: string[]; rows: (string | number)[][]; play?: Seq[] }             // bảng, play[i] = âm thanh của dòng i
  | { type: 'score'; items: { label?: string; score: ScoreSpec }[]; caption?: string }       // bản nhạc có nút nghe, nốt sáng theo tiếng
  | { type: 'meter'; meters: string[]; caption?: string }                     // nghe phách mạnh nhẹ của từng loại nhịp (mã ở components/score/meters.ts)
  | { type: 'read'; clefs: Clef[]; caption?: string };                        // luyện đọc nốt ngẫu nhiên

export type Question =
  | { type: 'choice'; q: string; options: string[]; answer: number; explain: string; play?: Seq; gap?: number; score?: ScoreSpec }
  | { type: 'piano'; q: string; answer: number[]; from: number; to: number; explain: string; play?: Seq; score?: ScoreSpec }; // answer: lớp cao độ 0–11 chấp nhận

export interface Lesson {
  id: string;           // mã trong đường dẫn và trong tiến độ đã lưu, đừng đổi
  title: string;
  summary: string;
  minutes: number;
  blocks: Block[];      // bản Người mới: giải thích đầy đủ
  brief: Block[];       // bản Có nền tảng: chỉ những điều cần nhớ
  quiz: Question[];     // dùng chung cho cả hai bản
  more?: [string, string][]; // học thêm: [đường dẫn, tên]
}

/** Một bậc của lộ trình. */
export interface Stage { id: string; title: string; summary: string; lessons: Lesson[] }
