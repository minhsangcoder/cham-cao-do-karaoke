// Kho file riêng của người dùng: cất trong IndexedDB trên máy, giải mã khi cần, và giữ sẵn bản đã khớp với tốc độ bài.
import { decodeAudio } from '../../../lib/decode.ts';
import { wavFile } from '../../../lib/audioFile.ts';
import { openStore } from '../../../lib/idb.ts';
import { KEYS, loadList } from '../../../lib/storage.ts';
import { levelOf } from '../giong-hat/warp.ts';
import { newId, stepSec, type Song, type Track } from '../song.ts';
import type { Hit } from '../sounds.ts';
import { BASE, clipBars, isLoop, isTight, newClip, type Clip } from './clip.ts';
import type { Done, Job } from './worker.ts';

const SR = 48000, LONGEST = 5 * 60; // giây
interface Saved { id: string; name: string; t: number; blob: Blob }
const run = openStore('mv-gym-tieng-rieng', 'files');
const raw = new Map<string, AudioBuffer>(), gone = new Set<string>(), loops = new Map<string, AudioBuffer>(), shots = new Map<string, Hit>(), jobs = new Map<string, Promise<void>>(); let turn = 0;

const toBuf = (chs: Float32Array[]) => { const b = new AudioBuffer({ length: Math.max(1, chs[0].length), numberOfChannels: chs.length, sampleRate: SR }); chs.forEach((x, i) => b.copyToChannel(x as Float32Array<ArrayBuffer>, i)); return b; };
const cut = (b: AudioBuffer, c: Clip) => Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i).slice(Math.round(c.from * SR), Math.max(Math.round(c.from * SR) + 1, Math.round(c.to * SR))));
const mono = (chs: Float32Array[]) => (chs.length > 1 ? chs[0].map((v, i) => (v + chs[1][i]) / 2) : chs[0]);
/** Cắt bớt file quá dài, và gộp một kênh nếu hai kênh giống hệt nhau. */
function trim(b: AudioBuffer): AudioBuffer {
  const n = Math.min(b.length, LONGEST * SR), chs = Array.from({ length: Math.min(2, b.numberOfChannels) }, (_, i) => b.getChannelData(i).slice(0, n)); return toBuf(chs.length > 1 && chs[0].every((v, i) => v === chs[1][i]) ? [chs[0]] : chs);
}

/** Đọc file, cất vào máy và đoán cách dùng. kept: false là trình duyệt không cho cất, đóng trang là mất. */
export async function importFile(file: File, bpm: number, onStep?: (t: string) => void): Promise<{ clip: Clip; kept: boolean; cut: boolean }> {
  const full = await decodeAudio(file, SR, 2, onStep), b = trim(full); if (b.duration < 0.02) throw new Error('File này không có tiếng.');
  const x = mono(Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i))); let peak = 0; for (const v of x) peak = Math.max(peak, Math.abs(v)); if (peak < 1e-3) throw new Error('File này không có tiếng.');
  const hit = Math.max(0, x.findIndex(v => Math.abs(v) > peak * 0.03) / SR - 0.002), id = newId(), wav = wavFile(Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i)), SR), blob = file.type.startsWith('audio/') && file.size < wav.size ? file : wav; // video thì chỉ giữ tiếng
  raw.set(id, b); let kept = true; try { await run('readwrite', s => s.put({ id, name: file.name, t: Date.now(), blob: new Blob([blob], { type: blob.type }) } satisfies Saved)); } catch { kept = false; }
  return { clip: newClip(id, file.name, b.duration, b.duration < 1.6 || hit < 0.12 ? hit : 0, Math.min(levelOf(x, SR), 0.8 / peak), bpm), kept, cut: full.duration > LONGEST };
}
async function open(id: string): Promise<AudioBuffer | null> {
  const old = raw.get(id); if (old) return old;
  try { const f = await run('readonly', s => s.get(id) as IDBRequest<Saved | undefined>); if (!f) { gone.add(id); return null; } const b = trim(await decodeAudio(new File([f.blob], f.name, { type: f.blob.type }), SR, 2)); raw.set(id, b); return b; } catch { gone.add(id); return null; }
}
export const rawOf = (c: Clip) => raw.get(c.file) ?? null;
export const isGone = (c: Clip) => gone.has(c.file) && !raw.has(c.file);

let w: Worker | null = null, n = 0; const wait = new Map<number, { ok: (x: Float32Array[]) => void; no: (e: Error) => void }>();
function fit(job: Omit<Job, 'id'>): Promise<Float32Array[]> {
  if (!w) {
    w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<Done>) => { const j = wait.get(e.data.id); wait.delete(e.data.id); if (e.data.chs) j?.ok(e.data.chs); else j?.no(new Error(e.data.err)); };
    w.onerror = () => { wait.forEach(j => j.no(new Error('Máy không kéo được file cho khớp nhịp.'))); wait.clear(); w = null; };
  }
  const id = ++n; return new Promise((ok, no) => { wait.set(id, { ok, no }); w!.postMessage({ ...job, id }, job.chs.map(x => x.buffer)); });
}

const shotKey = (c: Clip) => [c.file, c.from, c.to].join('|');
export function loopKey(s: Song, t: Track) { const c = t.clip!; return [c.file, c.from, c.to, c.semi, c.bpm ? s.bpm / c.bpm : 1].join('|'); }
/** Bản đã khớp tốc độ của file lặp, null nếu chưa xong hoặc file không còn. */
export const loopOf = (s: Song, t: Track) => loops.get(loopKey(s, t)) ?? null;
/** File dùng như một tiếng trên bảng nốt. */
export function sampleHit(c: Clip): Hit | null { const h = shots.get(shotKey(c)); return h ? { ...h, k: BASE - c.semi } : null; }

/** Chuẩn bị mọi file riêng của bài. Làm rồi thì xong ngay. */
export async function prepare(s: Song) {
  const me = ++turn, all = s.tracks.filter(t => t.clip); if (!all.length) return;
  await Promise.all(all.map(t => {
    const c = t.clip!, key = isLoop(t) ? loopKey(s, t) : shotKey(c); if (loops.has(key) || shots.has(key)) return; const old = jobs.get(key); if (old) return old;
    const job = (async () => {
      const b = await open(c.file); if (!b) return; const chs = cut(b, c); if (!isLoop(t)) { shots.set(key, { k: BASE, buf: toBuf([mono(chs)]), at: 0, len: chs[0].length / SR }); return; }
      const loop = isTight(c), total = loop ? Math.round(clipBars(c, s.bpm) * s.spb * stepSec(s) * SR) : Math.round(chs[0].length * (c.bpm ?? s.bpm) / s.bpm); loops.set(key, toBuf(await fit({ chs, sr: SR, total, semi: c.semi, loop })));
    })().finally(() => jobs.delete(key)); jobs.set(key, job); return job;
  }));
  if (me !== turn) return; const use = new Set(all.map(t => (isLoop(t) ? loopKey(s, t) : shotKey(t.clip!)))); // bản cũ không dùng nữa thì bỏ cho nhẹ máy
  for (const m of [loops, shots]) for (const k of m.keys()) if (!use.has(k)) m.delete(k);
}

/** Dọn file mà không bài nào còn dùng. Chừa file mới thêm trong một ngày, vì có thể đang dùng ở một thẻ khác. */
export async function sweep() {
  raw.clear(); loops.clear(); shots.clear(); const use = new Set(loadList<Song>(KEYS.beat).flatMap(s => s.tracks.flatMap(t => (t.clip ? [t.clip.file] : []))));
  try { for (const id of await run('readonly', s => s.getAllKeys()) as string[]) { if (use.has(id)) continue; const f = await run('readonly', s => s.get(id) as IDBRequest<Saved | undefined>); if (f && Date.now() - f.t > 864e5) await run('readwrite', s => s.delete(id)); } } catch { /* trình duyệt chặn bộ nhớ */ }
}
