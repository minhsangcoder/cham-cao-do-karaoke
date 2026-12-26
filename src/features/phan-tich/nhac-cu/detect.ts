// Nhận diện nhạc cụ trong bài: đọc file ở 32 kHz, cho AI nghe từng cửa sổ (worker.ts), rồi gom thành các đoạn (segments.ts).
import { decodeFile } from '../../../lib/audio';
import type { Stems, Step } from '../../../lib/tach/separate';
import { findInstruments, HOP, levels, fromStems, type Found } from './segments';
import type { Answer, Ask } from './worker';

const SR = 32000, TEXT = 'AI nghe tìm nhạc cụ';

function listen(x: Float32Array, step: Step): Promise<Float32Array[]> {
  return new Promise((resolve, reject) => {
    const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    const fail = (m: string) => { w.terminate(); reject(new Error(m)); };
    w.onmessage = (e: MessageEvent<Answer>) => {
      const { p, probs, err } = e.data;
      if (err) fail(err); else if (probs) { w.terminate(); resolve(probs); } else step(TEXT, p ?? 0);
    };
    w.onerror = e => fail(e.message || 'không mở được AI');
    const ask: Ask = { x, model: new URL('nhan-dien/nhac-cu.onnx', document.baseURI).href };
    w.postMessage(ask, [x.buffer]);
  });
}

/** Trả về null nếu AI không chạy được (mất mạng, máy quá cũ), để phần còn lại của bài phân tích vẫn hiện. */
export async function detectInstruments(file: File, from: number, dur: number, stems: Stems | null, step: Step): Promise<Found[] | null> {
  try {
    step('Tải AI nhận diện nhạc cụ', 0);
    const x = (await decodeFile(file, SR)).slice(Math.round(from * SR), Math.round((from + dur) * SR)), level = levels(x, SR * HOP);
    const found = findInstruments(await listen(x, step), level, dur);
    return stems ? fromStems(found, stems, 44100, dur) : found;
  } catch (e) { console.warn('Nhận diện nhạc cụ lỗi:', e); return null; }
}
