// Hợp âm theo thời gian: vòng hợp âm chính, dải hợp âm (bấm để nghe và nhảy tới đoạn đó), piano sáng nốt hợp âm đang vang.
import { playNote } from '../../lib/audio';
import { useEffect, useRef } from 'react';
import { fmt } from '../../lib/time';
import Piano from '../../components/Piano';
import { voicing, type Chord } from './chords';
import css from './PhanTich.module.css';

interface Props { chords: Chord[]; progression: string[]; t: number; off: number; seek: (t: number) => void }

const strum = (c: Chord) => voicing(c).forEach((m, i) => playNote(m, i * 0.03, 1.8, undefined, 0.3));

export default function ChordView({ chords, progression, t, off, seek }: Props) {
  const now = chords.find(c => c.t0 <= t && t < c.t1) ?? null;
  const byName = new Map(chords.map(c => [c.name, c]));
  const strip = useRef<HTMLDivElement>(null), idx = now ? chords.indexOf(now) : -1;
  useEffect(() => { // giữ hợp âm đang vang trong tầm nhìn của dải cuộn ngang
    const box = strip.current, el = box?.children[idx] as HTMLElement | undefined;
    if (box && el) box.scrollLeft = el.offsetLeft - box.offsetLeft - box.clientWidth / 3;
  }, [idx]);
  return (
    <div className="card stack">
      <div>
        <h2>Hợp âm</h2>
        <p className="small muted">Trang đoán hợp âm theo từng nhịp, chỉ phân biệt hợp âm trưởng và thứ. Đây là ước lượng để bạn đệm thử, chỗ chuyển hợp âm nhanh có thể sai.</p>
      </div>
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
      <p className={css.nowNote}>{now ? <>Đang vang: <b>{now.name}</b></> : <span className="muted">Bấm Phát để xem hợp âm chạy theo bài</span>}</p>
      <Piano from={48} to={71} highlight={now ? voicing(now) : []} />
    </div>
  );
}
