// Kho bản ghi âm: lưu trong IndexedDB của trình duyệt trên máy đang dùng (không gửi đi, không đồng bộ).
import { useSyncExternalStore } from 'react';

/** from: mã mục đã ghi (ví dụ 'luyen-thanh'); t: lúc bắt đầu ghi; dur: số giây; beat: thu trên nhạc nào và vào ở giây mấy (Phòng thu). */
interface Stored { id: string; from: string; t: number; dur: number; blob: Blob; beat?: { name: string; at: number } }
export interface Take extends Stored { url: string } // url: link nghe và tải, chỉ có khi trang đang mở
const withUrl = (t: Stored): Take => ({ ...t, url: URL.createObjectURL(t.blob) });

const DB = 'mv-gym-ghi-am', STORE = 'takes';
let takes: Take[] = [], loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const set = (x: Take[]) => { takes = x; listeners.forEach(f => f()); };

let db: Promise<IDBDatabase> | null = null;
function open() {
  db ??= new Promise<IDBDatabase>((ok, fail) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  }).catch(e => { db = null; throw e; });
  return db;
}
/** Chạy một thao tác trên kho, xong khi dữ liệu đã ghi hẳn xuống máy. */
async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const tx = (await open()).transaction(STORE, mode), r = f(tx.objectStore(STORE));
  return new Promise((ok, fail) => { tx.oncomplete = () => ok(r.result); tx.onerror = tx.onabort = () => fail(tx.error); });
}

function loadAll() {
  loading ??= run<Stored[]>('readonly', s => s.getAll()).then(old => {
    const have = new Set(takes.map(t => t.id));
    set([...takes, ...old.filter(t => !have.has(t.id)).map(withUrl)].sort((a, b) => b.t - a.t));
  }).catch(() => { /* trình duyệt chặn bộ nhớ: chỉ giữ được bản ghi tới khi đóng trang */ });
}

/** Thêm một bản ghi. Trả về false nếu không lưu được xuống máy (bản ghi vẫn nghe và tải được tới khi đóng trang). */
export async function addTake(t: Stored): Promise<boolean> {
  set([withUrl(t), ...takes]);
  try { await run('readwrite', s => s.put(t)); return true; } catch { return false; }
}

/** Tìm một bản ghi theo mã, kể cả khi trang chưa mở danh sách. */
export async function findTake(id: string): Promise<Take | undefined> { loadAll(); await loading; return takes.find(t => t.id === id); }

/** Xóa một bản ghi. Trả về false nếu chưa xóa được khỏi máy (bản ghi vẫn còn trong danh sách). */
export async function removeTake(id: string): Promise<boolean> {
  try { await run('readwrite', s => s.delete(id)); } catch { if (await stillStored(id)) return false; }
  const gone = takes.find(t => t.id === id); if (gone) URL.revokeObjectURL(gone.url);
  set(takes.filter(t => t.id !== id)); return true;
}
const stillStored = (id: string) => run('readonly', s => s.count(id)).then(n => n > 0, () => false);

const subscribe = (f: () => void) => { listeners.add(f); loadAll(); return () => { listeners.delete(f); }; };
/** Mọi bản ghi, mới nhất trước. */
export const useAllTakes = (): Take[] => useSyncExternalStore(subscribe, () => takes);
/** Các bản ghi của một mục, mới nhất trước. */
export const useTakes = (from: string): Take[] => useAllTakes().filter(t => t.from === from);
