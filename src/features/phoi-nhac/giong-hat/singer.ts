// Nối bản hát với mục Phối nhạc: lấy âm thanh từ micro, bản ghi hoặc file, dựng beat theo, và cho giọng chạy cùng beat khi nghe.
import { useEffect, useState } from 'react';
import { decodeFile, downsample } from '../../../lib/audio';
import { wavFile } from '../../../lib/audioFile';
import { MODEL } from '../../../lib/f0';
import { hearSong } from '../../../lib/nghe';
import { separate, type Step } from '../../../lib/tach/separate';
import { addTake, findTake, takeFile } from '../../../lib/takes';
import { resample, toBuffer } from '../../phong-thu/sound.ts';
import { songParts, type Song } from '../song.ts';
import { beatStore } from '../store.ts';
import { deriveSong, type Fix } from './derive.ts';
import type { Heard } from './hear.ts';
import { SR, type Answer, type Ask } from './worker.ts';

const LONGEST = 8 * 60; // giây
const cs = (t: number) => Math.round(t * 100) / 100; // bài lưu trong localStorage nên giữ số ngắn
let w: Worker | null = null, n = 0; const wait = new Map<number, { ok: (a: Answer) => void; no: (e: Error) => void; prog?: (p: number) => void }>();
function ask(q: Omit<Ask, 'id' | 'model'>, prog?: (p: number) => void): Promise<Answer> {
  if (!w) {
    w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<Answer>) => { const a = e.data, j = wait.get(a.id); if (!j) return; if (a.p != null) { j.prog?.(a.p); return; } wait.delete(a.id); if (a.err) j.no(new Error(a.err)); else j.ok(a); };
    w.onerror = () => { wait.forEach(j => j.no(new Error('Máy không chạy được phần nghe giọng. Tải lại trang rồi thử lại.'))); wait.clear(); w = null; };
  }
  const id = ++n; return new Promise((ok, no) => { wait.set(id, { ok, no, prog }); w!.postMessage({ ...q, id, model: MODEL() }, q.x ? [q.x.buffer] : []); });
}

/** Giọng của một bản ghi, 48 kHz một kênh. null nếu bản ghi đã bị xóa. */
async function soundOf(take: string): Promise<Float32Array | null> { const t = await findTake(take); return t ? (await decodeFile(takeFile(t), SR)).slice(0, LONGEST * SR) : null; }

export interface Source { x: Float32Array; take?: string; sr?: number; fix?: Fix }
/** Nghe bản hát, cất vào kho bản ghi nếu là bản mới, rồi mở beat vừa dựng. */
export async function makeBeat(src: Source, style: string, step: Step) {
  const sr = src.sr ?? SR, x = (await resample(src.x, sr)).slice(0, LONGEST * SR), now = Date.now(), take = src.take ?? `${now}-pn`;
  if (x.length < 5 * SR) throw new Error('Bản hát ngắn quá, cần ít nhất 5 giây.');
  const dur = x.length / SR, blob = src.take ? null : wavFile([x], SR); step('Đang nghe bạn hát', 0);
  const { heard } = await ask({ take, x }, p => step('Đang nghe bạn hát', p)); step('Đang dựng beat', 1);
  const song = deriveSong(heard as Heard, style, take, src.fix); if (blob) await addTake({ id: take, from: 'phoi-nhac', t: now, dur, blob });
  const st = beatStore(); st.create(song); st.pick(0); st.setMode('bai');
}
export async function beatFromTake(take: string, style: string, step: Step) {
  step('Đang mở bản ghi', 0); const x = await soundOf(take); if (!x) throw new Error('Không còn bản ghi này trên máy.'); await makeBeat({ x, take }, style, step);
}
/** ai: file còn nhạc nền. AI nghe nhạc nền để biết phách, phách đầu ô và tông, rồi giữ lại mỗi giọng. */
export async function beatFromFile(file: File, style: string, ai: boolean, step: Step) {
  step('Đang đọc file', 0); if (!ai) return makeBeat({ x: await decodeFile(file, SR, t => step(t, 0)) }, style, step);
  const y = (await decodeFile(file, 44100, t => step(t, 0))).slice(0, LONGEST * 44100), { tempo, key, ai: sure } = await hearSong(downsample(y, 2), step), { vocals } = await separate(y.slice(), y, step);
  const fix: Fix = sure ? { major: (key.tonic + (key.minor ? 3 : 0)) % 12, minor: key.minor, ...(tempo.meter === 4 ? { song: { bpm: tempo.bpm, beats: tempo.beats.map(cs), downbeats: tempo.downbeats?.map(cs) } } : {}) } : {};
  return makeBeat({ x: vocals!, sr: 44100, fix }, style, step);
}

/** Giọng đã khớp beat, dài bằng cả bài, kèm mức chỉnh to nhỏ. null nếu bản ghi đã bị xóa. */
export async function voiceFor(song: Song): Promise<{ voice: Float32Array<ArrayBuffer>; level: number } | null> {
  const take = song.sing!.take; let a = await ask({ take, song }); if (a.lost) { const x = await soundOf(take); if (!x) return null; a = await ask({ take, song, x }); } return { voice: a.voice!, level: a.level! };
}

/** Cho giọng chạy cùng beat của bài đang mở; đổi tốc độ, tông hay thứ tự đoạn thì kéo giọng lại cho khớp. */
export function useSinger(song: Song): 'dang' | 'co' | 'mat' {
  const g = song.sing!, { player } = beatStore(), [state, setState] = useState<'dang' | 'co' | 'mat'>('dang'), [level, setLevel] = useState(1);
  const sign = [g.take, song.bpm, song.key, g.zero, g.pins.length, g.pins[1], g.pins.at(-1), songParts(song).map(p => p.id + p.bars)].join('|'), vol = g.mute ? 0 : level * (g.vol / 70) ** 1.6;
  useEffect(() => {
    let live = true; player.setVoice(null);
    const id = setTimeout(() => { setState('dang'); voiceFor(song).then(v => { if (!live) return; if (!v) { setState('mat'); return; } setLevel(v.level); player.setVoice(toBuffer(v.voice)); setState('co'); }, () => { if (live) setState('mat'); }); }, 250);
    return () => { live = false; clearTimeout(id); player.setVoice(null); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ kéo lại giọng khi những thứ trong sign đổi, sửa nốt hay nhạc cụ thì không cần
  }, [sign, player]);
  useEffect(() => { player.voiceGain(vol); }, [vol, player]);
  return state;
}
