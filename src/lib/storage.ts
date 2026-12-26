// Lưu dữ liệu trên trình duyệt của máy đang dùng. Không gửi đi đâu.
import { useEffect, useState } from 'react';

// Khóa lưu trữ, giữ nguyên tên cũ để không mất dữ liệu người dùng đã có.
// Thêm khóa mới: thêm vào KEYS.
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
  studio: 'phong-thu-kieu',        // kiểu chỉnh giọng tự lưu ở Phòng thu
  range: 'quang-giong',            // quãng giọng đo bằng micro: { low, high, t }
  beat: 'phoi-nhac-bai',           // các bài đang phối ở mục Phối nhạc, mới sửa đứng trước
  beatMode: 'phoi-nhac-che-do',     // chế độ mục Phối nhạc: { pro }
  theoryMode: 'nhac-ly-che-do',     // bản đọc của lộ trình nhạc lý: { brief }
  songs: 'bai-da-phan-tich',       // danh sách bài đã phân tích, kết quả đầy đủ nằm ở lib/songs.ts
  strum: 'dem-guitar-lich-su',     // các lượt tập quạt guitar, mới nhất trước
  strumPrefs: 'dem-guitar-cai-dat', // lựa chọn ở mục Đệm guitar: điệu, tốc độ, vòng hợp âm, độ to
  sep: 'tach-giong-cach',          // AI tách giọng: { fast } là dùng bản nhẹ
  guide: 'huong-dan-da-doc',       // hướng dẫn đã mở ít nhất một lần: { [mục]: { done } }
};
/**
 * Cách gộp dữ liệu máy này với dữ liệu trên tài khoản cũ (oldAccount.ts dùng, khóa mới không cần thêm vào đây):
 * - list: nối hai danh sách, bỏ mục trùng, giữ 100 mục.
 * - quiz: { [bài]: { done, best } }, giữ "đã xong" và điểm cao nhất.
 * - done: { [bài]: { done } }, giữ "đã xong".
 * - tries: lấy bản đã luyện nhiều lượt hơn (trường tries).
 * Khóa không có ở đây thì giữ bản trên máy nếu đã từng sửa.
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
/** Các khóa có thể có trên tài khoản cũ. */
export const SYNC_KEYS = Object.values(KEYS);
const META = 'dong-bo-thoi-gian'; // khóa -> thời điểm sửa gần nhất trên máy này

type Listener = (key: string) => void;
const listeners = new Set<Listener>();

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
}
/** Ghi dữ liệu tải về từ tài khoản cũ, rồi báo cho các trang đang mở. */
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

/** useState có lưu vào localStorage (và tự cập nhật khi tải dữ liệu từ tài khoản cũ về). */
export function useStored<T>(key: string, fallback: T) {
  const [v, setV] = useState<T>(() => load(key, fallback));
  useEffect(() => save(key, v), [key, v]);
  useRemoteRefresh(key, () => setV(load(key, fallback)));
  return [v, setV] as const;
}
/** Danh sách lưu trên máy (lịch sử), tự cập nhật khi tải dữ liệu từ tài khoản cũ về. */
export function useStoredList<T>(key: string) {
  const [v, setV] = useState<T[]>(() => loadList<T>(key));
  useRemoteRefresh(key, () => setV(loadList<T>(key)));
  const set = (x: T[]) => { setV(x); save(key, x); };
  return [v, set] as const;
}
/** Đếm số lần dữ liệu được tải về từ tài khoản cũ, dùng để vẽ lại trang đọc thẳng localStorage. */
export function useRemoteVersion() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const f: Listener = () => setN(x => x + 1);
    listeners.add(f);
    return () => { listeners.delete(f); };
  }, []);
  return n;
}
