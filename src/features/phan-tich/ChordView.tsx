// Hợp âm theo thời gian: vòng hợp âm chính, dải hợp âm (bấm để nghe và nhảy tới đoạn đó), piano sáng nốt hợp âm đang vang.
import { playNote } from '../../lib/audio';
import { useEffect, useRef, useState } from 'react';
import { fmt } from '../../lib/time';
import CardHead from '../../components/CardHead';
import Piano from '../../components/Piano';
import type { Tempo } from '../../lib/tempo';
import { triadName, voicing, type Chord } from './chords';
import type { Melody } from './melody';
import { playAlong } from './playback';
import css from './PhanTich.module.css';

interface Props { chords: Chord[]; progression: string[]; tempo: Tempo; t: number; off: number; seek: (t: number) => void; melody?: Melody | null }  // melody: chế độ giọng mộc, hợp âm là gợi ý để đệm

const strum = (c: Chord) => voicing(c).forEach((m, i) => playNote(m, i * 0.03, 1.8, undefined, 0.3));

export default function ChordView({ chords, progression, tempo, t, off, seek, melody }: Props) {
  const [stop, setStop] = useState<(() => void) | null>(null);
  useEffect(() => () => stop?.(), [stop]);
  function toggle() {
    if (stop) { stop(); setStop(null); return; }
    const p = playAlong(melody!.notes, chords);
    const timer = setTimeout(() => setStop(null), (p.dur + 2) * 1000);
    setStop(() => () => { clearTimeout(timer); p.stop(); });
  }
  const now = chords.find(c => c.t0 <= t && t < c.t1) ?? null;
  const byName = new Map(chords.map(c => [triadName(c), { ...c, notes: c.notes.slice(0, 3) }]));
  const strip = useRef<HTMLDivElement>(null), idx = now ? chords.indexOf(now) : -1;
  useEffect(() => { // giữ hợp âm đang vang trong tầm nhìn của dải cuộn ngang
    const box = strip.current, el = box?.children[idx] as HTMLElement | undefined;
    if (box && el) box.scrollLeft = el.offsetLeft - box.offsetLeft - box.clientWidth / 3;
  }, [idx]);
  const { downbeats, meter = 4, beats } = tempo, bar = downbeats?.findLast(d => d <= t + 0.02), count = bar == null || t > (beats.at(-1) ?? 0) + 1 ? -1 : beats.filter(b => b > bar + 0.02 && b <= t + 0.02).length;
  return (
    <div className="card stack">
      <CardHead title={melody ? 'Gợi ý hợp âm đệm' : 'Hợp âm'} info={melody
        ? 'Mỗi ô nhịp trang chọn một hợp âm trong tông chứa nhiều nốt bạn hát nhất. Đây chỉ là một cách đệm để bắt đầu, bạn đổi hợp âm khác cũng được.'
        : 'AI nghe từng phách rồi chọn hợp âm hợp với tông của bài. Số 7, maj7 hay sus4 là phần thêm màu, chưa quen thì bấm hợp âm ba nốt cùng tên vẫn hợp: Cmaj7 thành C, Dm7 thành Dm. Dãy chấm đếm phách, chấm to là phách đầu ô nhịp. Bài có hợp âm nhiều nốt lạ (lo-fi, R&B, jazz) hoặc đổi nhanh thì vẫn có thể sai.'} />
      {melody && <button type="button" className={`btn-primary ${css.dl}`} onClick={toggle}>{stop ? 'Dừng' : 'Đàn thử giai điệu kèm hợp âm'}</button>}
      {progression.length > 0 && (
        <div className="stack tight">
          <h3>Vòng hợp âm lặp nhiều nhất</h3>
          <div className={css.prog}>
            {progression.map((n, i) => { const c = byName.get(n); return <button key={i} type="button" onClick={() => c && strum(c)}>{n}</button>; })}
          </div>
        </div>
      )}
      <div ref={strip} className={css.chordStrip}>
        {chords.map((c, i) => (
          <button key={i} type="button" className={c === now ? css.cur : undefined} onClick={() => { strum(c); seek(c.t0); }}>
            <b>{c.name}</b><span>{fmt(c.t0 + off).replace(/\.\d$/, '')}</span>
          </button>
        ))}
      </div>
      {downbeats && <div className={css.count} role="img" aria-label={`Nhịp ${meter}/4`}>{Array.from({ length: meter }, (_, i) => <i key={i} data-on={i === count % meter && count >= 0} />)}</div>}
      <p className={css.nowNote}>{now ? <>Đang vang: <b>{now.name}</b></> : <span className="muted">Bấm Phát để xem hợp âm chạy theo bài</span>}</p>
      <Piano from={48} to={71} highlight={now ? voicing(now) : []} />
    </div>
  );
}
