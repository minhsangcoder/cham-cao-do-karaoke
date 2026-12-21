// Tiến độ mục Học chơi nhạc cụ: điểm bài kiểm tra cuối mỗi bài, đạt khi đúng từ 70%.
// Lưu qua storage.ts (khóa KEYS.instrument) nên đăng nhập là tự đồng bộ lên tài khoản.
// Mã bài gồm cả mã khóa (ví dụ "piano/ban-phim") để hai khóa không trùng nhau.
import { KEYS, load, save } from '../../lib/storage';
import { PASS } from '../hoc-nhac/progress';

export interface LessonScore { done: boolean; best: number; total: number; date?: string }
export type ScoreMap = Record<string, LessonScore>;

export const scoreId = (khoa: string, bai: string) => `${khoa}/${bai}`;
export const getScores = (): ScoreMap => load<ScoreMap>(KEYS.instrument, {});

export function recordScore(id: string, score: number, total: number) {
  const p = getScores(), old = p[id];
  p[id] = { done: (old?.done ?? false) || score / total >= PASS, best: Math.max(old?.best ?? 0, score), total, date: new Date().toLocaleDateString('vi-VN') };
  save(KEYS.instrument, p);
}

/** Số bài đã đạt trong một khóa. */
export const doneCount = (khoa: string, ids: string[], p = getScores()) => ids.filter(b => p[scoreId(khoa, b)]?.done).length;
