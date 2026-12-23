// Góc trên bên phải: nút đăng nhập Google để đồng bộ, menu tài khoản và Cài đặt.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { firebaseConfig } from '../lib/firebaseConfig';
import type { SyncState } from '../lib/sync';
import ConsentSheet from './ConsentSheet';
import { IconGear, IconUser } from './Icons';
import Settings from './Settings';

type Mod = typeof import('../lib/sync');
type View = 'closed' | 'menu' | 'settings';

/** Chỉ tải Firebase khi đã có cấu hình. Chưa đăng nhập vẫn mở được Cài đặt bằng nút bánh răng. */
export default function Account() {
  const [mod, setMod] = useState<Mod | null>(null);
  const [s, setS] = useState<SyncState | null>(null);
  const [view, setView] = useState<View>('closed');
  useEffect(() => {
    if (!firebaseConfig) return;
    let off = () => {};
    import('../lib/sync').then(m => { setMod(m); setS(m.getSync()); off = m.onSync(setS); });
    return () => off();
  }, []);
  const [asking, setAsking] = useState(false);
  // Đang đọc trang quyền riêng tư hay trang xóa tài khoản thì tạm ẩn ô hỏi đồng ý, rời trang sẽ hiện lại
  const reading = ['/rieng-tu', '/xoa-tai-khoan'].includes(useLocation().pathname);
  const close = () => setView('closed');
  const user = s?.user;

  return (
    <div className="acct">
      {user ? (
        <button type="button" className="acct-chip" aria-expanded={view !== 'closed'} onClick={() => setView(view === 'closed' ? 'menu' : 'closed')} title={user.email}>
          {user.photo ? <img src={user.photo} alt="" referrerPolicy="no-referrer" /> : <i>{user.name[0]}</i>}
          <span>{s?.status === 'syncing' ? 'Đang đồng bộ…' : s?.status === 'error' ? 'Lỗi đồng bộ' : s?.status === 'consent' ? 'Chưa đồng bộ' : 'Đã đồng bộ'}</span>
        </button>
      ) : (
        <div className="row">
          {mod && s && <button type="button" className="btn-outline acct-small acct-login" title="Đăng nhập để đồng bộ giữa các máy" onClick={() => setAsking(true)}><IconUser /><span>Đăng nhập</span></button>}
          <button type="button" className="btn-outline acct-small acct-gear" aria-label="Cài đặt" aria-expanded={view !== 'closed'} onClick={() => setView(view === 'closed' ? 'settings' : 'closed')}><IconGear /></button>
        </div>
      )}
      {!user && s?.status === 'error' && <p className="error small">{s.msg}</p>}

      {mod && s && (
        <ConsentSheet open={asking || (s.status === 'consent' && !reading)} signedIn={!!user} error={s.status === 'consent' ? s.msg : undefined}
          onAgree={() => { setAsking(false); mod.agree(); }}
          onCancel={() => { setAsking(false); if (s.status === 'consent') mod.logout(); }}
          onDelete={() => mod.deleteAccount()} />
      )}

      {view === 'settings' && <div className="acct-menu card"><Settings onBack={user ? () => setView('menu') : close} /></div>}
      {view === 'menu' && user && mod && (
        <div className="acct-menu card stack">
          <p className="small"><b>{user.name}</b><br /><span className="muted">{user.email}</span></p>
          {s?.status === 'error' && <p className="error small">{s.msg}</p>}
          <button type="button" className="btn-outline" onClick={() => setView('settings')}><IconGear />Cài đặt</button>
          <button type="button" className="btn-outline" onClick={() => { close(); mod.logout(); }}>Đăng xuất</button>
          <Link to="/rieng-tu" className="small" onClick={close}>Chính sách quyền riêng tư</Link>
          <button type="button" className="btn-outline danger" onClick={() => {
            if (confirm('Xóa toàn bộ dữ liệu đã đồng bộ và xóa tài khoản trên web này? Dữ liệu trên máy đang dùng vẫn giữ lại.')) { close(); mod.deleteAccount(); }
          }}>Xóa tài khoản và dữ liệu</button>
        </div>
      )}
    </div>
  );
}
