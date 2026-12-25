// Chạy trong luồng phát âm thanh (AudioWorklet). 'phong-thu-mix': bàn mix chạy trực tiếp khi nghe thử. 'phong-thu-thu': lấy âm thanh thô từ micro để thu.
import type { Chain } from './dsp/chain.ts';
import { Engine } from './dsp/engine.ts';

declare const sampleRate: number;
declare const currentFrame: number;
declare class AudioWorkletProcessor { readonly port: MessagePort }
declare function registerProcessor(name: string, c: new () => AudioWorkletProcessor): void;

/** Ba đầu vào: giọng đã xử lý (mono), giọng gốc (mono), nhạc nền (stereo). */
class Mix extends AudioWorkletProcessor {
  private e: Engine | null = null; private idle = 0; private n = 0;
  constructor() { super(); this.port.onmessage = (m: MessageEvent<Chain>) => { if (this.e) this.e.set(m.data); else this.e = new Engine(sampleRate, m.data); }; }
  process([v, r, b]: Float32Array[][], [out]: Float32Array[][]) {
    const len = out[0].length; this.idle = v.length || r.length || b.length ? 0 : this.idle + len;
    if (!this.e || this.idle > sampleRate * 5) return true; // không phát gì thì nghỉ cho đỡ tốn pin, chờ 5 giây cho hết tiếng vang
    this.e.process(v[0] ?? null, r[0] ?? null, b[0] ?? null, b[1] ?? b[0] ?? null, out[0], out[1] ?? out[0], len);
    if (++this.n % 24 === 0) { this.port.postMessage({ peak: this.e.peak, squash: this.e.squash() }); this.e.peak = 0; }
    return true;
  }
}

class Capture extends AudioWorkletProcessor {
  private buf = new Float32Array(2048); private n = 0; private at = 0;
  process([[x]]: Float32Array[][]) {
    if (!x) return true;
    if (!this.n) this.at = currentFrame;
    this.buf.set(x, this.n); this.n += x.length;
    if (this.n >= this.buf.length) { this.port.postMessage({ at: this.at, x: this.buf }, [this.buf.buffer]); this.buf = new Float32Array(2048); this.n = 0; }
    return true;
  }
}

registerProcessor('phong-thu-mix', Mix);
registerProcessor('phong-thu-thu', Capture);
