// Tiếng dùng khi tập: gõ nhịp, đàn mẫu (guitar thu thật của Phối nhạc) và đoạn nhạc của bài, chậm lại được mà không đổi tông.
import { audioCtx, playNote } from '../../lib/audio';
import type { FitAsk } from '../phoi-nhac/file-rieng/fit';
import type { Done, Job as FitJob } from '../phoi-nhac/file-rieng/worker';
import { findHit, load } from '../phoi-nhac/sounds';

const GUITAR = 'guitar-thep';
export const loadGuitar = () => load(GUITAR).then(() => true, () => false);

let noise: AudioBuffer | null = null;
/** Tiếng gõ nhịp chỉ có âm cao (trên 6 kHz) để tai nghe rõ mà không lẫn vào dải nghe tiếng đàn. */
export function tick(at: number, strong: boolean, out: AudioNode) {
  const c = audioCtx();
  if (!noise) { noise = c.createBuffer(1, Math.round(c.sampleRate * 0.08), c.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), g = c.createGain(); s.buffer = noise; let last: AudioNode = s;
  for (let i = 0; i < 3; i++) { const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000; last.connect(f); last = f; }
  const len = strong ? 0.07 : 0.03; g.gain.setValueAtTime(strong ? 1 : 0.6, at); g.gain.exponentialRampToValueAtTime(0.001, at + len);
  last.connect(g).connect(out); s.start(at); s.stop(at + len);
}

/** Một nhát quạt mẫu: các dây vang nối nhau rất nhanh. until: giây dây tắt tiếng để nhường nhát sau. */
export function strum(notes: number[], up: boolean, at: number, until: number, vol: number, out: AudioNode) {
  const c = audioCtx(), ns = up ? notes.slice(-4).reverse() : notes;
  ns.forEach((m, i) => {
    const t = at + i * 0.006, h = findHit(GUITAR, m), v = vol * (up ? 0.6 : 0.8);
    if (!h) { playNote(m, Math.max(0, t - c.currentTime), Math.max(0.2, Math.min(1.8, until - t)), out, v * 0.3); return; }
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = h.buf; s.playbackRate.value = 2 ** ((m - (h.k as number)) / 12);
    const end = Math.min(until + 0.02, t + h.len / s.playbackRate.value - 0.05); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, Math.max(t, end - 0.04), 0.015);
    s.connect(g).connect(out); s.start(t, h.at); s.stop(end + 0.06);
  });
}

/** Cắt một đoạn của bài và kéo chậm nếu cần, chạy ở luồng riêng. */
export function section(b: AudioBuffer, from: number, to: number, speed: number): Promise<AudioBuffer> {
  const sr = b.sampleRate, a = Math.max(0, Math.round(from * sr)), z = Math.min(b.length, Math.round(to * sr)), chs = Array.from({ length: Math.min(2, b.numberOfChannels) }, (_, i) => b.getChannelData(i).slice(a, z));
  const pack = (x: Float32Array[]) => { const o = audioCtx().createBuffer(x.length, x[0].length, sr); x.forEach((v, i) => o.copyToChannel(v as Float32Array<ArrayBuffer>, i)); return o; };
  if (speed === 1) return Promise.resolve(pack(chs));
  const ask: FitAsk = { sr, total: Math.round((z - a) / speed), semi: 0, loop: false };
  return new Promise((ok, no) => {
    const w = new Worker(new URL('../phoi-nhac/file-rieng/worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<Done>) => { w.terminate(); if (e.data.chs) ok(pack(e.data.chs)); else no(new Error('Không làm chậm được đoạn nhạc này.')); };
    w.onerror = () => { w.terminate(); no(new Error('Không làm chậm được đoạn nhạc này.')); };
    w.postMessage({ ...ask, id: 1, chs } satisfies FitJob, chs.map(x => x.buffer));
  });
}
