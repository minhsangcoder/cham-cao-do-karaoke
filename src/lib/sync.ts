// Đăng nhập Google qua Firebase và đồng bộ dữ liệu luyện tập giữa các máy.
// Dữ liệu nằm ở Firestore: users/{uid}/kv/{khóa} = { v: chuỗi JSON, t: thời điểm sửa }.
// Rules trên Firebase chỉ cho chính chủ tài khoản đọc và ghi.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, type User } from 'firebase/auth';
import { collection, doc, getDocs, initializeFirestore, onSnapshot, persistentLocalCache, setDoc, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './firebaseConfig';
import { KEYS, SYNC_KEYS, saveRemote, setSaveHook, stamp } from './storage';

export type SyncState = { user: { name: string; email: string; photo: string | null } | null; status: 'off' | 'idle' | 'syncing' | 'error'; msg?: string };
let state: SyncState = { user: null, status: firebaseConfig ? 'idle' : 'off' };
const subs = new Set<(s: SyncState) => void>();
const set = (s: Partial<SyncState>) => { state = { ...state, ...s }; subs.forEach(f => f(state)); };
export const getSync = () => state;
export function onSync(f: (s: SyncState) => void) { subs.add(f); return () => { subs.delete(f); }; }

const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
let db: Firestore | null = null;
let stopSnap: (() => void) | null = null;
const timers = new Map<string, ReturnType<typeof setTimeout>>();

const LISTS = new Set([KEYS.history, KEYS.vocal]);
const LINKED = 'dong-bo-tai-khoan'; // uid đã từng gộp dữ liệu trên máy này

/** Gộp dữ liệu máy này với dữ liệu trên tài khoản ở lần đăng nhập đầu tiên. */
function merge(key: string, local: string | null, remote: string | null): string | null {
  if (local == null) return remote;
  if (remote == null) return local;
  try {
    const a = JSON.parse(local), b = JSON.parse(remote);
    if (LISTS.has(key) && Array.isArray(a) && Array.isArray(b)) {
      const seen = new Set<string>(); const out: unknown[] = [];
      for (const x of [...a, ...b]) { const s = JSON.stringify(x); if (!seen.has(s)) { seen.add(s); out.push(x); } }
      return JSON.stringify(out.slice(0, 100));
    }
    if (key === KEYS.lessons) {
      const o = { ...b };
      for (const [id, p] of Object.entries(a as Record<string, { done: boolean; best: number }>)) {
        const q = o[id];
        o[id] = !q ? p : { ...q, ...p, done: q.done || p.done, best: Math.max(q.best, p.best) };
      }
      return JSON.stringify(o);
    }
    if (key === KEYS.sing || key === KEYS.ear) return (a.tries ?? 0) >= (b.tries ?? 0) ? local : remote;
  } catch { /* dữ liệu hỏng thì lấy bản trên tài khoản */ }
  return remote;
}

async function start(u: User) {
  set({ user: { name: u.displayName || 'Bạn', email: u.email || '', photo: u.photoURL }, status: 'syncing' });
  try {
    db ??= initializeFirestore(app!, { localCache: persistentLocalCache() });
    const col = collection(db, 'users', u.uid, 'kv');
    const snap = await getDocs(col);
    const remote = new Map<string, { v: string; t: number }>();
    snap.forEach(d => remote.set(d.id, d.data() as { v: string; t: number }));
    const first = localStorage.getItem(LINKED) !== u.uid;
    for (const key of SYNC_KEYS) {
      const r = remote.get(key), local = localStorage.getItem(key), tl = stamp(key);
      let v: string | null, t: number;
      if (first) { v = merge(key, local, r?.v ?? null); t = Date.now(); }
      else if (r && r.t > tl) { v = r.v; t = r.t; }
      else { v = local; t = tl || Date.now(); }
      if (v == null) continue;
      if (v !== local) saveRemote(key, v, t);
      if (!r || r.v !== v) await setDoc(doc(col, key), { v, t });
    }
    localStorage.setItem(LINKED, u.uid);
    // máy khác sửa thì kéo về ngay
    stopSnap = onSnapshot(col, s => s.docChanges().forEach(c => {
      if (c.type === 'removed') return;
      const d = c.doc.data() as { v: string; t: number };
      if (SYNC_KEYS.includes(c.doc.id) && d.t > stamp(c.doc.id) && d.v !== localStorage.getItem(c.doc.id)) saveRemote(c.doc.id, d.v, d.t);
    }));
    // máy này sửa thì đẩy lên (gom lại 1,5 giây)
    setSaveHook(key => {
      if (!SYNC_KEYS.includes(key)) return;
      clearTimeout(timers.get(key));
      timers.set(key, setTimeout(() => {
        const v = localStorage.getItem(key); if (v == null || !db) return;
        setDoc(doc(col, key), { v, t: stamp(key) }).catch(e => set({ status: 'error', msg: String(e.message || e) }));
      }, 1500));
    });
    set({ status: 'idle', msg: undefined });
  } catch (e) {
    set({ status: 'error', msg: (e as Error).message });
  }
}

if (auth) {
  onAuthStateChanged(auth, u => {
    stopSnap?.(); stopSnap = null; setSaveHook(null);
    if (u) start(u); else set({ user: null, status: 'idle' });
  });
}

export async function login() {
  if (!auth) return;
  const p = new GoogleAuthProvider();
  try { await signInWithPopup(auth, p); }
  catch (e) {
    const code = (e as { code?: string }).code || '';
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') await signInWithRedirect(auth, p);
    else if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') set({ status: 'error', msg: (e as Error).message });
  }
}
export async function logout() { if (auth) await signOut(auth); }
