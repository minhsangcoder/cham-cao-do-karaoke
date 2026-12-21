// Hai thẻ cài đặt dưới khung luyện thanh: chọn mẫu, giọng, nốt bắt đầu, tốc độ và cách chấm.
import { RANGES, SYLLABLES, VOCALISES } from '../../content/vocalises';
import { noteName, solName } from '../../lib/audio';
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
    <div className="grid2">
      <div className="card stack">
        <div><label htmlFor="vv">Mẫu luyện thanh</label>
          <select id="vv" value={cfg.vid} disabled={disabled} onChange={e => set({ vid: e.target.value })}>{VOCALISES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
          <p className="hint">{cfg.v.desc}</p></div>
        <div><label htmlFor="vsyl">Âm để hát</label>
          <select id="vsyl" value={cfg.sylId} disabled={disabled} onChange={e => set({ syl: e.target.value })}>{SYLLABLES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></div>
        <div><label htmlFor="vr">Giọng</label>
          <select id="vr" value={range} disabled={disabled} onChange={e => setRange(e.target.value)}>{RANGES.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}</select></div>
        <div className={css.pair}>
          <div><label htmlFor="vroot">Nốt bắt đầu</label>
            <select id="vroot" value={cfg.root} disabled={disabled} onChange={e => set({ root: +e.target.value })}>
              {Array.from({ length: Math.max(1, hi - lo - 6) }, (_, i) => lo + i).map(m => <option key={m} value={m}>{noteName(m)} ({solName(m)})</option>)}</select></div>
          <div><label htmlFor="vreps">Số lượt</label>
            <select id="vreps" value={cfg.reps} disabled={disabled} onChange={e => set({ reps: +e.target.value })}>{[1, 3, 5, 7, 9].map(n => <option key={n} value={n}>{n}{n > maxR ? ` (tối đa ${maxR})` : ''}</option>)}</select></div>
        </div>
        <div><label htmlFor="vsp">Tốc độ</label>
          <select id="vsp" value={cfg.speed} disabled={disabled} onChange={e => set({ speed: +e.target.value })}>{[0.75, 1, 1.25].map(x => <option key={x} value={x}>{x === 1 ? 'Bình thường' : x < 1 ? 'Chậm (0,75)' : 'Nhanh (1,25)'}</option>)}</select></div>
      </div>
      <div className="card stack">
        {check('accompany', 'Đàn hát cùng (tắt để chỉ nghe nốt mồi)')}
        {check('adapt', 'Tự điều chỉnh: trượt nốt cao liên tiếp thì đi xuống, trượt nốt trầm liên tiếp thì đi lên')}
        {cfg.adapt ? (
          <div><label htmlFor="vstreak">Số nốt trượt liên tiếp để đổi hướng</label>
            <select id="vstreak" value={cfg.streak} disabled={disabled} onChange={e => set({ streak: +e.target.value })}>{[2, 3, 4].map(n => <option key={n} value={n}>{n} nốt</option>)}</select>
            <p className="hint">Bắt đầu đi lên. Dừng khi đã đổi hướng 3 lần hoặc hết số lượt.</p></div>
        ) : check('descend', 'Lên xong thì đi xuống lại')}
        {check('anyOct', 'Chấp nhận khác quãng tám')}
        <TolSelect id="vtol" value={cfg.tol} disabled={disabled} onChange={tol => set({ tol })} />
        <p className="small muted">Mỗi nốt tính đạt khi ít nhất một nửa thời gian bạn hát nằm trong khoảng cho phép (bỏ qua đoạn đầu nốt để bạn kịp vào).</p>
      </div>
    </div>
  );
}
