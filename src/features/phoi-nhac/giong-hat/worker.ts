// Phần tính nặng chạy riêng để trang không đứng: nghe bản hát, và kéo giọng khớp beat. Giữ sẵn bản hát gần nhất.
import type { Song } from '../song.ts';
import { guideHere } from '../../../lib/f0/load.ts';
import { hear, type Heard } from './hear.ts';
import { fitVoice, levelOf } from './warp.ts';

export const SR = 48000;
export type Ask = { id: number; take: string; x?: Float32Array; song?: Song; model: string };
export type Answer = { id: number; p?: number; heard?: Heard; voice?: Float32Array<ArrayBuffer>; level?: number; lost?: boolean; err?: string };

let have: { take: string; x: Float32Array<ArrayBufferLike> } = { take: '', x: new Float32Array(0) };
const say = (a: Answer, move: Transferable[] = []) => (self as unknown as { postMessage: (m: Answer, t: Transferable[]) => void }).postMessage(a, move);

self.onmessage = async (e: MessageEvent<Ask>) => {
  const { id, take, x, song, model } = e.data; if (x) have = { take, x };
  try {
    if (have.take !== take) { say({ id, lost: true }); return; }
    if (!song) { const y = have.x, guide = await guideHere(model, y, SR, p => say({ id, p })); say({ id, heard: hear(y, SR, undefined, guide) }); return; }
    const voice = fitVoice(have.x, SR, song, song.sing!) as Float32Array<ArrayBuffer>; say({ id, voice, level: levelOf(voice, SR) }, [voice.buffer]);
  } catch (er) { say({ id, err: (er as Error).message || String(er) }); }
};
