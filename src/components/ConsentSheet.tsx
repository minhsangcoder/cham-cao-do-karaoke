// Hỏi đồng ý trước khi lưu dữ liệu lên tài khoản. Ô đồng ý luôn để trống, người dùng phải tự đánh dấu.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONSENT_TEXT } from '../lib/consent';
import Sheet from './Sheet';

interface Props {
  open: boolean;
  /** Đã đăng nhập từ trước nhưng chưa đồng ý bản nội dung này. */
  signedIn: boolean;
  error?: string;
  onAgree: () => void;
  onCancel: () => void;
  onDelete: () => void;
}

export default function ConsentSheet(p: Props) {
  const cancel = () => { if (p.open) p.onCancel(); };
  return (
    <Sheet open={p.open} onClose={cancel} title="Đồng bộ giữa các máy">
      {p.open && <Body {...p} />}
    </Sheet>
  );
}

/** Dựng lại mỗi lần mở ngăn kéo, nên ô đồng ý không giữ dấu của lần trước hay của người khác. */
function Body({ signedIn, error, onAgree, onCancel, onDelete }: Props) {
  const [ok, setOk] = useState(false);
  return (
    <div className="stack">
      <p>Không đăng nhập vẫn dùng được mọi mục. Âm thanh của bạn không được tải lên.</p>
      <label className="check"><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} /><span>{CONSENT_TEXT}</span></label>
      <p className="small muted">Bạn rút lại được bất cứ lúc nào bằng cách xóa tài khoản. Dưới 16 tuổi thì cần bố mẹ hoặc người giám hộ đồng ý. <Link to="/rieng-tu" onClick={signedIn ? undefined : onCancel}>Chính sách quyền riêng tư</Link></p>
      {error && <p className="error small">{error}</p>}
      <button type="button" className="btn-primary" disabled={!ok} onClick={onAgree}>{signedIn ? 'Đồng ý và đồng bộ' : 'Đăng nhập bằng Google'}</button>
      <button type="button" className="btn-outline" onClick={onCancel}>{signedIn ? 'Không đồng ý, đăng xuất' : 'Để sau'}</button>
      {signedIn && <button type="button" className="btn-outline danger" onClick={() => {
        if (confirm('Xóa toàn bộ dữ liệu đã đồng bộ và xóa tài khoản trên web này? Dữ liệu trên máy đang dùng vẫn giữ lại.')) onDelete();
      }}>Xóa tài khoản và dữ liệu</button>}
    </div>
  );
}
