// Kho nhạc cụ của chế độ Dân chuyên: lọc theo nhóm, gõ tên để tìm, bấm là đổi và nghe thử ngay.
import { useState } from 'react';
import Sheet from '../../components/Sheet';
import { INSTRUMENTS } from '../../content/phoi-nhac/nhac-cu';
import { STOCK_GROUP } from '../../content/phoi-nhac/nhac-cu-chuyen';
import css from './PhoiNhac.module.css';
import { editTrack, type Track } from './song';
import { useBeat } from './store';

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

export default function InstrumentPicker({ t, open, onClose }: { t: Track; open: boolean; onClose: () => void }) {
  const { st, loading, err } = useBeat(), [group, setGroup] = useState(''), [find, setFind] = useState('');
  const all = INSTRUMENTS.filter(i => i.kinds.includes(t.kind)).map(i => ({ ...i, group: STOCK_GROUP[i.id] ?? i.group })), groups = [...new Set(all.map(i => i.group))], q = plain(find.trim());
  const list = all.filter(i => (q ? plain(i.name).includes(q) : !group || i.group === group));
  const pick = (id: string) => { if (id !== t.inst) st.edit(s => editTrack(s, t.id, { inst: id }), 'tieng' + t.id); void st.hear(t.id); };
  return (
    <Sheet open={open} onClose={onClose} title="Kho nhạc cụ">
      <div className="stack">
        <input type="text" placeholder="Tìm nhạc cụ" aria-label="Tìm nhạc cụ" value={find} onChange={e => setFind(e.target.value)} />
        {!q && groups.length > 1 && <div className={css.chips} role="group" aria-label="Nhóm nhạc cụ"><button type="button" aria-pressed={!group} onClick={() => setGroup('')}>Tất cả</button>{groups.map(g => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}</div>}
        {err && <p className="error" role="alert">{err}</p>}
        {list.length ? groups.filter(g => list.some(i => i.group === g)).map(g => (
          <section key={g} className={css.stock}>
            <h3>{g}</h3>
            <div>{list.filter(i => i.group === g).map(i => <button key={i.id} type="button" aria-pressed={i.id === t.inst} data-wait={i.id === t.inst && loading != null} onClick={() => pick(i.id)}>{i.name}</button>)}</div>
          </section>
        )) : <p className="muted">Không có nhạc cụ nào tên như vậy.</p>}
      </div>
    </Sheet>
  );
}
