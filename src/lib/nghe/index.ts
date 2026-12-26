// Nghe một bài nhạc: từng phách, phách đầu ô nhịp, tông và hợp âm. Dùng AI chạy ngay trên máy; không tải được AI thì lùi về cách tính đơn giản.
import type { Step } from '../tach/separate';
import { detectKeys, type Key } from '../key';
import { spectra } from '../spectrum';
import { detectTempo, type Tempo } from '../tempo';
import { decodeBeats } from './beats';
import { decodeChords, type Chord } from './chords';
import { FPS, SR } from './features';
import { detectChords } from './simple';
import { join, windows } from './windows';
import type { Answer, Ask } from './worker';

export type { Chord } from './chords';
/** ai: false nếu nhịp hoặc hợp âm phải tính theo cách đơn giản. */
export interface Hearing { tempo: Tempo; key: Key; altKey: Key; chords: Chord[]; ai: boolean }

const TEXT = 'AI nghe nhịp và hợp âm', url = (f: string) => new URL(`nhan-dien/${f}.onnx`, document.baseURI).href;

function run(ask: Ask, onProg: (p: number) => void): Promise<Answer> {
  return new Promise((ok, no) => {
    const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    const fail = (m: string) => { w.terminate(); no(new Error(m)); };
    w.onmessage = (e: MessageEvent<Answer>) => { const a = e.data; if (a.err) fail(a.err); else if (a.p != null) onProg(a.p); else { w.terminate(); ok(a); } };
    w.onerror = e => fail(e.message || 'không mở được AI');
    w.postMessage(ask);
  });
}

/** Các phách AI nghe được, null nếu bài không có nhịp rõ. Máy nhiều nhân thì chia bài cho vài worker cùng nghe. */
async function listenBeats(x: Float32Array, onProg: (p: number) => void): Promise<Tempo | null> {
  const frames = Math.floor(x.length * FPS / SR) + 1, wins = windows(frames), n = Math.min(wins.length, Math.max(1, Math.min(3, Math.floor((navigator.hardwareConcurrency || 2) / 2)))), done = new Array<number>(n).fill(0);
  const parts = await Promise.all(done.map((_, k) => { const mine = wins.filter((_, i) => i % n === k); return run({ x, model: url('nhip'), wins: mine }, p => { done[k] = p * mine.length / wins.length; onProg(done.reduce((a, b) => a + b, 0)); }); }));
  const all = (f: 'beat' | 'down') => join(wins.map((_, i) => parts[i % n][f]![Math.floor(i / n)]), wins, frames);
  return decodeBeats(all('beat'), all('down'));
}

/** mix: cả bài, mono 22050 Hz. acc: riêng nhạc đệm (bass và đàn, không giọng, không trống) nếu đã tách, để nghe nốt trầm rõ hơn. */
export async function hearSong(mix: Float32Array, step: Step, acc?: Float32Array): Promise<Hearing> {
  const prog = [0, 0], show = (i: number) => (p: number) => { prog[i] = p; step(TEXT, 0.75 * prog[0] + 0.25 * prog[1]); }; step(TEXT, 0);
  const lost = (e: unknown) => { console.warn('AI nghe nhạc lỗi:', e); return null; };
  const [beats, notes] = await Promise.all([listenBeats(mix, show(0)).catch(lost), run({ x: mix, model: url('hop-am'), bass: acc }, show(1)).catch(lost)]);
  const plain = beats && notes ? null : await spectra(acc ?? mix, SR, p => step('Nghe nhịp và hòa âm', p)), end = mix.length / SR;
  const tempo = beats ?? detectTempo(plain!.onset, plain!.onsetHop);
  let keys: Key[], chords: Chord[];
  if (notes) ({ keys, chords } = decodeChords(notes.chord!, notes.bass!, tempo, end));
  else { keys = detectKeys(plain!.chroma.reduce((s, c) => s.map((v, i) => v + c[i]), new Array<number>(12).fill(0))); chords = detectChords(plain!.chroma, plain!.bass, plain!.chromaHop, tempo.beats, keys[0], end); }
  const key = keys[0], altKey = keys.find(k => k.minor !== key.minor && k.scale.every(s => key.scale.includes(s))) ?? keys[1]; // tông song song (cùng hóa biểu)
  return { tempo, key, altKey, chords, ai: !!beats && !!notes };
}
