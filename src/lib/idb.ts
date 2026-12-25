// Kho lưu file trong IndexedDB của trình duyệt (chỉ trên máy đang dùng). Bản ghi âm (takes.ts) và file riêng của Phối nhạc dùng chung cách mở này.

/** Mở kho `name`, mỗi món có khóa `id`. Trả về hàm chạy một thao tác, xong khi dữ liệu đã ghi hẳn xuống máy. */
export function openStore(name: string, store: string) {
  let db: Promise<IDBDatabase> | null = null;
  const open = () => db ??= new Promise<IDBDatabase>((ok, fail) => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(store, { keyPath: 'id' });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  }).catch(e => { db = null; throw e; });
  return async <T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> => {
    const tx = (await open()).transaction(store, mode), r = f(tx.objectStore(store));
    return new Promise((ok, fail) => { tx.oncomplete = () => ok(r.result); tx.onerror = tx.onabort = () => fail(tx.error); });
  };
}
