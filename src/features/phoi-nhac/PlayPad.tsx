// Chơi tay: bàn phím đệm cho một nhạc cụ, chơi bằng chuột, ngón tay hoặc phím máy tính, và ghi thẳng vào bảng nốt.
import { useState } from 'react';
import { chordName, inKey, voicing } from './chords';
import { noteLabel } from './draw';
import { BASE } from './file-rieng/clip';
import { scaleFrom } from './hand';
import css from './PlayPad.module.css';
import { LANE_NAME, LANES, type Song, type Track } from './song';
import { useBeat } from './store';
import { KEY_NAMES, usePads } from './usePads';

const DRUMS = (['kick', 'snare', 'hat', 'ohat', 'clap', 'tom1', 'tom3', 'crash'] as const).map(l => LANES.indexOf(l));
interface Pad { label: string; notes: number[] }

export default function PlayPad({ song, t }: { song: Song; t: Track }) {
  const { st, rec, metro } = useBeat(), [oct, setOct] = useState(0);
  const pads: Pad[] = t.kind === 'drum' ? DRUMS.map(l => ({ label: LANE_NAME[LANES[l]], notes: [l] }))
    : t.kind === 'chord' ? inKey(song.minor).map(c => ({ label: chordName(c, song.key, song.minor), notes: voicing(c, song.key, 62 + oct * 12) }))
      : t.clip ? [{ label: 'Gốc', notes: [BASE] }, ...scaleFrom(song, BASE + oct * 12, 9).map(m => ({ label: noteLabel(m, song), notes: [m] }))]
      : scaleFrom(song, (t.kind === 'bass' ? 34 : 69) + oct * 12, 10).map(m => ({ label: noteLabel(m, song), notes: [m] }));
  const { down, up, lit } = usePads(song, t, pads.map(p => p.notes));
  return (
    <div className={`${css.box} stack tight`}>
      <div className="row">
        <button type="button" className={css.rec} aria-pressed={rec} onClick={() => st.setRec(!rec)}><i />{rec ? 'Đang ghi' : 'Ghi'}</button>
        <button type="button" className="btn-outline" aria-pressed={metro} onClick={() => st.setMetro(!metro)}>Gõ nhịp</button>
        {t.kind !== 'drum' && <><button type="button" className="btn-outline" disabled={oct <= -2} onClick={() => setOct(oct - 1)}>Trầm hơn</button><button type="button" className="btn-outline" disabled={oct >= 2} onClick={() => setOct(oct + 1)}>Cao hơn</button></>}
      </div>
      <div className={css.pads}>{pads.map((p, i) => (
        <button key={i} type="button" data-lit={lit.includes(i)} onPointerDown={e => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); down(i); }} onPointerUp={() => up(i)} onPointerCancel={() => up(i)} onClick={e => { if (!e.detail) { down(i); up(i); } /* bấm bằng Enter hoặc phím cách */ }}><b>{p.label}</b><small>{KEY_NAMES[i]}</small></button>
      ))}</div>
    </div>
  );
}
