// Cài đặt SyncBackend bằng Firebase (đăng nhập Google + Firestore).
// Dữ liệu: users/{uid}/kv/{khóa} = { v, t }. Rules chỉ cho chính chủ đọc/ghi.
// Tốn lượt: mỗi lần mở web khi đã đăng nhập đọc 1 lượt cho mỗi khóa (tối đa 6), mỗi lần lưu ghi 1 lượt.
import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { deleteUser, getAuth, GoogleAuthProvider, onAuthStateChanged, reauthenticateWithPopup, signInWithPopup, signInWithRedirect, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDocs, initializeFirestore, onSnapshot, persistentLocalCache, setDoc } from 'firebase/firestore';
import type { Entry, SyncBackend } from './types';

export function firebaseBackend(config: FirebaseOptions): SyncBackend {
  const app = initializeApp(config);
  const auth = getAuth(app);
  // bộ nhớ đệm trên máy giúp mở lại web không phải đọc lại hết từ server
  const db = initializeFirestore(app, { localCache: persistentLocalCache() });
  return {
    onAuth(cb) {
      onAuthStateChanged(auth, u => cb(u ? { id: u.uid, name: u.displayName || 'Bạn', email: u.email || '', photo: u.photoURL } : null));
    },
    async login() {
      const p = new GoogleAuthProvider();
      try { await signInWithPopup(auth, p); }
      catch (e) {
        const code = (e as { code?: string }).code || '';
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') await signInWithRedirect(auth, p);
        else if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') throw e;
      }
    },
    logout: () => signOut(auth),
    watch(uid, cb, onErr) {
      let first = true;
      return onSnapshot(collection(db, 'users', uid, 'kv'), s => {
        if (s.metadata.fromCache && first) return; // đợi bản từ server cho lần gộp đầu
        const m = new Map<string, Entry>();
        if (first) s.docs.forEach(d => m.set(d.id, d.data() as Entry));
        else s.docChanges().forEach(c => { if (c.type !== 'removed' && !c.doc.metadata.hasPendingWrites) m.set(c.doc.id, c.doc.data() as Entry); });
        cb(m, first); first = false;
      }, onErr);
    },
    put: (uid, key, e) => setDoc(doc(db, 'users', uid, 'kv', key), e),
    async deleteAccount(uid) {
      const s = await getDocs(collection(db, 'users', uid, 'kv'));
      await Promise.all(s.docs.map(d => deleteDoc(d.ref)));
      const u = auth.currentUser; if (!u) return;
      try { await deleteUser(u); }
      catch (e) {
        if ((e as { code?: string }).code !== 'auth/requires-recent-login') throw e;
        await reauthenticateWithPopup(u, new GoogleAuthProvider()); // Google yêu cầu đăng nhập lại trước khi xóa
        await deleteUser(u);
      }
    },
  };
}
