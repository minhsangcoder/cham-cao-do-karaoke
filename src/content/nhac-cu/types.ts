// Kiểu dữ liệu cho khóa Học chơi nhạc cụ (Piano, Guitar). Dùng lại khối và câu hỏi của Nhạc lý căn bản, thêm sơ đồ hợp âm guitar và tab.
import type { Block as BaseBlock, Question, Seq } from '../nhac-ly/types';

export type { Question, Seq };

/** Một thế bấm guitar. frets: 6 dây từ dây 6 (Mi trầm) đến dây 1 (Mi cao); null = không gảy (X), 0 = dây buông (O). */
export interface Chord {
  name: string;
  frets: (number | null)[];
  fingers?: (number | null)[];   // ngón tay trái bấm từng dây: 1 trỏ, 2 giữa, 3 áp út, 4 út
  barre?: number;                // ngăn có ngón 1 chặn ngang nhiều dây
}

export type Block =
  | BaseBlock
  | { type: 'chords'; chords: Chord[]; caption?: string }                    // sơ đồ hợp âm, bấm để nghe quạt
  | { type: 'tab'; lines: string[]; play?: Seq; gap?: number; caption?: string } // tab guitar (chữ đơn cách), có nút nghe
  | { type: 'staff'; clef: 'sol' | 'fa'; notes: number[]; names?: boolean; caption?: string }; // khuông nhạc 5 dòng, nốt là số MIDI phím trắng

/** B: kiểu khối nội dung, khóa Làm beat dùng khối riêng của nó. */
export interface Lesson<B = Block> {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  blocks: B[];
  quiz: Question[];
}

export interface Course<B = Block> {
  id: string;           // dùng trong đường dẫn: /nhac-cu/<id>
  title: string;
  summary: string;      // một câu trên thẻ chọn khóa
  intro: string;        // đoạn giới thiệu ở trang khóa
  lessons: Lesson<B>[];
}
