// Dò cao độ giọng hát bằng AI, gọi từ trang. guideOf: cả bản thu. LiveEar: micro đang mở. AI không chạy được thì lùi về phép đo YIN.
import { audioCtx, yin } from '../audio';
import { openMic } from '../mic';
import { PitchCore } from '../pitchCore.js';
import { RATE, STEP, type Guide } from './rate.ts';
import { guideAt, refine } from './refine.ts';
import type { Answer, Ask } from './worker.ts';

export const MODEL = () => new URL('nhan-dien/cao-do.onnx', document.baseURI).href;

let w: Worker | null = null, n = 0;
const wait = new Map<number, { ok: (g: Guide) => void; no: (e: Error) => void; prog?: (p: number) => void }>();
function ask(x: Float32Array, sr: number, prog?: (p: number) => void): Promise<Guide> {
  if (!w) {
    w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<Answer>) => {
      const { id, p, guide, err } = e.data, j = wait.get(id); if (!j) return;
      if (p != null) { j.prog?.(p); return; }
      wait.delete(id); if (guide) j.ok(guide); else j.no(new Error(err));
    };
    w.onerror = e => { wait.forEach(j => j.no(new Error(e.message || 'không mở được AI'))); wait.clear(); w?.terminate(); w = null; };
  }
  const id = ++n, q: Ask = { id, x, sr, model: MODEL() };
  return new Promise((ok, no) => { wait.set(id, { ok, no, prog }); w!.postMessage(q); });
}

/** Cao độ cả bản thu giọng hát, 22050 Hz. Trả về như PitchCore.pitchTrack. */
export async function voicePitch(x: Float32Array, onProg?: (p: number) => void, fmin?: number) {
  const guide = await ask(x, PitchCore.SR, p => onProg?.(p * 0.7)).catch(e => { console.warn('AI dò cao độ lỗi:', e); return null; });
  return PitchCore.pitchTrack(x, p => onProg?.(guide ? 0.7 + p * 0.3 : p), fmin, guide);
}

const AHEAD = 4;        // khung chừa lại sau khung cần đọc (64 ms), để AI nghe được một chút phía sau
const HEAR = 8192;      // mẫu micro mỗi lần nghe, khoảng 0,17 giây
const SOFT = 0.004;     // nhỏ hơn mức này coi như không hát

/** Nghe micro đang mở. Mỗi vòng vẽ gọi read() để lấy nốt mới nhất; lúc AI chưa tải xong thì dùng YIN. */
export class LiveEar {
  private an: AnalyserNode; private busy = false; private ready = false; private broken = false; private now: number | null = null;
  /** Nốt read() trả về được hát trước lúc đọc bao nhiêu giây. */
  lag = 0.03;
  private buf = new Float32Array(HEAR);
  constructor(an: AnalyserNode) { this.an = an; an.fftSize = HEAR; }

  read(): number | null {
    const sr = audioCtx().sampleRate; this.an.getFloatTimeDomainData(this.buf);
    if (!this.busy && !this.broken) void this.listen(this.buf.slice(), sr);
    return this.ready ? this.now : yin(this.buf.subarray(HEAR - 2048), sr);
  }
  private async listen(x: Float32Array, sr: number) {
    this.busy = true; const start = performance.now();
    try {
      const g = await ask(x, sr), t = (g.midi.length - 1 - AHEAD) * STEP / RATE, m = guideAt(g, t), at = Math.round(t * sr);
      let e = 0; for (let i = at - 512; i < at + 512; i++) e += x[i] * x[i];
      this.now = isNaN(m) || Math.sqrt(e / 1024) < SOFT ? null : refine(x, sr, at, m); this.ready = true;
      this.lag = (HEAR - at) / sr + (performance.now() - start) / 1000;
    } catch (e) { console.warn('AI dò cao độ lỗi:', e); this.broken = true; this.ready = false; }
    this.busy = false;
  }
}

/** Mở micro để đo cao độ (xem openMic ở lib/mic.ts). Tắt bằng closeMic(stream). */
export async function openEar(echo = false): Promise<{ stream: MediaStream; ear: LiveEar }> {
  const { stream, an } = await openMic(echo); return { stream, ear: new LiveEar(an) };
}
