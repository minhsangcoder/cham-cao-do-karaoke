// Kiểu dữ liệu cho bài học. Thêm bài mới: tạo file trong src/content/nhac-ly/lessons/ rồi thêm vào danh sách ở src/content/nhac-ly/index.ts.
export type Seq = (number | number[])[]; // số MIDI (60 = Đô giữa C4); mảng con = hợp âm

export type Block =
  | { type: 'text'; md: string }                                              // đoạn văn, **đậm**, dòng bắt đầu "- " là gạch đầu dòng
  | { type: 'listen'; items: { label: string; seq: Seq; gap?: number }[]; caption?: string } // nút bấm để nghe
  | { type: 'piano'; from: number; to: number; highlight?: number[]; caption?: string }      // bàn phím có tô sáng
  | { type: 'table'; head: string[]; rows: (string | number)[][]; play?: Seq[] };            // bảng, play[i] = âm thanh của dòng i

export type Question =
  | { type: 'choice'; q: string; options: string[]; answer: number; explain: string; play?: Seq; gap?: number }
  | { type: 'piano'; q: string; answer: number[]; from: number; to: number; explain: string; play?: Seq }; // answer: lớp cao độ 0–11 chấp nhận

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  blocks: Block[];
  quiz: Question[];
}
