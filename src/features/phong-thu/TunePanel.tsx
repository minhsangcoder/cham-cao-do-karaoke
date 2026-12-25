// Bước Đóng tune: một thanh Độ mạnh, chọn tông, bảng nốt để sửa tay.
import More from '../../components/More';
import { NAMES } from '../../lib/audio';
import { keyName, scaleOf } from '../../lib/key';
import { shapeOf } from './dsp/tune.ts';
import NoteEditor from './NoteEditor';
import css from './PhongThu.module.css';
import type { Tune } from './settings.ts';
import Slider from '../../components/Slider';
import { useStudio } from './useStudio.ts';

const KEYS = [false, true].flatMap(minor => NAMES.map((_, tonic) => ({ tonic, minor })));

export default function TunePanel() {
  const { st, s, out, beat } = useStudio(), t = s.tune, set = (p: Partial<Tune>) => st.edit(x => ({ ...x, tune: { ...x.tune, ...p } }));
  const base = shapeOf(t.amount), tones = t.tonic < 0 ? out?.key.scale ?? [] : scaleOf(t.tonic, t.minor), cents = Math.round((out?.tuned.shift ?? 0) * 100);
  return (
    <>
      <div className={css.sliders}>
        <Slider label="Độ mạnh" value={t.amount} set={amount => set({ amount, flat: null, speed: null })} ends={['Tự nhiên', 'Auto-tune']} />
        <div><label htmlFor="pt-tong">Tông</label>
          <select id="pt-tong" value={t.tonic < 0 ? '' : `${t.tonic},${t.minor}`} onChange={e => { const [a, b] = e.target.value.split(','); set(a ? { tonic: +a, minor: b === 'true', off: [] } : { tonic: -1, off: [] }); }}>
            <option value="">Tự dò{out ? `: ${out.key.name}` : ''}</option>{KEYS.map(k => <option key={`${k.tonic}${k.minor}`} value={`${k.tonic},${k.minor}`}>{keyName(k.tonic, k.minor)}</option>)}
          </select></div>
      </div>
      {out && t.on && <p className="small muted">Lệch trung bình <b>{out.tuned.before} → {out.tuned.after} cent</b>{Math.abs(cents) >= 15 && `. Cả bài hát ${cents > 0 ? 'thấp' : 'cao'} hơn ${beat ? 'nhạc' : 'đàn chuẩn'} ${Math.abs(cents)} cent, đã ${cents > 0 ? 'nâng lên' : 'hạ xuống'} cho khớp`}.</p>}
      <NoteEditor />
      <More>
        <div className={css.sliders}>
          <Slider label="Làm phẳng nốt" value={t.flat ?? base.flat * 100} def={base.flat * 100} set={flat => set({ flat })} />
          <Slider label="Tốc độ kéo" value={t.speed ?? base.speed} def={base.speed} max={150} show={v => `${Math.round(v)} ms`} set={speed => set({ speed })} />
        </div>
        <div><p className={css.lab}>Nốt được dùng</p><div className={css.tones}>{NAMES.map((n, i) => tones.includes(i) && <button key={n} type="button" aria-pressed={!t.off.includes(i)} onClick={() => set({ off: t.off.includes(i) ? t.off.filter(x => x !== i) : [...t.off, i] })}>{n}</button>)}</div></div>
      </More>
    </>
  );
}
