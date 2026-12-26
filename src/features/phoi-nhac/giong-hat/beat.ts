// Đoán nhịp từ chỗ bật tiếng của giọng hát mộc: các tốc độ có thể, rồi dò phách chạy theo người hát (hát nhanh chậm chút vẫn bám được).

type Hits = [number, number][];
/** Mốc nối thời gian bản hát với phách: [giây, phách thứ mấy]. Giữa hai mốc thì nội suy thẳng. */
export type Pins = [t: number, beat: number][];

const LO = 48, HI = 184, HALF = 7, STEP = 0.5, N = (HI - LO) / STEP + 1, bpmAt = (i: number) => LO + i * STEP;

/** Độ khớp của mọi tốc độ 48..184. ba: mỗi phách chia ba thay vì chia đôi. Tính từng đoạn 14 giây để nhịp trôi không làm hỏng kết quả. */
export function tempoCurve(hits: Hits, ba = false): Float64Array {
  const out = new Float64Array(N), end = hits.at(-1)?.[0] ?? 0, parts: [number, number][] = ba ? [[1, 1], [3, 0.8]] : [[1, 1], [2, 0.8], [4, 0.5]];
  for (let c = Math.min(HALF, end / 2); c < Math.max(end, HALF); c += 3) {
    const near = hits.filter(h => Math.abs(h[0] - c) < HALF), tot = near.reduce((s, h) => s + h[1], 0); if (near.length < 5) continue;
    for (let i = 0; i < N; i++) for (const [k, g] of parts) {
      const w = 2 * Math.PI * bpmAt(i) / 60 * k; let x = 0, y = 0; for (const [t, v] of near) { const e = v * (0.5 + 0.5 * Math.cos(Math.PI * (t - c) / HALF)); x += e * Math.cos(w * t); y += e * Math.sin(w * t); }
      out[i] += g * (x * x + y * y) / tot;
    }
  }
  let top = 0; for (const v of out) top = Math.max(top, v); if (top) for (let i = 0; i < N; i++) out[i] /= top; return out;
}

/** Các tốc độ đáng ngờ nhất, hợp nhất đứng đầu. Gộp điểm của một tốc độ với gấp đôi và một nửa của nó để chọn "họ" trước,
 * rồi mới dùng khoảng tốc độ hay gặp của thể loại (range) để chọn giữa 70 và 140. */
export function tempoChoices(hits: Hits, range: [number, number], ba = false): number[] {
  const c = tempoCurve(hits, ba), found: { bpm: number; s: number }[] = [], mid = Math.sqrt(range[0] * range[1]);
  const peak = (b: number) => { let m = 0; for (let i = 0; i < N; i++) if (Math.abs(bpmAt(i) / b - 1) < 0.015) m = Math.max(m, c[i]); return m; };
  for (let i = 1; i < N - 1; i++) if (bpmAt(i) >= 60 && bpmAt(i) < 124 && c[i] >= c[i - 1] && c[i] > c[i + 1]) { const b = bpmAt(i), lo = b / 2 >= LO ? peak(b / 2) : 0, hi = b * 2 <= HI ? peak(b * 2) : 0; found.push({ bpm: b, s: c[i] + 0.5 * Math.max(lo, hi) }); }
  for (let i = 1; i < N - 1; i++) if (bpmAt(i) >= 124 && c[i] >= c[i - 1] && c[i] > c[i + 1] && !found.some(f => Math.abs(bpmAt(i) / f.bpm - 2) < 0.04)) found.push({ bpm: bpmAt(i), s: c[i] + 0.5 * peak(bpmAt(i) / 2) });
  found.sort((a, b) => b.s - a.s); const out: number[] = [];
  const fold = (b: number) => [b / 2, b, b * 2].filter(v => v >= 45 && v <= 190).sort((p, q) => Math.abs(Math.log2(p / mid)) - Math.abs(Math.log2(q / mid)));
  for (const f of found.slice(0, 3)) { const b = fold(f.bpm)[0]; if (!out.some(o => Math.abs(b - o) < 0.05 * o)) out.push(b); }
  if (!out.length) return [mid];
  const near = fold(out[0]).slice(1); return [out[0], ...near, ...out.slice(1)].filter((b, i, l) => l.findIndex(o => Math.abs(o - b) < 0.05 * b) === i);
}

const Q = 32, V = 15, SPREAD = 0.07, EVERY = 1.5; // vị trí trong phách, các mức nhanh chậm quanh tốc độ gốc, giây giữa hai mốc
/** Chỗ nằm trong phách tốt tới đâu: đúng phách tốt nhất, rồi nửa phách, rồi phần tư phách; rơi ra ngoài thì trừ. */
function fit(p: number, ba: boolean) {
  const near = (q: number) => { const d = Math.abs(p - q - Math.round(p - q)); return Math.exp(-0.5 * (d / 0.055) ** 2); };
  return (ba ? near(0) + 0.45 * (near(1 / 3) + near(2 / 3)) : near(0) + 0.62 * near(0.5) + 0.3 * (near(0.25) + near(0.75))) - 0.25;
}

/** Dò phách theo người hát quanh tốc độ `bpm` (Viterbi trên vị trí trong phách và độ nhanh chậm). */
export function follow(hits: Hits, bpm: number, ba = false): { bpm: number; pins: Pins } {
  const end = (hits.at(-1)?.[0] ?? 0) + 1, K = Math.max(2, Math.ceil(end / EVERY) + 1), S = Q * V, speed = Array.from({ length: V }, (_, v) => bpm / 60 * (1 + SPREAD * (2 * v / (V - 1) - 1)));
  const look = Array.from({ length: Q * 4 }, (_, i) => fit(i / (Q * 4), ba)), back = new Int16Array(K * S); let prev = new Float64Array(S), cur = new Float64Array(S);
  for (let k = 0; k < K; k++) {
    const c = k * EVERY, near = hits.filter(h => Math.abs(h[0] - c) < 3).map(([t, w]) => [t - c, w * Math.exp(-0.5 * ((t - c) / 1.3) ** 2)]);
    for (let v = 0; v < V; v++) for (let q = 0; q < Q; q++) {
      let e = 0; for (const [d, w] of near) { const p = q / Q + d * speed[v]; e += w * look[Math.floor((p - Math.floor(p)) * Q * 4) % (Q * 4)]; }
      let best = -Infinity, bi = 0;
      if (k) for (let dv = -2; dv <= 2; dv++) { const u = v + dv; if (u < 0 || u >= V) continue; const from = q - EVERY * (speed[v] + speed[u]) / 2 * Q, base = Math.round(from);
        for (let j = -1; j <= 1; j++) { const p = (((base + j) % Q) + Q) % Q, s = prev[u * Q + p] - 0.12 * Math.abs(dv) - 0.35 * Math.abs(base + j - from); if (s > best) { best = s; bi = u * Q + p; } } }
      cur[v * Q + q] = e - 0.012 * (v - (V - 1) / 2) ** 2 * 0.2 + (k ? best : 0); back[k * S + v * Q + q] = bi;
    }
    [prev, cur] = [cur, prev];
  }
  let s = 0; for (let i = 1; i < S; i++) if (prev[i] > prev[s]) s = i;
  const path = new Int16Array(K); for (let k = K - 1; k >= 0; k--) { path[k] = s; s = back[k * S + s]; }
  const pins: Pins = []; let at = 0;
  path.forEach((x, k) => {
    const q = x % Q / Q, v = Math.floor(x / Q); if (k) { const go = at + EVERY * (speed[v] + speed[Math.floor(path[k - 1] / Q)]) / 2; at = q + Math.round(go - q); } else at = q; pins.push([k * EVERY, at]);
  });
  const real = (pins.at(-1)![1] - pins[0][1]) / (pins.at(-1)![0] - pins[0][0]) * 60; return { bpm: real, pins };
}

/** Mốc nối từ các phách AI nghe được trong nhạc nền. Phách đầu ô rơi vào số chia hết cho 4, và cứ 4 phách đặt một mốc cho đỡ rung. */
export function pinsOf(beats: number[], downbeats: number[] = []): Pins {
  const vote = [0, 0, 0, 0], firsts = new Set(downbeats); beats.forEach((b, i) => { if (firsts.has(b)) vote[i % 4]++; }); const d = vote.indexOf(Math.max(...vote));
  const pins = beats.map((t, i): [number, number] => [t, i - d]).filter((_, i) => i % 4 === d); return pins.length > 1 ? pins : [[beats[0], 0], [beats.at(-1)!, beats.length - 1]];
}

/** Giây `t` của bản hát rơi vào phách thứ mấy. */
export function beatOf(pins: Pins, t: number): number {
  let i = 0; while (i < pins.length - 2 && pins[i + 1][0] <= t) i++; const [a, u] = pins[i], [b, v] = pins[i + 1]; return u + (t - a) * (v - u) / (b - a);
}
/** Ngược lại: phách `u` nằm ở giây nào của bản hát. */
export function timeOf(pins: Pins, u: number): number {
  let i = 0; while (i < pins.length - 2 && pins[i + 1][1] <= u) i++; const [a, p] = pins[i], [b, q] = pins[i + 1]; return a + (u - p) * (b - a) / (q - p);
}
