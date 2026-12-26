/// <reference lib="webworker" />
// Chạy hai mô hình AI trong Web Worker để trang không đứng: dò phách (Beat This! bản nhỏ) và dò hợp âm (BTC, 170 loại).
import * as ort from 'onnxruntime-web/wasm';
import { bassOf, BINS, FRAMES, logCqt, logMel, MELS } from './features';
import { cut, type Win } from './windows';

/** x: bài hát mono 22050 Hz. wins: phần bài worker này nghe để dò phách, không có thì dò hợp âm. */
export type Ask = { x: Float32Array; model: string; wins?: Win[]; bass?: Float32Array };
export type Answer = { p?: number; beat?: Float32Array[]; down?: Float32Array[]; chord?: Float32Array[]; bass?: Float32Array; err?: string };
const say = (a: Answer) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(a);
const MEAN = -2.2279879, STD = 1.7191329; // trung bình và độ lệch của phổ lúc dạy mô hình BTC

self.onmessage = async (e: MessageEvent<Ask>) => {
  try {
    const { x, model, wins, bass } = e.data;
    ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    const res = await fetch(model); if (!res.ok) throw new Error(`không tải được mô hình (${res.status})`);
    const net = await ort.InferenceSession.create(await res.arrayBuffer(), { executionProviders: ['wasm'] });
    if (wins) {
      const mel = logMel(x), beat: Float32Array[] = [], down: Float32Array[] = [];
      for (const w of wins) {
        const r = await net.run({ spect: new ort.Tensor('float32', cut(mel, w), [1, w.len, MELS]) });
        beat.push(new Float32Array(r.beat.data as Float32Array)); down.push(new Float32Array(r.downbeat.data as Float32Array)); say({ p: beat.length / wins.length });
      }
      say({ beat, down });
    } else {
      const cqt = logCqt(x, p => say({ p: p * 0.8 })), chord: Float32Array[] = [];
      for (const y of cqt) { const r = await net.run({ feature: new ort.Tensor('float32', y.map(v => (v - MEAN) / STD), [1, FRAMES, BINS]) }); chord.push(new Float32Array(r.logits.data as Float32Array)); say({ p: 0.8 + 0.2 * chord.length / cqt.length }); }
      say({ chord, bass: bassOf(bass ? logCqt(bass) : cqt) });
    }
  } catch (err) { say({ err: (err as Error).message || String(err) }); }
};
