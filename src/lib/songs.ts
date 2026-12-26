// Kho bài đã phân tích, để mở lại mà không phải chọn file và chờ AI lần nữa. Danh sách ở localStorage, phần nặng (kết quả, tiếng, lớp đã tách) ở IndexedDB trên máy.
import { decodeFile, decodeStereo, toWav } from './audio';
import { openStore } from './idb';
import { encodeM4a, canEncode } from './m4a';
import { KEYS, loadList } from './storage';

/** Một dòng trong danh sách. kind: loại file lúc phân tích. dur: số giây đã phân tích. */
export interface SongRow { id: string; name: string; date: string; kind: string; key: string; bpm: number; dur: number }
type Layers = Record<string, Float32Array>;
interface Saved<T> { id: string; data: T; audio?: Blob; layers?: Record<string, Blob> }

const MAX = 20, SR = 44100, run = openStore('mv-gym-bai-hat', 'songs');
const m4a = async (chs: Float32Array[]) => ((await canEncode(SR, chs.length)) ? encodeM4a(chs, SR, () => { /* chạy ngầm, không báo tiến trình */ }, chs.length * 64_000 + 32_000) : null);

/** Tiếng để nghe lại. File âm thanh thì giữ nguyên, video thì chỉ giữ tiếng cho nhẹ. */
async function soundOf(file: File): Promise<Blob> {
  if (file.type.startsWith('audio/') && file.size < 30e6) return new Blob([await file.arrayBuffer()], { type: file.type });
  return await decodeStereo(file, SR).then(m4a).catch(() => null) ?? toWav(await decodeFile(file, SR / 2), SR / 2);
}

/** Cất một bài, trả về danh sách mới, hoặc null nếu máy không cho cất. layers: các lớp mono 44100 Hz, chỉ cất khi máy nén được M4A. Hết chỗ thì bỏ bớt lớp, rồi bỏ tiếng. */
export async function saveSong<T>(row: Omit<SongRow, 'id' | 'date'>, data: T, file: File, layers?: Layers | null): Promise<SongRow[] | null> {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7), audio = await soundOf(file).catch(() => undefined), packed: Record<string, Blob> = {};
  try { for (const [k, x] of Object.entries(layers ?? {})) { const b = await m4a([x]); if (b) packed[k] = b; } } catch { /* nén lỗi thì cất phần còn lại */ }
  const full = layers && Object.keys(packed).length === Object.keys(layers).length ? packed : undefined;
  const put = (x: Saved<T>) => run('readwrite', s => s.put(x)).then(() => true, () => false);
  if (!(full && await put({ id, data, audio, layers: full })) && !await put({ id, data, audio }) && !await put({ id, data })) return null;
  const all = [{ ...row, id, date: new Date().toLocaleDateString('vi-VN') }, ...loadList<SongRow>(KEYS.songs)];
  all.slice(MAX).forEach(x => void dropSong(x.id));
  return all.slice(0, MAX);
}

/** Mở lại một bài. undefined nếu không còn trên máy. */
export async function openSong<T>(id: string): Promise<{ data: T; audio?: Blob; layers?: Layers } | undefined> {
  const s = await run('readonly', st => st.get(id) as IDBRequest<Saved<T> | undefined>).catch(() => undefined); if (!s) return;
  let layers: Layers | undefined;
  if (s.layers) try { layers = {}; for (const [k, b] of Object.entries(s.layers)) layers[k] = await decodeFile(new File([b], k + '.m4a', { type: b.type }), SR); } catch { layers = undefined; }
  return { data: s.data, audio: s.audio, layers };
}

export const dropSong = (id: string): Promise<void> => run('readwrite', s => s.delete(id)).catch(() => { /* trình duyệt chặn bộ nhớ */ });
