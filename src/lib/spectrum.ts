// Phổ âm thanh của bài nhạc (dùng ở Phân tích bài hát, Phòng thu): chroma (độ mạnh 12 nốt theo thời gian) và đường bao nhịp (onset).

/** FFT tại chỗ, n là lũy thừa của 2. */
export function fft(re: Float32Array, im: Float32Array) {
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

const tick = () => new Promise(r => setTimeout(r, 0));

export interface Spectra {
  chroma: Float32Array[];   // mỗi khung một mảng 12 số (Đô..Si)
  bass: Float32Array[];     // chroma riêng dải trầm (để đoán nốt gốc hợp âm)
  chromaHop: number;        // giây mỗi khung chroma
  onset: Float32Array;      // đường bao nhịp
  onsetHop: number;         // giây mỗi khung onset
  tuning: number;           // cent: nhạc lệch bao nhiêu so với đàn chuẩn A440 (đo từ các đỉnh phổ)
}

/** Tính chroma (khung 8192 mẫu, bước ~0,1 giây) và onset (khung 1024, bước 512) cho tín hiệu mono. */
export async function spectra(x: Float32Array, sr: number, onProg?: (p: number) => void): Promise<Spectra> {
  // Chroma
  const N = 8192, hop = Math.round(sr * 0.1), win = new Float32Array(N);
  for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
  const binPc: number[] = [], binW: number[] = [], binBass: boolean[] = [];
  for (let k = 1; k < N / 2; k++) {
    const f = k * sr / N;
    if (f < 55 || f > 2000) { binPc.push(-1); binW.push(0); binBass.push(false); continue; }
    const m = 69 + 12 * Math.log2(f / 440), r = Math.round(m);
    // chỉ lấy bin gần đúng tâm nốt, giảm nhòe giữa hai nốt cạnh nhau
    binPc.push(((r % 12) + 12) % 12); binW.push(Math.max(0, 1 - 2 * Math.abs(m - r))); binBass.push(f < 260);
  }
  const chroma: Float32Array[] = [], bass: Float32Array[] = [];
  const re = new Float32Array(N), im = new Float32Array(N);
  const frames = Math.max(0, Math.floor((x.length - N) / hop)), mags = new Float32Array(N / 2);
  const kLo = Math.ceil(150 * N / sr), kHi = Math.floor(1500 * N / sr);
  let tx = 0, ty = 0;
  for (let f = 0; f < frames; f++) {
    const o = f * hop;
    for (let i = 0; i < N; i++) { re[i] = x[o + i] * win[i]; im[i] = 0; }
    fft(re, im);
    const c = new Float32Array(12), b = new Float32Array(12);
    for (let k = 1; k < N / 2; k++) {
      mags[k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      const pcI = binPc[k - 1]; if (pcI < 0) continue;
      const mag = mags[k] * binW[k - 1];
      c[pcI] += mag; if (binBass[k - 1]) b[pcI] += mag;
    }
    // Độ lệch dây: lấy các đỉnh phổ rõ, nội suy vị trí đỉnh, xem lệch khỏi tâm nốt bao nhiêu
    let top = 0;
    for (let k = kLo; k <= kHi; k++) if (mags[k] > top) top = mags[k];
    for (let k = kLo; k <= kHi; k++) {
      const a = mags[k - 1], v = mags[k], z = mags[k + 1];
      if (v < top * 0.2 || v <= a || v < z) continue;
      const la = Math.log(a + 1e-9), lv = Math.log(v), lz = Math.log(z + 1e-9), den = la - 2 * lv + lz;
      const kk = k + (den < 0 ? 0.5 * (la - lz) / den : 0), m = 69 + 12 * Math.log2(kk * sr / N / 440), d = 2 * Math.PI * (m - Math.round(m));
      tx += v * Math.cos(d); ty += v * Math.sin(d);
    }
    chroma.push(c); bass.push(b);
    if (f % 100 === 0) { onProg?.(0.8 * f / frames); await tick(); }
  }
  // Onset: độ tăng năng lượng phổ (spectral flux) theo dải log
  const M = 1024, oh = 512, ow = new Float32Array(M);
  for (let i = 0; i < M; i++) ow[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / M);
  const of = Math.max(0, Math.floor((x.length - M) / oh)), onset = new Float32Array(of);
  let prev = new Float32Array(M / 2);
  const r2 = new Float32Array(M), i2 = new Float32Array(M);
  for (let f = 0; f < of; f++) {
    const o = f * oh;
    for (let i = 0; i < M; i++) { r2[i] = x[o + i] * ow[i]; i2[i] = 0; }
    fft(r2, i2);
    const cur = new Float32Array(M / 2); let flux = 0;
    for (let k = 1; k < M / 2; k++) { cur[k] = Math.log1p(100 * Math.hypot(r2[k], i2[k])); const d = cur[k] - prev[k]; if (d > 0) flux += d; }
    onset[f] = flux; prev = cur;
    if (f % 2000 === 0) { onProg?.(0.8 + 0.2 * f / of); await tick(); }
  }
  return { chroma, bass, chromaHop: hop / sr, onset, onsetHop: oh / sr, tuning: Math.round(Math.atan2(ty, tx) / (2 * Math.PI) * 100) };
}
