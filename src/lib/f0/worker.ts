/// <reference lib="webworker" />
// Chạy AI dò cao độ trong Web Worker để trang không đứng. Mô hình tải một lần rồi giữ lại cho các lượt sau.
import { loadNet } from './load.ts';
import type { Guide } from './rate.ts';
import { to16k } from './resample.ts';

export type Ask = { id: number; x: Float32Array; sr: number; model: string };
export type Answer = { id: number; p?: number; guide?: Guide; err?: string };
const say = (a: Answer) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(a);

self.onmessage = async (e: MessageEvent<Ask>) => {
  const { id, x, sr, model } = e.data;
  try { say({ id, guide: await (await loadNet(model)).hear(to16k(x, sr), p => say({ id, p })) }); }
  catch (err) { say({ id, err: (err as Error).message || String(err) }); }
};
