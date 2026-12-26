// Nghe thử phách mạnh nhẹ của từng loại nhịp: chọn nhịp, chấm to là phách mạnh, chấm sáng theo tiếng.
import { useEffect, useId, useState } from 'react';
import { IconPause, IconPlay } from '../Icons';
import { METERS } from './meters';
import { meterTimeline, stopScore, toggleScore, usePlaying } from './play';
import css from './Score.module.css';

export default function MeterBlock({ meters }: { meters: string[] }) {
  const key = useId(), [id, setId] = useState(meters[0]), active = usePlaying(key), on = active !== null, m = METERS[id];
  useEffect(() => stopScore, []);
  const pick = (x: string) => { setId(x); if (x !== id && on) { stopScore(); toggleScore(key, meterTimeline(METERS[x]), true); } };
  // 5/4 có hai cách ghép thì ghi rõ
  const name = (x: string) => METERS[x].sig + (x === '5/4-23' ? ' (2+3)' : x === '5/4' && meters.includes('5/4-23') ? ' (3+2)' : '');
  return (
    <div className={css.wrap}>
      <div className="seg">{meters.map(x => <button key={x} type="button" aria-pressed={x === id} onClick={() => pick(x)}>{name(x)}</button>)}</div>
      <div className={css.beats} style={{ ['--cols' as string]: m.beats.length > 9 ? 6 : m.beats.length }}>
        {m.beats.map((s, i) => <div key={i} className={`${css.beat} ${css['s' + s] ?? ''} ${active === i ? css.lit : ''}`}><i /><span>{m.count[i]}</span></div>)}
      </div>
      <div><button type="button" className={on ? '' : 'btn-primary'} aria-pressed={on} onClick={() => toggleScore(key, meterTimeline(m), true)}>{on ? <><IconPause />Dừng</> : <><IconPlay />Nghe nhịp {m.sig}</>}</button></div>
    </div>
  );
}
