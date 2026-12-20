import { useEffect, useRef, useState } from 'react';
import { audioCtx, noteName, pc, playNote, solName, yin } from '../lib/audio';
import { KEYS, useStored } from '../lib/storage';
import { IconPlay } from '../components/Icons';

const VOICES = [
  { v: '48,67', label: 'Nam (C3–G4)' }, { v: '55,74', label: 'Nữ (G3–D5)' },
  { v: '43,62', label: 'Nam trầm (G2–D4)' }, { v: '60,79', label: 'Nữ cao (C4–G5)' },
];
const HOLD = 1.2; // giây cần giữ đúng nốt

export default function SingPage() {
  const [voice, setVoice] = useStored('luyen-hat-giong', { v: '48,67' });
  const [onlyWhite, setOnlyWhite] = useState(false);
  const [anyOct, setAnyOct] = useState(true);
  const [auto, setAuto] = useState(true);
  const [target, setTarget] = useState<number | null>(null);
  const [micOn, setMicOn] = useState(false);
  const [cents, setCents] = useState<number | null>(null);
  const [hold, setHold] = useState(0);
  const [msg, setMsg] = useState('Bấm Nốt mới để bắt đầu');
  const [err, setErr] = useState('');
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
    setTarget(m); setHold(0); setStats(s => ({ ...s, tries: s.tries + 1 }));
    setMsg(st.current.stream ? 'Hát nốt này' : 'Nghe xong thì bật micro rồi hát');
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
    s.stream?.getTracks().forEach(t => t.stop()); s.stream = null; cancelAnimationFrame(s.raf);
    setMicOn(false); setCents(null);
  }
  async function toggleMic() {
    if (st.current.stream) { stopMic(); setMsg('Micro đang tắt'); return; }
    setErr('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const c = audioCtx(), an = c.createAnalyser(); an.fftSize = 2048;
      c.createMediaStreamSource(stream).connect(an);
      Object.assign(st.current, { stream, an, hist: [], last: performance.now() });
      setMicOn(true); setMsg(st.current.target == null ? 'Bấm Nốt mới để nghe nốt cần hát' : 'Hát nốt này');
      loop();
    } catch {
      setErr('Không mở được micro. Hãy cho phép micro trong cài đặt trình duyệt. Nếu đang xem trong claude.ai thì mở bản web riêng, vì claude.ai chặn micro.');
    }
  }
  useEffect(() => stopMic, []);

  const left = cents == null ? 50 : Math.max(2, Math.min(98, 50 + cents / 2));
  return (
    <div className="page">
      <header className="page-head">
        <h1>Hát theo nốt</h1>
        <p className="muted">Nghe một nốt, hát lại, kim sẽ chỉ bạn cao hay thấp bao nhiêu cent. Giữ trong ±20 cent đủ {HOLD} giây là tính đúng.</p>
      </header>
      <div className="grid2">
        <div className="card stack">
          <div><label htmlFor="hv">Giọng của bạn</label>
            <select id="hv" value={voice.v} onChange={e => setVoice({ v: e.target.value })}>{VOICES.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}</select></div>
          <label className="check"><input type="checkbox" checked={onlyWhite} onChange={e => setOnlyWhite(e.target.checked)} />Chỉ nốt tự nhiên (Đô Rê Mi Fa Sol La Si)</label>
          <label className="check"><input type="checkbox" checked={anyOct} onChange={e => setAnyOct(e.target.checked)} />Chấp nhận khác quãng tám</label>
          <label className="check"><input type="checkbox" checked={auto} onChange={e => setAuto(e.target.checked)} />Đúng rồi thì tự ra nốt mới</label>
          <p className="small muted">Nên đeo tai nghe để micro không bắt tiếng đàn phát ra.</p>
          {err && <p className="error">{err}</p>}
        </div>
        <div className="card stack" style={{ textAlign: 'center' }}>
          <div className="big-note">{target == null ? '–' : solName(target)}<small>{target == null ? 'chưa có nốt' : noteName(target)}</small></div>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn-primary" type="button" onClick={newNote}>Nốt mới</button>
            <button type="button" className="btn-play" aria-label="Nghe lại" disabled={target == null} onClick={() => target != null && playNote(target)}><IconPlay /></button>
            <button type="button" className={micOn ? 'btn-outline' : ''} onClick={toggleMic}>{micOn ? 'Tắt micro' : 'Bật micro'}</button>
          </div>
          <div>
            <div className="meter" aria-hidden="true"><div className="zone" /><div className="mid" /><div className="needle" style={{ left: left + '%', opacity: cents == null ? 0.3 : 1 }} /></div>
            <div className="row between tiny muted" style={{ marginTop: 4 }}><span>thấp 100 cent</span><span>đúng</span><span>cao 100 cent</span></div>
          </div>
          <div className="bar"><i style={{ width: Math.min(100, hold / HOLD * 100) + '%' }} /></div>
          <p className="msg" aria-live="polite">{msg}</p>
          <div className="stats">
            <div className="stat"><b>{stats.tries}</b><span>nốt đã ra</span></div>
            <div className="stat"><b>{stats.ok}</b><span>nốt hát đúng</span></div>
            <div className="stat"><b>{stats.ok ? Math.round(stats.sumAbs / stats.ok) + ' cent' : '–'}</b><span>lệch TB khi đúng</span></div>
          </div>
          <button type="button" className="btn-outline" onClick={() => setStats({ tries: 0, ok: 0, sumAbs: 0 })}>Xóa thống kê</button>
        </div>
      </div>
    </div>
  );
}
