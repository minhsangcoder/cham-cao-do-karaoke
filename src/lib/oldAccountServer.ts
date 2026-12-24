// Nói chuyện với Firebase cho tài khoản cũ. Chỉ đọc và xóa, không ghi gì lên. File này nặng nên chỉ được tải khi cần (oldAccount.ts).
import { initializeApp } from 'firebase/app';
import { deleteUser, getAdditionalUserInfo, getAuth, GoogleAuthProvider, reauthenticateWithPopup, signInWithPopup, signOut } from 'firebase/auth';
import { collection, deleteDoc, getDocsFromServer, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './firebaseConfig';

export interface OldUser { id: string; email: string }
/** Một mục dữ liệu: v là chuỗi JSON của một khóa localStorage, t là thời điểm sửa (ms). */
export interface Entry { v: string; t: number }

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const docsOf = (uid: string) => getDocsFromServer(collection(db, 'users', uid, 'kv'));

/** Tài khoản còn đăng nhập sẵn trên máy này, không có thì trả về null. */
export async function current(): Promise<OldUser | null> {
  await auth.authStateReady();
  const u = auth.currentUser;
  return u && { id: u.uid, email: u.email || '' };
}
/** Đăng nhập lại tài khoản cũ. Người chưa từng có tài khoản thì trả về null và không để lại tài khoản mới nào. */
export async function signIn(): Promise<OldUser | null> {
  const r = await signInWithPopup(auth, new GoogleAuthProvider());
  if (getAdditionalUserInfo(r)?.isNewUser) { await deleteUser(r.user); return null; }
  return { id: r.user.uid, email: r.user.email || '' };
}
export async function read(uid: string): Promise<Map<string, Entry>> {
  return new Map((await docsOf(uid)).docs.map(d => [d.id, d.data() as Entry]));
}
export const leave = () => signOut(auth);
/** Xóa mọi dữ liệu trên máy chủ rồi xóa luôn tài khoản. */
export async function remove(uid: string) {
  await Promise.all((await docsOf(uid)).docs.map(d => deleteDoc(d.ref)));
  const u = auth.currentUser;
  if (!u) throw new Error('phiên đăng nhập đã hết, hãy đăng nhập lại');
  try { await deleteUser(u); }
  catch (e) {
    if ((e as { code?: string }).code !== 'auth/requires-recent-login') throw e;
    await reauthenticateWithPopup(u, new GoogleAuthProvider()); // Google yêu cầu đăng nhập lại trước khi xóa
    await deleteUser(u);
  }
}
