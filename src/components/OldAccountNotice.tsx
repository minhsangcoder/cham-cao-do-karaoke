// Lời báo cho người từng đăng nhập: web đã bỏ đăng nhập, kết quả đã được tải về máy này.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { checkOldAccount, dismissNotice } from '../lib/oldAccount';

export default function OldAccountNotice() {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    // Lỗi mạng thì bỏ qua, lần mở web sau tự thử lại
    checkOldAccount().then(setShow, () => {});
  }, []);
  if (!show || pathname === '/xoa-tai-khoan') return null;
  const close = () => { dismissNotice(); setShow(false); };
  return (
    <div className="notice card row between" role="status">
      <p className="small">Web đã bỏ đăng nhập. Kết quả của bạn đã được lưu về máy này.</p>
      <div className="row">
        <Link className="btn btn-outline" to="/xoa-tai-khoan">Xóa tài khoản cũ</Link>
        <button type="button" className="btn-outline" onClick={close}>Đóng</button>
      </div>
    </div>
  );
}
