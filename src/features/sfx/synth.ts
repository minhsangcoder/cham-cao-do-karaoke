// Bộ tạo tiếng SFX: biến bộ thông số thành mảng mẫu âm thanh (mono, giá trị -1..1).
// Tính từng mẫu một (không dùng nút Web Audio) để tiếng nghe thử và file WAV xuất ra giống hệt nhau.
// Thứ tự xử lý: dao động (sóng) → bao âm → bộ lọc → méo → hạ mẫu → giảm bit → vọng.
import type { SfxParams } from './params';

const OVERSAMPLE = 4;          // tính dày gấp 4 rồi lấy trung bình để bớt tiếng rè do răng cưa số
const MAX_TAIL = 3;            // tiếng vọng kéo dài thêm tối đa 3 giây
const BELL_RATIO = 3.5;        // tỉ lệ tần số sóng điều chế của tiếng chuông (không nguyên nên nghe như kim loại)

/** Số ngẫu nhiên có hạt giống cố định: cùng thông số luôn ra cùng một tiếng. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Độ to theo thời gian t (giây): vào tiếng → giữ (có lực đầu) → tắt dần. */
function envelope(p: SfxParams, t: number): number {
  if (t < p.attack) return t / p.attack;
  t -= p.attack;
  if (t < p.hold) return 1 + p.punch * (1 - t / p.hold);
  t -= p.hold;
  if (t < p.decay) {
    const u = 1 - t / p.decay;
    return u * u * (1 + (p.hold === 0 ? p.punch * u : 0));
  }
  return 0;
}

/** Độ dài phần tiếng chính (chưa tính vọng), tối thiểu 20 ms. */
export function soundLength(p: SfxParams) {
  return Math.max(0.02, p.attack + p.hold + p.decay);
}

function tailLength(p: SfxParams) {
  if (p.echo <= 0 || p.echoMix <= 0) return 0;
  const repeats = Math.ceil(Math.log(0.01) / Math.log(p.echoMix));   // số lần vọng đến khi nhỏ còn 1%
  return Math.min(MAX_TAIL, p.echo * repeats);
}

/** Tạo toàn bộ tiếng ở tần số lấy mẫu sr. */
export function renderSfx(p: SfxParams, sr = 44100): Float32Array {
  const main = soundLength(p);
  const out = new Float32Array(Math.ceil((main + tailLength(p)) * sr));
  const mainN = Math.ceil(main * sr);
  const fs = sr * OVERSAMPLE, dt = 1 / fs;
  const rand = rng(12345);

  let phase = 0, modPhase = 0, noise = 0, lfsr = 0x7f, pitchT = 0;
  let low = 0, band = 0;                       // trạng thái bộ lọc cắt trên (SVF)
  let hpY = 0, hpX = 0;                        // trạng thái bộ lọc cắt dưới (một cực)
  const useLow = p.lowpass < 20000 || p.lowSweep < 0 || p.resonance > 0;
  const hpA = p.highpass > 0 ? 1 / (1 + 2 * Math.PI * p.highpass * dt) : 0;
  const drive = 1 + p.drive * 12, driveNorm = Math.tanh(drive);
  const repeatLen = p.repeat > 0 ? 1 / p.repeat : Infinity;

  for (let n = 0; n < mainN; n++) {
    let acc = 0;
    for (let k = 0; k < OVERSAMPLE; k++) {
      const t = (n * OVERSAMPLE + k) * dt;

      // 1. Cao độ: trượt, tăng tốc, nhảy nốt, rung. "Lặp lại" đưa đồng hồ cao độ về 0.
      pitchT += dt;
      if (pitchT >= repeatLen) pitchT -= repeatLen;
      let oct = p.slide * pitchT + 0.5 * p.accel * pitchT * pitchT;
      if (p.jumpAt > 0 && p.jump !== 0 && pitchT >= p.jumpAt) oct += p.jump / 12;
      if (p.vibDepth > 0) oct += (p.vibDepth / 12) * Math.sin(2 * Math.PI * p.vibRate * t);
      const f = Math.min(20000, Math.max(8, p.freq * Math.pow(2, oct)));

      // 2. Dao động. Nhiễu đổi giá trị 2 lần mỗi chu kỳ nên tần số vẫn chỉnh được "độ trầm" của nhiễu.
      const prev = phase;
      phase += f * dt;
      const crossed = Math.floor(phase * 2) !== Math.floor(prev * 2);
      phase -= Math.floor(phase);
      modPhase += f * BELL_RATIO * dt; modPhase -= Math.floor(modPhase);
      if (crossed) {
        noise = rand() * 2 - 1;
        const bit = (lfsr ^ (lfsr >> 1)) & 1;          // thanh ghi 7 bit kiểu máy chơi game cũ
        lfsr = (lfsr >> 1) | (bit << 6);
      }
      let x: number;
      switch (p.wave) {
        case 'square': {
          const duty = Math.min(0.98, Math.max(0.02, p.duty + p.dutySweep * t));
          x = phase < duty ? 1 : -1; break;
        }
        case 'saw': x = 2 * phase - 1; break;
        case 'triangle': x = phase < 0.5 ? 4 * phase - 1 : 3 - 4 * phase; break;
        case 'sine': x = Math.sin(2 * Math.PI * phase); break;
        case 'noise': x = noise; break;
        case 'buzz': x = (lfsr & 1) ? 1 : -1; break;
        case 'bell': {
          // Điều tần (FM): sóng sin bị một sóng sin khác lệch tỉ lệ làm méo, ra tiếng kim loại; méo giảm dần nên tiếng trong lại.
          const index = 0.4 + 3 * Math.exp(-t * 7);
          x = Math.sin(2 * Math.PI * phase + index * Math.sin(2 * Math.PI * modPhase)); break;
        }
        case 'pluck':
          // Gõ thanh gỗ: âm gốc + bồi âm bậc 4 tắt rất nhanh + tiếng "cộc" ngắn lúc gõ.
          x = 0.65 * (Math.sin(2 * Math.PI * phase) + 0.6 * Math.exp(-t * 40) * Math.sin(8 * Math.PI * phase)
            + (t < 0.004 ? noise * (1 - t / 0.004) * 0.5 : 0));
          break;
      }

      // 3. Bao âm.
      x *= envelope(p, t);

      // 4. Bộ lọc cắt trên (có cộng hưởng) rồi cắt dưới.
      if (useLow) {
        const fc = Math.min(20000, fs / 8, Math.max(40, p.lowpass * Math.pow(2, p.lowSweep * t)));
        const g = 2 * Math.sin(Math.PI * fc / fs), damp = 2 * (1 - p.resonance) + 0.05;
        low += g * band;
        band += g * (x - low - damp * band);
        x = low;
      }
      if (hpA > 0) { hpY = hpA * (hpY + x - hpX); hpX = x; x = hpY; }

      // 5. Méo tiếng.
      if (p.drive > 0) x = Math.tanh(x * drive) / driveNorm;
      acc += x;
    }
    out[n] = acc / OVERSAMPLE;
  }

  crush(out, mainN, p.crush);
  echo(out, Math.round(p.echo * sr), p.echoMix);
  const gain = p.volume * 0.8;
  for (let i = 0; i < out.length; i++) out[i] = Math.max(-1, Math.min(1, out[i] * gain));
  return out;
}

/** Giảm chất lượng: giữ mẫu (hạ tần số lấy mẫu) và làm tròn số bit. */
function crush(x: Float32Array, n: number, c: number) {
  if (c <= 0) return;
  const hold = 1 + Math.floor(c * 12);
  const levels = Math.pow(2, Math.round(16 - c * 13) - 1);
  let v = 0;
  for (let i = 0; i < n; i++) {
    if (i % hold === 0) v = Math.round(x[i] * levels) / levels;
    x[i] = v;
  }
}

/** Tiếng vọng: cộng lại chính tiếng đó sau mỗi khoảng trễ, nhỏ dần. */
function echo(x: Float32Array, delay: number, mix: number) {
  if (delay <= 0 || mix <= 0) return;
  for (let i = delay; i < x.length; i++) x[i] += mix * x[i - delay];
}
