// Khám phá giọng: nghe micro liên tục, báo nốt đang hát (lệch bao nhiêu cent) và gom các nốt đã giữ vững để đoán tông, loại giọng.
import { useEffect, useRef, useState } from 'react';
import { audioCtx, yin } from '../../lib/audio';
import { closeMic, MIC_ERROR, openMic } from '../../lib/mic';

export interface HeldNote { t0: number; t1: number; midi: number }
const MIN_HOLD = 0.15; // giây: giữ nốt ít nhất chừng này mới tính là một nốt

export function useVoiceExplorer() {
  const [on, setOn] = useState(false);
  const [live, setLive] = useState<number | null>(null);
  const [notes, setNotes] = useState<HeldNote[]>([]);
  const [err, setErr] = useState('');
  const st = useRef<{ stream?: MediaStream; an?: AnalyserNode; raf: number; win: number[]; cur: HeldNote | null; silent: number }>({ raf: 0, win: [], cur: null, silent: 0 });

  function flush() {
    const s = st.current, c = s.cur; s.cur = null;
    if (c && c.t1 - c.t0 >= MIN_HOLD) setNotes(ns => [...ns.slice(-399), c]);
  }

  function loop() {
    const s = st.current; if (!s.an) return;
    s.raf = requestAnimationFrame(loop);
    const buf = new Float32Array(s.an.fftSize); s.an.getFloatTimeDomainData(buf);
    const m = yin(buf, audioCtx().sampleRate), now = performance.now() / 1000;
    if (m == null) { // im lặng: giữ số cũ một chút cho đỡ nhấp nháy
      if (++s.silent > 8) { setLive(null); s.win = []; flush(); }
      return;
    }
    s.silent = 0;
    s.win = [...s.win.slice(-4), m];
    const med = [...s.win].sort((a, b) => a - b)[s.win.length >> 1];
    setLive(med);
    const n = Math.round(med);
    if (s.cur && Math.abs(med - s.cur.midi) <= 0.6) s.cur.t1 = now;
    else { flush(); s.cur = { t0: now, t1: now, midi: n }; }
  }

  async function start() {
    setErr('');
    try { const { stream, an } = await openMic(); st.current.stream = stream; st.current.an = an; } catch { setErr(MIC_ERROR); return; }
    st.current.raf = requestAnimationFrame(loop); setOn(true);
  }
  function stop() {
    const s = st.current; cancelAnimationFrame(s.raf); flush(); closeMic(s.stream); s.stream = undefined; s.an = undefined; s.win = [];
    setOn(false); setLive(null);
  }
  const clear = () => setNotes([]);

  useEffect(() => () => { cancelAnimationFrame(st.current.raf); closeMic(st.current.stream); }, []);
  return { on, live, notes, err, start, stop, clear };
}
