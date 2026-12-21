// Hàm viết tắt để soạn bài tập sổ tay gọn hơn. Đáp án đúng luôn đặt đầu tiên khi soạn; lúc hiện, thứ tự được xáo lại.
import type { Question, Seq } from '../../nhac-ly/types';

/** Câu chọn đáp án: options[0] là đáp án đúng. `play`: âm thanh cho nút Nghe (số MIDI, mảng con là hợp âm). */
export const chon = (q: string, options: string[], explain: string, play?: Seq, gap?: number): Question =>
  ({ type: 'choice', q, options, answer: 0, explain, play, gap });

/** Bài tập bấm phím đàn: `answer` là các lớp cao độ chấp nhận (0 = Đô, 1 = Đô♯, ... 11 = Si). Mặc định đàn từ Đô 4 đến Si 4. */
export const bam = (q: string, answer: number[], explain: string, play?: Seq, from = 60, to = 71): Question =>
  ({ type: 'piano', q, answer, from, to, explain, play });
