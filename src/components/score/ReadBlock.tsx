// Luyện đọc nốt: hiện một nốt ngẫu nhiên trên khuông, bấm đúng tên thì qua nốt mới, đếm số câu đúng liên tiếp.
import { useMemo, useRef, useState } from 'react';
import type { Clef } from '../../content/nhac-ly/types';
import { playNote } from '../../lib/audio';
import { burst } from '../../lib/fx';
import { CLEFS } from './layout';
import { parsePitch } from './parse';
import Score from './Score';
import css from './Score.module.css';

const NAMES = ['Đô', 'Rê', 'Mi', 'Fa', 'Sol', 'La', 'Si'], SHORT: Record<Clef, string> = { sol: 'Khóa Sol', fa: 'Khóa Fa', alto: 'Khóa Đô 3', tenor: 'Khóa Đô 4' };

/** Một nốt từ dòng kẻ phụ dưới tới dòng kẻ phụ trên, khác nốt vừa rồi. */
function pick(clef: Clef, old: number): number {
  let s = old;
  while (s === old) s = CLEFS[clef].bottom - 2 + Math.floor(Math.random() * 13);
  return s;
}

export default function ReadBlock({ clefs }: { clefs: Clef[] }) {
  const [clef, setClef] = useState(clefs[0]), [step, setStep] = useState(() => pick(clefs[0], -1));
  const [wrong, setWrong] = useState<number[]>([]), [done, setDone] = useState(false), [streak, setStreak] = useState(0), timer = useRef(0);
  const note = 'CDEFGAB'[step % 7] + Math.floor(step / 7), score = useMemo(() => ({ v: note + ':1', clef, heads: true }), [note, clef]);

  function next(c: Clef) { clearTimeout(timer.current); setStep(pick(c, step)); setWrong([]); setDone(false); }
  function answer(i: number, el: HTMLElement) {
    if (done || wrong.includes(i)) return;
    if (i !== step % 7) { setWrong([...wrong, i]); setStreak(0); return; }
    playNote(parsePitch(note).midi, 0, 1); burst(el); setDone(true);
    if (!wrong.length) setStreak(streak + 1);
    timer.current = window.setTimeout(() => next(clef), 800);
  }
  return (
    <div className={css.wrap}>
      <div className="row between">
        {clefs.length > 1 ? <div className="seg">{clefs.map(c => <button key={c} type="button" aria-pressed={c === clef} onClick={() => { setClef(c); next(c); }}>{SHORT[c]}</button>)}</div> : <b>Nốt này tên gì?</b>}
        <span className="small muted">Đúng liên tiếp: {streak}</span>
      </div>
      <div className={css.readTop}><Score score={score} mute /></div>
      <div className={css.keys}>{NAMES.map((n, i) => (
        <button key={n} type="button" className={done && i === step % 7 ? css.right : wrong.includes(i) ? css.wrong : ''} onClick={e => answer(i, e.currentTarget)}>{n}</button>
      ))}</div>
    </div>
  );
}
