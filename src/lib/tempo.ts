// Đoán tốc độ (BPM) và vị trí các phách từ đường bao nhịp.

/** beats: giây của từng phách. downbeats: các phách đầu ô nhịp, meter: số phách mỗi ô (chỉ có khi AI nghe được, xem lib/nghe). */
export interface Tempo { bpm: number; beats: number[]; confidence: number; downbeats?: number[]; meter?: number }

/** Tự tương quan đường bao nhịp trong khoảng 60–180 BPM, ưu tiên quanh 100 BPM. */
export function detectTempo(onset: Float32Array, hop: number): Tempo {
  const n = onset.length;
  // bỏ thành phần chậm: trừ trung bình trượt ~1 giây
  const w = Math.round(1 / hop), x = new Float32Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) { acc += onset[i]; if (i >= w) acc -= onset[i - w]; x[i] = Math.max(0, onset[i] - acc / Math.min(i + 1, w)); }
  const lagOf = (bpm: number) => 60 / bpm / hop;
  let best = 0, bestBpm = 100, sum0 = 0;
  for (let i = 0; i < n; i++) sum0 += x[i] * x[i];
  const scoreAt = (bpm: number) => {
    const L = lagOf(bpm), l0 = Math.floor(L), fr = L - l0; let s = 0;
    for (let i = 0; i + l0 + 1 < n; i++) s += x[i] * (x[i + l0] * (1 - fr) + x[i + l0 + 1] * fr);
    return s;
  };
  for (let bpm = 60; bpm <= 180; bpm += 0.5) {
    const prior = Math.exp(-0.5 * (Math.log2(bpm / 100) / 0.6) ** 2);
    const s = scoreAt(bpm) * prior;
    if (s > best) { best = s; bestBpm = bpm; }
  }
  // tìm pha phách: dịch lưới phách sao cho tổng onset trên phách lớn nhất
  const L = lagOf(bestBpm); let bestPh = 0, bestS = -1;
  for (let ph = 0; ph < L; ph += 1) { let s = 0; for (let t = ph; t < n; t += L) s += x[Math.round(t)] || 0; if (s > bestS) { bestS = s; bestPh = ph; } }
  const beats: number[] = [];
  for (let t = bestPh; t < n; t += L) beats.push(t * hop);
  return { bpm: Math.round(bestBpm), beats, confidence: sum0 ? Math.min(1, scoreAt(bestBpm) / sum0) : 0 };
}
