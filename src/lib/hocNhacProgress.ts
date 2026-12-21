// Tiến độ mục "Học nhạc": bài nào đã học. Lưu qua storage.ts nên đăng nhập là tự đồng bộ lên Firebase.
import { KEYS, load, save } from './storage';

export type HocNhacProgress = Record<string, { done: boolean; date: string }>;

export const getHocNhac = (): HocNhacProgress => load<HocNhacProgress>(KEYS.music, {});
export function setHocNhacDone(id: string, done: boolean) {
  const p = getHocNhac();
  p[id] = { done, date: new Date().toLocaleDateString('vi-VN') };
  save(KEYS.music, p);
}
