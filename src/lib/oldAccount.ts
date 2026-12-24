// Tài khoản cũ, từ lúc web còn đăng nhập Google để đồng bộ. Web đã bỏ đăng nhập, chỉ còn: tải kết quả cũ về máy này, rồi xóa tài khoản.
import type { Entry, OldUser } from './oldAccountServer';
import { MERGE, SYNC_KEYS, saveRemote, stamp } from './storage';

const LINKED = 'dong-bo-tai-khoan'; // mã tài khoản đã từng gộp dữ liệu với máy này (bản web cũ ghi)
const STATE = 'tai-khoan-cu';       // 'da-tai': đã tải về, còn hiện lời báo; 'xong': không cần làm gì nữa
const server = () => import('./oldAccountServer');

/** Gộp dữ liệu máy này với dữ liệu trên tài khoản, khi máy này chưa từng gộp với tài khoản đó. */
function merge(key: string, local: string | null, remote: string): string {
  if (local == null) return remote;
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
  } catch { return local; /* dữ liệu hỏng thì giữ bản trên máy */ }
  return stamp(key) ? local : remote;
}

/** Đưa kết quả trên tài khoản về máy này. Máy đã từng gộp thì bản sửa sau cùng thắng, chưa thì gộp hai bên. */
function bringHome(uid: string, data: Map<string, Entry>) {
  const linked = localStorage.getItem(LINKED) === uid;
  for (const key of SYNC_KEYS) {
    const r = data.get(key);
    if (!r) continue;
    const local = localStorage.getItem(key);
    const v = linked && local != null ? (r.t > stamp(key) ? r.v : local) : merge(key, local, r.v);
    if (v !== local) saveRemote(key, v, linked ? r.t : Date.now());
    if (localStorage.getItem(key) !== v) throw new Error('bộ nhớ trình duyệt đã đầy');
  }
  localStorage.setItem(LINKED, uid);
  localStorage.setItem(STATE, 'da-tai');
}

/** Chạy khi mở web: máy nào từng đăng nhập thì tải kết quả về một lần. Trả về true nếu cần hiện lời báo. */
export async function checkOldAccount(): Promise<boolean> {
  const state = localStorage.getItem(STATE);
  if (!localStorage.getItem(LINKED) || state === 'xong') return false;
  if (state === 'da-tai') return true;
  const s = await server();
  const u = await s.current();
  if (!u) { dismissNotice(); return false; } // đã đăng xuất từ trước, kết quả vẫn nằm trên máy
  bringHome(u.id, await s.read(u.id));
  return true;
}
export function dismissNotice() { localStorage.setItem(STATE, 'xong'); }

/** Đăng nhập lại tài khoản cũ và tải kết quả về máy này. null: Google này chưa từng có tài khoản trên web. */
export async function openOldAccount(): Promise<OldUser | null> {
  const s = await server();
  const u = await s.current() ?? await s.signIn();
  if (u) bringHome(u.id, await s.read(u.id));
  return u;
}
export async function leaveOldAccount() { await (await server()).leave(); }
export async function deleteOldAccount(u: OldUser) {
  await (await server()).remove(u.id);
  localStorage.removeItem(LINKED);
  dismissNotice();
}
