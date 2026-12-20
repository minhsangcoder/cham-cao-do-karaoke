// Lưu dữ liệu trên trình duyệt của từng người. Không gửi đi đâu.
import { useEffect, useState } from 'react';

export function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? { ...fallback, ...JSON.parse(v) } as T : fallback; } catch { return fallback; }
}
export function loadList<T>(key: string): T[] {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : []; } catch { return []; }
}
export function save(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* bộ nhớ đầy hoặc bị chặn */ }
}
/** useState có lưu vào localStorage. */
export function useStored<T>(key: string, fallback: T) {
  const [v, setV] = useState<T>(() => load(key, fallback));
  useEffect(() => save(key, v), [key, v]);
  return [v, setV] as const;
}

// Khóa lưu trữ, giữ nguyên tên cũ để không mất dữ liệu người dùng đã có.
export const KEYS = {
  history: 'cham-cao-do-history',
  sing: 'luyen-hat',
  ear: 'luyen-dan',
  lessons: 'khoa-hoc-tien-do',
  vocal: 'luyen-thanh-lich-su',
};
