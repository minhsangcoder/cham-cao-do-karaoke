// Trang Giọng của bạn: đo quãng giọng bằng micro, đoán loại giọng, bản đồ giọng trên piano và gợi ý tông hợp giọng.
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { KEYS, useStored } from '../../lib/storage';
import { noteName, solName } from '../../lib/audio';
import { guessFromRange } from '../../lib/voiceType';
import VoiceMap from '../../components/VoiceMap';
import RangeTest from './RangeTest';
import KeyFitTool from './KeyFitTool';
import VoiceExplorer from './VoiceExplorer';

const nm = (m: number) => `${solName(m)} ${noteName(m)}`;

export default function GiongPage() {
  const [saved, setSaved] = useStored(KEYS.range, { low: 0, high: 0, t: 0 });
  const [testing, setTesting] = useState(false);
  const [params, setParams] = useSearchParams();
  const explore = params.get('che-do') !== 'do-quang'; // mặc định mở Khám phá giọng
  const has = saved.high > saved.low;
  const g = has ? guessFromRange(saved.low, saved.high) : null;
  return (
    <div className="page">
      <header className="page-head">
        <h1>Giọng của bạn</h1>
        <p className="muted">Hát vào micro để xem nốt đang hát thuộc giọng nào, đo quãng giọng và biết nên hát bài ở tông nào cho vừa sức. Âm thanh chỉ xử lý trên máy bạn, không ghi lại.</p>
      </header>
      <div className="seg" role="group" aria-label="Chế độ">
        <button type="button" aria-pressed={explore} onClick={() => setParams({}, { replace: true })}>Khám phá giọng</button>
        <button type="button" aria-pressed={!explore} onClick={() => setParams({ 'che-do': 'do-quang' }, { replace: true })}>Đo quãng và gợi ý tông</button>
      </div>
      {explore ? <VoiceExplorer /> : <>
      <div className="grid2">
        {!has || testing
          ? <RangeTest onDone={(low, high) => { setSaved({ low, high, t: Date.now() }); setTesting(false); }} />
          : (
            <div className="card stack">
              <h2>Quãng giọng đã đo</h2>
              <div className="stats">
                <div className="stat key"><b>{nm(saved.low)} – {nm(saved.high)}</b><span>{saved.high - saved.low} nửa cung, đo ngày {new Date(saved.t).toLocaleDateString('vi-VN')}</span></div>
              </div>
              <div className="row"><button type="button" className="btn-outline" onClick={() => setTesting(true)}>Đo lại</button></div>
            </div>
          )}
        <div className="card stack">
          <h2>Loại giọng</h2>
          {g ? (
            <>
              <p className={g.sure ? 'review-verdict' : 'review-verdict warn'}>Gần nhất với giọng <b>{g.best.name} ({g.best.en})</b>{g.sure ? '' : ' (chưa chắc)'}.</p>
              {g.other && <p className="small muted">Giọng nam và nữ chồng lên nhau một khoảng: nếu bạn là {g.other.gender === 'nu' ? 'nữ' : 'nam'} thì gần với {g.other.name} ({g.other.en}).</p>}
              {!g.sure && <p className="small muted">Quãng đo được hơi hẹp (dưới 14 nửa cung), có thể bạn chưa thả hết giọng. Khởi động giọng rồi đo lại sẽ chuẩn hơn.</p>}
              <p className="small muted">Vùng hát thoải mái của {g.best.name.toLowerCase()}: {nm(g.best.comfLow)} đến {nm(g.best.comfHigh)}. {g.best.sound}</p>
              <p className="tiny muted">Loại giọng còn tùy màu giọng và chỗ chuyển giọng, đây chỉ là ước lượng theo quãng.</p>
            </>
          ) : <p className="muted">Đo quãng giọng xong, kết quả hiện ở đây.</p>}
        </div>
      </div>
      <div className="card stack">
        <h2>Bản đồ giọng</h2>
        <VoiceMap key={g?.best.id ?? 'none'} user={has ? { low: saved.low, high: saved.high, label: 'Bạn' } : null} initial={g?.best.id} />
      </div>
      {has && <KeyFitTool you={saved} />}
      </>}
    </div>
  );
}
