// So từng khung giọng bạn với giọng ca sĩ: trùng tên nốt (bỏ qua quãng tám) hay trùng hẳn cả quãng tám.
import { HOP } from '../../lib/compare';

const wrap12 = (x: number) => x - 12 * Math.round(x / 12);
const LOOK = Math.round(0.35 / HOP); // khi so trực tiếp, cho phép bạn trễ hơn ca sĩ tới 0,35 giây (tai nghe, phản xạ)

export interface LiveMatch { name: boolean; oct: boolean; diff: number } // diff: nửa cung bạn cao (+) hay thấp (-) hơn ca sĩ

/** So nốt bạn đang hát (u) với ca sĩ quanh khung i: lấy khung ca sĩ gần nhất trong 0,35 giây vừa qua khớp với bạn nhất. */
export function liveMatch(u: number, singer: Float32Array, i: number, tolCents: number): LiveMatch | null {
  let best: number | null = null;
  for (let j = Math.max(0, i - LOOK); j <= Math.min(singer.length - 1, i); j++) {
    const s = singer[j]; if (isNaN(s)) continue;
    if (best == null || Math.abs(wrap12(u - s)) < Math.abs(wrap12(u - best))) best = s;
  }
  if (best == null) return null;
  const tol = tolCents / 100;
  return { name: Math.abs(wrap12(u - best)) <= tol, oct: Math.abs(u - best) <= tol, diff: Math.round(u - best) };
}

export interface FrameStats { both: number; name: number; oct: number } // name, oct: phần trăm trên số khung cả hai cùng hát

/** Sau khi hát: so từng khung đã căn thời gian (bản bạn khung i ứng với ca sĩ khung i + lag). */
export function frameStats(user: Float32Array, singer: Float32Array, lag: number, tolCents: number): FrameStats {
  let both = 0, name = 0, oct = 0; const tol = tolCents / 100;
  for (let i = 0; i < user.length; i++) {
    const j = i + lag, u = user[i]; if (isNaN(u) || j < 0 || j >= singer.length || isNaN(singer[j])) continue;
    both++;
    if (Math.abs(wrap12(u - singer[j])) <= tol) name++;
    if (Math.abs(u - singer[j]) <= tol) oct++;
  }
  const p = (x: number) => (both ? Math.round(100 * x / both) : 0);
  return { both, name: p(name), oct: p(oct) };
}
