// Bảng sửa một lớp lấy từ file của người dùng: cắt đầu đuôi, lặp theo nhịp hay đặt từng tiếng, tốc độ gốc, cao độ.
import { useEffect, useRef, useState } from 'react';
import { IconPlay, IconStop } from '../../../components/Icons';
import Slider from '../../../components/Slider';
import { audioCtx } from '../../../lib/audio.ts';
import NoteBoard from '../NoteBoard';
import PlayPad from '../PlayPad';
import pn from '../PhoiNhac.module.css';
import { editLane, editTrack, type Part, type Song, type Track } from '../song';
import { useBeat, useLiveCanvas } from '../store';
import ToneSliders from '../ToneSliders';
import AddClip from './AddClip';
import { isGone, rawOf } from './bank.ts';
import { bpmFor, clipBars, guessBars, type Clip } from './clip.ts';
import css from './Clip.module.css';
import { drawTrim } from './drawClip.ts';
import { findTempo } from './tempo.ts';

const sec = (v: number) => `${v.toFixed(2).replace('.', ',')} giây`, MIN = 0.03;

/** Nghe riêng phần giữ lại của file, chưa kéo nhịp hay đổi cao độ. */
function useListen(c: Clip) {
  const { st } = useBeat(), [on, setOn] = useState(false), now = useRef<{ src: AudioBufferSourceNode; at: number } | null>(null);
  const stop = () => { const n = now.current; if (n) { n.src.onended = null; n.src.stop(); now.current = null; } setOn(false); };
  const play = () => { const b = rawOf(c); if (!b) return; st.stop(); const x = audioCtx(), src = x.createBufferSource(), g = x.createGain(); g.gain.value = Math.min(1.5, c.gain); src.buffer = b; src.connect(g).connect(st.player.output); src.start(0, c.from, c.to - c.from); src.onended = () => { now.current = null; setOn(false); g.disconnect(); }; now.current = { src, at: x.currentTime }; setOn(true); };
  useEffect(() => () => { const n = now.current; if (n) { n.src.onended = null; n.src.stop(); now.current = null; } }, [c.file]);
  return { on, toggle: () => (on ? stop() : play()), head: () => (now.current ? c.from + audioCtx().currentTime - now.current.at : -1) };
}

export default function ClipPanel({ song, part, t }: { song: Song; part: Part; t: Track }) {
  const { st, fitting } = useBeat(), c = t.clip!, [pad, setPad] = useState(false), [seek, setSeek] = useState(false), cv = useRef<HTMLCanvasElement>(null), hear = useListen(c), b = rawOf(c), loop = c.mode === 'lap', bars = clipBars(c, song.bpm);
  const set = (x: Partial<Clip>, key = '') => st.edit(s => { const now = s.tracks.find(y => y.id === t.id)?.clip; return now ? editTrack(s, t.id, { clip: { ...now, ...x } }) : s; }, key && key + t.id);
  useLiveCanvas(cv, x => drawTrim(x, rawOf(c), c.from, c.to, hear.head()));
  useEffect(() => { if (!hear.on) return; let id = 0; const f = () => { if (cv.current) drawTrim(cv.current, rawOf(c), c.from, c.to, hear.head()); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id); });
  const fit = (on: boolean) => set({ bpm: on ? bpmFor(c, guessBars(c.to - c.from, song.bpm)) : undefined });
  const long = (n: number) => set({ bpm: bpmFor(c, Math.max(1, Math.min(200, n))) }, 'o');
  async function find() { const raw = rawOf(c); if (!raw) return; setSeek(true); try { const r = await findTempo(raw, c.from, c.to); if (r.bpm) set({ bpm: r.bpm, from: Math.min(c.from + r.first, c.to - MIN) }); } finally { setSeek(false); } }
  if (isGone(c)) return <div className={`${pn.panel} stack`}><p className="error">File này không còn trên máy đang dùng. Chọn lại file để nghe tiếp.</p><AddClip t={t} /><ToneSliders song={song} t={t} /></div>;
  return (
    <div className={`${pn.panel} stack`}>
      <div className={css.wave}><canvas ref={cv} aria-hidden="true" /></div>
      <div className={pn.sliders}>
        <Slider label="Bắt đầu từ" value={c.from} min={0} max={c.dur} step={0.01} show={sec} def={0} set={v => set({ from: Math.min(v, c.to - MIN) }, 'dau')} />
        <Slider label="Kết thúc ở" value={c.to} min={0} max={c.dur} step={0.01} show={sec} def={c.dur} set={v => set({ to: Math.min(c.dur, Math.max(v, c.from + MIN)) }, 'cuoi')} />
      </div>
      <div className="row">
        <button type="button" disabled={!b} onClick={hear.toggle}>{hear.on ? <IconStop /> : <IconPlay />}{hear.on ? 'Dừng' : 'Nghe file'}</button>
        <div className="seg" role="group" aria-label="Cách dùng file"><button type="button" aria-pressed={loop} onClick={() => set({ mode: 'lap' })}>Lặp theo nhịp</button><button type="button" aria-pressed={!loop} onClick={() => set({ mode: 'tieng' })}>Đặt từng tiếng</button></div>
      </div>
      {loop ? <div className={css.fit}>
        <label className="check"><input type="checkbox" checked={c.bpm != null} onChange={e => fit(e.target.checked)} />Kéo cho khớp tốc độ bài</label>
        {c.bpm != null && <>
          <div className={pn.step} role="group" aria-label="File dài mấy ô nhịp"><button type="button" aria-label="Bớt một ô nhịp" disabled={bars <= 1} onClick={() => long(bars - 1)}>−</button><span>Dài <b>{bars}</b> ô</span><button type="button" aria-label="Thêm một ô nhịp" onClick={() => long(bars + 1)}>+</button></div>
          <label className={css.bpm}>Tốc độ gốc<input key={c.bpm} type="number" inputMode="decimal" min={30} max={300} step={0.01} defaultValue={Math.round(c.bpm * 100) / 100} onBlur={e => { const v = +e.target.value; if (v >= 30 && v <= 300 && Math.abs(v - c.bpm!) > 0.006) set({ bpm: v }); else e.target.value = String(Math.round(c.bpm! * 100) / 100); }} onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }} /></label>
        </>}
        {c.to - c.from > 8 && <button type="button" className="btn-outline" disabled={seek} onClick={() => void find()}>{seek ? 'Đang dò' : 'Dò tốc độ'}</button>}
        {fitting && <span className="small muted" role="status">Đang khớp nhịp</span>}
      </div> : <>
        <div className="row">
          <button type="button" aria-pressed={pad} className={pad ? 'btn-primary' : undefined} onClick={() => setPad(!pad)}>Chơi tay</button>
          <button type="button" className="btn-outline" onClick={() => st.edit(s => editLane(s, part.id, t.id, { on: true, notes: [] }))}>Xóa hết nốt</button>
          <label className="check"><input type="checkbox" checked={!!c.full} onChange={e => set({ full: e.target.checked })} />Ngân hết tiếng</label>
        </div>
        {pad && <PlayPad song={song} t={t} />}
        <NoteBoard song={song} part={part} t={t} />
      </>}
      <div className={pn.sliders}><Slider label="Cao độ" value={c.semi} min={-12} max={12} def={0} set={v => set({ semi: v }, 'cao')} show={v => (v ? `${v > 0 ? '+' : '−'}${Math.abs(v)} nửa cung` : 'Nguyên gốc')} /></div>
      <ToneSliders song={song} t={t} />
    </div>
  );
}
