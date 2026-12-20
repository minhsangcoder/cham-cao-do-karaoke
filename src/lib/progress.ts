import { KEYS, load, save } from './storage';

export interface LessonProgress { done: boolean; best: number; total: number; date?: string }
export type Progress = Record<string, LessonProgress>;

export const getProgress = (): Progress => load<Progress>(KEYS.lessons, {});
export function recordQuiz(id: string, score: number, total: number) {
  const p = getProgress(), old = p[id];
  p[id] = { done: (old?.done ?? false) || score / total >= 0.7, best: Math.max(old?.best ?? 0, score), total, date: new Date().toLocaleDateString('vi-VN') };
  save(KEYS.lessons, p);
  return p[id];
}
