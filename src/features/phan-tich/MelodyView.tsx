// Giai điệu đã chép: cuộn nốt chạy theo bản nhạc, đàn piano sáng phím đang hát để bấm thử, và danh sách từng câu.
import { useRef, useState } from 'react';
import { isBlack, noteName, playNote, solName } from '../../lib/audio';
import { useResizeDraw } from '../../lib/canvas';
import { fmt } from '../../lib/time';
import Piano from '../../components/Piano';
import { drawRoll, noteAt } from './draw';
import type { Melody, MPhrase } from './melody';
import css from './PhanTich.module.css';

interface Props { m: Melody; t: number; off: number; seek: (t: number) => void; who: 'ca-si' | 'dan' | 'ban' }

const TITLE = { 'ca-si': 'Giai điệu ca sĩ hát', dan: 'Giai điệu đàn dẫn', ban: 'Giai điệu bạn hát' };

/** Phím trắng gần nhất ở dưới/trên để đàn bắt đầu và kết thúc gọn. */
const whiteDown = (m: number) => (isBlack(m) ? m - 1 : m), whiteUp = (m: number) => (isBlack(m) ? m + 1 : m);

function playPhrase(p: MPhrase) {
  for (const n of p.notes) playNote(n.midi, n.t0 - p.t0, Math.min(1.4, Math.max(0.25, n.t1 - n.t0 + 0.1)));
}

export default function MelodyView({ m, t, off, seek, who }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [pressed, setPressed] = useState<number | null>(null);
  useResizeDraw(ref, cv => drawRoll(cv, { notes: m.notes, low: m.low, high: m.high, t, off }), [m, t, off]);
  const now = noteAt(m.notes, t);
  const lit = [now?.midi, pressed].filter((x): x is number => x != null);
  const cur = m.phrases.findIndex(p => p.t0 - 0.3 <= t && t < p.t1 + 0.3);
  return (
    <div className="card stack">
      <div>
        <h2>{TITLE[who]}</h2>
        <p className="small muted">
          {who === 'dan'
            ? 'Bản karaoke này có tiếng đàn chạy giai điệu, trang chép lại được các nốt dưới đây. Đây là ước lượng, có thể lẫn nốt của nhạc đệm.'
            : 'Các nốt đã làm tròn về phím đàn gần nhất. Bấm Phát ở trình nghe phía trên để thanh nốt chạy theo; phím piano đang hát sẽ sáng vàng.'}
        </p>
      </div>
      <canvas ref={ref} className={`chart ${css.roll}`} aria-label="Cuộn nốt giai điệu theo thời gian" />
      <p className={css.nowNote} aria-live="off">
        {now ? <><b>{solName(now.midi)}</b> {noteName(now.midi)}</> : <span className="muted">Chưa có nốt đang hát</span>}
      </p>
      <Piano from={whiteDown(m.low - 1)} to={whiteUp(m.high + 1)} highlight={lit} onPress={k => setPressed(k)} />
      <h3>Từng câu</h3>
      <p className="small muted">Nút ▶ đàn lại câu đó bằng piano, bấm vào giờ để nghe đoạn đó trong bản gốc.</p>
      <ol className={css.phrases}>
        {m.phrases.map((p, i) => (
          <li key={i} className={i === cur ? css.cur : undefined}>
            <button type="button" className={css.time} onClick={() => seek(p.t0)}>{fmt(p.t0 + off).replace(/\.\d$/, '')}</button>
            <button type="button" className={css.playBtn} onClick={() => playPhrase(p)} aria-label="Đàn câu này">▶</button>
            <span className={css.noteRow}>
              {p.notes.map((n, j) => (
                <span key={j} title={noteName(n.midi)} className={now === n ? css.on : undefined}>
                  {solName(n.midi)}<sub>{Math.floor(n.midi / 12) - 1}</sub>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
