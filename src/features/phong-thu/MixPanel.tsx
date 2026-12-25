// Bước Mix: âm lượng giọng và nhạc, vang, nhại, đều giọng, sáng; khớp nhịp nằm ở cuối thẻ.
import More from '../../components/More';
import { KEYS, loadList } from '../../lib/storage';
import css from './PhongThu.module.css';
import type { Mix, Room } from './settings.ts';
import Slider from '../../components/Slider';
import { baseOf } from './styles.ts';
import SyncRow from './SyncRow';
import { useStudio } from './useStudio.ts';

const ROOMS: [Room, string][] = [['phong', 'Phòng nhỏ'], ['tam', 'Sáng'], ['sanh', 'Hội trường']], BEATS: [number, string][] = [[0.25, '1/4'], [0.5, '1/2'], [0.75, '3/4'], [1, '1']];
const db = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1).replace('.', ',')} dB`;

export default function MixPanel() {
  const { st, s, beat } = useStudio(), m = s.mix, d = baseOf(s, loadList(KEYS.studio)).mix, set = (p: Partial<Mix>) => st.edit(x => ({ ...x, mix: { ...x.mix, ...p } }));
  const bar = (label: string, k: 'reverb' | 'echo' | 'comp' | 'bright' | 'warm' | 'deess' | 'double' | 'duck' | 'drive', two = false) => <Slider label={label} value={m[k]} def={d[k]} min={two ? -100 : 0} set={v => set({ [k]: v })} />;
  return (
    <>
      <div className={css.sliders}>
        <Slider label="Giọng" value={m.voice} def={0} min={-12} max={12} step={0.5} show={db} set={voice => set({ voice })} />
        {beat && <Slider label="Nhạc" value={m.beat} def={0} min={-24} max={12} step={0.5} show={db} set={v => set({ beat: v })} />}
        {bar('Vang', 'reverb')}{bar('Nhại', 'echo')}{bar('Đều giọng', 'comp')}{bar('Sáng', 'bright', true)}
      </div>
      {beat && <SyncRow />}
      <More>
        <div className={css.sliders}>{bar('Ấm', 'warm', true)}{bar('Bớt chói "s", "x"', 'deess')}{bar('Hát đôi', 'double')}{bar('Làm dày', 'drive')}{beat && bar('Nhạc nhường giọng', 'duck')}</div>
        <div className={css.sliders}>
          <div><p className={css.lab}>Kiểu vang</p><div className="seg" role="group" aria-label="Kiểu vang">{ROOMS.map(([id, l]) => <button key={id} type="button" aria-pressed={m.room === id} onClick={() => set({ room: id })}>{l}</button>)}</div></div>
          <div><p className={css.lab}>Nhại theo phách</p><div className={`seg ${css.beats}`} role="group" aria-label="Nhại theo phách">{BEATS.map(([v, l]) => <button key={v} type="button" aria-pressed={m.beats === v} onClick={() => set({ beats: v })}>{l}</button>)}</div></div>
        </div>
        <div className="row">
          <label className="check"><input type="checkbox" checked={m.auto} onChange={e => set({ auto: e.target.checked })} />Tự cân màu giọng</label>
          <label className="check"><input type="checkbox" checked={m.radio} onChange={e => set({ radio: e.target.checked })} />Tiếng radio</label>
        </div>
      </More>
    </>
  );
}
