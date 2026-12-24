// Trang cho người từng đăng nhập MV Gym: tải kết quả cũ về máy này rồi xóa tài khoản trên máy chủ.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteOldAccount, leaveOldAccount, openOldAccount } from '../../lib/oldAccount';
import type { OldUser } from '../../lib/oldAccountServer';

type Step = 'start' | 'busy' | 'none' | 'ready' | 'deleted';

export default function DeleteAccountPage() {
  const [step, setStep] = useState<Step>('start');
  const [user, setUser] = useState<OldUser | null>(null);
  const [error, setError] = useState('');

  const run = async (back: Step, job: () => Promise<Step>) => {
    setStep('busy'); setError('');
    try { setStep(await job()); }
    catch (e) {
      const code = (e as { code?: string }).code;
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') setError('Chưa làm được: ' + (e as Error).message);
      setStep(back);
    }
  };
  const open = () => run('start', async () => { const u = await openOldAccount(); setUser(u); return u ? 'ready' : 'none'; });
  const remove = () => {
    if (!user || !confirm('Xóa tài khoản và toàn bộ kết quả trên máy chủ? Kết quả trên máy này vẫn giữ lại.')) return;
    run('ready', async () => { await deleteOldAccount(user); return 'deleted'; });
  };
  const keep = () => run('ready', async () => { await leaveOldAccount(); setUser(null); return 'start'; });

  return (
    <div className="page">
      <header className="page-head">
        <h1>Xóa tài khoản MV Gym</h1>
      </header>
      <article className="card stack prose">
        <p>MV Gym đã bỏ đăng nhập. Trang này dành cho người từng đăng nhập bằng Google, để lấy kết quả cũ về máy và xóa tài khoản.</p>
        {(step === 'start' || step === 'none') && <div className="row"><button type="button" className="btn-primary" onClick={open}>Mở tài khoản cũ bằng Google</button></div>}
        {step === 'busy' && <p className="muted">Đang xử lý…</p>}
        {step === 'none' && <p>Tài khoản Google này chưa từng có dữ liệu trên MV Gym, không có gì để xóa.</p>}
        {step === 'ready' && user && <>
          <p>Đã lưu kết quả của <b>{user.email}</b> về máy này.</p>
          <div className="row">
            <button type="button" className="btn-outline danger" onClick={remove}>Xóa tài khoản và dữ liệu</button>
            <button type="button" className="btn-outline" onClick={keep}>Chưa xóa, đăng xuất</button>
          </div>
        </>}
        {step === 'deleted' && <p>Đã xóa tài khoản và dữ liệu trên máy chủ. Google có thể giữ bản sao lưu thêm tối đa 180 ngày rồi xóa hẳn.</p>}
        {error && <p className="error small">{error}</p>}

        <h2>Những gì bị xóa</h2>
        <p>Tên, email, ảnh đại diện và mọi kết quả luyện tập đã đồng bộ lên máy chủ. Không khôi phục được.</p>
        <h2>Những gì còn lại</h2>
        <p>Kết quả trên máy bạn. Muốn xóa nốt thì xóa dữ liệu duyệt web của trang này.</p>
        <p><Link to="/rieng-tu">Chính sách quyền riêng tư</Link></p>
      </article>
    </div>
  );
}
