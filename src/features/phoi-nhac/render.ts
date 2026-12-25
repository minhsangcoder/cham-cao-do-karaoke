// Xuất bài: chạy cả bài qua bàn mix nhanh hơn thời gian thật, đưa về độ to chuẩn, rồi ghi M4A, WAV, MIDI hoặc ZIP từng nhạc cụ.
import { instOf } from '../../content/phoi-nhac/nhac-cu.ts';
import { bytes, safeName, toM4a, wavFile } from '../../lib/audioFile.ts';
import { Limiter } from '../../lib/dsp/dynamics.ts';
import { lufs } from '../../lib/dsp/loudness.ts';
import { buildMidi, type MidiTrack } from '../../lib/midi.ts';
import { makeZip, type ZipFile } from '../../lib/zip.ts';
import { notesOf } from './arrange.ts';
import { prepare } from './file-rieng/bank.ts';
import { isLoop, trackName } from './file-rieng/clip.ts';
import { Mixer } from './mixer.ts';
import { partSteps, songParts, songSec, stepSec, swung, type Song } from './song.ts';
import { loadSong } from './sounds.ts';
import { cues, loopStem, mixStem } from './stem.ts';

export const RATE = 48000; const TAIL = 2.5, TARGET = -14, CEIL = 0.891, CHUNK = 24 * RATE, PRE = 5 * RATE; // -14 LUFS, đỉnh -1 dB
type Step = (text: string, p?: number) => void;
export type Kind = 'm4a' | 'wav' | 'midi' | 'zip';

/** Trả về hai kênh ở 48 kHz. Làm từng khúc 24 giây cho đỡ tốn bộ nhớ, mỗi khúc chạy trước 5 giây để tiếng vang và nhại nối liền nhau.
 * only: chỉ các nhạc cụ này, để nguyên độ to để ghép lại vẫn đúng tỉ lệ. */
export async function renderSong(s: Song, only: string[] | null = null, onStep?: (p: number) => void): Promise<[Float32Array, Float32Array]> {
  await loadSong(s); await prepare(s); const total = Math.ceil((songSec(s) + TAIL) * RATE), out: [Float32Array, Float32Array] = [new Float32Array(total), new Float32Array(total)], solo = s.tracks.some(t => t.solo);
  const use = s.tracks.filter(t => (only ? only.includes(t.id) : !t.mute && (!solo || t.solo))).map(t => ({ t, list: cues(s, t) })), kicks = s.tracks.filter(t => t.kind === 'drum').flatMap(t => cues(s, t)).filter(c => c.lane === 'kick').map(c => c.at).sort((a, b) => a - b);
  const starts = Array.from({ length: Math.ceil(total / CHUNK) }, (_, i) => i * CHUNK), all = starts.length; let done = 0;
  const work = async () => { for (let a = starts.shift(); a != null; a = starts.shift()) {
    const pre = Math.min(a, PRE), from = (a - pre) / RATE, n = Math.min(total - a, CHUNK) + pre, c = new OfflineAudioContext(2, n, RATE), m = new Mixer(c, c.destination, !only); m.set(s, only);
    for (const { t, list } of use) m.feed(t.id, isLoop(t) ? loopStem(s, t, from, n, RATE) : mixStem(list, t, from, n, RATE));
    for (const k of kicks) if (k >= from && k < from + n / RATE) m.pump(s, k - from);
    if (s.vinyl && !only) m.startVinyl(0, from);
    const b = await c.startRendering(); out.forEach((o, i) => o.set(b.getChannelData(i).subarray(pre), a)); onStep?.(++done / all);
  } };
  await Promise.all(Array.from({ length: Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 2) - 1)) }, work)); // mỗi khúc chạy ở một luồng riêng nên làm vài khúc cùng lúc
  return out;
}

/** Đưa về -14 LUFS như TikTok, YouTube, Spotify và chặn đỉnh ở -1 dB. */
export function finish([l, r]: [Float32Array, Float32Array]): [Float32Array, Float32Array] {
  const loud = lufs([l, r], RATE); if (loud == null) return [l, r];
  const g = 10 ** (Math.min(18, TARGET - loud) / 20), lim = new Limiter(RATE), N = 4096, n = l.length, d = lim.delay, a = new Float32Array(n), b = new Float32Array(n), x = new Float64Array(N), y = new Float64Array(N);
  for (let o = 0; o < n + d; o += N) { for (let i = 0; i < N; i++) { x[i] = (l[o + i] ?? 0) * g; y[i] = (r[o + i] ?? 0) * g; } lim.block(x, y, N, CEIL); for (let i = 0; i < N; i++) { const j = o + i - d; if (j >= 0 && j < n) { a[j] = x[i]; b[j] = y[i]; } } }
  return [a, b];
}

export function toMidi(s: Song): Blob {
  const r = stepSec(s), DRUM = [36, 38, 37, 39, 42, 46, 51, 49, 48, 45, 41, 54, 82, 63, 64, 60, 61, 56, 75, 70, 69, 73, 81, 65, 66, 67, 68, 76, 77, 85, 58, 55, 52, 53, 44]; let ch = 0;
  const tracks: MidiTrack[] = s.tracks.filter(t => !isLoop(t)).map(t => {
    const drum = t.kind === 'drum'; if (!drum && ch === 9) ch++; const notes: MidiTrack['notes'] = []; let base = 0;
    for (const p of songParts(s)) { for (const n of notesOf(s, p, t)) { const t0 = (base + swung(n[0], s)) * r; notes.push({ t0, t1: t0 + n[1] * r, midi: drum ? DRUM[n[2]] : n[2], vel: Math.max(1, Math.round(n[3] * 120)) }); } base += partSteps(s, p); }
    return { name: trackName(t), program: instOf(t.inst).program, channel: drum ? 9 : ch++ % 16, notes };
  });
  return buildMidi(s.bpm, tracks);
}

export async function exportSong(s: Song, kind: Kind, name: string, step: Step): Promise<{ name: string; blob: Blob }> {
  const base = safeName(name); if (kind === 'midi') return { name: base + '.mid', blob: toMidi(s) };
  if (kind === 'zip') {
    const files: ZipFile[] = [], use = s.tracks.filter(t => !t.mute);
    for (const [i, t] of use.entries()) { step(`Đang xuất ${trackName(t)}`, i / use.length); files.push({ name: `${String(i + 1).padStart(2, '0')}-${safeName(trackName(t))}.wav`, data: await bytes(wavFile(await renderSong(s, [t.id]), RATE)) }); }
    return { name: base + '-tung-nhac-cu.zip', blob: makeZip([...files, { name: base + '.mid', data: await bytes(toMidi(s)) }]) };
  }
  step('Đang ghép các nhạc cụ', 0); const chs = finish(await renderSong(s, null, p => step('Đang ghép các nhạc cụ', p))); step('Đang ghi file', 1);
  return kind === 'wav' ? { name: base + '.wav', blob: wavFile(chs, RATE) } : { name: base + '.m4a', blob: await toM4a(chs, RATE, step) };
}
