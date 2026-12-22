// Các mục vừa mở gần đây, hiện ở Trang chủ. Chỉ lưu trên máy này (không đồng bộ).
const KEY = 'gan-day', MAX = 4;

export function getRecent(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch { return []; }
}

/** Ghi nhận vừa mở mục có đường dẫn `path` (đưa lên đầu danh sách). */
export function pushRecent(path: string) {
  try { localStorage.setItem(KEY, JSON.stringify([path, ...getRecent().filter(p => p !== path)].slice(0, MAX))); } catch { /* bỏ qua */ }
}
