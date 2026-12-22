// Lưu dữ liệu trên trình duyệt. Nếu đăng nhập, sync.ts đẩy thêm lên tài khoản để đồng bộ giữa các máy.
import { useEffect, useState } from 'react';

// Khóa lưu trữ, giữ nguyên tên cũ để không mất dữ liệu người dùng đã có.
// Thêm khóa mới: thêm vào KEYS (tự được đồng bộ khi đăng nhập), rồi chọn cách gộp trong MERGE nếu là dữ liệu tiến độ.
export const KEYS = {
  history: 'cham-cao-do-history',
  sing: 'luyen-hat',
  ear: 'luyen-dan',
  lessons: 'khoa-hoc-tien-do',
  vocal: 'luyen-thanh-lich-su',
  voice: 'luyen-hat-giong',
  music: 'hoc-nhac-tien-do',
  musicQuiz: 'hoc-nhac-bai-tap',
  sfx: 'sfx-thu-vien',
  instrument: 'nhac-cu-tien-do',
  range: 'quang-giong',            // quãng giọng đo bằng micro: { low, high, t }
  guide: 'huong-dan-da-doc',       // hướng dẫn đã mở ít nhất một lần: { [mục]: { done } }
};
/**
 * Cách gộp dữ liệu máy này với dữ liệu trên tài khoản ở lần đăng nhập đầu tiên trên máy (sync.ts dùng):
 * - list: nối hai danh sách, bỏ mục trùng, giữ 100 mục.
 * - quiz: { [bài]: { done, best } }, giữ "đã xong" và điểm cao nhất.
 * - done: { [bài]: { done } }, giữ "đã xong".
 * - tries: lấy bản đã luyện nhiều lượt hơn (trường tries).
 * Khóa không có ở đây thì lấy bản trên tài khoản.
 */
export type MergeRule = 'list' | 'quiz' | 'done' | 'tries';
export const MERGE: Partial<Record<string, MergeRule>> = {
  [KEYS.history]: 'list',
  [KEYS.vocal]: 'list',
  [KEYS.sfx]: 'list',
  [KEYS.lessons]: 'quiz',
  [KEYS.music]: 'done',
  [KEYS.musicQuiz]: 'quiz',
  [KEYS.instrument]: 'quiz',
  [KEYS.guide]: 'done',
  [KEYS.sing]: 'tries',
  [KEYS.ear]: 'tries',
};
/** Các khóa được đồng bộ khi đăng nhập. */
export const SYNC_KEYS = Object.values(KEYS);
const META = 'dong-bo-thoi-gian'; // khóa -> thời điểm sửa gần nhất trên máy này

type Listener = (key: string) => void;
const listeners = new Set<Listener>();
let onLocalSave: ((key: string) => void) | null = null;
/** sync.ts gắn hàm này để biết khi nào cần đẩy dữ liệu lên. */
export function setSaveHook(f: ((key: string) => void) | null) { onLocalSave = f; }

export function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? { ...fallback, ...JSON.parse(v) } as T : fallback; } catch { return fallback; }
}
export function loadList<T>(key: string): T[] {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : []; } catch { return []; }
}
export function stamp(key: string): number {
  try { return (JSON.parse(localStorage.getItem(META) || '{}') as Record<string, number>)[key] || 0; } catch { return 0; }
}
function setStamp(key: string, t: number) {
  try { const m = JSON.parse(localStorage.getItem(META) || '{}'); m[key] = t; localStorage.setItem(META, JSON.stringify(m)); } catch { /* bỏ qua */ }
}
export function save(key: string, v: unknown) {
  try {
    const s = JSON.stringify(v);
    if (localStorage.getItem(key) === s) return;
    localStorage.setItem(key, s); setStamp(key, Date.now());
  } catch { /* bộ nhớ đầy hoặc bị chặn */ }
  onLocalSave?.(key);
}
/** Ghi dữ liệu kéo về từ tài khoản (không đẩy ngược lên), rồi báo cho các trang đang mở. */
export function saveRemote(key: string, json: string, t: number) {
  try { localStorage.setItem(key, json); setStamp(key, t); } catch { /* bỏ qua */ }
  listeners.forEach(f => f(key));
}
function useRemoteRefresh(key: string, reload: () => void) {
  useEffect(() => {
    const f: Listener = k => { if (k === key) reload(); };
    listeners.add(f);
    return () => { listeners.delete(f); };
  }, [key, reload]);
}

/** useState có lưu vào localStorage (và tự cập nhật khi máy khác đồng bộ về). */
export function useStored<T>(key: string, fallback: T) {
  const [v, setV] = useState<T>(() => load(key, fallback));
  useEffect(() => save(key, v), [key, v]);
  useRemoteRefresh(key, () => setV(load(key, fallback)));
  return [v, setV] as const;
}
/** Danh sách lưu trên máy (lịch sử), tự cập nhật khi đồng bộ về. */
export function useStoredList<T>(key: string) {
  const [v, setV] = useState<T[]>(() => loadList<T>(key));
  useRemoteRefresh(key, () => setV(loadList<T>(key)));
  const set = (x: T[]) => { setV(x); save(key, x); };
  return [v, set] as const;
}
/** Đếm số lần dữ liệu được đồng bộ về, dùng để vẽ lại trang đọc thẳng localStorage. */
export function useRemoteVersion() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const f: Listener = () => setN(x => x + 1);
    listeners.add(f);
    return () => { listeners.delete(f); };
  }, []);
  return n;
}
