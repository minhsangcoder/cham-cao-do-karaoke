/** Giây sang dạng phút:giây (1 chữ số lẻ). */
export const fmt = (t: number) => { t = Math.max(0, t); const m = Math.floor(t / 60); return m + ':' + (t - m * 60).toFixed(1).padStart(4, '0'); };

/** Đọc "2:35", "155" hay "1:02:03" thành giây. Trống trả null, sai trả NaN. */
export function parseStart(s: string): number | null {
  s = s.trim().replace(',', '.'); if (!s) return null;
  const p = s.split(':').map(Number); if (p.some(isNaN)) return NaN;
  return p.length === 1 ? p[0] : p.length === 2 ? p[0] * 60 + p[1] : p[0] * 3600 + p[1] * 60 + p[2];
}
