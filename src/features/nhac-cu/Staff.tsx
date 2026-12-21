// Khuông nhạc 5 dòng vẽ bằng SVG (khóa Sol hoặc khóa Fa), hiện các nốt phím trắng kèm tên, bấm để nghe từng nốt hoặc cả dãy.
import { IconPlay } from '../../components/Icons';
import { playNote, playSeq, solName } from '../../lib/audio';
import css from './NhacCu.module.css';

const LETTER = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6]; // vị trí trong 7 tên nốt của từng lớp cao độ (phím đen lấy nốt trắng bên trái)
const step = (m: number) => Math.floor(m / 12) * 7 + LETTER[((m % 12) + 12) % 12];
// Dòng dưới cùng: khóa Sol là Mi 4 (E4), khóa Fa là Son 2 (G2).
const BOTTOM = { sol: step(64), fa: step(43) };
const GAP = 10, TOP = 30, LEFT = 46, DX = 34;

export default function Staff({ clef, notes, names = true }: { clef: 'sol' | 'fa'; notes: number[]; names?: boolean }) {
  const bottomY = TOP + 4 * GAP;
  const y = (m: number) => bottomY - (step(m) - BOTTOM[clef]) * (GAP / 2);
  const width = LEFT + notes.length * DX + 10;
  const ledgers = (m: number) => {
    const d = step(m) - BOTTOM[clef], out: number[] = [];
    for (let k = -2; k >= d; k -= 2) out.push(bottomY - k * (GAP / 2));      // dòng kẻ phụ phía dưới
    for (let k = 10; k <= d; k += 2) out.push(bottomY - k * (GAP / 2));      // dòng kẻ phụ phía trên
    return out;
  };
  return (
    <div className={css.staffWrap}>
      <svg viewBox={`0 0 ${width} ${bottomY + 50}`} width={width * 1.8} className={css.staff} role="img" aria-label={`Khuông nhạc khóa ${clef === 'sol' ? 'Sol' : 'Fa'}`}>
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={4} x2={width - 4} y1={TOP + i * GAP} y2={TOP + i * GAP} className={css.line} />)}
        <text x={6} y={clef === 'sol' ? bottomY + 8 : TOP + 26} className={clef === 'sol' ? css.clefSol : css.clefFa}>{clef === 'sol' ? '𝄞' : '𝄢'}</text>
        {notes.map((m, i) => {
          const cx = LEFT + i * DX + DX / 2;
          return (
            <g key={i} className={css.note} onClick={() => playNote(m, 0, 1.2)}>
              {ledgers(m).map(ly => <line key={ly} x1={cx - 11} x2={cx + 11} y1={ly} y2={ly} className={css.line} />)}
              <ellipse cx={cx} cy={y(m)} rx={6.5} ry={5} transform={`rotate(-20 ${cx} ${y(m)})`} className={css.head} />
              {names && <text x={cx} y={bottomY + 42} className={css.noteName}>{solName(m)}</text>}
            </g>
          );
        })}
      </svg>
      <button type="button" className="btn-primary" onClick={() => playSeq(notes, 0.45)}><IconPlay />Nghe cả dãy</button>
    </div>
  );
}
