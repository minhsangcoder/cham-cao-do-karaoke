// Thẻ của đoạn đang chọn: loại đoạn, số ô nhịp, mức căng, dời, lặp, tách, xóa, và hàng hợp âm.
import { useState } from 'react';
import CardHead from '../../components/CardHead';
import { IconChevron, IconTrash } from '../../components/Icons';
import More from '../../components/More';
import { PROGS } from '../../content/phoi-nhac/the-loai';
import { chordLine } from './arrange';
import { readProg } from './build';
import ChordPicker from './ChordPicker';
import { chordName, roman } from './chords';
import { LEVELS } from './names';
import css from './PhoiNhac.module.css';
import { dropPart, editPart, movePart, PART_NAME, repeatPart, setBars, splitPart, type PartKind } from './song';
import { useBeat } from './store';

export default function PartCard() {
  const { st, song, at } = useBeat(), [cell, setCell] = useState<number | null>(null), p = st.part; if (!song || !p) return null;
  const used = song.order.filter(id => id === p.id).length, line = chordLine(p, song.minor), edit = (c: Partial<typeof p>, key = '') => st.edit(s => editPart(s, p.id, x => ({ ...x, ...c })), key), open = cell != null && cell < p.bars * 2 ? cell : null;
  const auto = !song.hand || song.tracks.some(t => p.tr[t.id]?.on && !p.tr[t.id].notes); // mức căng chỉ đổi được nhạc cụ chơi theo mẫu
  return (
    <section className="card stack" id="pn-doan">
      <CardHead title={PART_NAME[p.kind]} info={`Bài gồm nhiều đoạn, bấm một đoạn ở thanh trên để sửa. Đoạn dùng lại nhiều lần thì sửa một chỗ là đổi hết; muốn sửa riêng lần này thì bấm Tách riêng. ${song.hand ? 'Hợp âm là bản đồ: hàng cam nhạt trong bảng nốt đi theo nó, nốt bạn đã đặt thì giữ nguyên.' : 'Hợp âm quyết định bass, đàn và giai điệu chơi nốt gì.'}`}>
        <button type="button" className={css.icon} disabled={at === 0} aria-label="Dời đoạn lên trước" onClick={() => { st.edit(s => movePart(s, at, -1)); st.pick(at - 1); }}><span className={css.left}><IconChevron /></span></button>
        <button type="button" className={css.icon} disabled={at === song.order.length - 1} aria-label="Dời đoạn ra sau" onClick={() => { st.edit(s => movePart(s, at, 1)); st.pick(at + 1); }}><span className={css.right}><IconChevron /></span></button>
        <button type="button" className={css.icon} disabled={song.order.length < 2} aria-label="Xóa đoạn này khỏi bài" onClick={() => st.edit(s => dropPart(s, at))}><IconTrash /></button>
      </CardHead>
      <div className={css.partRow}>
        <select aria-label="Loại đoạn" value={p.kind} onChange={e => edit({ kind: e.target.value as PartKind })}>{Object.entries(PART_NAME).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <div className={css.step} role="group" aria-label="Số ô nhịp"><button type="button" aria-label="Bớt ô nhịp" disabled={p.bars <= 1} onClick={() => st.edit(s => setBars(s, p.id, p.bars > 4 ? p.bars - 4 : p.bars - 1))}>−</button><span><b>{p.bars}</b> ô nhịp</span><button type="button" aria-label="Thêm ô nhịp" disabled={p.bars >= 16} onClick={() => st.edit(s => setBars(s, p.id, p.bars >= 4 ? p.bars + 4 : p.bars + 1))}>+</button></div>
        {auto && <div className="seg" role="group" aria-label="Mức căng">{LEVELS.map(([v, l]) => <button key={v} type="button" aria-pressed={p.lv === v} onClick={() => edit({ lv: v })}>{l}</button>)}</div>}
        <button type="button" className="btn-outline" onClick={() => { st.edit(s => repeatPart(s, at, false)); st.pick(at + 1); }}>Lặp thêm</button>
        {used > 1 && <button type="button" className="btn-outline" onClick={() => st.edit(s => splitPart(s, at))}>Tách riêng</button>}
      </div>
      <div className={css.chords} role="group" aria-label="Hợp âm từng ô nhịp">
        {Array.from({ length: p.bars }, (_, b) => { const two = p.chords[b * 2 + 1] != null; return (
          <div key={b} className={css.chordBar}>{[0, ...(two ? [1] : [])].map(h => { const i = b * 2 + h, c = line[i]; return <button key={h} type="button" aria-pressed={open === i} aria-label={`Ô nhịp ${b + 1}: ${chordName(c, song.key, song.minor)}`} onClick={() => setCell(open === i ? null : i)}><b>{chordName(c, song.key, song.minor)}</b><small>{roman(c, song.minor)}</small></button>; })}</div>
        ); })}
      </div>
      {open != null && <ChordPicker key={p.id + open} song={song} part={p} cell={open} go={setCell} />}
      <More label="Đổi cả vòng hợp âm"><select aria-label="Vòng hợp âm có sẵn" value="" onChange={e => { edit({ chords: readProg(e.target.value, song.minor, p.bars) }); setCell(null); }}><option value="">Chọn vòng có sẵn</option>{PROGS.filter(x => x.minor === song.minor).map(x => <option key={x.name} value={x.text}>{x.name}: {readProg(x.text, song.minor).filter(Boolean).map(c => chordName(c!, song.key, song.minor)).join(' ')}</option>)}</select></More>
    </section>
  );
}
