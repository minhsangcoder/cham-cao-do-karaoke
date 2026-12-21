// Sơ đồ hợp âm guitar vẽ bằng SVG: 6 dây dọc (trái là dây 6), phím ngang, chấm là chỗ bấm kèm số ngón. Bấm vào để nghe quạt.
import type { Chord } from '../../content/nhac-cu/types';
import { quat } from '../../content/nhac-cu/tao';
import { playSeq } from '../../lib/audio';
import css from './NhacCu.module.css';

const X0 = 18, DX = 18, Y0 = 26, DY = 22, ROWS = 4;

export default function ChordDiagram({ chord }: { chord: Chord }) {
  const used = chord.frets.filter((f): f is number => !!f);
  const max = Math.max(4, ...used);
  const start = max > 4 ? Math.min(...used) : 1;     // ngăn đầu tiên vẽ trên sơ đồ
  const y = (f: number) => Y0 + (f - start + 0.5) * DY;
  const x = (s: number) => X0 + s * DX;
  const barreStrings = chord.barre ? chord.frets.map((f, i) => (f === chord.barre ? i : -1)).filter(i => i >= 0) : [];
  return (
    <button type="button" className={css.chord} onClick={() => playSeq(quat(chord.frets), 0.03)} aria-label={`Nghe hợp âm ${chord.name}`}>
      <b>{chord.name}</b>
      <svg viewBox="0 0 126 124" aria-hidden="true">
        {start === 1 ? <rect x={X0 - 1} y={Y0 - 4} width={DX * 5 + 2} height={4} className={css.nut} />
          : <text x={2} y={y(start) + 4} className={css.fretNo}>{start}</text>}
        {Array.from({ length: ROWS + 1 }, (_, i) => <line key={'f' + i} x1={X0} x2={X0 + DX * 5} y1={Y0 + i * DY} y2={Y0 + i * DY} className={css.line} />)}
        {Array.from({ length: 6 }, (_, s) => <line key={'s' + s} x1={x(s)} x2={x(s)} y1={Y0} y2={Y0 + ROWS * DY} className={css.line} />)}
        {chord.frets.map((f, s) => f === null ? <text key={'m' + s} x={x(s)} y={Y0 - 7} className={css.mark}>×</text>
          : f === 0 ? <circle key={'m' + s} cx={x(s)} cy={Y0 - 13} r={4} className={css.open} /> : null)}
        {barreStrings.length > 1 && <rect x={x(barreStrings[0]) - 7} y={y(chord.barre!) - 7} width={x(barreStrings[barreStrings.length - 1]) - x(barreStrings[0]) + 14} height={14} rx={7} className={css.dot} />}
        {chord.frets.map((f, s) => f ? (
          <g key={'d' + s}>
            {f !== chord.barre && <circle cx={x(s)} cy={y(f)} r={7} className={css.dot} />}
            {chord.fingers?.[s] && !(f === chord.barre && s !== barreStrings[0]) && <text x={x(s)} y={y(f) + 4} className={css.finger}>{chord.fingers[s]}</text>}
          </g>
        ) : null)}
      </svg>
      <span className="small muted">Bấm để nghe</span>
    </button>
  );
}
