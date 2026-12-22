// Chạy bài đo quãng giọng bằng micro: nghe cao độ liên tục, chỉ nhận nốt giữ vững khoảng nửa giây, ghi lại nốt thấp nhất và cao nhất.
import { useEffect, useRef, useState } from 'react';
import { audioCtx, yin } from '../../lib/audio';
import { closeMic, MIC_ERROR, openMic } from '../../lib/mic';

export type Phase = 'idle' | 'low' | 'high' | 'done';
const HOLD = 0.45; // giây phải giữ nốt thì mới tính

export function useRangeTest() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [live, setLive] = useState<number | null>(null);    // cao độ đang nghe (số MIDI có phần lẻ)
  const [low, setLow] = useState<number | null>(null);
  const [high, setHigh] = useState<number | null>(null);
  const [err, setErr] = useState('');
  const st = useRef<{ stream?: MediaStream; an?: AnalyserNode; raf: number; hist: { t: number; m: number }[]; phase: Phase }>({ raf: 0, hist: [], phase: 'idle' });

  function loop() {
    const s = st.current; if (!s.an) return;
    s.raf = requestAnimationFrame(loop);
    const buf = new Float32Array(s.an.fftSize); s.an.getFloatTimeDomainData(buf);
    const m = yin(buf, audioCtx().sampleRate), now = performance.now() / 1000;
    setLive(m);
    if (m == null) { s.hist = []; return; }
    s.hist.push({ t: now, m }); s.hist = s.hist.filter(h => now - h.t <= HOLD);
    if (now - s.hist[0].t < HOLD * 0.9) return;
    const ms = s.hist.map(h => h.m).sort((a, b) => a - b), med = ms[ms.length >> 1];
    if (ms[ms.length - 1] - ms[0] > 1.2) return; // chưa giữ vững (đang trượt hoặc lệch quãng 8)
    const n = Math.round(med);
    if (s.phase === 'low') setLow(v => (v == null || n < v ? n : v));
    if (s.phase === 'high') setHigh(v => (v == null || n > v ? n : v));
  }

  async function start(p: 'low' | 'high') {
    setErr('');
    const s = st.current;
    if (!s.an) {
      try { const { stream, an } = await openMic(); s.stream = stream; s.an = an; } catch { setErr(MIC_ERROR); return; }
      s.raf = requestAnimationFrame(loop);
    }
    s.phase = p; s.hist = []; setPhase(p);
    if (p === 'low') setLow(null); else setHigh(null);
  }

  function stop() {
    const s = st.current;
    cancelAnimationFrame(s.raf); closeMic(s.stream); s.stream = undefined; s.an = undefined; s.phase = 'idle'; setLive(null);
  }

  /** Xong bước đang đo: từ nốt thấp chuyển sang nốt cao, xong nốt cao thì tắt micro. */
  function next() {
    if (st.current.phase === 'low') { void start('high'); return; }
    stop(); setPhase('done');
  }

  function reset() { stop(); setPhase('idle'); setLow(null); setHigh(null); }

  useEffect(() => () => { cancelAnimationFrame(st.current.raf); closeMic(st.current.stream); }, []);
  return { phase, live, low, high, err, start, next, reset };
}
