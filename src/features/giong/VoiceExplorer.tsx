// Thẻ Khám phá giọng: hát vào micro, bảng quãng giọng nhảy theo nốt đang hát, hiện nốt, các loại giọng chứa nốt đó, tông và loại giọng đoán dần.
import { useState } from 'react';
import { noteName, solName } from '../../lib/audio';
import { typesAt, type Gender } from '../../lib/voiceType';
import { exploreSummary, outsideNote } from './explore';
import LiveNotes from '../../components/LiveNotes';
import { useVoiceExplorer } from './useVoiceExplorer';
import css from './Giong.module.css';

const nm = (m: number) => `${solName(m)} ${noteName(m)}`;

export default function VoiceExplorer() {
  const x = useVoiceExplorer();
  const [gender, setGender] = useState<Gender>(null);
  const n = x.live == null ? null : Math.round(x.live), cents = x.live == null ? 0 : Math.round((x.live - n!) * 100);
  const here = n == null ? [] : typesAt(n, gender), why = n == null ? null : outsideNote(n, gender);
  const sum = exploreSummary(x.notes, gender);
  const g = (v: Gender, label: string) => <button type="button" aria-pressed={gender === v} onClick={() => setGender(v)}>{label}</button>;
  return (
    <div className="stack">
      <div className="card stack">
        <p className="small muted">Bấm Bắt đầu rồi hát hoặc ngân một nốt bất kỳ. Bảng quãng giọng bên dưới nhảy theo nốt bạn hát. Hát lên xuống nhiều nốt thì trang đoán dần tông và loại giọng.</p>
        <div className="seg" role="group" aria-label="Người đang hát">{g(null, 'Chưa chọn')}{g('nam', 'Nam')}{g('nu', 'Nữ')}</div>
        <div className="row">
          {x.on ? <button type="button" className="btn-outline" onClick={x.stop}>Dừng</button> : <button type="button" className="btn-primary" onClick={x.start}>Bắt đầu</button>}
          {x.notes.length > 0 && <button type="button" className="btn-outline" onClick={x.clear}>Xóa các nốt đã hát</button>}
        </div>
        {x.err && <p className="error">{x.err}</p>}
        <div className={css.live} aria-live="off">
          <span className="tiny muted">{x.on ? 'Đang hát' : 'Micro đang tắt'}</span>
          <b>{n == null ? '…' : nm(n)}</b>
          <span className="small muted">{n == null ? ' ' : Math.abs(cents) <= 10 ? 'đúng nốt' : `${cents > 0 ? 'cao' : 'thấp'} hơn ${Math.abs(cents)} cent`}</span>
        </div>
        {n != null && (
          <p className="small">
            {here.length ? <>Nốt này nằm trong quãng của: {here.map(({ v, comf }, i) => <span key={v.id}>{i > 0 && ', '}<b>{v.name}</b>{comf ? ' (vùng thoải mái)' : ''}</span>)}.</> : 'Nốt này nằm ngoài quãng thường gặp của các loại giọng đang hiện.'}
            {' '}Một nốt thuộc nhiều loại giọng và nhiều tông, hát thêm nhiều nốt để đoán chắc hơn.
          </p>
        )}
        {why && <p className="small review-warn">{why}</p>}
      </div>
      {sum && (
        <div className="card stack tight">
          <h2>Đoán đến giờ</h2>
          <div className="stats">
            <div className="stat"><b>{noteName(sum.low)}–{noteName(sum.high)}</b><span>quãng đã hát ({sum.high - sum.low} nửa cung, {sum.count} nốt)</span></div>
            <div className="stat"><b>{sum.key ? sum.key.short : '–'}</b><span>{sum.key ? `tông ${sum.key.name}${sum.keySure ? '' : ', chưa chắc'}` : 'hát thêm vài nốt khác nhau để đoán tông'}</span></div>
            {sum.guess && <div className="stat key"><b>{sum.guess.best.name}</b><span>{sum.guess.best.en}{sum.guess.sure ? '' : ', chưa chắc'}</span></div>}
          </div>
          {sum.guess?.other && !gender && <p className="small muted">Nếu người hát là {sum.guess.other.gender === 'nu' ? 'nữ' : 'nam'} thì gần {sum.guess.other.name} hơn. Chọn Nam hoặc Nữ ở trên để lọc.</p>}
          {sum.key && !sum.keySure && sum.alt && <p className="small muted">Tông cũng có thể là {sum.alt.name}. Hát trọn một câu hát quen thuộc thì đoán tông chuẩn hơn.</p>}
        </div>
      )}
      <div className="card">
        <LiveNotes voices={[{ label: 'Đang hát', midi: x.live }]} sung={[...new Set(x.notes.map(h => h.midi))]}
          keyName={sum?.key?.name ?? null} tonic={sum?.key?.tonic ?? null} only={gender} range={sum ? { low: sum.low, high: sum.high } : null} />
      </div>
    </div>
  );
}
