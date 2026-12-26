/// <reference lib="webworker" />
// Chạy mô hình nhận diện nhạc cụ trong Web Worker để trang không đứng. Mỗi lần nghe một cửa sổ, trả về 20 điểm cho từng cửa sổ.
import * as ort from 'onnxruntime-web/wasm';
import { HOP, WIN } from './segments';

export const SR = 32000;   // tần số mẫu mô hình cần
export type Ask = { x: Float32Array; model: string };
export type Answer = { p?: number; probs?: Float32Array[]; err?: string };
const say = (a: Answer) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(a);

self.onmessage = async (e: MessageEvent<Ask>) => {
  try {
    const { x, model } = e.data;
    ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    const res = await fetch(model); if (!res.ok) throw new Error(`không tải được mô hình (${res.status})`);
    const net = await ort.InferenceSession.create(await res.arrayBuffer(), { executionProviders: ['wasm'] });
    const step = HOP * SR, len = WIN * SR, n = Math.max(1, Math.ceil((x.length - len) / step) + 1), probs: Float32Array[] = [];
    for (let i = 0; i < n; i++) {
      const w = x.slice(i * step, i * step + len);
      const out = await net.run({ samples: new ort.Tensor('float32', w, [1, w.length]) });
      probs.push(new Float32Array(out.probabilities.data as Float32Array)); say({ p: (i + 1) / n });
    }
    say({ probs });
  } catch (err) { say({ err: (err as Error).message || String(err) }); }
};
