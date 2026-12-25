// Sân khấu: video YouTube, nút hát và ghi âm, nốt đang hát. Hát xong hiện kết quả của lượt đó.
import { useEffect, useRef, useState } from 'react';
import { RecordClock } from '../../components/Recorder';
import More from '../../components/More';
import { IconMic, IconStop } from '../../components/Icons';
import { noteName, solName } from '../../lib/audio';
import { useRecorder } from '../../lib/recorder';
import { watchUrl, type YtLink } from './link';
import { mountTube, PLAYING, type Tube } from './player';
import SingResult from './SingResult';
import { useSing } from './useSing';
import css from './Youtube.module.css';

export default function SingStage({ video, onBack }: { video: YtLink; onBack: () => void }) {
  const box = useRef<HTMLDivElement>(null), resRef = useRef<HTMLDivElement>(null);
  const [tube, setTube] = useState<Tube | null>(null);
  const [bad, setBad] = useState('');
  const [echo, setEcho] = useState(false);
  const s = useSing(tube), rec = useRecorder(), singing = s.phase === 'singing';
  const on = useRef({ state: s.onState, error: s.onError });
  useEffect(() => { on.current = { state: s.onState, error: s.onError }; });

  useEffect(() => mountTube(box.current!, video.id, video.at, {
    ready: setTube,
    state: x => { if (x === PLAYING) setBad(''); on.current.state(x); }, // phát lại được thì bỏ lời báo lỗi
    error: text => { on.current.error(); setBad(text); },
  }), [video]);
  useEffect(() => { if (s.res) resRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [s.res]);

  const n = s.live == null ? null : Math.round(s.live), cents = n == null ? 0 : Math.round((s.live! - n) * 100);
  const state = !singing ? '' : !s.running ? 'Chờ video chạy để ghi tiếp' : n == null ? 'Đang nghe bạn hát' : Math.abs(cents) <= 15 ? 'Đúng nốt' : `${cents > 0 ? 'Cao' : 'Thấp'} ${Math.abs(cents)} cent`;
  return (
    <>
      <div className={css.stage}>
        <div className={css.screen}>
          <div className={css.video} ref={box} />
          <p className={`tiny muted ${css.terms}`}>
            <a href={watchUrl(video.id)} target="_blank" rel="noopener">Xem trên YouTube</a>
            <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Điều khoản YouTube</a>
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Quyền riêng tư của Google</a>
          </p>
        </div>
        <div className="card stack">
          <div className="big-note">{n == null ? <span className="muted">♪</span> : solName(n)}<small>{n == null ? ' ' : noteName(n)}</small></div>
          <div className="meter" aria-hidden="true"><div className="zone" /><div className="mid" /><div className="needle" style={{ left: `${50 + cents * 2 / 3}%`, opacity: n == null ? 0.3 : 1 }} /></div>
          <p className="msg">{state}</p>
          {singing && rec.since > 0 && <div className="row center small"><RecordClock since={rec.since} held={rec.held} /></div>}
          {bad ? <p className="error" role="alert">{bad}</p> : singing
            ? <button type="button" className="btn-primary" onClick={s.finish}><IconStop />Hát xong</button>
            : <button type="button" className="btn-primary" disabled={!tube || s.phase === 'opening'} onClick={() => void s.start(echo)}><IconMic />{!tube ? 'Đang mở video…' : s.phase === 'opening' ? 'Đang mở micro…' : s.res ? 'Hát lại' : 'Hát và ghi âm'}</button>}
          {!singing && <button type="button" className="btn-outline" onClick={onBack}>Chọn bài khác</button>}
          {(s.err || rec.err) && <p className="error" role="alert">{s.err || rec.err}</p>}
          {!singing && <More><label className="check"><input type="checkbox" checked={echo} onChange={e => setEcho(e.target.checked)} />Tôi không đeo tai nghe</label></More>}
        </div>
      </div>
      <div ref={resRef}>{s.res && <SingResult res={s.res} />}</div>
    </>
  );
}
