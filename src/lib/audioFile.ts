// Ghi âm thanh thành file trên máy người dùng: WAV, M4A, đặt tên file. Dùng ở Phòng thu và Phối nhạc.
import { loadFfmpeg } from './ffmpeg';
import { canEncode, encodeM4a } from './m4a.ts';

/** File WAV 16-bit, một hay nhiều kênh. */
export function wavFile(chs: Float32Array[], sr: number): Blob {
  const C = chs.length, n = chs[0].length, v = new DataView(new ArrayBuffer(44)), pcm = new Int16Array(n * C), str = (o: number, s: string) => { for (let i = 0; i < 4; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * C * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, C, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * C * 2, true); v.setUint16(32, C * 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * C * 2, true);
  chs.forEach((x, c) => { for (let i = 0; i < n; i++) pcm[i * C + c] = Math.round(Math.max(-1, Math.min(1, x[i])) * 32767); });
  return new Blob([v.buffer as ArrayBuffer, pcm.buffer], { type: 'audio/wav' });
}

/** Bỏ dấu và ký tự lạ để tên file mở được ở mọi máy. */
export const safeName = (s: string) => s.replace(/\.[^.]{2,4}$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'mv-gym';

type Step = (text: string, p?: number) => void;
export const bytes = async (b: Blob) => new Uint8Array(await b.arrayBuffer());

export async function withFfmpeg(step: Step, files: [string, Uint8Array][], run: (exec: (args: string[]) => Promise<number>, log: () => string) => Promise<string>): Promise<Uint8Array> {
  step('Đang tải bộ ghép file (khoảng 32 MB, chỉ lần đầu)'); const ff = await loadFfmpeg(); let log = '';
  ff.on('log', e => { log += e.message + '\n'; }); ff.on('progress', e => step('Đang ghép file', Math.max(0, Math.min(1, e.progress))));
  try { for (const [n, b] of files) await ff.writeFile(n, b); step('Đang ghép file'); const out = await run(a => ff.exec(['-y', ...a]), () => log); return (await ff.readFile(out) as Uint8Array).slice(); }
  finally { ff.terminate(); }
}

export async function toM4a(chs: Float32Array[], sr: number, step: Step): Promise<Blob> {
  if (await canEncode(sr, chs.length)) { try { return await encodeM4a(chs, sr, p => step('Đang nén M4A', p)); } catch { /* máy báo nén được mà lỗi giữa chừng: dùng bộ ghép file bên dưới */ } }
  const out = await withFfmpeg(step, [['a.wav', await bytes(wavFile(chs, sr))]], async exec => { if (await exec(['-i', 'a.wav', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', 'o.m4a'])) throw new Error('Không nén được M4A, hãy tải bản WAV.'); return 'o.m4a'; });
  return new Blob([out as BlobPart], { type: 'audio/mp4' });
}
