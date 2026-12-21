// Tiến độ mục Học nhạc. Lưu qua storage.ts nên đăng nhập là tự đồng bộ lên tài khoản.
// Hai khóa riêng, giữ nguyên tên cũ để không mất dữ liệu:
// - KEYS.lessons: bài kiểm tra Nhạc lý căn bản (đạt khi đúng từ 70%).
// - KEYS.music: bài trong sổ tay (người học tự đánh dấu đã học).
import { KEYS, load, save } from '../../lib/storage';

export interface QuizProgress { done: boolean; best: number; total: number; date?: string }
export type QuizProgressMap = Record<string, QuizProgress>;
export type ReadProgressMap = Record<string, { done: boolean; date: string }>;

const today = () => new Date().toLocaleDateString('vi-VN');

export const getQuizProgress = (): QuizProgressMap => load<QuizProgressMap>(KEYS.lessons, {});
export function recordQuiz(id: string, score: number, total: number) {
  const p = getQuizProgress(), old = p[id];
  p[id] = { done: (old?.done ?? false) || score / total >= 0.7, best: Math.max(old?.best ?? 0, score), total, date: today() };
  save(KEYS.lessons, p);
  return p[id];
}

export const getReadProgress = (): ReadProgressMap => load<ReadProgressMap>(KEYS.music, {});
export function setRead(id: string, done: boolean) {
  const p = getReadProgress();
  p[id] = { done, date: today() };
  save(KEYS.music, p);
}
