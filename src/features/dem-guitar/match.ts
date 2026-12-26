// Ghép từng nhát người chơi quạt với nhát cần quạt, rồi xếp loại: đúng, sớm, chậm, thiếu, thừa.
import type { Onset } from './onset.ts';

export type Mark = 'ok' | 'early' | 'late' | 'miss';
/** d: lệch bao nhiêu giây (âm là sớm), null nếu thiếu. */
export interface Hit { mark: Mark; d: number | null }
export interface Matched { hits: Hit[]; extra: number[] }

/** Lệch tối đa vẫn coi là cùng một nhát: không quá nửa khoảng cách tới nhát bên cạnh. */
export const reach = (e: number[], i: number) => Math.min(0.17, 0.48 * Math.min(e[i] - (e[i - 1] ?? -9), (e[i + 1] ?? 1e9) - e[i]));

/** want: giây các nhát cần quạt; got: các nhát nghe được (đã trừ độ trễ); tol: lệch tới mức này vẫn là đúng. */
export function matchStrums(want: number[], got: Onset[], tol: number): Matched {
  const n = want.length, m = got.length, W = m + 1, cost = new Float32Array((n + 1) * W), way = new Uint8Array((n + 1) * W);
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    const k = i * W + j; if (!k) continue;
    let best = Infinity, w = 0;
    if (i) { best = cost[k - W] + 1; w = 1; }                                   // thiếu một nhát
    if (j && cost[k - 1] + 0.6 < best) { best = cost[k - 1] + 0.6; w = 2; }     // thừa một nhát
    if (i && j) { const d = Math.abs(got[j - 1].t - want[i - 1]), r = reach(want, i - 1); if (d < r && cost[k - W - 1] + (d / r) ** 2 < best) { best = cost[k - W - 1] + (d / r) ** 2; w = 3; } }
    cost[k] = best; way[k] = w;
  }
  const hits: Hit[] = want.map(() => ({ mark: 'miss', d: null })), spare: number[] = [], used: number[] = [];
  for (let i = n, j = m; i || j;) {
    const w = way[i * W + j];
    if (w === 3) { i--; j--; const d = got[j].t - want[i], t = Math.min(tol, reach(want, i) * 0.8); hits[i] = { d, mark: Math.abs(d) <= t ? 'ok' : d < 0 ? 'early' : 'late' }; used.push(got[j].s); }
    else if (w === 1) i--; else { j--; spare.push(j); }
  }
  // Tiếng nhỏ hơn hẳn (ngón rít trên dây, chạm thùng đàn) và tiếng ngoài bài thì không tính là thừa
  used.sort((a, b) => a - b); const mid = used[used.length >> 1] ?? 0, lo = (want[0] ?? 0) - 0.1, hi = (want[n - 1] ?? 0) + 0.3;
  return { hits, extra: spare.filter(j => got[j].s > mid * 0.5 && got[j].t > lo && got[j].t < hi).map(j => got[j].t).reverse() };
}

/** Khi không đo được độ trễ (đeo tai nghe): tìm mức dời làm nhiều nhát trùng nhất, quanh mức máy tự báo. */
export function bestShift(want: number[], got: number[], reachS = 0.28): number {
  if (got.length < 4) return 0;
  let best = 0, top = -1;
  for (let s = -0.09; s <= reachS; s += 0.004) {
    let sum = 0, i = 0;
    for (const g of got) { const x = g - s; while (i + 1 < want.length && Math.abs(want[i + 1] - x) <= Math.abs(want[i] - x)) i++; sum += Math.exp(-(((want[i] - x) / 0.03) ** 2)); }
    sum = sum / got.length - 0.6 * Math.abs(s); if (sum > top) { top = sum; best = s; }
  }
  return best;
}
