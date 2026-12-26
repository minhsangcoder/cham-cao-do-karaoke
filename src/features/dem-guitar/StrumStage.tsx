// Chỗ tập: dải nhát quạt chạy qua vạch trắng, nút Nghe mẫu, Bắt đầu và kết quả từng nhát hiện ngay lúc quạt.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconPlay } from '../../components/Icons';
import Legend from '../../components/Legend';
import { RecordToggle } from '../../components/Recorder';
import { useResizeDraw } from '../../lib/canvas';
import { burst } from '../../lib/fx';
import { drawLane } from './draw';
import type { Job } from './job';
import type { StrumResult } from './result';
import { useStrum, type Opts, type Start } from './useStrum';
import css from './DemGuitar.module.css';

interface Props {
  title: string; sub: string; preview: Job; make: () => Promise<Start>; opts: Opts; res: StrumResult | null;
  onResult: (r: StrumResult | null) => void; onBar?: (bar: number) => void; onBusy: (busy: boolean) => void; headphones?: boolean; children?: ReactNode;
}
/** Giây các nhát người chơi đã quạt, kể cả nhát thừa. */
const played = (r: StrumResult) => [...r.hits.flatMap((h, i) => (h.d == null ? [] : [r.job.strokes[i].t + h.d])), ...r.extra];
const SAY = { ok: 'Đúng nhịp', early: 'Sớm', late: 'Chậm', miss: 'Thiếu một nhát' };

export default function StrumStage({ title, sub, preview, make, opts, res, onResult, onBar, onBusy, headphones, children }: Props) {
  const cv = useRef<HTMLCanvasElement>(null), say = useRef<HTMLParagraphElement>(null);
  const s = useStrum(cv, r => { onResult(r); if (r.percent >= 80) setTimeout(() => burst(say.current, 14), 60); });
  const [off, setOff] = useState(0); // xem lại kết quả từ giây nào
  const busy = s.phase !== 'idle';
  useEffect(() => { onBar?.(s.bar); }, [s.bar, onBar]);
  useEffect(() => { onBusy(busy); }, [busy, onBusy]);
  useResizeDraw(cv, c => { if (!busy) drawLane(c, res?.job ?? preview, null, res?.hits.map(h => h.mark), res ? played(res) : [], res ? off : 0); }, [busy, res, preview, off]);
  const go = (demo: boolean) => { onResult(null); setOff(0); void s.start(make, opts, demo); };
  return (
    <section className="card stack">
      <div className="row between">
        <div><h2>{title}</h2><p className="small muted">{sub}</p></div>
        <div className="row">
          <RecordToggle from="dem-guitar" />
          <button type="button" className="btn-play" aria-label="Nghe mẫu" disabled={busy} onClick={() => go(true)}><IconPlay /></button>
          {busy ? <button type="button" className="btn-outline" onClick={s.stop}>Dừng</button> : <button type="button" className="btn-primary" onClick={() => go(false)}>Bắt đầu</button>}
        </div>
      </div>
      {children}
      <canvas ref={cv} className={`chart ${css.lane}`} aria-label="Các nhát cần quạt và kết quả" />
      {res && !busy && <input type="range" className={css.scrub} aria-label="Kéo để xem lại từng nhát" min={0} max={Math.max(1, res.job.end - 3)} step={0.05} value={off} onChange={e => setOff(+e.target.value)} />}
      <Legend items={[['you', 'Đúng'], ['alt', 'Sớm'], ['bad', 'Chậm'], ['off', 'Thiếu'], ['lineAlt', 'Bạn quạt']]} />
      <p ref={say} key={res && !busy ? 'xong' : 'tap'} className={'msg' + (res && !busy && res.percent >= 60 ? ' good' : '')} aria-live="polite">
        {s.phase === 'opening' ? 'Đang chuẩn bị…' : s.phase === 'demo' ? 'Nghe mẫu' : s.phase === 'play' ? (s.last ? SAY[s.last] : 'Nghe đếm rồi vào') : res ? `Đúng ${res.percent}%` : headphones ? 'Nhớ đeo tai nghe' : 'Để máy gần thùng đàn'}
      </p>
      {s.err && <p className="error">{s.err}</p>}
    </section>
  );
}
