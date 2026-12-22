// Đàn piano đủ phím (C2–C7) sáng theo nốt đang hát: phím cam là nốt đang hát, phím nhạt là các nốt đã hát; tùy chọn hiện tên nốt và tông.
import { useEffect, useRef } from 'react';
import { noteName, solName } from '../../lib/audio';
import type { Key } from '../../lib/key';
import Piano from '../../components/Piano';
import css from './Giong.module.css';

const LO = 36, HI = 96; // C2 đến C7

interface Props { live: number | null; sung: number[]; labels: 'sol' | 'abc' | 'both' | 'none'; k: Key | null; showKey: boolean }

export default function LivePiano({ live, sung, labels, k, showKey }: Props) {
  const box = useRef<HTMLDivElement>(null), n = live == null ? null : Math.round(live);
  useEffect(() => { // cuộn ngang để phím đang hát luôn nằm giữa khung
    const wrap = box.current?.querySelector('.piano-wrap');
    if (wrap && n != null) wrap.scrollLeft = ((n - LO) / (HI - LO)) * wrap.scrollWidth - wrap.clientWidth / 2;
  }, [n]);
  const marks: Record<number, 'ok' | 'ans'> = {};
  if (showKey && k) for (let m = LO; m <= HI; m++) if ((m % 12) === k.tonic) marks[m] = 'ans';
  if (n != null) marks[n] = 'ok';
  return (
    <div className="stack tight" ref={box}>
      <p className={css.pianoNow}>
        {n == null ? <span className="muted">Hát một nốt để phím sáng lên</span> : <>Đang hát: <b>{labels === 'abc' ? noteName(n) : labels === 'sol' ? solName(n) : `${solName(n)} ${noteName(n)}`}</b></>}
        {showKey && <span className="muted"> · Tông: {k ? <b>{k.name}</b> : 'hát thêm vài nốt để đoán'}</span>}
      </p>
      <div className={css.bigPiano}><Piano from={LO} to={HI} highlight={sung} marks={marks} labels={labels} /></div>
      <p className="tiny muted">Phím cam: nốt đang hát. Phím nhạt: các nốt đã hát.{showKey ? ' Viền cam: nốt chủ của tông đoán được.' : ''} Bấm phím để nghe.</p>
    </div>
  );
}
