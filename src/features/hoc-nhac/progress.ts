// Tiến độ mục Học nhạc. Lưu qua storage.ts nên đăng nhập là tự đồng bộ lên tài khoản.
// Hai khóa riêng, giữ nguyên tên cũ để không mất dữ liệu:
// - KEYS.lessons: bài kiểm tra Nhạc lý căn bản (đạt khi đúng từ 70%).
// - KEYS.music: bài trong sổ tay (người học tự đánh dấu đã học).
// - KEYS.musicQuiz: điểm bài tập cuối mỗi bài sổ tay (đúng từ 70% thì bài cũng được tính là đã học).
import { KEYS, load, save } from '../../lib/storage';

export interface QuizProgress { done: boolean; best: number; total: number; date?: string }
export type QuizProgressMap = Record<string, QuizProgress>;
export type ReadProgressMap = Record<string, { done: boolean; date: string }>;

const today = () => new Date().toLocaleDateString('vi-VN');

export const PASS = 0.7; // đúng từ 70% là đạt

function record(key: string, id: string, score: number, total: number) {
  const p = load<QuizProgressMap>(key, {}), old = p[id];
  p[id] = { done: (old?.done ?? false) || score / total >= PASS, best: Math.max(old?.best ?? 0, score), total, date: today() };
  save(key, p);
  return p[id];
}

export const getQuizProgress = (): QuizProgressMap => load<QuizProgressMap>(KEYS.lessons, {});
export const recordQuiz = (id: string, score: number, total: number) => record(KEYS.lessons, id, score, total);

/** Điểm bài tập của bài sổ tay. Đạt thì đánh dấu luôn bài đó là đã học. */
export const getExerciseProgress = (): QuizProgressMap => load<QuizProgressMap>(KEYS.musicQuiz, {});
export function recordExercise(id: string, score: number, total: number) {
  const r = record(KEYS.musicQuiz, id, score, total);
  if (r.done && !getReadProgress()[id]?.done) setRead(id, true);
  return r;
}

export const getReadProgress = (): ReadProgressMap => load<ReadProgressMap>(KEYS.music, {});
export function setRead(id: string, done: boolean) {
  const p = getReadProgress();
  p[id] = { done, date: today() };
  save(KEYS.music, p);
}
