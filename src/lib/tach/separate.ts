// Tách giọng ca sĩ (hoặc cả 4 lớp nhạc) bằng AI trong Web Worker: RoFormer lấy giọng (bản kỹ), htdemucs lấy trống, bass (và cả giọng ở bản nhanh). Dùng ở So với ca sĩ, Phân tích bài hát và Phòng thu.
import { decodeStereo, downsample } from '../audio';
import { BIG, SMALL, wantBest } from './choice';

export type Step = (text: string, p: number) => void;

export interface Stems { vocals: Float32Array; drums: Float32Array; bass: Float32Array; other: Float32Array }

/** restL, restR: bản gốc trừ giọng, stereo (chỉ có khi xin karaoke). */
type Parts = Partial<Stems> & { restL?: Float32Array; restR?: Float32Array };

type Reply = { type: 'download' | 'log' | 'progress' | 'done' | 'error'; got: number; total: number; msg: string; p: number; stems: unknown };
/** Giao một việc cho worker, đợi xong thì tắt worker để trả bộ nhớ. */
function job<T>(w: Worker, data: object, move: Transferable[], doing: string, mb: number, onMsg: Step): Promise<T> {
  return new Promise((resolve, reject) => {
    w.onmessage = (e: MessageEvent<Reply>) => {
      const d = e.data;
      if (d.type === 'download') onMsg(`Tải mô hình tách giọng (chỉ lần đầu): ${(d.got / 1e6).toFixed(0)}/${d.total ? (d.total / 1e6).toFixed(0) : `~${mb}`} MB`, d.total ? d.got / d.total : 0);
      else if (d.type === 'log') onMsg(d.msg, 0);
      else if (d.type === 'progress') onMsg(doing, d.p);
      else if (d.type === 'done') { w.terminate(); resolve(d.stems as T); }
      else { w.terminate(); reject(new Error('Tách giọng lỗi: ' + d.msg)); }
    };
    w.onerror = e => { w.terminate(); reject(new Error('Tách giọng lỗi: ' + e.message)); };
    w.postMessage(data, move);
  });
}
const minus = (a: Float32Array, b: Float32Array) => a.map((v, i) => v - b[i]);

/** Tách trong Web Worker. Trả về các lớp mono 44100 Hz (chỉ giọng nếu all = false). Bản kỹ chạy lỗi thì tự dùng bản nhanh. */
export async function separate(left: Float32Array, right: Float32Array, onMsg: Step, all = false, karaoke = false): Promise<Parts> {
  const qs = new URLSearchParams(location.search), modelUrl = qs.get('model') || undefined, cpu = qs.has('cpu');
  const demucs = (l: Float32Array, r: Float32Array, doing: string) => job<Parts>(new Worker(new URL('./sepWorker.ts', import.meta.url), { type: 'module' }), { left: l, right: r, modelUrl, cpu, all, karaoke }, [l.buffer, r.buffer], doing, SMALL, onMsg);
  if (wantBest() && !modelUrl) {
    const v = await job<{ l: Float32Array; r: Float32Array }>(new Worker(new URL('./roformerWorker.ts', import.meta.url), { type: 'module' }), { left, right, cpu }, [], 'Đang tách giọng ca sĩ', BIG, onMsg)
      .catch(e => { console.warn('AI tách giọng bản kỹ không chạy được:', e); return null; });
    if (v) {
      const vocals = v.l.map((x, i) => 0.5 * (x + v.r[i])); if (!all && !karaoke) return { vocals };
      const restL = minus(left, v.l), restR = minus(right, v.r); if (!all) return { vocals, restL, restR };
      const p = await demucs(restL, restR, 'Đang tách trống, bass và nhạc cụ khác'); return { ...p, vocals };
    }
  }
  return demucs(left, right, all ? 'Đang tách các lớp nhạc' : 'Đang tách giọng ca sĩ');
}

/** Đọc file, cắt đoạn [from, to] giây (null = cả bài), tách giọng. Trả về giọng 22050 Hz và giây bắt đầu đoạn. */
export async function aiVocals(file: File, from: number | null, to: number | null, step: Step) {
  step('Đọc âm thanh bài gốc', 0);
  let [l, r] = await decodeStereo(file, 44100, t => step(t, 0));
  const a = Math.max(0, Math.floor((from ?? 0) * 44100)), b = to == null ? l.length : Math.min(l.length, Math.ceil(to * 44100));
  l = l.slice(a, b); r = r.slice(a, b);
  const v = await separate(l, r, step);
  return { voice: downsample(v.vocals!, 2), offset: a / 44100 };
}

/** Như aiVocals nhưng lấy đủ 4 lớp (44100 Hz mono). Bản kỹ phải chạy cả hai AI nên lâu gấp đôi. */
export async function aiStems(file: File, from: number | null, to: number | null, step: Step) {
  step('Đọc âm thanh bài gốc', 0);
  let [l, r] = await decodeStereo(file, 44100, t => step(t, 0));
  const a = Math.max(0, Math.floor((from ?? 0) * 44100)), b = to == null ? l.length : Math.min(l.length, Math.ceil(to * 44100));
  l = l.slice(a, b); r = r.slice(a, b);
  return { stems: await separate(l, r, step, true) as Stems, offset: a / 44100 };
}
