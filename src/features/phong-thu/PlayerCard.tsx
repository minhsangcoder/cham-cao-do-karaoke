// Trình phát dính ở đầu trang: nghe, so bản gốc với bản đã chỉnh, chỉ nghe giọng, bấm hình sóng để tua, kéo khối giọng để dời.
import { useRef, useState, type PointerEvent } from 'react';
import { IconMic, IconPause, IconPlay } from '../../components/Icons';
import StepProgress from '../../components/StepProgress';
import { fmt } from '../../lib/time';
import { drawLanes } from './draw.ts';
import css from './PhongThu.module.css';
import { usePlayCanvas, usePlayTime, useStudio } from './useStudio.ts';

export default function PlayerCard() {
  const { st, voice, beat, at, raw, solo, busy, work, err } = useStudio(), { player } = st, { t, on } = usePlayTime();
  const cv = useRef<HTMLCanvasElement>(null), [drag, setDrag] = useState<{ x: number; at: number; now: number; moved: boolean; block: boolean } | null>(null);
  const begin = player.begin, end = player.end, shown = drag?.block && drag.moved ? drag.now : at;
  usePlayCanvas(cv, c => { if (voice) drawLanes(c, { voice: voice.wave, beat: beat?.wave ?? null, at: shown, dur: voice.dur, beatDur: beat?.dur ?? 0, begin, end, t: player.time, drag: !!drag?.moved }); });
  if (!voice) return null;

  const timeAt = (e: PointerEvent) => { const r = e.currentTarget.getBoundingClientRect(); return begin + (e.clientX - r.left) / r.width * (end - begin); };
  function down(e: PointerEvent) {
    const r = e.currentTarget.getBoundingClientRect(), s = timeAt(e), block = !!beat && e.clientY - r.top < r.height / 2 && s > at && s < at + voice!.dur;
    e.currentTarget.setPointerCapture(e.pointerId); setDrag({ x: e.clientX, at, now: at, moved: false, block });
  }
  function move(e: PointerEvent) {
    if (!drag) return; const r = e.currentTarget.getBoundingClientRect(), dx = e.clientX - drag.x; if (!drag.moved && Math.abs(dx) < 5) return;
    if (drag.block) setDrag({ ...drag, moved: true, now: drag.at + dx / r.width * (end - begin) }); else { setDrag({ ...drag, moved: true }); player.seek(timeAt(e)); }
  }
  function up(e: PointerEvent) { if (!drag) return; if (drag.block && drag.moved) st.moveTo(drag.now); else player.seek(timeAt(e)); setDrag(null); }

  return (
    <section className={`card ${css.player}`} data-busy={busy}>
      <div className={css.bar}>
        <button type="button" className="btn-play" onClick={() => on ? player.pause() : void st.play()} aria-label={on ? 'Dừng' : 'Nghe'}>{on ? <IconPause /> : <IconPlay />}</button>
        <p className={css.time}><b>{fmt(t - begin).slice(0, -2)}</b><span className={css.total}> / {fmt(end - begin).slice(0, -2)}</span></p>
        <div className="seg" role="group" aria-label="So sánh">
          <button type="button" aria-pressed={raw} onClick={() => st.listen({ raw: true })}>Gốc</button>
          <button type="button" aria-pressed={!raw} onClick={() => st.listen({ raw: false })}>Đã chỉnh</button>
        </div>
        {beat && <button type="button" className={css.solo} aria-pressed={solo} onClick={() => st.listen({ solo: !solo })}><IconMic />Chỉ giọng</button>}
      </div>
      <canvas ref={cv} className={css.lanes} data-two={!!beat} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDrag(null)} role="img" aria-label="Hình sóng cả bài. Bấm để tua" />
      {work && <StepProgress text={work.text} p={work.p} />}
      {err && <p className="error" role="alert">{err}</p>}
    </section>
  );
}
