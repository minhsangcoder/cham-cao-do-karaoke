// Kho kết quả đã chấm, để xem lại từ bảng "Các bài đã chấm". Nằm trong IndexedDB trên máy vì nặng hơn lịch sử ở localStorage.
import { toWav } from '../../lib/audio';
import { openStore } from '../../lib/idb';
import { PitchCore, type Analysis } from '../../lib/pitchCore.js';

export interface Result extends Analysis { name: string; date: string }
/** audio: tiếng bạn hát để nghe lại, không có nếu máy không đủ chỗ cất. */
interface Saved { id: string; res: Result; audio?: Blob }

const run = openStore('mv-gym-cham-bai', 'results');

/** Cất một kết quả, trả về mã để mở lại, hoặc undefined nếu máy không cho cất. samples: tiếng đã giải mã của file. */
export async function saveResult(res: Result, file: File, samples: Float32Array): Promise<string | undefined> {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const wav = toWav(samples, PitchCore.SR), src = file.type.startsWith('audio/') && file.size < wav.size ? file : wav; // video thì chỉ giữ tiếng cho nhẹ
  const put = (x: Saved) => run('readwrite', s => s.put(x)).then(() => true, () => false);
  if (await put({ id, res, audio: new Blob([src], { type: src.type }) }) || await put({ id, res })) return id;
}

export const openResult = (id: string): Promise<Saved | undefined> =>
  run('readonly', s => s.get(id) as IDBRequest<Saved | undefined>).catch(() => undefined);

export const dropResult = (id: string): Promise<void> => run('readwrite', s => s.delete(id)).catch(() => { /* trình duyệt chặn bộ nhớ */ });
