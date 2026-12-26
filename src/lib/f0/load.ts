// Tải mô hình dò cao độ một lần cho mỗi Web Worker. Tải lỗi thì lần sau thử lại.
import { PitchNet } from './net.ts';
import type { Guide } from './rate.ts';
import { to16k } from './resample.ts';

let net: Promise<PitchNet> | null = null;
export function loadNet(url: string): Promise<PitchNet> {
  net ??= fetch(url).then(r => { if (!r.ok) throw new Error(`không tải được mô hình (${r.status})`); return r.arrayBuffer(); }).then(b => PitchNet.load(b));
  net.catch(() => { net = null; }); return net;
}

/** Dùng ngay trong một worker khác. Không chạy được AI thì trả null để phần gọi tự lùi về cách đo cũ. */
export async function guideHere(url: string, x: Float32Array, sr: number, onProg?: (p: number) => void): Promise<Guide | null> {
  try { return await (await loadNet(url)).hear(to16k(x, sr), onProg); } catch (e) { console.warn('AI dò cao độ lỗi:', e); return null; }
}
