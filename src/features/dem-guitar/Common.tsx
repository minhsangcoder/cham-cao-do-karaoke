// Phần dùng chung của hai chế độ: độ to và độ khắt khe trong Tùy chọn thêm, sơ đồ các thế bấm, bảng lịch sử.
import CardHead from '../../components/CardHead';
import Slider from '../../components/Slider';
import { KEYS, useStoredList } from '../../lib/storage';
import ChordDiagram from '../nhac-cu/ChordDiagram';
import { PREFS, type Log, type Prefs } from './prefs';
import { shapeOf } from './shapes';
import css from './DemGuitar.module.css';

export function SoundPrefs({ p, set, music }: { p: Prefs; set: (x: Partial<Prefs>) => void; music?: boolean }) {
  return (
    <div className={css.fields}>
      <div><label htmlFor="g-tol">Độ khắt khe</label>
        <select id="g-tol" value={p.tol} onChange={e => set({ tol: +e.target.value })}><option value={90}>Dễ (±90 ms)</option><option value={60}>Vừa (±60 ms)</option><option value={40}>Khó (±40 ms)</option></select></div>
      <Slider label="Tiếng gõ nhịp" value={p.click} set={v => set({ click: v })} def={PREFS.click} />
      {music && <Slider label="Tiếng nhạc" value={p.music} set={v => set({ music: v })} def={PREFS.music} />}
    </div>
  );
}

export function Shapes({ names, capo = 0 }: { names: string[]; capo?: number }) {
  const list = [...new Set(names)].flatMap(n => shapeOf(n) ?? []);
  if (!list.length) return null;
  return (
    <section className="card stack">
      <CardHead title={capo ? `Thế bấm, capo ngăn ${capo}` : 'Thế bấm'} info={'Chấm là chỗ đặt ngón, số là ngón nào: 1 trỏ, 2 giữa, 3 áp út, 4 út. Dấu × là dây không gảy.' + (capo ? ' Coi chỗ kẹp capo là đầu cần đàn rồi bấm như hình.' : '')} />
      <div className={css.shapes}>{list.map(c => <ChordDiagram key={c.name} chord={c} />)}</div>
    </section>
  );
}

export function History() {
  const [list] = useStoredList<Log>(KEYS.strum);
  if (!list.length) return null;
  return (
    <section className="card stack">
      <h2>Các lượt đã tập</h2>
      <div className="scroll"><table className="rtable">
        <thead><tr><th>Bài tập</th><th>Ngày</th><th>Tốc độ</th><th>Đúng nhịp</th><th>Hợp âm rõ</th></tr></thead>
        <tbody>{list.slice(0, 10).map((h, i) => <tr key={i}><td data-l="Bài tập">{h.name}</td><td data-l="Ngày">{h.date}</td><td data-l="Tốc độ">{h.bpm} BPM</td><td data-l="Đúng nhịp" className={h.percent < 50 ? 'bad' : ''}>{h.percent}%</td><td data-l="Hợp âm rõ">{h.chord == null ? '–' : h.chord + '%'}</td></tr>)}</tbody>
      </table></div>
    </section>
  );
}
