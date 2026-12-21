// Tách giọng ca sĩ bằng AI (htdemucs) trong Web Worker sepWorker.ts.
import { decodeStereo, downsample } from '../../lib/audio';

export type Step = (text: string, p: number) => void;

/** Tách giọng trong Web Worker. Trả về giọng mono 44100 Hz. */
function separate(left: Float32Array, right: Float32Array, onMsg: Step): Promise<Float32Array> {
  return new Promise((resolve, reject) => {
    const w = new Worker(new URL('./sepWorker.ts', import.meta.url), { type: 'module' });
    const qs = new URLSearchParams(location.search), q = qs.get('model');
    w.onmessage = e => {
      const d = e.data;
      if (d.type === 'download') onMsg(`Tải mô hình tách giọng (chỉ lần đầu): ${(d.got / 1e6).toFixed(0)}/${d.total ? (d.total / 1e6).toFixed(0) : '~180'} MB`, d.total ? d.got / d.total : 0);
      else if (d.type === 'log') onMsg(d.msg, 0);
      else if (d.type === 'progress') onMsg('Đang tách giọng ca sĩ', d.p);
      else if (d.type === 'done') { w.terminate(); resolve(d.vocals); }
      else if (d.type === 'error') { w.terminate(); reject(new Error('Tách giọng lỗi: ' + d.msg)); }
    };
    w.onerror = e => { w.terminate(); reject(new Error('Tách giọng lỗi: ' + e.message)); };
    w.postMessage({ left, right, modelUrl: q || undefined, cpu: qs.has('cpu') }, [left.buffer, right.buffer]);
  });
}

/** Đọc file, cắt đoạn [from, to] giây (null = cả bài), tách giọng. Trả về giọng 22050 Hz và giây bắt đầu đoạn. */
export async function aiVocals(file: File, from: number | null, to: number | null, step: Step) {
  step('Đọc âm thanh bài gốc', 0);
  let [l, r] = await decodeStereo(file, 44100, t => step(t, 0));
  const a = Math.max(0, Math.floor((from ?? 0) * 44100)), b = to == null ? l.length : Math.min(l.length, Math.ceil(to * 44100));
  l = l.slice(a, b); r = r.slice(a, b);
  const v = await separate(l, r, step);
  return { voice: downsample(v, 2), offset: a / 44100 };
}
