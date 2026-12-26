// Hàm viết tắt khi soạn bài của lộ trình nhạc lý 7 bậc. Đáp án đúng của câu chọn luôn đặt đầu tiên, lúc hiện tự xáo.
import type { Block, NoteKind, Question, ScoreSpec, Seq } from './types';

/** Đoạn văn, có thể kèm tiêu đề nhỏ. */
export const van = (md: string, title?: string): Block => ({ type: 'text', md, title });
const o = (kind: NoteKind) => (md: string): Block => ({ type: 'note', kind, md });
export const nho = o('nho');    // mẹo nhớ
export const nham = o('nham');  // dễ nhầm
export const hinh = o('hinh');  // dễ hình dung
export const lam = o('lam');    // làm thử
/** Bản nhạc: mỗi mục là [chữ trên nút nghe, đoạn nhạc]. */
export const nhac = (items: [string, ScoreSpec][], caption?: string): Block => ({ type: 'score', items: items.map(([label, score]) => ({ label, score })), caption });
export const bang = (head: string[], rows: (string | number)[][], play?: Seq[]): Block => ({ type: 'table', head, rows, play });
/** Nút nghe: mỗi mục là [chữ trên nút, nốt, giây giữa hai nốt]. */
export const nghe = (items: [string, Seq, number?][], caption?: string): Block => ({ type: 'listen', items: items.map(([label, seq, gap]) => ({ label, seq, gap })), caption });
export const dan = (from: number, to: number, highlight: number[], caption?: string): Block => ({ type: 'piano', from, to, highlight, caption });

interface Extra { play?: Seq; gap?: number; score?: ScoreSpec }
export const chon = (q: string, options: string[], explain: string, x: Extra = {}): Question => ({ type: 'choice', q, options, answer: 0, explain, ...x });
/** Bấm phím đàn: answer là các lớp cao độ đúng (0 = Đô ... 11 = Si). */
export const bam = (q: string, answer: number[], explain: string, x: { play?: Seq; score?: ScoreSpec; from?: number; to?: number } = {}): Question =>
  ({ type: 'piano', q, answer, explain, from: 60, to: 71, ...x });
