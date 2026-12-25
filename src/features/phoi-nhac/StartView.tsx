// Trang chọn lúc đầu: tự làm từ trang trống, hát ra beat, beat mẫu nghe thử được, dựng beat mới, và các bài đang làm dở.
import { useState } from 'react';
import CardHead from '../../components/CardHead';
import { IconPause, IconPlay, IconTrash } from '../../components/Icons';
import More from '../../components/More';
import { TakeList } from '../../components/Recorder';
import Slider from '../../components/Slider';
import { BEATS } from '../../content/phoi-nhac/beat-mau';
import { PROGS, styleOf, STYLES } from '../../content/phoi-nhac/the-loai';
import BlankCard from './BlankCard';
import { buildSong } from './build';
import HatCard from './giong-hat/HatCard';
import { clock, keyName, shortKey, styleName } from './names';
import css from './PhoiNhac.module.css';
import { songSec } from './song';
import { useBeat, usePlaying } from './store';

function Samples() {
  const { st, trial, loading } = useBeat(), on = usePlaying();
  return (
    <section className="card stack">
      <CardHead title="Beat mẫu miễn phí" info="Do MV Gym tự soạn. Bạn được hát lên, đăng lên mạng và kiếm tiền từ bài hát của mình mà không phải trả tiền hay ghi nguồn. Mở ra là sửa được từng nốt, đổi tông, đổi nhạc cụ." />
      <ul className={css.beats}>{BEATS.map(b => {
        const s = styleOf(b.style), now = trial === b.id;
        return (
          <li key={b.id} data-on={now}>
            <button type="button" className="btn-play" aria-label={now ? `Dừng ${b.name}` : `Nghe thử ${b.name}`} onClick={() => void st.trial(b.id)} data-wait={now && loading != null}>{now && on ? <IconPause /> : <IconPlay />}</button>
            <button type="button" className={css.beatOpen} onClick={() => st.openSample(b.id)}><b>{b.name}</b><span>{s.name} · {b.bpm} BPM · {shortKey({ key: b.key!, minor: b.minor ?? s.minor })}</span><span>{b.mood}</span></button>
          </li>
        );
      })}</ul>
    </section>
  );
}

function Create() {
  const { st } = useBeat(), [style, setStyle] = useState('vpop'), s = styleOf(style), [minor, setMinor] = useState(s.minor), [key, setKey] = useState(9), [bpm, setBpm] = useState(s.bpm), [verse, setVerse] = useState(''), [chorus, setChorus] = useState(''), [short, setShort] = useState(false);
  const pick = (id: string) => { const x = styleOf(id); setStyle(id); setBpm(x.bpm); if (x.minor !== minor) { setKey(x.minor ? 9 : 0); setMinor(x.minor); setVerse(''); setChorus(''); } };
  const flip = (m: boolean) => { if (m === minor) return; setMinor(m); setKey(m ? 9 : 0); setVerse(''); setChorus(''); };
  const progs = (id: string, label: string, v: string, set: (x: string) => void) => <div><label htmlFor={id}>{label}</label><select id={id} value={v} onChange={e => set(e.target.value)}><option value="">Theo thể loại</option>{PROGS.filter(p => p.minor === minor).map(p => <option key={p.name} value={p.text}>{p.name}: {p.text.replaceAll('~', ' ')}</option>)}</select></div>;
  return (
    <section className="card stack">
      <CardHead title="Dựng beat mới" info="Chọn thể loại, tông và tốc độ, web dựng sẵn cả bài từ mở đầu tới kết. Sau đó bạn đổi hợp âm, nhạc cụ và từng nốt." />
      <div className={css.chips} role="group" aria-label="Thể loại">{STYLES.map(x => <button key={x.id} type="button" aria-pressed={x.id === style} onClick={() => pick(x.id)}>{x.name}</button>)}</div>
      <div className={css.create}>
        <div><label htmlFor="pn-tong">Tông</label><select id="pn-tong" value={key} onChange={e => setKey(+e.target.value)}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i}>{keyName(i, minor)}</option>)}</select></div>
        <div className="seg" role="group" aria-label="Trưởng hay thứ"><button type="button" aria-pressed={!minor} onClick={() => flip(false)}>Trưởng, sáng</button><button type="button" aria-pressed={minor} onClick={() => flip(true)}>Thứ, buồn</button></div>
        <Slider label="Tốc độ" value={bpm} set={setBpm} def={s.bpm} min={s.range[0]} max={s.range[1]} show={v => `${v} BPM`} />
      </div>
      <More label="Vòng hợp âm, độ dài"><div className="fields2">{progs('pn-loi', 'Lời', verse, setVerse)}{progs('pn-dk', 'Điệp khúc', chorus, setChorus)}</div><label className="check"><input type="checkbox" checked={short} onChange={e => setShort(e.target.checked)} /> Bản ngắn cho TikTok</label></More>
      <div><button type="button" className="btn-primary" onClick={() => st.create(buildSong({ name: `Beat ${s.name}`, style, bpm, key, minor, verse: verse || undefined, chorus: chorus || undefined, short }))}>Dựng beat</button></div>
    </section>
  );
}

function Mine() {
  const { st, list } = useBeat(); if (!list.length) return null;
  return (
    <section className="card stack">
      <h2>Bài của bạn</h2>
      <ul className={css.mine}>{list.map(s => (
        <li key={s.id}><button type="button" className="btn-outline" onClick={() => st.open(s)}><b>{s.name}</b><span className="muted">{styleName(s)} · {s.bpm} BPM · {shortKey(s)} · {clock(songSec(s))}</span></button>
          <button type="button" className={css.icon} aria-label={`Xóa ${s.name}`} onClick={() => { if (confirm(`Xóa "${s.name}"? Không lấy lại được.`)) st.remove(s.id); }}><IconTrash /></button></li>
      ))}</ul>
    </section>
  );
}

export default function StartView() {
  const { err } = useBeat();
  return <>{err && <p className="error" role="alert">{err}</p>}<Mine /><BlankCard /><HatCard /><Samples /><Create /><TakeList from="phoi-nhac" /></>;
}
