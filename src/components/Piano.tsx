import { useEffect } from 'react';
import { isBlack, noteName, playNote, solName } from '../lib/audio';
import { warmPiano } from '../lib/piano';

export interface PianoProps {
  from: number; to: number;          // số MIDI, nên bắt đầu và kết thúc bằng phím trắng
  highlight?: number[];               // phím tô sáng (ví dụ nốt của hợp âm)
  marks?: Record<number, 'ok' | 'no' | 'ans' | 'alt'>;   // alt: màu thứ hai (ví dụ nốt ca sĩ bên cạnh nốt bạn)
  labels?: 'sol' | 'abc' | 'both' | 'none';
  onPress?: (m: number) => void;      // mặc định chỉ phát tiếng
  silent?: boolean;
}

export default function Piano({ from, to, highlight = [], marks = {}, labels = 'both', onPress, silent }: PianoProps) {
  useEffect(() => { if (!silent) warmPiano(); }, [silent]);
  const whites: number[] = [];
  for (let m = from; m <= to; m++) if (!isBlack(m)) whites.push(m);
  const w = 100 / whites.length;
  const press = (m: number) => { if (!silent) playNote(m, 0, 1.2); onPress?.(m); };
  const cls = (m: number, base: string) => [base, highlight.includes(m) && 'hl', marks[m]].filter(Boolean).join(' ');
  const label = (m: number) => labels === 'none' ? null : labels === 'sol' ? solName(m) : labels === 'abc' ? noteName(m) : <>{solName(m)}<br />{noteName(m)}</>;
  return (
    <div className="piano-wrap">
      <div className={'piano' + (whites.length > 10 ? ' wide' : '')}>
        {whites.map(m => (
          <button key={m} type="button" className={cls(m, 'w')} onClick={() => press(m)} aria-label={`${solName(m)} ${noteName(m)}`}>{label(m)}</button>
        ))}
        {Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(isBlack).map(m => {
          const i = whites.indexOf(m - 1);
          return i < 0 ? null : (
            <button key={m} type="button" className={cls(m, 'b')} style={{ left: `${(i + 1) * w - w * 0.3}%`, width: `${w * 0.6}%` }}
              onClick={() => press(m)} aria-label={`${solName(m)} ${noteName(m)}`} />
          );
        })}
      </div>
    </div>
  );
}
