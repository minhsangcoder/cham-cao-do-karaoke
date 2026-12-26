// Lõi phân tích cao độ (ES module). Chạy trong trình duyệt và Node.

  import { guideAt, refine } from './f0/refine.ts';

  const GATE = 26; // dB
  const SR = 22050, HOP = 0.02;
  let BAND = [50, 200]; // dải tần dùng làm mốc khi giọng và beat chung một file // 20 ms mỗi khung

  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let b = n >> 1;
      for (; j & b; b >>= 1) j ^= b;
      j ^= b;
      if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < len / 2; k++) {
          const p = i + k, q = p + len / 2;
          const tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr;
          re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  }

  const hz2midi = f => 69 + 12 * Math.log2(f / 440);
  const wrap = x => x - Math.round(x); // về khoảng [-0.5, 0.5]
  const sleep = () => new Promise(r => setTimeout(r, 0));

  // Đo cao độ giọng hát bằng YIN trên tín hiệu hạ mẫu 11025 Hz.
  // guide: kết quả nghe của AI (lib/f0), có thì AI chọn nốt còn YIN chỉ đo lại cho chính xác. Khung f luôn nằm ở giây f * HOP.
  async function pitchTrack(x, onProg, fmin = 70, guide = null) {
    if (guide) return guidedTrack(x, onProg, guide);
    const sr = SR / 2, n = Math.floor(x.length / 2), y = new Float32Array(n);
    for (let i = 0; i < n; i++) y[i] = 0.5 * (x[2 * i] + x[2 * i + 1]);
    const W = 512, maxT = Math.floor(sr / fmin), minT = Math.floor(sr / 1000), hop = Math.round(sr * HOP);
    const frames = Math.max(0, Math.floor((n - W - maxT) / hop));
    const midi = new Float32Array(frames).fill(NaN), conf = new Float32Array(frames), rms = new Float32Array(frames);
    const d = new Float32Array(maxT + 1);
    for (let f = 0; f < frames; f++) {
      const o = f * hop;
      let e = 0;
      for (let j = 0; j < W; j++) e += y[o + j] * y[o + j];
      rms[f] = Math.sqrt(e / W);
      if (rms[f] < 1e-4) continue;
      let run = 0; d[0] = 1;
      for (let t = 1; t <= maxT; t++) {
        let s = 0;
        for (let j = 0; j < W; j++) { const v = y[o + j] - y[o + j + t]; s += v * v; }
        run += s; d[t] = run > 0 ? s * t / run : 1;
      }
      let best = -1;
      for (let t = minT; t < maxT; t++) {
        if (d[t] < 0.15) { while (t + 1 < maxT && d[t + 1] < d[t]) t++; best = t; break; }
      }
      if (best < 0) {
        let m = 1;
        for (let t = minT; t < maxT; t++) if (d[t] < m) { m = d[t]; best = t; }
        if (m > 0.3) continue;
      }
      const a = d[best - 1], b = d[best], c = d[best + 1];
      const shift = (a - 2 * b + c) ? 0.5 * (a - c) / (a - 2 * b + c) : 0;
      midi[f] = hz2midi(sr / (best + shift)); conf[f] = 1 - b;
      if (f % 400 === 0) { onProg && onProg(f / frames); await sleep(); }
    }
    // Ngưỡng âm lượng tương đối, rồi lọc trung vị 5 khung để bỏ nhảy quãng tám.
    const dbs = Array.from(rms).filter(v => v > 0).map(v => 20 * Math.log10(v)).sort((a, b) => a - b);
    const loud = dbs.length ? dbs[Math.floor(dbs.length * 0.95)] : 0;
    const gate = Math.pow(10, (loud - 20) / 20);
    for (let f = 0; f < frames; f++) if (rms[f] < gate) midi[f] = NaN;
    const out = new Float32Array(frames).fill(NaN);
    for (let f = 0; f < frames; f++) {
      if (isNaN(midi[f])) continue;
      const w = [];
      for (let k = -2; k <= 2; k++) if (!isNaN(midi[f + k])) w.push(midi[f + k]);
      w.sort((a, b) => a - b);
      const med = w[w.length >> 1];
      let v = midi[f];
      while (v - med > 6) v -= 12;
      while (med - v > 6) v += 12;
      out[f] = v;
    }
    return { midi: out, rms, gate };
  }

  async function guidedTrack(x, onProg, guide) {
    const frames = Math.floor(x.length / SR / HOP), midi = new Float32Array(frames).fill(NaN), rms = new Float32Array(frames), H = 256;
    for (let f = 0; f < frames; f++) {
      const at = Math.round(f * HOP * SR), a = Math.max(0, at - H), b = Math.min(x.length, at + H); let e = 0;
      for (let i = a; i < b; i++) e += x[i] * x[i];
      rms[f] = Math.sqrt(e / (b - a));
      const m = rms[f] < 1e-4 ? NaN : guideAt(guide, f * HOP);
      if (!isNaN(m)) midi[f] = refine(x, SR, at, m);
      if (f % 1000 === 0) { onProg && onProg(f / frames); await sleep(); }
    }
    // Bỏ tiếng quá nhỏ so với giọng hát (nhạc lọt vào micro, tiếng vọng)
    const loud = Array.from(rms).filter((_, f) => !isNaN(midi[f])).sort((a, b) => a - b), gate = (loud[Math.floor(loud.length * 0.95)] || 0) * Math.pow(10, -GATE / 20);
    for (let f = 0; f < frames; f++) if (rms[f] < gate) midi[f] = NaN;
    return { midi, rms, gate };
  }

  // Phổ cao độ của beat: 120 ô (mỗi ô 10 cent) cho cả đoạn, và chroma 12 nốt theo thời gian.
  // voice (tùy chọn): đường cao độ giọng để che bớt hài âm của giọng khi beat và giọng chung một file.
  async function beatProfile(x, t0, t1, voice, voiceOffset, onProg, band) {
    const N = band ? 16384 : 8192, hopS = 0.1, hop = Math.round(SR * hopS);
    const a = Math.max(0, Math.floor(t0 * SR)), b = Math.min(x.length - N, Math.floor(t1 * SR));
    const frames = Math.max(0, Math.floor((b - a) / hop));
    const h120 = new Float64Array(120), chroma = [];
    const win = new Float32Array(N).map((_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N));
    const re = new Float64Array(N), im = new Float64Array(N);
    const kLo = Math.ceil((band ? band[0] : 110) * N / SR), kHi = Math.floor((band ? band[1] : 2000) * N / SR);
    const binMidi = new Float32Array(kHi + 1);
    for (let k = kLo; k <= kHi; k++) binMidi[k] = hz2midi(k * SR / N);
    for (let f = 0; f < frames; f++) {
      const o = a + f * hop;
      for (let i = 0; i < N; i++) { re[i] = x[o + i] * win[i]; im[i] = 0; }
      fft(re, im);
      const tMid = (o + N / 2) / SR;
      const vms = [];
      if (voice) { // mọi cao độ giọng trong khung phân tích
        const v0 = Math.round((o / SR - voiceOffset) / HOP), v1 = Math.round(((o + N) / SR - voiceOffset) / HOP);
        for (let vi = Math.max(0, v0); vi < Math.min(voice.length, v1); vi += 2) if (!isNaN(voice[vi])) vms.push(voice[vi]);
      }
      const c = new Float64Array(12);
      for (let k = kLo; k <= kHi; k++) {
        const m = binMidi[k];
        if (vms.length && vms.some(vm => { const q = Math.pow(2, (m - vm) / 12), h = Math.round(q); return h >= 1 && h <= 6 && Math.abs(12 * Math.log2(q / h)) < 0.45; })) continue;
        const p = re[k] * re[k] + im[k] * im[k];
        const e = p;
        h120[((Math.round(m * 10) % 120) + 120) % 120] += e;
        c[((Math.round(m) % 12) + 12) % 12] += e;
      }
      const s = c.reduce((u, v) => u + v, 0) || 1;
      chroma.push({ t: tMid, c: Array.from(c, v => v / s) });
      if (f % 50 === 0) { onProg && onProg(f / frames); await sleep(); }
    }
    return { h120, chroma, hopS, t0: a / SR, N };
  }

  function smooth120(h) {
    const out = new Float64Array(120);
    for (let i = 0; i < 120; i++) for (let k = -12; k <= 12; k++) out[i] += h[((i + k) % 120 + 120) % 120] * Math.exp(-0.5 * (k / 4) ** 2);
    return out;
  }
  function corr(a, b) {
    const n = a.length, ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n;
    let sab = 0, sa = 0, sb = 0;
    for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); sa += (a[i] - ma) ** 2; sb += (b[i] - mb) ** 2; }
    return sab / Math.sqrt(sa * sb || 1);
  }
  function circMean(vals) { // vals tính bằng nửa cung, trả về phần lẻ trung bình trong [-0.5,0.5)
    let s = 0, c = 0;
    for (const v of vals) { s += Math.sin(2 * Math.PI * v); c += Math.cos(2 * Math.PI * v); }
    return Math.atan2(s, c) / (2 * Math.PI);
  }
  const chromaAt = (bp, t) => { const i = Math.round((t - bp.t0) / bp.hopS - 0.5 * bp.N / SR / bp.hopS); return bp.chroma[Math.max(0, Math.min(bp.chroma.length - 1, i))]; };

  // Mức hợp giữa giọng và beat ở một độ lệch thời gian (dùng để căn thời gian).
  function fitScore(midi, bp, off, step) {
    let s = 0, n = 0;
    for (let f = 0; f < midi.length; f += step) {
      const m = midi[f]; if (isNaN(m)) continue;
      const fr = chromaAt(bp, f * HOP + off); if (!fr) continue;
      s += fr.c[((Math.round(m) % 12) + 12) % 12]; n++;
    }
    return n ? s / n : 0;
  }

  function firstWord(midi) {
    for (let f = 0; f < midi.length - 15; f++) {
      let ok = true;
      for (let k = 0; k < 15; k++) if (isNaN(midi[f + k])) { ok = false; break; }
      if (ok) return f * HOP;
    }
    return 0;
  }

  function noteName(m) {
    const n = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const r = Math.round(m);
    return n[((r % 12) + 12) % 12] + (Math.floor(r / 12) - 1);
  }

  // Phân tích chính.
  // sing, beat: Float32Array mono 22050 Hz. beat = null nghĩa là một file có cả giọng và beat.
  // start: giây trên karaoke nơi chữ đầu tiên bắt đầu (null = tự dò).
  async function analyze(sing, beat, start, onStep, track = pitchTrack) {
    const step = (s, p) => onStep && onStep(s, p);
    step('Đo cao độ giọng hát', 0);
    const pt = await track(sing, p => step('Đo cao độ giọng hát', p), beat ? 70 : 100);
    const midi = pt.midi, nF = midi.length, dur = nF * HOP;
    const mixed = !beat;
    const src = beat || sing;
    let off = 0, how = 'cùng file';
    const tFirst = firstWord(midi);
    if (!mixed) {
      const kDur = src.length / SR;
      if (start != null) {
        off = start - tFirst; how = 'theo mốc bạn nhập';
      } else {
        step('Tìm đoạn bạn hát trên karaoke', 0);
        const coarse = await beatProfile(src, 0, kDur, null, 0, p => step('Tìm đoạn bạn hát trên karaoke', p));
        let best = -1, bo = 0;
        for (let o = -tFirst; o < kDur - dur * 0.5; o += 0.1) { const s = fitScore(midi, coarse, o, 5); if (s > best) { best = s; bo = o; } }
        off = bo; how = 'tự dò';
      }
    }
    step('Đọc hòa âm của beat', 0);
    const bp = await beatProfile(src, Math.max(0, off - 2), off + dur + 2, mixed ? midi : null, 0, p => step('Đọc hòa âm của beat', p), mixed ? BAND : null);
    if (!mixed) { // tinh chỉnh quanh mốc
      let best = -1, bo = off;
      const R = start != null ? 0.4 : 1.5; // có mốc của người dùng thì chỉ chỉnh nhẹ
      for (let o = off - R; o <= off + R; o += 0.02) { const s = fitScore(midi, bp, o, 2); if (s > best) { best = s; bo = o; } }
      off = bo;
    }
    step('So tông và chấm từng câu', 0.5);
    // Độ lệch tông tổng: so phổ 10 cent của giọng với của beat.
    const v120 = new Float64Array(120);
    for (const m of midi) if (!isNaN(m)) v120[((Math.round(m * 10) % 120) + 120) % 120]++;
    const vs = smooth120(v120), ks = smooth120(bp.h120);
    let bestS = 0, bestC = -2;
    const scores = [];
    // Chỉ xét lệch trong ±1,2 nửa cung: hát theo karaoke thì không ai lệch xa hơn mà vẫn nghe như cùng tông.
    for (let s = -12; s <= 12; s++) { const r = corr(Array.from(vs.map((_, i) => vs[((i - s) % 120 + 120) % 120])), Array.from(ks)); scores.push(r); if (r > bestC) { bestC = r; bestS = s; } }
    const shiftC = bestS * 10; // cent cần dịch giọng lên để khớp beat
    const lech = -shiftC || 0; // giọng lệch bao nhiêu cent so với beat
    // Độ lệch chuẩn của beat so với lưới A=440.
    let s1 = 0, c1 = 0;
    for (let i = 0; i < 120; i++) { s1 += bp.h120[i] * Math.sin(2 * Math.PI * i / 10); c1 += bp.h120[i] * Math.cos(2 * Math.PI * i / 10); }
    const kTun = Math.atan2(s1, c1) / (2 * Math.PI);

    // Chia câu theo khoảng nghỉ > 0,45 s.
    const phrases = []; let cur = null, gap = 0;
    for (let f = 0; f < nF; f++) {
      if (!isNaN(midi[f])) { if (!cur) cur = { a: f, b: f, n: 0 }; cur.b = f; cur.n++; gap = 0; }
      else if (cur && ++gap > ((cur.b - cur.a) * HOP > 4 ? 6 : 22)) { phrases.push(cur); cur = null; }
    }
    if (cur) phrases.push(cur);
    const base = lech / 100;
    const rows = [];
    const allDev = [], allIn = [];
    for (const p of phrases) {
      if (p.n * HOP < 0.6) continue;
      const ms = [];
      for (let f = p.a; f <= p.b; f++) if (!isNaN(midi[f])) ms.push({ f, m: midi[f] });
      const devs = ms.map(o => o.m - kTun - base);
      const c = circMean(devs); // phần lệch thêm quanh mức lệch chung
      const own = devs.map(d => Math.abs(wrap(d - c)) <= 0.3);
      let hit = 0, tot = 0;
      for (const o of ms) {
        const fr = chromaAt(bp, o.f * HOP + off); if (!fr) continue;
        const pc = ((Math.round(o.m - kTun - base) % 12) + 12) % 12;
        const top = fr.c.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(z => z[1]);
        if (top.includes(pc)) hit++; tot++;
      }
      const sorted = ms.map(o => o.m).sort((a, b) => a - b);
      const row = {
        t: +(p.a * HOP + off).toFixed(1), ts: +(p.a * HOP).toFixed(1), len: +((p.b - p.a) * HOP).toFixed(1),
        cents: Math.round(lech + c * 100), even: Math.round(100 * own.filter(Boolean).length / own.length),
        fit: tot ? Math.round(100 * hit / tot) : null,
        lo: noteName(sorted[Math.floor(sorted.length * 0.05)]), hi: noteName(sorted[Math.floor(sorted.length * 0.95)])
      };
      rows.push(row); allDev.push(...devs.map(d => d - c)); allIn.push(...own);
    }
    const voiced = Array.from(midi).filter(m => !isNaN(m)).sort((a, b) => a - b);
    const wob = [];
    for (let f = 2; f < nF - 2; f++) if (!isNaN(midi[f]) && !isNaN(midi[f - 1]) && !isNaN(midi[f + 1])) { const d = Math.abs(midi[f] - midi[f - 1]); if (d < 0.5) wob.push(d * 100); }
    wob.sort((a, b) => a - b);
    const curve = [];
    for (let f = 0; f < nF; f += 3) curve.push(isNaN(midi[f]) ? null : +(midi[f] - kTun).toFixed(2));
    step('Xong', 1);
    return {
      lech, conf: +bestC.toFixed(2), offset: +off.toFixed(2), alignHow: how, mixed,
      tFirst: +tFirst.toFixed(2), duration: +dur.toFixed(1), kTun: Math.round(kTun * 100),
      even: allIn.length ? Math.round(100 * allIn.filter(Boolean).length / allIn.length) : 0,
      fit: rows.length ? Math.round(rows.reduce((s, r) => s + (r.fit || 0), 0) / rows.length) : 0,
      low: voiced.length ? noteName(voiced[Math.floor(voiced.length * 0.03)]) : '-',
      high: voiced.length ? noteName(voiced[Math.floor(voiced.length * 0.97)]) : '-',
      wobble: wob.length ? Math.round(wob[wob.length >> 1]) : 0,
      rows, curve, curveHop: HOP * 3
    };
  }

  export const PitchCore = { analyze, pitchTrack, SR, HOP, noteName, setBand: b => { BAND = b; } };
