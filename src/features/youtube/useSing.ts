// Một lượt hát với YouTube: mở micro, cho video chạy, ghi âm và đo cao độ giọng. Video dừng hay đang quảng cáo thì ghi âm cũng dừng theo.
import { useEffect, useRef, useState } from 'react';
import { audioCtx, yin } from '../../lib/audio';
import { closeMic, MIC_ERROR, openMic } from '../../lib/mic';
import { arm, holdRecording } from '../../lib/recorder';
import { ENDED, PLAYING, type Tube } from './player';
import { HOP, summarize, type SingSummary } from './summary';

export const FROM = 'youtube'; // mã mục trong kho bản ghi âm
const STALL = 1200;            // ms: giờ của video đứng yên lâu hơn mức này là đang tải hoặc đang quảng cáo

export interface SingResult { sum: SingSummary | null; since: number; entry: number } // since: lúc bấm hát; entry: giây trên video lúc bạn cất giọng

interface Run { t: Tube; stream: MediaStream; an: AnalyserNode; raf: number; from: number | null; el: number; last: number; time: number; moved: number; running: boolean; track: number[]; win: number[]; quiet: number; since: number }

export function useSing(tube: Tube | null) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'singing'>('idle');
  const [running, setRunning] = useState(false);     // nhạc đang chạy và đang ghi âm
  const [live, setLive] = useState<number | null>(null);
  const [res, setRes] = useState<SingResult | null>(null);
  const [err, setErr] = useState('');
  const run = useRef<Run | null>(null), alive = useRef(true), begin = useRef(0); // begin: giây trên video lúc bắt đầu lượt trước, để Hát lại

  function setRun(r: Run, on: boolean) {
    if (r.running === on) return;
    r.running = on; holdRecording(!on); setRunning(on); if (!on) { r.win = []; setLive(null); }
  }

  function loop() {
    const r = run.current; if (!r) return;
    r.raf = requestAnimationFrame(loop);
    const now = performance.now(), dt = (now - r.last) / 1000, time = r.t.time(); r.last = now;
    if (time !== r.time) { r.time = time; r.moved = now; }
    const go = r.t.state() === PLAYING && r.moved > 0 && now - r.moved < STALL;
    if (go && r.from == null) r.from = time;
    setRun(r, go);
    if (!go) return;
    r.el += dt;
    const buf = new Float32Array(r.an.fftSize); r.an.getFloatTimeDomainData(buf);
    const m = yin(buf, audioCtx().sampleRate), i = Math.round(r.el / HOP);
    let v = NaN;
    if (m != null) { r.win = [...r.win.slice(-4), m]; v = [...r.win].sort((a, b) => a - b)[r.win.length >> 1]; r.quiet = 0; setLive(v); }
    else if (++r.quiet > 8) { r.win = []; setLive(null); }
    while (r.track.length <= i) r.track.push(v); // lấp các khung bị nhảy qua giữa hai lần vẽ
  }

  async function start(echo: boolean) {
    if (!tube || phase !== 'idle') return;
    setErr(''); setPhase('opening');
    const again = res != null, since = Date.now(); let mic: Awaited<ReturnType<typeof openMic>>;
    arm(FROM); // luôn ghi âm: bản ghi là kết quả chính của mục này
    try { mic = await openMic(echo); } catch { arm(null); if (alive.current) { setErr(MIC_ERROR); setPhase('idle'); } return; }
    if (!alive.current) { arm(null); closeMic(mic.stream); return; } // đã rời trang trong lúc hỏi quyền micro
    holdRecording(true); // chờ nhạc chạy thật rồi mới ghi, để bản ghi khớp với video
    if (again || tube.state() === ENDED) tube.seek(begin.current); else begin.current = tube.time();
    run.current = { t: tube, ...mic, raf: 0, from: null, el: 0, last: performance.now(), time: tube.time(), moved: 0, running: false, track: [], win: [], quiet: 0, since };
    setRes(null); setPhase('singing'); tube.play();
    run.current.raf = requestAnimationFrame(loop);
  }

  /** Tắt micro và cất bản ghi. */
  function close(): Run | null {
    const r = run.current; if (!r) return null;
    run.current = null; cancelAnimationFrame(r.raf); closeMic(r.stream); arm(null);
    return r;
  }
  function finish() {
    const r = close(); if (!r) return;
    r.t.pause(); setPhase('idle'); setRunning(false); setLive(null);
    const sum = summarize(Float32Array.from(r.track));
    if (r.el < 1) setErr('Chưa ghi được gì vì video chưa chạy. Bấm phát trên video rồi hát lại nhé.');
    else setRes({ sum, since: r.since, entry: (r.from ?? 0) + (sum?.first ?? 0) });
  }

  /** Trình phát báo đổi trạng thái: dừng thì ngừng ghi ngay, hết video thì kết thúc lượt hát. */
  function onState(s: number) {
    const r = run.current; if (!r) return;
    if (s === ENDED && r.el > 1) finish(); else if (s !== PLAYING) setRun(r, false);
  }

  /** Video báo lỗi giữa chừng: tắt micro, phần đã hát (nếu có) vẫn được giữ. */
  const onError = () => { if (run.current) { finish(); setErr(''); } };

  useEffect(() => {
    alive.current = true;
    const hide = () => { if (document.hidden) { run.current?.t.pause(); } }; // không phát khi video không còn trên màn hình
    document.addEventListener('visibilitychange', hide);
    return () => { alive.current = false; document.removeEventListener('visibilitychange', hide); close(); };
  }, []);

  return { phase, running, live, res, err, start, finish, onState, onError };
}
