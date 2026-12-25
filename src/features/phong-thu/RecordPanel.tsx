// Thu giọng ngay trong Phòng thu, có nhạc nền thì nhạc phát kèm. Bản thu được cất vào kho bản ghi trên máy rồi đưa thẳng vào bàn chỉnh.
import { useEffect, useRef, useState } from 'react';
import { IconMic, IconStop } from '../../components/Icons';
import { MIC_ERROR } from '../../lib/mic';
import { addTake } from '../../lib/takes';
import { fmt, parseStart } from '../../lib/time';
import css from './PhongThu.module.css';
import { startRecording, type Session } from './record.ts';
import { wavFile } from '../../lib/audioFile';
import { useStudio } from './useStudio.ts';

export default function RecordPanel({ onDone }: { onDone: () => void }) {
  const { st, beat, work } = useStudio();
  const [on, setOn] = useState(false), [from, setFrom] = useState(''), [err, setErr] = useState(''), [t, setT] = useState(0);
  const ses = useRef<Session | null>(null), bar = useRef<HTMLElement>(null), t0 = parseStart(from) ?? 0, wrong = isNaN(t0) || (!!beat && t0 > beat.dur - 2);

  useEffect(() => () => { ses.current?.cancel(); ses.current = null; }, []); // rời trang giữa chừng thì tắt micro
  useEffect(() => {
    if (!on) return; let id = 0;
    const f = () => { const s = ses.current; if (!s) return; setT(Math.floor(s.time())); if (bar.current) bar.current.style.width = Math.min(100, Math.pow(s.level(), 0.6) * 100) + '%'; id = requestAnimationFrame(f); };
    id = requestAnimationFrame(f); return () => cancelAnimationFrame(id);
  }, [on]);

  async function stop() {
    const s = ses.current; if (!s) return; ses.current = null; setOn(false);
    const r = s.stop(), now = Date.now(), dur = r.x.length / r.sr; if (dur < 1) { setErr('Bản thu ngắn quá, thu lại nhé.'); return; }
    const saved = await addTake({ id: `${now}-pt`, from: 'phong-thu', t: now - dur * 1000, dur, blob: wavFile([r.x], r.sr), ...(beat ? { beat: { name: beat.name, at: r.at } } : {}) });
    if (!saved) setErr('Chưa lưu được bản thu vào máy. Hãy tải về trước khi đóng trang.');
    await st.putRecording(r.x, r.sr, beat ? r.at : null, 'Bản thu ' + new Date(now).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })); onDone();
  }
  async function start() {
    setErr(''); setT(0); st.player.pause();
    try { ses.current = await startRecording(beat?.buf ?? null, t0, () => void stop()); setOn(true); } catch { setErr(MIC_ERROR); }
  }

  return (
    <div className={css.rec}>
      <button type="button" className={`btn-play ${css.recBtn}`} data-on={on} disabled={!!work || wrong} onClick={on ? () => void stop() : () => void start()} aria-label={on ? 'Dừng thu' : 'Bắt đầu thu'}>{on ? <IconStop /> : <IconMic />}</button>
      {on ? <div className={css.recLive}><b>{fmt(t0 + t).slice(0, -2)}</b><div className="bar"><i ref={bar} /></div></div> : (
        <div className={css.recText}>
          <p>{beat ? 'Đeo tai nghe rồi bấm để hát theo nhạc' : 'Bấm để thu. Muốn hát theo nhạc thì chọn nhạc trước'}</p>
          {beat && <label className={css.inline}>Thu từ phút <input type="text" inputMode="decimal" placeholder="0:00" value={from} onChange={e => setFrom(e.target.value)} aria-invalid={wrong} /></label>}
        </div>
      )}
      {err && <p className="error" role="alert">{err}</p>}
    </div>
  );
}
