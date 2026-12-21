// Hàm viết tắt khi soạn bài nhạc cụ: câu hỏi (đáp án đúng đặt đầu, lúc hiện tự xáo) và âm thanh guitar.
import type { Question, Seq } from './types';

export { chon, bam } from '../hoc-nhac/bai-tap/tao';

/** Cao độ (số MIDI) của 6 dây buông, từ dây 6 đến dây 1: Mi 2, La 2, Rê 3, Son 3, Si 3, Mi 4. */
export const DAY = [40, 45, 50, 55, 59, 64];

/** Đổi thế bấm (6 dây) thành danh sách nốt từ trầm đến cao, bỏ dây không gảy. */
export const notes = (frets: (number | null)[]): number[] =>
  frets.flatMap((f, i) => (f === null ? [] : [DAY[i] + f]));

/** Quạt xuống: gảy lần lượt từ dây trầm đến dây cao rất nhanh (dùng với gap nhỏ khoảng 0.03 giây). */
export const quat = (frets: (number | null)[]): Seq => notes(frets);

/** Hợp âm vang cùng lúc, để ghép thành chuỗi tiết tấu (mỗi phần tử là một nhát quạt). */
export const nhat = (frets: (number | null)[]): Seq => [notes(frets)];

/** Câu hỏi chọn đáp án có âm thanh, gap mặc định nhỏ để nghe như quạt đàn. */
export const nghe = (q: string, options: string[], explain: string, play: Seq, gap = 0.03): Question =>
  ({ type: 'choice', q, options, answer: 0, explain, play, gap });

/**
 * Tiết tấu quạt trên lưới móc đơn (mỗi ký tự nửa phách): "D" quạt xuống (cả hợp âm), "U" quạt lên (3 dây cao), "-" nghỉ.
 * Ví dụ "D-DU-UDU" là điệu quạt pop phổ biến. Phát với gap khoảng 0.25 giây.
 */
export function tiet(pattern: string, frets: (number | null)[]): Seq {
  const all = notes(frets), up = all.slice(-3);
  return [...pattern].map(ch => (ch === 'D' ? all : ch === 'U' ? up : []));
}

/** Rải ngón: mỗi số là một dây (6 → 1) gảy trong nửa phách, "-" nghỉ. Ví dụ "5321" gảy dây 5, 3, 2, 1 của thế bấm. */
export function rai(pattern: string, frets: (number | null)[]): Seq {
  return [...pattern].map(ch => {
    const day = Number(ch), f = frets[6 - day];
    return ch === '-' || f === null || f === undefined ? [] : DAY[6 - day] + f;
  });
}
