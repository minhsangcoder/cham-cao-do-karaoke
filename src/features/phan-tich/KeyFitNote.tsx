// Thẻ Tông hợp giọng bạn: dùng quãng giọng đã đo ở mục Giọng của bạn để gợi ý nâng/hạ tông bài vừa phân tích.
import { Link } from 'react-router-dom';
import { noteName } from '../../lib/audio';
import { fitShift, shiftedKey, shiftText } from '../../lib/keyFit';
import { KEYS, load } from '../../lib/storage';
import type { Key } from '../../lib/key';
import type { Melody } from './melody';

export default function KeyFitNote({ m, k }: { m: Melody; k: Key }) {
  const you = load(KEYS.range, { low: 0, high: 0, t: 0 });
  if (you.high <= you.low) {
    return (
      <div className="card stack tight">
        <h2>Tông hợp giọng bạn</h2>
        <p className="small muted">Đo quãng giọng ở mục <Link to="/giong">Giọng của bạn</Link> (khoảng 1 phút), rồi phân tích lại bài này để biết nên nâng hay hạ tông bao nhiêu cho vừa giọng.</p>
      </div>
    );
  }
  const dur = m.notes.reduce((s, n) => s + (n.t1 - n.t0) * n.midi, 0) / (m.notes.reduce((s, n) => s + n.t1 - n.t0, 0) || 1);
  const f = fitShift({ low: m.low, high: m.high }, you, dur);
  return (
    <div className="card stack tight">
      <h2>Tông hợp giọng bạn</h2>
      <p className="review-verdict">Nên {shiftText(f.shift)}: hát ở tông <b>{shiftedKey(k.tonic, k.minor, f.shift)}</b> (bài gốc {k.short}).</p>
      <p className="small muted">
        Giai điệu gốc đi từ {noteName(m.low)} đến {noteName(m.high)}; dời xong thành {noteName(m.low + f.shift)} đến {noteName(m.high + f.shift)}, so với quãng giọng của bạn {noteName(you.low)}–{noteName(you.high)}.{' '}
        {f.tight ? 'Bài rộng hơn vùng thoải mái của bạn nên vẫn còn nốt khó.' : f.fits ? 'Cả bài nằm gọn trong quãng của bạn.' : 'Còn vài nốt sát giới hạn, hát thử rồi chỉnh thêm.'}
      </p>
      <p className="tiny muted">Trên karaoke hay app nhạc, bấm Key/Tone + hoặc − đúng số nửa cung này. Hợp âm cũng dời theo cùng số nửa cung.</p>
    </div>
  );
}
