// Khớp nhịp: dời giọng sớm hay trễ so với nhạc, nhập phút vào hát, hoặc để web tự căn.
import { useState } from 'react';
import { fmt, parseStart } from '../../lib/time';
import css from './PhongThu.module.css';
import { useStudio } from './useStudio.ts';

const STEPS = [-100, -10, 10, 100];

export default function SyncRow() {
  const { st, at, voice, work } = useStudio(), first = voice?.info.first ?? 0, [text, setText] = useState<string | null>(null);
  function commit() { const t = parseStart(text ?? ''); if (t != null && !isNaN(t)) st.moveTo(t - first); setText(null); }
  return (
    <div className={css.sync}>
      <label className={css.inline}>Vào hát ở phút <input type="text" inputMode="decimal" value={text ?? fmt(at + first)} onChange={e => setText(e.target.value)} onBlur={commit} onKeyDown={e => { if (e.key === 'Enter') commit(); }} /></label>
      <div className={css.nudge} role="group" aria-label="Dời giọng, phần nghìn giây">
        {STEPS.map(d => <button key={d} type="button" onClick={() => st.moveTo(at + d / 1000)} aria-label={`Cho giọng ${d < 0 ? 'sớm' : 'trễ'} hơn ${Math.abs(d)} phần nghìn giây`}>{d < 0 ? '−' : '+'}{Math.abs(d)}</button>)}<span className="tiny muted">ms</span>
      </div>
      <button type="button" className="btn-outline" disabled={!!work} onClick={() => void st.autoFit()}>Tự căn</button>
    </div>
  );
}

/** Thẻ nhắc khi có nhạc mà chưa biết giọng vào ở đâu. */
export function SyncNotice() {
  const { voice, beat, how, work } = useStudio(); if (!voice || !beat || how !== 'chua' || work) return null;
  return <section className={`card ${css.notice}`}><p>Chưa biết giọng vào nhạc ở đâu. Kéo khối giọng trên hình sóng, hoặc nhập phút vào hát.</p><SyncRow /></section>;
}
