// Phần hát của Song ca: trình phát bản ca sĩ, nút bắt đầu / hết bài, hai bảng nốt, rồi kết quả và nhận xét khi hát xong.
import { useEffect, useRef } from 'react';
import ComparePhrases from '../../components/ComparePhrases';
import { RecordToggle, TakeList } from '../../components/Recorder';
import ReviewCard from '../../components/ReviewCard';
import { fmt } from '../../lib/time';
import DuetLive, { type Mode } from './DuetLive';
import DuetResult from './DuetResult';
import type { Prepared } from './prepare';
import { duetPrompt, duetReview } from './review';
import { useDuet, type DuetOpts, type DuetResult as Out } from './useDuet';
import css from './SongCa.module.css';

interface Props { p: Prepared; name: string; mode: Mode; setMode: (m: Mode) => void; opts: DuetOpts; onBack: () => void }

function Review({ o, p, keyFree }: { o: Out; p: Prepared; keyFree: boolean }) {
  const rv = duetReview(o, p, keyFree);
  return <ReviewCard rv={rv} prompt={() => duetPrompt(o, p, rv)} />;
}

export default function DuetSession({ p, name, mode, setMode, opts, onBack }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const d = useDuet(p, audio, opts);
  const resRef = useRef<HTMLDivElement>(null);
  const singing = d.phase === 'singing';
  useEffect(() => { if (d.phase === 'done') setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50); }, [d.phase]);
  const seg = (v: Mode, label: string) => <button type="button" aria-pressed={mode === v} disabled={singing} onClick={() => setMode(v)}>{label}</button>;
  return (
    <>
      <section className="card stack">
        <div className="row between">
          <h2>{name}</h2>
          <button type="button" className="btn-outline" disabled={singing} onClick={onBack}>Chọn bài khác</button>
        </div>
        <div className="seg" role="group" aria-label="Cách so sánh">{seg('live', 'Vừa hát vừa so')}{seg('after', 'Hát xong mới so')}</div>
        {!singing && <p className="small muted">Đoạn {fmt(p.start)} đến {fmt(p.end)}. Nhớ đeo tai nghe.</p>}
        <audio ref={audio} controls src={p.url} className={css.audio} />
        <div className="row">
          {singing
            ? <button type="button" className="btn-primary" onClick={d.finish}>Hết bài, so sánh</button>
            : <button type="button" className="btn-primary" onClick={d.start}>{d.phase === 'done' ? 'Hát lại' : 'Bắt đầu hát'}</button>}
          <RecordToggle from="song-ca" />
          {singing && <span className={`muted ${css.time}`}>{fmt(d.live.t)} / {fmt(p.end - p.start)}</span>}
        </div>
        {d.err && <p className="error">{d.err}</p>}
      </section>

      <TakeList from="song-ca" />

      <div ref={resRef} className="stack">
        {d.out && <DuetResult o={d.out} p={p} />}
        {d.out && <Review o={d.out} p={p} keyFree={opts.keyFree} />}
      </div>

      <div className="stack" hidden={!!d.out && !singing}>{/* hát xong thì nhường chỗ cho kết quả */}
        <DuetLive mode={mode} singing={singing} singer={singing ? d.live.singer : null} you={singing ? d.live.you : null}
          singerKey={p.key} userKey={d.out?.userKey ?? d.live.userKey}
          match={singing ? d.live.match : null} both={d.live.both} name={d.live.name} oct={d.live.oct} />
      </div>

      {d.out && <ComparePhrases r={d.out.res} off={p.start} tol={opts.tol} />}
    </>
  );
}
