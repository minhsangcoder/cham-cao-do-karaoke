// Thẻ cài đặt luyện thanh: mẫu, giọng, âm, tốc độ hiện sẵn; nốt bắt đầu, số lượt và cách chấm nằm trong Tùy chọn thêm.
import { RANGES, SYLLABLES, VOCALISES } from '../../content/vocalises';
import { noteName, solName } from '../../lib/audio';
import More from '../../components/More';
import TolSelect from '../../components/TolSelect';
import type { VocalConfig, VocalSettings } from './settings';
import css from './LuyenThanh.module.css';

interface Props {
  cfg: VocalConfig; range: string; disabled: boolean;
  set: (patch: Partial<VocalSettings>) => void; setRange: (v: string) => void;
}

export default function SettingsPanel({ cfg, range, disabled, set, setRange }: Props) {
  const { lo, hi, maxR } = cfg;
  const check = (key: 'accompany' | 'adapt' | 'descend' | 'anyOct', label: string) => (
    <label className="check"><input type="checkbox" checked={cfg[key]} disabled={disabled} onChange={e => set({ [key]: e.target.checked })} />{label}</label>
  );
  return (
    <div className="card stack">
      <div className={css.main}>
        <div><label htmlFor="vv">Mẫu luyện</label>
          <select id="vv" value={cfg.vid} disabled={disabled} onChange={e => set({ vid: e.target.value })}>{VOCALISES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
        <div><label htmlFor="vr">Giọng</label>
          <select id="vr" value={range} disabled={disabled} onChange={e => setRange(e.target.value)}>{RANGES.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}</select></div>
        <div><label htmlFor="vsyl">Âm để hát</label>
          <select id="vsyl" value={cfg.sylId} disabled={disabled} onChange={e => set({ syl: e.target.value })}>{SYLLABLES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></div>
        <div><label htmlFor="vsp">Tốc độ</label>
          <select id="vsp" value={cfg.speed} disabled={disabled} onChange={e => set({ speed: +e.target.value })}>{[0.75, 1, 1.25].map(x => <option key={x} value={x}>{x === 1 ? 'Bình thường' : x < 1 ? 'Chậm (0,75)' : 'Nhanh (1,25)'}</option>)}</select></div>
      </div>
      <More>
        <div className={css.main}>
          <div><label htmlFor="vroot">Nốt bắt đầu</label>
            <select id="vroot" value={cfg.root} disabled={disabled} onChange={e => set({ root: +e.target.value })}>
              {Array.from({ length: Math.max(1, hi - lo - 6) }, (_, i) => lo + i).map(m => <option key={m} value={m}>{noteName(m)} ({solName(m)})</option>)}</select></div>
          <div><label htmlFor="vreps">Số lượt</label>
            <select id="vreps" value={cfg.reps} disabled={disabled} onChange={e => set({ reps: +e.target.value })}>{[1, 3, 5, 7, 9].map(n => <option key={n} value={n}>{n}{n > maxR ? ` (tối đa ${maxR})` : ''}</option>)}</select></div>
          <TolSelect id="vtol" value={cfg.tol} disabled={disabled} onChange={tol => set({ tol })} />
          {cfg.adapt && <div><label htmlFor="vstreak">Đổi hướng sau khi trượt</label>
            <select id="vstreak" value={cfg.streak} disabled={disabled} onChange={e => set({ streak: +e.target.value })}>{[2, 3, 4].map(n => <option key={n} value={n}>{n} nốt liên tiếp</option>)}</select></div>}
        </div>
        <div className={css.checks}>
          {check('accompany', 'Đàn hát cùng')}
          {check('adapt', 'Tự điều chỉnh theo giọng')}
          {!cfg.adapt && check('descend', 'Lên xong thì đi xuống')}
          {check('anyOct', 'Chấp nhận khác quãng tám')}
        </div>
      </More>
    </div>
  );
}
