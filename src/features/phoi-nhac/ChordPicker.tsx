// Chọn hợp âm cho một ô: hàng đầu là các hợp âm có sẵn trong tông, dưới là chọn tự do. Bấm là nghe ngay.
import { useState } from 'react';
import { playSeq } from '../../lib/audio';
import { chordLine } from './arrange';
import { bassOf, chordName, inKey, mod, namesIn, QUALITY, roman, voicing } from './chords';
import css from './PhoiNhac.module.css';
import { editPart, type Chord, type Part, type Song } from './song';
import { useBeat } from './store';

export default function ChordPicker({ song, part, cell, go }: { song: Song; part: Part; cell: number; go: (i: number | null) => void }) {
  const { st } = useBeat(), c = chordLine(part, song.minor)[cell], NOTES = namesIn(song.key, song.minor), [free, setFree] = useState(false), bar = Math.floor(cell / 2), split = part.chords[bar * 2 + 1] != null;
  const put = (n: Chord, key = '') => { st.edit(s => editPart(s, part.id, p => ({ ...p, chords: p.chords.with(cell, n) })), key); if (!st.player.playing) playSeq([[36 + bassOf(n, song.key), ...voicing(n, song.key)]]); };
  const half = () => { st.edit(s => editPart(s, part.id, p => ({ ...p, chords: p.chords.with(bar * 2 + 1, split ? null : chordLine(p, s.minor)[bar * 2]) }))); go(split ? bar * 2 : bar * 2 + 1); };
  const same = (a: Chord) => a.r === c.r && a.q === c.q && c.b == null;
  return (
    <div className={`${css.picker} stack`}>
      <div className={css.inKey}>{inKey(song.minor).map(x => <button key={x.r + x.q} type="button" aria-pressed={same(x)} onClick={() => put(x)}><b>{chordName(x, song.key, song.minor)}</b><small>{roman(x, song.minor)}</small></button>)}</div>
      <div className="row">
        <button type="button" className="btn-outline" aria-expanded={free} onClick={() => setFree(!free)}>Hợp âm khác</button>
        <button type="button" className="btn-outline" onClick={half}>{split ? 'Gộp lại một hợp âm' : 'Chia đôi ô nhịp'}</button>
        <button type="button" className="btn-outline" onClick={() => go(cell + (split && cell % 2 === 0 ? 1 : cell % 2 ? 1 : 2) < part.bars * 2 ? cell + (split && cell % 2 === 0 ? 1 : cell % 2 ? 1 : 2) : null)}>Ô tiếp</button>
      </div>
      {free && <div className={css.free}>
        <div><label htmlFor="pn-goc">Nốt gốc</label><select id="pn-goc" value={mod(c.r + song.key)} onChange={e => put({ ...c, r: mod(+e.target.value - song.key) })}>{NOTES.map((n, i) => <option key={n} value={i}>{n}</option>)}</select></div>
        <div><label htmlFor="pn-loai">Loại</label><select id="pn-loai" value={c.q} onChange={e => put({ ...c, q: e.target.value })}>{Object.entries(QUALITY).map(([q, x]) => <option key={q} value={q}>{x.name}{q ? ` (${q})` : ''}</option>)}</select></div>
        <div><label htmlFor="pn-tram">Nốt trầm</label><select id="pn-tram" value={c.b == null ? '' : mod(c.b + song.key)} onChange={e => { const n = { ...c }; if (e.target.value === '') delete n.b; else n.b = mod(+e.target.value - song.key); put(n); }}><option value="">Như gốc</option>{NOTES.map((n, i) => <option key={n} value={i}>{n}</option>)}</select></div>
      </div>}
    </div>
  );
}
