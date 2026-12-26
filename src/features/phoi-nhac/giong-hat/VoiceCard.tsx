// Thẻ "Bản hát của bạn" khi beat dựng từ bản hát: nghe giọng cùng beat, đổi thể loại, và sửa chỗ web đoán sai (nhịp, phách đầu, tông).
import CardHead from '../../../components/CardHead';
import Slider from '../../../components/Slider';
import { STYLES } from '../../../content/phoi-nhac/the-loai';
import { mod } from '../chords';
import { keyName } from '../names';
import type { Song } from '../song';
import { useBeat } from '../store';
import { redo, type Fix } from './derive.ts';
import css from './Hat.module.css';
import { useSinger } from './singer.ts';

function Card({ song }: { song: Song }) {
  const { st } = useBeat(), g = song.sing!, state = useSinger(song), make = (c: { style?: string; fix?: Partial<Fix> }) => st.edit(s => redo(s, c));
  const mix = (c: { vol?: number; mute?: boolean }) => st.edit(s => ({ ...s, sing: { ...s.sing!, ...c } }), 'giong'), beat = (d: number) => make({ fix: { shift: (g.shift + d + 4) % 4 } });
  const tempos = [...new Set(g.tempos.map(Math.round))].sort((a, b) => a - b), now = g.tempos.reduce((a, b) => (Math.abs(b - g.tempo) < Math.abs(a - g.tempo) ? b : a));
  return (
    <section className="card stack">
      <CardHead title="Bản hát của bạn" info="Web kéo giọng cho khớp beat nên nghe được cả hai cùng lúc. Beat nhanh hay chậm gấp đôi thì chọn số khác ở Tốc độ nghe được. Trống và hợp âm vào lệch câu hát thì dời Phách đầu. Hợp âm nghe chỏi thì đổi Tông. Đổi các ô này là dựng lại cả beat, phần sửa tay sẽ mất, bấm mũi tên hoàn tác để lấy lại.">
        <label className="check"><input type="checkbox" checked={!g.mute} onChange={e => mix({ mute: !e.target.checked })} />Nghe giọng</label>
      </CardHead>
      {state === 'mat' && <p className="small muted">Bản hát không còn trên máy này nên chỉ nghe được beat.</p>}
      <div className={css.fix}>
        <div><label htmlFor="gh-loai">Thể loại</label><select id="gh-loai" value={song.style} onChange={e => make({ style: e.target.value })}>{STYLES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <div><label htmlFor="gh-tong">Tông</label><select id="gh-tong" value={`${g.major}${song.minor ? 'm' : ''}`} onChange={e => { const minor = e.target.value.endsWith('m'); make({ fix: { major: parseInt(e.target.value), minor } }); }}>{Array.from({ length: 24 }, (_, i) => { const minor = i % 2 === 1, major = mod(g.major + [0, 7, 5, 2, 10, 9, 3, 4, 8, 11, 1, 6][i >> 1]); return <option key={i} value={`${major}${minor ? 'm' : ''}`}>{keyName(mod(major + (minor ? 9 : 0)), minor)}</option>; })}</select></div>
        <div><span className={css.lab}>Tốc độ nghe được</span><div className="seg" role="group" aria-label="Tốc độ nghe được">{tempos.map(b => { const v = g.tempos.find(x => Math.round(x) === b)!; return <button key={b} type="button" aria-pressed={v === now} onClick={() => { if (v !== now) make({ fix: { bpm: v, shift: g.fix.click || g.fix.song ? 0 : undefined } }); }}>{b}</button>; })}</div></div>
        <div><span className={css.lab}>Phách đầu</span><div className={css.pair}><button type="button" onClick={() => beat(-1)}>Sớm hơn</button><button type="button" onClick={() => beat(1)}>Trễ hơn</button></div></div>
        <Slider label="Giọng to nhỏ" value={g.vol} set={vol => mix({ vol })} def={70} />
      </div>
    </section>
  );
}

export default function VoiceCard() { const { song } = useBeat(); return song?.sing ? <Card key={song.id} song={song} /> : null; }
