// Xuất file từ Phòng thu: bản mix (M4A, WAV), riêng giọng đã chỉnh (WAV), hoặc video cũ đã thay tiếng. Tất cả làm ngay trên máy người dùng.
import { loadFfmpeg } from '../../lib/ffmpeg';
import { canEncode, encodeM4a } from './m4a.ts';
import { channels, slice, SR, wavFile } from './sound.ts';
import type { Studio } from './studio.ts';

export type Kind = 'video' | 'm4a' | 'wav' | 'giong';
export interface Made { id: number; name: string; blob: Blob; url: string; lufs: number | null; peak: number }
type Step = (text: string, p?: number) => void;
const TAIL = 2, bytes = async (b: Blob) => new Uint8Array(await b.arrayBuffer());

/** Bỏ dấu và ký tự lạ để tên file mở được ở mọi máy. */
export const safeName = (s: string) => s.replace(/\.[^.]{2,4}$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'phong-thu';

async function withFfmpeg(step: Step, files: [string, Uint8Array][], run: (exec: (args: string[]) => Promise<number>, log: () => string) => Promise<string>): Promise<Uint8Array> {
  step('Đang tải bộ ghép file (khoảng 32 MB, chỉ lần đầu)'); const ff = await loadFfmpeg(); let log = '';
  ff.on('log', e => { log += e.message + '\n'; }); ff.on('progress', e => step('Đang ghép file', Math.max(0, Math.min(1, e.progress))));
  try { for (const [n, b] of files) await ff.writeFile(n, b); step('Đang ghép file'); const out = await run(a => ff.exec(['-y', ...a]), () => log); return (await ff.readFile(out) as Uint8Array).slice(); }
  finally { ff.terminate(); }
}

async function toM4a(chs: Float32Array[], step: Step): Promise<Blob> {
  if (await canEncode(SR, chs.length)) { try { return await encodeM4a(chs, SR, p => step('Đang nén M4A', p)); } catch { /* máy báo nén được mà lỗi giữa chừng: dùng bộ ghép file bên dưới */ } }
  const out = await withFfmpeg(step, [['a.wav', await bytes(wavFile(chs))]], async exec => { if (await exec(['-i', 'a.wav', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', 'o.m4a'])) throw new Error('Không nén được M4A, hãy tải bản WAV.'); return 'o.m4a'; });
  return new Blob([out as BlobPart], { type: 'audio/mp4' });
}

/** Giữ nguyên hình, chỉ thay tiếng, nên nhanh và không mờ đi. */
async function toVideo(video: File, chs: Float32Array[], step: Step): Promise<{ blob: Blob; ext: string }> {
  let ext = 'mp4';
  const out = await withFfmpeg(step, [['v', await bytes(video)], ['a.wav', await bytes(wavFile(chs))]], async (exec, log) => {
    await exec(['-i', 'v']); const codec = /Video: (\w+)/.exec(log())?.[1]; if (!codec) throw new Error('File này không có hình.');
    const web = codec === 'vp8' || codec === 'vp9'; ext = web ? 'webm' : 'mp4';
    const sound = web ? ['-c:a', 'libopus', '-b:a', '192k'] : ['-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', ...(codec === 'hevc' ? ['-tag:v', 'hvc1'] : [])]; // hvc1: iPhone mới mở được
    if (await exec(['-i', 'v', '-i', 'a.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', ...sound, 'o.' + ext])) throw new Error('Không ghép được tiếng vào video này. Hãy tải WAV rồi ghép trong app dựng video.');
    return 'o.' + ext;
  });
  return { blob: new Blob([out as BlobPart], { type: 'video/' + ext }), ext };
}

let count = 0;
/** whole: cả bài nhạc; không thì chỉ đoạn có giọng. */
export async function exportFile(st: Studio, kind: Kind, whole: boolean, name: string, step: Step): Promise<Made> {
  const { voice: v, beat, at, s, lv } = st.state; if (!v) throw new Error('Chưa có giọng.');
  const only = kind === 'giong', exact = only || kind === 'video', from = whole && !exact ? st.player.begin : at, to = exact ? at + v.dur : (whole ? st.player.end : at + v.dur) + (whole && beat && at + v.dur + TAIL < beat.dur ? 0 : TAIL);
  const n = Math.round((to - from) * SR), a = Math.round(from * SR), bs = beat && !only ? channels(beat.buf).map(c => slice(c, a, n)) : null;
  const fade: [number, number] = [from > 0.05 ? 0.4 : 0, to < (beat?.dur ?? 0) - 0.05 ? (exact ? 1 : TAIL) : 0];
  const r = await st.dsp.call('render', { s, lv, skip: Math.round((at - from) * SR), n, bl: bs?.[0] ?? null, br: bs?.[1] ?? null, only, fade }, bs ? bs.map(b => b.buffer) : [], p => step('Đang xuất', p)), chs = [r.l, r.r];
  let blob: Blob, ext = 'wav';
  if (kind === 'm4a') { blob = await toM4a(chs, step); ext = 'm4a'; } else if (kind === 'video') ({ blob, ext } = await toVideo(v.video!, chs, step)); else blob = wavFile(chs);
  return { id: ++count, name: `${safeName(name)}${only ? '-giong' : ''}.${ext}`, blob, url: URL.createObjectURL(blob), lufs: r.lufs, peak: r.peak };
}
