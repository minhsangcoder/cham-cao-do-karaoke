// Thanh phát dính ở đầu trang: nghe, hoàn tác, tốc độ, tông, và dải các đoạn của bài với vạch đang phát.
import { useEffect, useRef, type CSSProperties } from 'react';
import { IconPause, IconPlay, IconRedo, IconUndo } from '../../components/Icons';
import { clock, shortKey } from './names';
import css from './PhoiNhac.module.css';
import { PART_NAME, setKey, partSteps, songParts, songSec, stepSec, type Song } from './song';
import { useBeat, usePlaying } from './store';

function Strip({ song }: { song: Song }) {
  const { st, at } = useBeat(), line = useRef<HTMLElement>(null), time = useRef<HTMLElement>(null), seen = new Map<string, number>(), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => { const p = st.player.place(), b = box.current?.querySelectorAll('button')[p.at], n = songParts(song)[p.at]; if (line.current && b && n) line.current.style.left = b.offsetLeft + p.step / partSteps(song, n) * b.offsetWidth + 'px'; if (time.current) time.current.textContent = clock(p.abs * stepSec(song)); }; f(); return st.player.on(f);
  }, [st, song]);
  useEffect(() => { box.current?.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }, [at]);
  return (
    <>
      <p className={css.time}><b ref={time}>0:00</b><span> / {clock(songSec(song))}</span></p>
      <div className={css.stripBox} ref={box}><div className={css.strip} role="group" aria-label="Các đoạn của bài">
        {songParts(song).map((p, i) => { const n = (seen.get(p.id) ?? 0) + 1; seen.set(p.id, n); return <button key={i} type="button" aria-pressed={i === at} data-lv={p.lv} style={{ '--n': p.bars } as CSSProperties} onClick={() => st.pick(i)}><b>{PART_NAME[p.kind]}</b><small>{p.bars} ô{n > 1 ? ' · lặp' : ''}</small></button>; })}
        <i ref={line} className={css.head} />
      </div></div>
    </>
  );
}

/** Tốc độ và tông. */
function Tune({ song }: { song: Song }) {
  const { st } = useBeat(), bpm = (v: number) => st.edit(s => ({ ...s, bpm: Math.max(50, Math.min(180, v)) }), 'bpm');
  return (
    <>
      <div className={css.step} role="group" aria-label="Tốc độ"><button type="button" aria-label="Chậm lại" onClick={() => bpm(song.bpm - 1)}>−</button><span><b>{song.bpm}</b> BPM</span><button type="button" aria-label="Nhanh lên" onClick={() => bpm(song.bpm + 1)}>+</button></div>
      <div className={css.step} role="group" aria-label="Tông"><button type="button" aria-label="Hạ nửa cung" onClick={() => st.edit(s => setKey(s, (s.key + 11) % 12))}>−</button><span>Tông <b>{shortKey(song)}</b></span><button type="button" aria-label="Nâng nửa cung" onClick={() => st.edit(s => setKey(s, (s.key + 1) % 12))}>+</button></div>
    </>
  );
}

export default function Transport() {
  const { st, song, mode, undo, redo, loading, err } = useBeat(), on = usePlaying(); if (!song) return null;
  return (
    <>
    <section className={`card ${css.player}`}>
      <div className={css.bar}>
        <button type="button" className="btn-play" aria-label={on ? 'Dừng' : 'Nghe'} onClick={() => void st.play()} data-wait={loading != null}>{on ? <IconPause /> : <IconPlay />}</button>
        <div className="seg" role="group" aria-label="Nghe phần nào"><button type="button" aria-pressed={mode === 'doan'} onClick={() => st.setMode('doan')}>Lặp đoạn</button><button type="button" aria-pressed={mode === 'bai'} onClick={() => st.setMode('bai')}>Cả bài</button></div>
        <div className={css.wideOnly}><Tune song={song} /></div>
        <div className={css.hist}><button type="button" className={css.icon} disabled={!undo} aria-label="Hoàn tác" onClick={st.undo}><IconUndo /></button><button type="button" className={css.icon} disabled={!redo} aria-label="Làm lại" onClick={st.redo}><IconRedo /></button></div>
        <Strip song={song} />
      </div>
      {loading != null && <div className="bar" role="progressbar" aria-label="Đang tải tiếng nhạc cụ"><i style={{ width: loading * 100 + '%' }} /></div>}
      {err && <p className="error" role="alert">{err}</p>}
    </section>
    <div className={css.phoneOnly}><Tune song={song} /></div>
    </>
  );
}
