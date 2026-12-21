// So đường cao độ của bạn với giọng ca sĩ: căn thời gian, tìm tông, chấm từng nốt và nhịp vào nốt.

export interface SNote { t0: number; t1: number; midi: number }
export interface NoteResult extends SNote {
  user: number | null;   // cao độ bạn hát (đã quy về cùng quãng tám, đã trừ chênh tông)
  cents: number | null;  // lệch so với ca sĩ
  timing: number | null; // ms, âm là vào sớm, dương là vào trễ
  hit: boolean;
}
export interface Phrase { t0: number; t1: number; notes: number; hit: number; cents: number | null; timing: number | null }
export interface CompareResult {
  lag: number;          // giây: thời điểm trong bản ca sĩ ứng với giây 0 của bản bạn
  lagAuto: boolean;
  shift: number;        // nửa cung: bạn hát cao hơn (+) / thấp hơn (-) tông ca sĩ
  octave: number;       // bạn hát thấp/cao hơn mấy quãng tám (thường gặp khi nam hát bài nữ)
  match: number;        // 0..1 độ khớp khi căn
  notes: NoteResult[];
  phrases: Phrase[];
  pct: number; meanCents: number | null; meanTiming: number | null; lateShare: number; earlyShare: number;
}

const med = (a: number[]) => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };
const wrap12 = (x: number) => x - 12 * Math.round(x / 12);

/** Cắt đường cao độ ca sĩ thành các nốt (đoạn giọng giữ gần một cao độ). */
export function segmentNotes(midi: Float32Array, hop: number, minDur = 0.12): SNote[] {
  const out: SNote[] = [];
  let s = -1; let buf: number[] = [];
  const flush = (end: number) => {
    if (s >= 0 && (end - s) * hop >= minDur) out.push({ t0: s * hop, t1: end * hop, midi: med(buf) });
    s = -1; buf = [];
  };
  for (let i = 0; i < midi.length; i++) {
    const v = midi[i];
    if (isNaN(v)) { flush(i); continue; }
    if (s < 0) { s = i; buf = [v]; continue; }
    const m = med(buf.slice(-8));
    if (Math.abs(v - m) > 0.6) {
      // đổi nốt chỉ khi 3 khung tiếp theo cũng lệch (bỏ qua rung giọng)
      let stable = true;
      for (let k = 1; k <= 2; k++) if (isNaN(midi[i + k]) || Math.abs(midi[i + k] - m) <= 0.6) stable = false;
      if (stable) { flush(i); s = i; buf = [v]; continue; }
    }
    buf.push(v);
  }
  flush(midi.length);
  return out;
}

/** Tìm độ lệch thời gian (theo khung) và chênh tông giữa hai đường cao độ. */
export function align(singer: Float32Array, user: Float32Array, hop: number, fixedLag: number | null) {
  // hạ xuống 0,1 giây/khung để dò thô
  const R = Math.max(1, Math.round(0.1 / hop));
  const down = (a: Float32Array) => {
    const o = new Float32Array(Math.floor(a.length / R)).fill(NaN);
    for (let i = 0; i < o.length; i++) { const w: number[] = []; for (let k = 0; k < R; k++) { const v = a[i * R + k]; if (!isNaN(v)) w.push(v); } if (w.length > R / 2) o[i] = med(w); }
    return o;
  };
  const S = down(singer), U = down(user);
  const score = (lagF: number, sh: number, Sa: Float32Array, Ua: Float32Array) => {
    let hit = 0, both = 0;
    for (let i = 0; i < Ua.length; i++) {
      const u = Ua[i], j = i + lagF; if (isNaN(u) || j < 0 || j >= Sa.length) continue;
      const s = Sa[j]; if (isNaN(s)) continue;
      both++; if (Math.abs(wrap12(u - s - sh)) < 0.5) hit++;
    }
    return both < 20 ? 0 : hit / Math.max(both, 0.8 * countVoiced(Ua));
  };
  let best = { lag: 0, sh: 0, sc: -1 };
  const lags: number[] = [];
  if (fixedLag != null) { for (let d = -10; d <= 10; d++) lags.push(Math.round(fixedLag / (hop * R)) + d); }
  else for (let l = -U.length + 50; l < S.length - 50; l++) lags.push(l);
  for (const l of lags) for (let sh = -6; sh < 6; sh++) { const sc = score(l, sh, S, U); if (sc > best.sc) best = { lag: l, sh, sc }; }
  // tinh chỉnh ở độ phân giải gốc
  let fine = { lag: best.lag * R, sc: -1 };
  for (let l = best.lag * R - R * 2; l <= best.lag * R + R * 2; l++) { const sc = score(l, best.sh, singer, user); if (sc > fine.sc) fine = { lag: l, sc }; }
  // chênh tông chính xác hơn: trung vị độ lệch trên các khung đã căn
  const diffs: number[] = [];
  for (let i = 0; i < user.length; i++) { const j = i + fine.lag; if (j < 0 || j >= singer.length || isNaN(user[i]) || isNaN(singer[j])) continue; const d = wrap12(user[i] - singer[j] - best.sh); if (Math.abs(d) < 1) diffs.push(user[i] - singer[j]); }
  const raw = diffs.length ? med(diffs) : best.sh;
  const octave = Math.round(raw / 12) ;
  const shift = Math.round(raw - 12 * octave);
  return { lagFrames: fine.lag, shift, octave, match: fine.sc };
}
function countVoiced(a: Float32Array) { let n = 0; for (const v of a) if (!isNaN(v)) n++; return n; }

export function compare(singer: Float32Array, user: Float32Array, hop: number, opts: { tol: number; lag: number | null; keyFree: boolean }): CompareResult {
  const al = align(singer, user, hop, opts.lag);
  const shift = opts.keyFree ? al.shift : 0;
  const L = al.lagFrames;
  const userAt = (t: number) => { const i = Math.round(t / hop) - L; return i >= 0 && i < user.length ? user[i] : NaN; };
  const tStart = Math.max(0, L * hop), tEnd = (L + user.length) * hop;
  const notes: NoteResult[] = segmentNotes(singer, hop).filter(n => n.t0 >= tStart && n.t1 <= tEnd).map(n => {
    // bỏ 20% đầu (lúc vào nốt) khi đo cao độ
    const a = n.t0 + 0.2 * (n.t1 - n.t0); const vals: number[] = [];
    for (let t = a; t < n.t1; t += hop) { const u = userAt(t); if (!isNaN(u)) vals.push(u); }
    const need = Math.max(2, 0.4 * (n.t1 - a) / hop);
    if (vals.length < need) return { ...n, user: null, cents: null, timing: null, hit: false };
    const target = n.midi + shift;
    const u = med(vals.map(v => target + wrap12(v - target)));
    const cents = Math.round((u - target) * 100);
    // nhịp: khung đầu tiên quanh lúc ca sĩ vào nốt mà bạn đã ở gần đúng nốt, giữ được 3 khung
    let timing: number | null = null;
    for (let t = n.t0 - 0.3; t <= n.t0 + 0.4; t += hop) {
      let ok = true;
      for (let k = 0; k < 3; k++) { const v = userAt(t + k * hop); if (isNaN(v) || Math.abs(wrap12(v - u)) > 0.5) { ok = false; break; } }
      if (ok) { if (t > n.t0 - 0.29) timing = Math.round((t - n.t0) * 1000); break; } // đã ở sẵn cao độ đó từ nốt trước thì không tính
    }
    return { ...n, user: u - shift, cents, timing, hit: Math.abs(cents) <= opts.tol };
  });
  // câu: ngắt khi ca sĩ nghỉ quá 0,5 giây
  const phrases: Phrase[] = [];
  let cur: NoteResult[] = [];
  const close = () => {
    if (!cur.length) return;
    const c = cur.filter(n => n.cents != null).map(n => n.cents as number), tm = cur.filter(n => n.timing != null).map(n => n.timing as number);
    phrases.push({ t0: cur[0].t0, t1: cur[cur.length - 1].t1, notes: cur.length, hit: cur.filter(n => n.hit).length, cents: c.length ? Math.round(c.reduce((a, b) => a + b, 0) / c.length) : null, timing: tm.length ? Math.round(med(tm)) : null });
    cur = [];
  };
  for (const n of notes) { if (cur.length && n.t0 - cur[cur.length - 1].t1 > 0.5) close(); cur.push(n); }
  close();
  const sung = notes.filter(n => n.cents != null), tm = notes.filter(n => n.timing != null).map(n => n.timing as number);
  return {
    lag: L * hop, lagAuto: opts.lag == null, shift: al.shift, octave: al.octave, match: al.match, notes, phrases,
    pct: notes.length ? Math.round(100 * notes.filter(n => n.hit).length / notes.length) : 0,
    meanCents: sung.length ? Math.round(sung.reduce((a, n) => a + (n.cents as number), 0) / sung.length) : null,
    meanTiming: tm.length ? Math.round(med(tm)) : null,
    lateShare: tm.length ? tm.filter(x => x > 120).length / tm.length : 0,
    earlyShare: tm.length ? tm.filter(x => x < -120).length / tm.length : 0,
  };
}

/** Bản gốc trừ bản karaoke (cùng bản phối): căn mẫu, khớp âm lượng rồi trừ, phần còn lại là giọng. */
export function subtractKaraoke(orig: Float32Array, kara: Float32Array, sr: number): Float32Array {
  // dò thô bằng đường bao năng lượng 10 ms
  const H = Math.round(sr * 0.01);
  const env = (x: Float32Array) => { const o = new Float32Array(Math.floor(x.length / H)); for (let i = 0; i < o.length; i++) { let e = 0; for (let k = 0; k < H; k++) e += Math.abs(x[i * H + k]); o[i] = e; } return o; };
  const A = env(orig), B = env(kara);
  const mean = (x: Float32Array) => x.reduce((a, b) => a + b, 0) / x.length;
  const ma = mean(A), mb = mean(B);
  let best = 0, bs = -Infinity; const maxL = Math.min(3000, A.length);
  for (let l = -maxL; l <= maxL; l++) {
    let s = 0;
    for (let i = 0; i < B.length; i += 2) { const j = i + l; if (j < 0 || j >= A.length) continue; s += (A[j] - ma) * (B[i] - mb); }
    if (s > bs) { bs = s; best = l; }
  }
  // tinh chỉnh theo mẫu trên 10 giây giữa bài
  const c = Math.floor(kara.length / 2), W = Math.min(sr * 10, Math.floor(kara.length / 3));
  let lag = best * H, fs = -Infinity;
  for (let l = best * H - H; l <= best * H + H; l++) {
    let s = 0;
    for (let i = c; i < c + W; i += 4) { const j = i + l; if (j >= 0 && j < orig.length) s += orig[j] * kara[i]; }
    if (s > fs) { fs = s; lag = l; }
  }
  let num = 0, den = 0;
  for (let i = c; i < c + W; i++) { const j = i + lag; if (j >= 0 && j < orig.length) { num += orig[j] * kara[i]; den += kara[i] * kara[i]; } }
  const g = den ? num / den : 1;
  const out = new Float32Array(orig.length);
  for (let j = 0; j < orig.length; j++) { const i = j - lag; out[j] = orig[j] - (i >= 0 && i < kara.length ? g * kara[i] : 0); }
  return out;
}
