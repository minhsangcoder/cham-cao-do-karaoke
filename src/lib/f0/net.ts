// AI dò cao độ SwiftF0: nhận tiếng 16 kHz, trả cao độ và độ chắc có giọng hát, mỗi 16 ms một khung. Chạy được trong Web Worker và trong Node.
import * as ort from 'onnxruntime-web/wasm';
import { STEP, type Guide } from './rate.ts';

const CHUNK = 600, LEFT = 11, RIGHT = 10;   // mỗi lần nghe chừng này khung, kèm vài khung hai bên để chỗ nối không bị sai
const LO = 46.875, HI = 2093.75;            // Hz, khoảng cao độ mô hình nghe được
const QUIET = 1e-3;                         // khung im hẳn thì mô hình hay đoán bừa, nên bỏ

export class PitchNet {
  private net: ort.InferenceSession;
  private constructor(net: ort.InferenceSession) { this.net = net; }

  static async load(model: ArrayBuffer | Uint8Array): Promise<PitchNet> {
    ort.env.wasm.numThreads = 1; // mô hình rất nhỏ, chia nhiều nhân không nhanh hơn
    return new PitchNet(await ort.InferenceSession.create(model as Uint8Array, { executionProviders: ['wasm'] }));
  }

  private async run(audio: Float32Array): Promise<Guide> {
    const one = (v: number) => new ort.Tensor('float32', [v], []);
    const out = await this.net.run({ audio: new ort.Tensor('float32', audio, [1, audio.length]), fmin: one(LO), fmax: one(HI) });
    const hz = out.pitch.data as Float32Array, sure = Float32Array.from(out.confidence.data as Float32Array), midi = new Float32Array(hz.length);
    for (let f = 0; f < midi.length; f++) {
      midi[f] = 69 + 12 * Math.log2(hz[f] / 440);
      let top = 0; for (let i = f * STEP; i < Math.min(audio.length, (f + 1) * STEP); i++) top = Math.max(top, Math.abs(audio[i]));
      if (top < QUIET) sure[f] = 0;
    }
    return { midi, sure };
  }

  /** x: tiếng một kênh ở 16 kHz (xem to16k trong resample.ts). */
  async hear(x: Float32Array, onProg?: (p: number) => void): Promise<Guide> {
    const n = Math.max(1, Math.floor(x.length / STEP)), midi = new Float32Array(n), sure = new Float32Array(n);
    if (x.length < STEP) return { midi, sure };
    for (let a = 0; a < n; a += CHUNK) {
      const b = Math.min(n, a + CHUNK), from = Math.max(0, a - LEFT), r = await this.run(x.slice(from * STEP, b < n ? (b + RIGHT) * STEP : x.length));
      midi.set(r.midi.subarray(a - from, b - from), a); sure.set(r.sure.subarray(a - from, b - from), a);
      onProg?.(b / n);
    }
    return { midi, sure };
  }
}
