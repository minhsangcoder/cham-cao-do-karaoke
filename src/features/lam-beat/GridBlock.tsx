// Lưới trống bấm được trong bài học: mỗi hàng một tiếng, mỗi ô một bước, sửa lúc đang nghe là nghe thấy ngay.
import { useId, useState } from 'react';
import { IconPause, IconPlay } from '../../components/Icons';
import type { Block } from '../../content/lam-beat/types';
import { HIT } from '../phoi-nhac/arrange';
import { LANE_NAME } from '../phoi-nhac/song';
import css from './LamBeat.module.css';
import { lessonSound, useLessonSound, useStep } from './play';
import { gridSong, type Rows } from './song';

const word = (ch: string) => (ch === '.' ? 'trống' : +ch ? `rền ${ch} tiếng` : HIT[ch] > 0.9 ? 'mạnh' : HIT[ch] > 0.7 ? 'vừa' : 'nhẹ');

export default function GridBlock({ b }: { b: Extract<Block, { type: 'grid' }> }) {
  const id = useId(), [rows, setRows] = useState<Rows>(b.rows), { id: now, wait, err, bad } = useLessonSound(), step = useStep(id), on = now === id;
  const bars = rows[0][1].length / 16;
  const change = (next: Rows) => { setRows(next); lessonSound.update(gridSong(id, b, next)); };
  // Bấm ô trống thì trả lại tiếng gốc của bài (có thể là tiếng nhẹ, tiếng rền), không có thì gõ vừa
  const flip = (r: number, t: number) => change(rows.map(([lane, line], i) => { if (i !== r) return [lane, line]; const old = b.rows[r][1][t]; return [lane, line.slice(0, t) + (line[t] !== '.' ? '.' : old !== '.' ? old : 'x') + line.slice(t + 1)]; }));
  return (
    <div className={css.box}>
      {Array.from({ length: bars }, (_, bar) => (
        <div key={bar} className={css.scroll}><div className={css.grid}>
          {rows.map(([lane, line], r) => [
            <span key={lane} className={css.lane}>{LANE_NAME[lane]}</span>,
            ...Array.from({ length: 16 }, (_, k) => { const t = bar * 16 + k, ch = line[t], v = HIT[ch] ?? 0;
              return <button key={lane + t} type="button" className={css.cell} data-beat={Math.floor(k / 4) % 2} data-on={v > 0} data-now={step === t} aria-pressed={v > 0} aria-label={`${LANE_NAME[lane]}, bước ${t + 1}, ${word(ch)}`} onClick={() => flip(r, t)}>{v > 0 && <i style={{ opacity: 0.35 + v * 0.65 }}>{+ch || ''}</i>}</button>; }),
          ])}
        </div></div>
      ))}
      <div className="row">
        <button type="button" className="btn-primary" data-wait={on && wait} onClick={() => void lessonSound.toggle(gridSong(id, b, rows))}>{on && !wait ? <IconPause /> : <IconPlay />}{on ? 'Dừng' : 'Nghe'}</button>
        {rows !== b.rows && <button type="button" onClick={() => change(b.rows)}>Về mẫu gốc</button>}
        <span className="small muted">{b.bpm} BPM</span>
      </div>
      {b.caption && <p className="small muted">{b.caption}</p>}
      {bad === id && <p className="error small" role="alert">{err}</p>}
    </div>
  );
}
