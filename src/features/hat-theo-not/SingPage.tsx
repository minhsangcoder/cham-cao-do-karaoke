// Trang Hát theo nốt: ra một nốt, nghe micro và chỉ kim lệch cent, giữ đúng đủ lâu thì tính đúng.
import { useEffect, useRef, useState } from 'react';
import { audioCtx, noteName, pc, playNote, solName, yin } from '../../lib/audio';
import { KEYS, useStored } from '../../lib/storage';
import { closeMic, MIC_ERROR, openMic } from '../../lib/mic';
import { HAT_NOT } from '../../content/huong-dan';
import { burst } from '../../lib/fx';
import { IconPlay } from '../../components/Icons';
import PageHead from '../../components/PageHead';
import { RecordToggle, TakeList } from '../../components/Recorder';
import css from './HatTheoNot.module.css';

const VOICES = [
  { v: '48,67', label: 'Nam (C3–G4)' }, { v: '55,74', label: 'Nữ (G3–D5)' },
  { v: '43,62', label: 'Nam trầm (G2–D4)' }, { v: '60,79', label: 'Nữ cao (C4–G5)' },
];
const HOLD = 1.2; // giây cần giữ đúng nốt

export default function SingPage() {
  const [voice, setVoice] = useStored(KEYS.voice, { v: '48,67' });
  const [onlyWhite, setOnlyWhite] = useState(false);
  const [anyOct, setAnyOct] = useState(true);
  const [auto, setAuto] = useState(true);
  const [target, setTarget] = useState<number | null>(null);
  const [micOn, setMicOn] = useState(false);
  const [cents, setCents] = useState<number | null>(null);
  const [hold, setHold] = useState(0);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [good, setGood] = useState(false); // vừa hát đúng: chữ nảy lên
  const big = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useStored(KEYS.sing, { tries: 0, ok: 0, sumAbs: 0 });

  const st = useRef({ stream: null as MediaStream | null, an: null as AnalyserNode | null, raf: 0, hist: [] as number[], hold: 0, last: 0, done: false, target: null as number | null, anyOct: true, auto: true });
  useEffect(() => { st.current.anyOct = anyOct; st.current.auto = auto; }, [anyOct, auto]);

  function newNote() {
    const [lo, hi] = voice.v.split(',').map(Number);
    const pool: number[] = [];
    for (let m = lo; m <= hi; m++) if (!onlyWhite || [0, 2, 4, 5, 7, 9, 11].includes(pc(m))) pool.push(m);
    let m: number;
    do { m = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && m === st.current.target);
    Object.assign(st.current, { target: m, done: false, hold: 0 });
    setTarget(m); setHold(0); setGood(false); setStats(s => ({ ...s, tries: s.tries + 1 }));
    setMsg(st.current.stream ? 'Hát nốt này' : 'Bật micro rồi hát lại nốt này');
    playNote(m);
  }

  function loop() {
    const s = st.current; s.raf = requestAnimationFrame(loop);
    const now = performance.now(), dt = (now - s.last) / 1000;
    if (dt < 0.05 || !s.an) return; s.last = now;
    const buf = new Float32Array(s.an.fftSize); s.an.getFloatTimeDomainData(buf);
    const m = yin(buf, audioCtx().sampleRate);
    if (m == null || s.target == null) { s.hist = []; s.hold = Math.max(0, s.hold - dt); setHold(s.hold); setCents(null); return; }
    s.hist.push(m); if (s.hist.length > 5) s.hist.shift();
    const med = s.hist.slice().sort((a, b) => a - b)[s.hist.length >> 1];
    let diff = med - s.target, oct = 0;
    if (s.anyOct) { oct = Math.round(diff / 12); diff -= oct * 12; }
    const c = Math.round(diff * 100); setCents(c);
    if (s.done) return;
    if (Math.abs(c) <= 20) {
      s.hold += dt;
      setMsg('Đúng rồi, giữ nguyên' + (oct ? ` (${oct > 0 ? 'cao' : 'thấp'} hơn ${Math.abs(oct)} quãng tám)` : ''));
      if (s.hold >= HOLD) {
        s.done = true; setStats(x => ({ ...x, ok: x.ok + 1, sumAbs: x.sumAbs + Math.abs(c) }));
        setGood(true); burst(big.current);
        setMsg(`Chuẩn! Lệch ${c > 0 ? '+' : ''}${c} cent`);
        if (s.auto) setTimeout(() => { if (st.current.stream) newNoteRef.current(); }, 1200);
      }
    } else {
      s.hold = Math.max(0, s.hold - dt);
      setMsg(Math.abs(c) > 100 ? `Đang hát ${solName(Math.round(med))} (${noteName(Math.round(med))}), cần ${solName(s.target)}`
        : c < 0 ? `Thấp ${-c} cent, nâng lên chút` : `Cao ${c} cent, hạ xuống chút`);
    }
    setHold(s.hold);
  }
  const newNoteRef = useRef(newNote);
  useEffect(() => { newNoteRef.current = newNote; });

  function stopMic() {
    const s = st.current;
    closeMic(s.stream); s.stream = null; cancelAnimationFrame(s.raf);
    setMicOn(false); setCents(null);
  }
  async function toggleMic() {
    if (st.current.stream) { stopMic(); setMsg('Micro đang tắt'); return; }
    setErr('');
    try {
      const { stream, an } = await openMic();
      Object.assign(st.current, { stream, an, hist: [], last: performance.now() });
      setMicOn(true); setMsg(st.current.target == null ? 'Bấm Nốt mới để nghe nốt cần hát' : 'Hát nốt này');
      loop();
    } catch {
      setErr(MIC_ERROR);
    }
  }
  useEffect(() => stopMic, []);

  const left = cents == null ? 50 : Math.max(2, Math.min(98, 50 + cents / 2));
  return (
    <div className="page">
      <PageHead title="Hát theo nốt" guide={HAT_NOT} />
      <div className="grid2 play">
        <div className="card stack center">
          <div className="big-note" ref={big}>{target == null ? <span className="muted">♪</span> : solName(target)}<small>{target == null ? 'bấm Nốt mới' : noteName(target)}</small></div>
          <div className="row center">
            <button className="btn-primary" type="button" onClick={newNote}>Nốt mới</button>
            <button type="button" className="btn-play" aria-label="Nghe lại" disabled={target == null} onClick={() => target != null && playNote(target)}><IconPlay /></button>
            <button type="button" className={micOn ? 'btn-outline' : ''} onClick={toggleMic}>{micOn ? 'Tắt micro' : 'Bật micro'}</button>
            <RecordToggle from="hat-theo-not" />
          </div>
          <div>
            <div className="meter" aria-hidden="true"><div className="zone" /><div className="mid" /><div className="needle" style={{ left: left + '%', opacity: cents == null ? 0.3 : 1 }} /></div>
            <div className={`row between tiny muted ${css.scale}`}><span>thấp 100 cent</span><span>đúng</span><span>cao 100 cent</span></div>
          </div>
          <div className="bar"><i style={{ width: Math.min(100, hold / HOLD * 100) + '%' }} /></div>
          <p key={good ? 'dung' : 'dang'} className={'msg' + (good ? ' good' : '')} aria-live="polite">{msg}</p>
          {err && <p className="error">{err}</p>}
        </div>
        <div className="card stack">
          <div><label htmlFor="hv">Giọng của bạn</label>
            <select id="hv" value={voice.v} onChange={e => setVoice({ v: e.target.value })}>{VOICES.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}</select></div>
          <label className="check"><input type="checkbox" checked={onlyWhite} onChange={e => setOnlyWhite(e.target.checked)} />Chỉ nốt tự nhiên</label>
          <label className="check"><input type="checkbox" checked={anyOct} onChange={e => setAnyOct(e.target.checked)} />Chấp nhận khác quãng tám</label>
          <label className="check"><input type="checkbox" checked={auto} onChange={e => setAuto(e.target.checked)} />Đúng thì tự ra nốt mới</label>
          <div className="stats">
            <div className="stat"><b>{stats.tries}</b><span>nốt đã ra</span></div>
            <div className="stat"><b>{stats.ok}</b><span>nốt hát đúng</span></div>
            <div className="stat"><b>{stats.ok ? Math.round(stats.sumAbs / stats.ok) + ' cent' : '–'}</b><span>lệch TB</span></div>
          </div>
          <button type="button" className="btn-outline" onClick={() => setStats({ tries: 0, ok: 0, sumAbs: 0 })}>Xóa thống kê</button>
        </div>
      </div>
      <TakeList from="hat-theo-not" />
    </div>
  );
}
