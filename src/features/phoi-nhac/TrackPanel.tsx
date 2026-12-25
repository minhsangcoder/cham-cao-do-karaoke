// Bảng sửa một nhạc cụ: đổi tiếng, đổi kiểu chơi, đổi biến thể, sửa từng nốt, và các nút mix (ToneSliders).
import { useState } from 'react';
import { IconChevron } from '../../components/Icons';
import { INSTRUMENTS, instOf } from '../../content/phoi-nhac/nhac-cu';
import { PLAYS } from '../../content/phoi-nhac/kieu';
import InstrumentPicker from './InstrumentPicker';
import NoteBoard from './NoteBoard';
import PlayPad from './PlayPad';
import css from './PhoiNhac.module.css';
import { editLane, editTrack, type Part, type Song, type Track } from './song';
import { useBeat } from './store';
import ToneSliders from './ToneSliders';

export default function TrackPanel({ song, part, t }: { song: Song; part: Part; t: Track }) {
  const { st, pro } = useBeat(), [stock, setStock] = useState(false), [pad, setPad] = useState(false), lane = part.tr[t.id] ?? { on: false, seed: 0 }, list = INSTRUMENTS.filter(i => i.kinds.includes(t.kind) && (!i.pro || i.id === t.inst)), groups = [...new Set(list.map(i => i.group))], play = lane.play ?? t.play;
  const ask = () => !lane.notes?.length || confirm('Các nốt bạn sửa tay trong đoạn này sẽ mất. Tiếp tục?');
  const remake = (c: Partial<typeof lane>) => { if (ask()) st.edit(s => editLane(s, part.id, t.id, { on: true, notes: undefined, ...c })); };
  return (
    <div className={`${css.panel} stack`}>
      <div className="fields2">
        <div><label htmlFor="pn-tieng">Nhạc cụ</label>{pro ? <><button type="button" id="pn-tieng" className={`btn-outline ${css.pickInst}`} onClick={() => setStock(true)}>{instOf(t.inst).name}<IconChevron /></button><InstrumentPicker t={t} open={stock} onClose={() => setStock(false)} /></> : <select id="pn-tieng" value={t.inst} onChange={e => st.edit(s => editTrack(s, t.id, { inst: e.target.value }))}>{groups.map(g => <optgroup key={g} label={g}>{list.filter(i => i.group === g).map(i => <option key={i.id} value={i.id}>{i.name}</option>)}</optgroup>)}</select>}</div>
        <div><label htmlFor="pn-kieu">Kiểu chơi</label><select id="pn-kieu" value={lane.notes ? '' : play} onChange={e => remake({ play: e.target.value })}>{lane.notes && <option value="">Nốt tự đặt</option>}{PLAYS[t.kind].filter(p => p.spb === song.spb).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
      </div>
      <div className="row">
        <button type="button" aria-pressed={pad} className={pad ? 'btn-primary' : undefined} onClick={() => setPad(!pad)}>Chơi tay</button>
        {!(song.hand && lane.notes) && <button type="button" onClick={() => remake({ seed: lane.seed + 1 })}>Biến thể khác</button>}
        {!(song.hand && lane.notes) && (lane.notes || lane.seed > 0) && <button type="button" className="btn-outline" onClick={() => remake({ seed: 0 })}>Về mẫu gốc</button>}
        <button type="button" className="btn-outline" onClick={() => { if (ask()) st.edit(s => editLane(s, part.id, t.id, { on: true, notes: [] })); }}>Xóa hết nốt</button>
        <button type="button" className="btn-outline" onClick={() => st.edit(s => ({ ...s, parts: s.parts.map(p => p.kind === part.kind ? { ...p, tr: { ...p.tr, [t.id]: { ...lane, notes: lane.notes?.filter(n => n[0] < p.bars * s.spb) } } } : p) }))}>Chép sang đoạn cùng loại</button>
      </div>
      {pad && <PlayPad song={song} t={t} />}
      <NoteBoard song={song} part={part} t={t} />
      <ToneSliders song={song} t={t} />
    </div>
  );
}
