// Kéo file riêng chạy ở luồng riêng để trang không đứng.
import { fitClip, type FitAsk } from './fit.ts';

export type Job = FitAsk & { id: number; chs: Float32Array[] };
export type Done = { id: number; chs?: Float32Array<ArrayBuffer>[]; err?: string };
const say = (a: Done, move: Transferable[] = []) => (self as unknown as { postMessage: (m: Done, t: Transferable[]) => void }).postMessage(a, move);
self.onmessage = (e: MessageEvent<Job>) => {
  const { id, chs, ...ask } = e.data;
  try { const out = fitClip(chs, ask) as Float32Array<ArrayBuffer>[]; say({ id, chs: out }, out.map(x => x.buffer)); } catch (er) { say({ id, err: (er as Error).message || String(er) }); }
};
