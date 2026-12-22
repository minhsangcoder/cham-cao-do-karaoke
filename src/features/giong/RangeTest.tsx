// Thẻ Đo quãng giọng: hai bước (trượt xuống nốt thấp nhất, trượt lên nốt cao nhất), hiện nốt đang hát và kết quả.
import { useEffect } from 'react';
import { noteName, solName } from '../../lib/audio';
import { useRangeTest } from './useRangeTest';
import css from './Giong.module.css';

const nm = (m: number | null) => (m == null ? '–' : `${solName(m)} ${noteName(m)}`);

export default function RangeTest({ onDone }: { onDone: (low: number, high: number) => void }) {
  const t = useRangeTest();
  useEffect(() => {
    if (t.phase === 'done' && t.low != null && t.high != null && t.high > t.low) onDone(t.low, t.high);
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- chỉ báo một lần khi vừa đo xong
  }, [t.phase]);
  const hint = {
    idle: 'Đeo tai nghe hoặc ở chỗ yên tĩnh. Bấm Bắt đầu rồi cho phép dùng micro.',
    low: 'Bước 1: hát "a" từ giọng nói bình thường, trượt xuống thấp dần. Giữ mỗi nốt khoảng nửa giây. Dừng ở nốt thấp nhất bạn vẫn ra tiếng rõ, không phải thì thào.',
    high: 'Bước 2: hát "a" hoặc "u" trượt lên cao dần, giữ mỗi nốt khoảng nửa giây. Dừng khi bắt đầu phải gào hay đau cổ. Giọng óc (falsetto) vẫn tính.',
    done: 'Đã đo xong. Muốn chắc hơn thì đo lại vài lần vào lúc giọng đã khởi động.',
  }[t.phase];
  return (
    <div className="card stack">
      <h2>Đo quãng giọng</h2>
      <p className="small muted">{hint}</p>
      {(t.phase === 'low' || t.phase === 'high') && (
        <div className={css.live} aria-live="off">
          <span className="tiny muted">Đang nghe</span>
          <b>{t.live == null ? '…' : nm(Math.round(t.live))}</b>
        </div>
      )}
      <div className="stats">
        <div className={'stat' + (t.phase === 'low' ? ' key' : '')}><b>{nm(t.low)}</b><span>nốt thấp nhất</span></div>
        <div className={'stat' + (t.phase === 'high' ? ' key' : '')}><b>{nm(t.high)}</b><span>nốt cao nhất</span></div>
        <div className="stat"><b>{t.low != null && t.high != null ? `${t.high - t.low} nửa cung` : '–'}</b><span>độ rộng quãng</span></div>
      </div>
      <div className="row">
        {t.phase === 'idle' && <button type="button" className="btn-primary" onClick={() => t.start('low')}>Bắt đầu đo</button>}
        {t.phase === 'low' && <button type="button" className="btn-primary" onClick={t.next} disabled={t.low == null}>Xong nốt thấp, đo nốt cao</button>}
        {t.phase === 'high' && <button type="button" className="btn-primary" onClick={t.next} disabled={t.high == null}>Xong</button>}
        {t.phase !== 'idle' && <button type="button" className="btn-outline" onClick={t.reset}>Đo lại</button>}
      </div>
      {t.err && <p className="error">{t.err}</p>}
    </div>
  );
}
