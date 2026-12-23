// Đăng nhập và đồng bộ dữ liệu luyện tập giữa các máy.
// File này không biết gì về Firebase: mọi việc đọc/ghi đi qua SyncBackend (backend/types.ts).
// Muốn đổi sang dịch vụ khác thì viết backend mới và đổi dòng tạo `backend` bên dưới.
import { firebaseBackend } from './backend/firebase';
import type { Entry, SyncBackend } from './backend/types';
import { CONSENT_KEY, isCurrent, newConsent, savePending, takePending } from './consent';
import { firebaseConfig } from './firebaseConfig';
import { MERGE, SYNC_KEYS, saveRemote, setSaveHook, stamp } from './storage';

export type SyncState = { user: { name: string; email: string; photo: string | null } | null; status: 'off' | 'idle' | 'syncing' | 'consent' | 'error'; msg?: string };
let state: SyncState = { user: null, status: firebaseConfig ? 'idle' : 'off' };
const subs = new Set<(s: SyncState) => void>();
const set = (s: Partial<SyncState>) => { state = { ...state, ...s }; subs.forEach(f => f(state)); };
export const getSync = () => state;
export function onSync(f: (s: SyncState) => void) { subs.add(f); return () => { subs.delete(f); }; }

const backend: SyncBackend | null = firebaseConfig ? firebaseBackend(firebaseConfig) : null;

// Gom các lần lưu: chỉ đẩy lên sau 10 giây yên lặng, hoặc ngay khi rời trang/ẩn tab.
// Nhờ vậy một buổi luyện 50 câu chỉ tốn vài lượt ghi chứ không phải 50.
const PUSH_DELAY = 10_000;
const dirty = new Set<string>();
let timer: ReturnType<typeof setTimeout> | null = null;
let uid: string | null = null;
let stopWatch: (() => void) | null = null;
let ready = false; // đã gộp xong lần đầu, mới được đẩy lên
let waiting: Map<string, Entry> | null = null; // dữ liệu trên tài khoản, giữ lại trong lúc chờ người dùng đồng ý

function flush() {
  if (timer) { clearTimeout(timer); timer = null; }
  if (!backend || !uid || !ready) return;
  const id = uid;
  for (const key of dirty) {
    const v = localStorage.getItem(key);
    if (v != null) backend.put(id, key, { v, t: stamp(key) }).catch(e => set({ status: 'error', msg: (e as Error).message }));
  }
  dirty.clear();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
window.addEventListener('pagehide', flush);

const LINKED = 'dong-bo-tai-khoan'; // tài khoản đã từng gộp dữ liệu trên máy này

/** Gộp dữ liệu máy này với dữ liệu trên tài khoản ở lần đăng nhập đầu tiên trên máy. */
function merge(key: string, local: string | null, remote: string | null): string | null {
  if (local == null) return remote;
  if (remote == null) return local;
  try {
    const a = JSON.parse(local), b = JSON.parse(remote);
    const rule = MERGE[key];
    if (rule === 'list' && Array.isArray(a) && Array.isArray(b)) {
      const seen = new Set<string>(); const out: unknown[] = [];
      for (const x of [...a, ...b]) { const s = JSON.stringify(x); if (!seen.has(s)) { seen.add(s); out.push(x); } }
      return JSON.stringify(out.slice(0, 100));
    }
    if (rule === 'quiz') {
      const o = { ...b };
      for (const [id, p] of Object.entries(a as Record<string, { done: boolean; best: number }>)) {
        const q = o[id];
        o[id] = !q ? p : { ...q, ...p, done: q.done || p.done, best: Math.max(q.best, p.best) };
      }
      return JSON.stringify(o);
    }
    if (rule === 'done') {
      const o = { ...b };
      for (const [id, p] of Object.entries(a as Record<string, { done: boolean }>)) o[id] = o[id]?.done && !p.done ? o[id] : p;
      return JSON.stringify(o);
    }
    if (rule === 'tries') return (a.tries ?? 0) >= (b.tries ?? 0) ? local : remote;
  } catch { /* dữ liệu hỏng thì lấy bản trên tài khoản */ }
  return remote;
}

/** Ghi bằng chứng đồng ý lên tài khoản. Ghi được rồi mới gộp và đẩy dữ liệu luyện tập. */
async function recordConsent(id: string, e: Entry, data: Map<string, Entry>) {
  waiting = data;
  try {
    await backend!.put(id, CONSENT_KEY, e);
    if (uid !== id || !waiting) return;
    const d = waiting; waiting = null;
    onData(d.set(CONSENT_KEY, e), true);
  } catch (err) { if (uid === id) set({ status: 'consent', msg: 'Chưa lưu được: ' + (err as Error).message }); }
}

function onData(changes: Map<string, Entry>, first: boolean) {
  if (!uid) return;
  if (waiting) { changes.forEach((v, k) => waiting!.set(k, v)); return; }
  if (first && !isCurrent(changes.get(CONSENT_KEY))) {
    const e = takePending();
    if (e) { void recordConsent(uid, e, changes); return; }
    waiting = changes;
    set({ status: 'consent', msg: undefined });
    return;
  }
  if (first) {
    const linked = localStorage.getItem(LINKED) === uid;
    for (const key of SYNC_KEYS) {
      const r = changes.get(key), local = localStorage.getItem(key), tl = stamp(key);
      let v: string | null;
      if (!linked) v = merge(key, local, r?.v ?? null);
      else v = r && r.t > tl ? r.v : local;
      if (v == null) continue;
      if (v !== local) saveRemote(key, v, linked && r ? r.t : Date.now());
      if (!r || r.v !== v) dirty.add(key); // chỉ ghi khóa nào khác với trên tài khoản
    }
    localStorage.setItem(LINKED, uid);
    ready = true;
    flush();
    set({ status: 'idle', msg: undefined });
    return;
  }
  // máy khác vừa sửa
  for (const [key, r] of changes) {
    if (SYNC_KEYS.includes(key) && r.t > stamp(key) && r.v !== localStorage.getItem(key)) saveRemote(key, r.v, r.t);
  }
}

if (backend) {
  backend.onAuth(u => {
    flush(); stopWatch?.(); stopWatch = null; setSaveHook(null); uid = null; ready = false; waiting = null; dirty.clear();
    if (!u) { set({ user: null, status: 'idle' }); return; }
    uid = u.id;
    set({ user: { name: u.name, email: u.email, photo: u.photo }, status: 'syncing' });
    stopWatch = backend.watch(u.id, onData, e => set({ status: 'error', msg: e.message }));
    setSaveHook(key => {
      if (!SYNC_KEYS.includes(key)) return;
      dirty.add(key);
      if (timer) clearTimeout(timer);
      timer = setTimeout(flush, PUSH_DELAY);
    });
  });
}

/** Gọi sau khi người dùng đã đánh dấu đồng ý: mở đăng nhập, hoặc nếu đã đăng nhập từ trước thì ghi nhận rồi đồng bộ. */
export async function agree() {
  if (uid && waiting) { set({ msg: undefined }); await recordConsent(uid, newConsent(), waiting); return; }
  savePending();
  try { await backend?.login(); } catch (e) { set({ status: 'error', msg: (e as Error).message }); }
}
export async function logout() { flush(); await backend?.logout(); }
/** Xóa dữ liệu trên tài khoản và xóa tài khoản. Dữ liệu trên máy này vẫn giữ. */
export async function deleteAccount() {
  if (!backend || !uid) return;
  const id = uid;
  stopWatch?.(); stopWatch = null; setSaveHook(null); ready = false; waiting = null; dirty.clear();
  try { await backend.deleteAccount(id); localStorage.removeItem(LINKED); }
  catch (e) { set({ status: 'error', msg: 'Chưa xóa được: ' + (e as Error).message }); }
}
