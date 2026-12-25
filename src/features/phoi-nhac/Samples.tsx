// Thẻ "Beat mẫu miễn phí": nghe thử từng khúc, nhãn nói rõ beat có gì, và beat nào hợp tông giọng người dùng.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CardHead from '../../components/CardHead';
import { IconPause, IconPlay } from '../../components/Icons';
import { BEATS, type SampleBeat } from '../../content/phoi-nhac/beat-mau';
import { instOf } from '../../content/phoi-nhac/nhac-cu';
import { styleOf } from '../../content/phoi-nhac/the-loai';
import { noteName } from '../../lib/audio';
import { buildSong } from './build';
import { fitsVoice, bestKey, myVoice } from './kiem-tra/voiceFit';
import { clock, shortKey } from './names';
import css from './PhoiNhac.module.css';
import { songSec } from './song';
import { useBeat, usePlaying, type Spot } from './store';

const SPOTS: [Spot, string][] = [['loi', 'Lời'], ['diep-khuc', 'Điệp khúc'], ['chuyen', 'Chuyển đoạn']];
/** Nhãn đúng với bài: đếm từ nhạc cụ và các đoạn, không ghi tay. */
const FACTS = new Map(BEATS.map(b => {
  const s = buildSong(b), real = s.tracks.filter(t => instOf(t.inst).file || t.inst === 'trong-lofi').length, verses = s.parts.filter(p => p.kind === 'verse');
  return [b.id, { sec: songSec(s), source: real === s.tracks.length ? 'Nhạc cụ thu mẫu' : real ? 'Thu mẫu + synth' : 'Synth', room: !s.tracks.some(t => t.kind === 'lead' && verses.some(p => p.tr[t.id].on)) }];
}));

export default function Samples() {
  const { st, trial, spot, loading } = useBeat(), on = usePlaying(), [me] = useState(myVoice), [mine, setMine] = useState(false);
  const keyOf = (b: SampleBeat) => (me && mine && !fitsVoice(me, b.key!) ? bestKey(me) : b.key!), list = me ? [...BEATS].sort((a, b) => +fitsVoice(me, b.key!) - +fitsVoice(me, a.key!)) : BEATS;
  return (
    <section className="card stack">
      <CardHead title="Beat mẫu miễn phí" info={<>Do MV Gym tự soạn. Bạn được hát lên, đăng lên mạng và kiếm tiền từ bài hát của mình mà không phải trả tiền hay ghi nguồn. Mở ra là sửa được từng nốt, đổi tông, đổi nhạc cụ. Có stem: tải riêng được từng nhạc cụ. Thu mẫu: tiếng thu từ nhạc cụ thật rồi web ghép lại theo nốt. Synth: tiếng điện tử web tự tạo. Lời thoáng: lúc hát Lời không có nhạc cụ nào chạy giai điệu chen vào. Hợp giọng: tông của beat gần với vùng hát thoải mái của bạn, đoán từ {me?.from === 'cham' ? 'các lần Chấm bài hát' : 'quãng đo ở mục Giọng của bạn'}.</>} />
      <div className={css.facts}><span className="badge">Đủ bài</span><span className="badge">Có stem</span><span className="badge">Được kiếm tiền</span>
        {me ? <label className="check"><input type="checkbox" checked={mine} onChange={e => { st.stop(); setMine(e.target.checked); }} />Đổi hết sang tông hợp giọng {noteName(me.low)} đến {noteName(me.high)}</label> : <Link to="/giong?che-do=do-quang" className="small">Đo giọng để biết beat nào hợp</Link>}
      </div>
      <ul className={css.beats}>{list.map(b => {
        const s = styleOf(b.style), now = trial === b.id, f = FACTS.get(b.id)!, key = keyOf(b), hear = now && (on || loading != null);
        return (
          <li key={b.id} data-on={now}>
            <button type="button" className="btn-play" aria-label={hear ? `Dừng ${b.name}` : `Nghe thử ${b.name}`} onClick={() => void st.trial(b.id, key)} data-wait={now && loading != null}>{now && on ? <IconPause /> : <IconPlay />}</button>
            <button type="button" className={css.beatOpen} onClick={() => st.openSample(b.id, key)}><b>{b.name}</b><span>{s.name} · {b.bpm} BPM · {shortKey({ key, minor: b.minor ?? s.minor })} · {clock(f.sec)}</span><span>{b.mood}</span>
              <span className={css.facts}><i className="badge">{f.source}</i>{f.room && <i className="badge">Lời thoáng</i>}{me && fitsVoice(me, key) && <i className="badge done">Hợp giọng</i>}</span></button>
            {now && <div className={`seg ${css.spots}`} role="group" aria-label="Nghe khúc nào">{SPOTS.map(([id, label]) => <button key={id} type="button" aria-pressed={spot === id} onClick={() => void st.trial(b.id, key, id)}>{label}</button>)}</div>}
          </li>
        );
      })}</ul>
    </section>
  );
}
