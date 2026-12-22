// Thẻ Gợi ý tông: nhập nốt thấp nhất, cao nhất và tông gốc của bài, trang tính nên nâng/hạ bao nhiêu nửa cung cho vừa giọng bạn.
import { useState } from 'react';
import { NAMES, noteName, solName } from '../../lib/audio';
import css from './Giong.module.css';
import { fitShift, shiftedKey, shiftText, type Range } from '../../lib/keyFit';

const NOTES = Array.from({ length: 49 }, (_, i) => 36 + i); // C2..C6

function NoteSelect({ id, label, v, set }: { id: string; label: string; v: number; set: (m: number) => void }) {
  return (
    <div><label htmlFor={id}>{label}</label>
      <select id={id} value={v} onChange={e => set(+e.target.value)}>{NOTES.map(m => <option key={m} value={m}>{solName(m)} {noteName(m)}</option>)}</select></div>
  );
}

export default function KeyFitTool({ you }: { you: Range }) {
  const [lo, setLo] = useState(55), [hi, setHi] = useState(69), [key, setKey] = useState('0,0');
  const [tonic, minor] = key.split(',').map(Number);
  const f = fitShift({ low: lo, high: hi }, you);
  return (
    <div className="card stack">
      <h2>Gợi ý tông hợp giọng</h2>
      <p className="small muted">Điền nốt thấp nhất và cao nhất trong giai điệu bài bạn định hát (xem ở mục Phân tích bài hát) và tông gốc. Trang tính nên nâng hay hạ tông bao nhiêu cho vừa quãng giọng {noteName(you.low)}–{noteName(you.high)} của bạn.</p>
      <div className={css.fields}>
        <NoteSelect id="kl" label="Nốt thấp nhất của bài" v={lo} set={setLo} />
        <NoteSelect id="kh" label="Nốt cao nhất của bài" v={hi} set={setHi} />
        <div><label htmlFor="kk">Tông gốc</label>
          <select id="kk" value={key} onChange={e => setKey(e.target.value)}>
            {[0, 1].flatMap(mi => NAMES.map((n, t) => <option key={`${t},${mi}`} value={`${t},${mi}`}>{n}{mi ? 'm' : ''}</option>))}
          </select></div>
      </div>
      {hi <= lo ? <p className="error">Nốt cao nhất phải cao hơn nốt thấp nhất.</p> : (
        <div className="stack tight">
          <p className="review-verdict">Nên {shiftText(f.shift)}: hát ở tông <b>{shiftedKey(tonic, !!minor, f.shift)}</b>.</p>
          <p className="small muted">
            Bài sẽ đi từ {noteName(lo + f.shift)} đến {noteName(hi + f.shift)}.{' '}
            {f.tight ? `Bài rộng ${hi - lo} nửa cung, rộng hơn vùng hát thoải mái của bạn, nên dời kiểu gì cũng còn nốt khó. Có thể hát thấp một quãng 8 ở đoạn cao, hoặc luyện thêm để mở rộng quãng.`
              : f.fits ? 'Cả bài nằm gọn trong quãng của bạn.' : 'Vẫn có nốt sát giới hạn quãng của bạn, hát thử rồi chỉnh thêm 1 nửa cung nếu cần.'}
          </p>
          <p className="tiny muted">Karaoke và app nhạc thường có nút Key hoặc Tone: bấm + hay − đúng số nửa cung ở trên. Hợp âm cũng dời theo cùng số nửa cung.</p>
        </div>
      )}
    </div>
  );
}
