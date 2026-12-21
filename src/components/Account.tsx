import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { firebaseConfig } from '../lib/firebaseConfig';
import type { SyncState } from '../lib/sync';

type Mod = typeof import('../lib/sync');

/** Nút đăng nhập Google để đồng bộ. Chỉ tải Firebase khi đã có cấu hình. */
export default function Account() {
  const [mod, setMod] = useState<Mod | null>(null);
  const [s, setS] = useState<SyncState | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!firebaseConfig) return;
    let off = () => {};
    import('../lib/sync').then(m => { setMod(m); setS(m.getSync()); off = m.onSync(setS); });
    return () => off();
  }, []);
  if (!firebaseConfig || !mod || !s) return null;
  if (!s.user) {
    return (
      <div className="acct">
        <button type="button" className="btn-outline" onClick={() => mod.login()}>Đăng nhập để đồng bộ</button>
        <Link to="/rieng-tu" className="tiny muted">Quyền riêng tư</Link>
        {s.status === 'error' && <p className="error small">{s.msg}</p>}
      </div>
    );
  }
  return (
    <div className="acct">
      <button type="button" className="acct-chip" aria-expanded={open} onClick={() => setOpen(!open)} title={s.user.email}>
        {s.user.photo ? <img src={s.user.photo} alt="" referrerPolicy="no-referrer" /> : <i>{s.user.name[0]}</i>}
        <span>{s.status === 'syncing' ? 'Đang đồng bộ…' : s.status === 'error' ? 'Lỗi đồng bộ' : 'Đã đồng bộ'}</span>
      </button>
      {open && (
        <div className="acct-menu card stack">
          <p className="small"><b>{s.user.name}</b><br /><span className="muted">{s.user.email}</span></p>
          <p className="small muted">Kết quả chấm, luyện thanh, luyện cảm âm và tiến độ học được lưu vào tài khoản này, đăng nhập ở máy khác là có.</p>
          {s.status === 'error' && <p className="error small">{s.msg}</p>}
          <button type="button" className="btn-outline" onClick={() => { setOpen(false); mod.logout(); }}>Đăng xuất</button>
          <Link to="/rieng-tu" className="small" onClick={() => setOpen(false)}>Chính sách quyền riêng tư</Link>
          <button type="button" className="btn-outline danger" onClick={() => {
            if (confirm('Xóa toàn bộ dữ liệu đã đồng bộ và xóa tài khoản trên web này? Dữ liệu trên máy đang dùng vẫn giữ lại.')) { setOpen(false); mod.deleteAccount(); }
          }}>Xóa tài khoản và dữ liệu</button>
        </div>
      )}
    </div>
  );
}
