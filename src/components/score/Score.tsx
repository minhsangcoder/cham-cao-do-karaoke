// Vẽ một đoạn bản nhạc (khuông 5 dòng) bằng SVG, tự xuống dòng khi màn hình hẹp. Bấm vào nốt để nghe, bấm Nghe thì nốt sáng theo tiếng.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ScoreSpec } from '../../content/nhac-ly/types';
import { playNote } from '../../lib/audio';
import { warmPiano } from '../../lib/piano';
import { IconPause, IconPlay } from '../Icons';
import { GLYPHS } from './glyphs.gen';
import { CLEFS, layoutScore, type Shape } from './layout';
import { scoreTimeline, stopScore, toggleScore, usePlaying } from './play';
import css from './Score.module.css';

const scaleFor = (w: number) => (w < 420 ? 1.2 : 1.45); // điểm ảnh cho một đơn vị vẽ, điện thoại vẽ nhỏ hơn một chút

function Draw({ s }: { s: Shape }) {
  if (s.k === 'glyph') return <path d={GLYPHS[s.g].d} transform={`translate(${s.x} ${s.y})`} />;
  if (s.k === 'line') return <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth={s.w} />;
  if (s.k === 'beam') return <polygon points={`${s.x1},${s.y1 - 2.5} ${s.x2},${s.y2 - 2.5} ${s.x2},${s.y2 + 2.5} ${s.x1},${s.y1 + 2.5}`} />;
  if (s.k === 'dot') return <circle cx={s.x} cy={s.y} r={s.r} />;
  if (s.k === 'text') return <text x={s.x} y={s.y} className={s.small ? css.label : css.three}>{s.s}</text>;
  const h = Math.min(12, 5 + (s.x2 - s.x1) / 12) * (s.up ? -1 : 1), m = (s.x1 + s.x2) / 2;
  return <path d={`M${s.x1} ${s.y}Q${m} ${s.y + h * 1.6} ${s.x2} ${s.y}Q${m} ${s.y + h * 1.6 + (s.up ? 3 : -3)} ${s.x1} ${s.y}Z`} />;
}

/** label: chữ trên nút nghe. mute: chỉ hiện hình, không nút nghe và không bấm được (câu hỏi không muốn lộ đáp án). */
export default function Score({ score, label = 'Nghe', mute }: { score: ScoreSpec; label?: string; mute?: boolean }) {
  const key = useId(), box = useRef<HTMLDivElement>(null), [width, setWidth] = useState(0), active = usePlaying(key);
  useEffect(() => { if (!mute) warmPiano(); }, [mute]);
  useLayoutEffect(() => {
    const el = box.current!, read = () => setWidth(el.clientWidth), ob = new ResizeObserver(read);
    read(); ob.observe(el);
    return () => ob.disconnect();
  }, []);
  // Rời trang lúc đang nghe thì tắt tiếng
  const on = active !== null, live = useRef(on);
  useEffect(() => { live.current = on; }, [on]);
  useEffect(() => () => { if (live.current) stopScore(); }, []);
  const systems = useMemo(() => (width ? layoutScore(score, width / scaleFor(width)) : []), [score, width]);

  return (
    <div className={css.wrap} ref={box}>
      {systems.map((s, i) => {
        const h = s.bottom - s.top;
        return (
          <svg key={i} viewBox={`0 ${s.top} ${s.width + 2} ${h}`} width={(s.width + 2) * scaleFor(width)} className={css.score} role="img" aria-label={'Khuông nhạc ' + CLEFS[score.clef ?? 'sol'].name}>
            {[0, 10, 20, 30, 40].map(y => <line key={y} x1={0} x2={s.width} y1={y} y2={y} className={css.staff} />)}
            {s.fixed.map((q, j) => <Draw key={j} s={q} />)}
            {s.notes.map(p => (
              <g key={p.note.id} className={`${css.note} ${active === p.note.id ? css.on : ''} ${mute || !p.note.pitches.length ? css.still : ''}`}
                onClick={mute ? undefined : () => p.note.pitches.forEach(q => playNote(q.midi, 0, 1.1))}>
                {!mute && <rect x={p.x - 6} y={s.top} width={26} height={h} className={css.hit} />}
                {p.shapes.map((q, j) => <Draw key={j} s={q} />)}
              </g>
            ))}
          </svg>
        );
      })}
      {!mute && <div><button type="button" className={on ? 'btn-primary' : ''} aria-pressed={on} onClick={() => toggleScore(key, scoreTimeline(score))}>{on ? <IconPause /> : <IconPlay />}{label}</button></div>}
    </div>
  );
}
