// Chạy một lượt tập: đếm vào, gõ nhịp, phát nhạc kèm, nghe micro, chấm từng nhát ngay trong lúc quạt. Trang gọi start/stop, xong thì nhận onFinish.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { audioCtx, newBus } from '../../lib/audio';
import { closeMic, MIC_ERROR, openMic } from '../../lib/mic';
import { loadWorklet } from '../phong-thu/player';
import { ChordEar, judgeChord } from './chroma';
import { drawLane } from './draw';
import type { Job } from './job';
import { bestShift, matchStrums, reach, type Mark } from './match';
import { clickDelay, OnsetEar } from './onset';
import { summarize, type StrumResult } from './result';
import { loadGuitar, strum, tick } from './sound';

export type Phase = 'idle' | 'opening' | 'demo' | 'play';
export interface Opts { tol: number; click: number; music: number } // tol: giây; click, music: độ to 0..1
export interface Start { job: Job; music: AudioBuffer | null }

interface Mic { stream: MediaStream; ear: OnsetEar; chord: ChordEar; close: () => void }
interface Run { job: Job; opts: Opts; t0: number; raf: number; timer: number; bus: GainNode; clicks: GainNode; mic: Mic | null; delay: number; synced: boolean; checked: boolean; seen: number; marks: (Mark | undefined)[]; got: number[]; next: [number, number]; src: AudioBufferSourceNode | null }

async function listenMic(): Promise<Mic> {
  const c = audioCtx(); await loadWorklet();
  const { stream } = await openMic(), src = c.createMediaStreamSource(stream), cap = new AudioWorkletNode(c, 'phong-thu-thu', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }), mute = c.createGain();
  const ear = new OnsetEar(c.sampleRate), chord = new ChordEar(c.sampleRate);
  cap.port.onmessage = (e: MessageEvent<{ at: number; x: Float32Array }>) => { ear.push(e.data.x, e.data.at); chord.push(e.data.x, e.data.at); };
  mute.gain.value = 0; src.connect(cap).connect(mute).connect(c.destination);
  return { stream, ear, chord, close: () => { cap.port.onmessage = null; src.disconnect(); cap.disconnect(); mute.disconnect(); closeMic(stream); } };
}
/** Độ trễ máy tự báo: từ lúc hẹn phát tới lúc tai nghe thấy, cộng từ lúc gảy tới lúc máy nhận. */
const guessDelay = (s: MediaStream) => { const c = audioCtx(); return (c.outputLatency || c.baseLatency || 0.02) + ((s.getAudioTracks()[0]?.getSettings() as { latency?: number } | undefined)?.latency ?? 0.01); };

/** Các nhát nghe được, đổi sang giây của lượt tập. */
const onsets = (r: Run) => r.mic!.ear.found.map(o => ({ t: o.t - r.t0 - r.delay, s: o.s }));

export function useStrum(canvas: RefObject<HTMLCanvasElement | null>, onFinish: (r: StrumResult) => void) {
  const [phase, setPhase] = useState<Phase>('idle'), [bar, setBar] = useState(-1), [err, setErr] = useState(''), [last, setLast] = useState<Mark | null>(null);
  const run = useRef<Run | null>(null), turn = useRef(0), done = useRef(onFinish);
  useEffect(() => { done.current = onFinish; });

  function stop() {
    turn.current++; const r = run.current; run.current = null; setPhase('idle'); setBar(-1); setLast(null); if (!r) return;
    cancelAnimationFrame(r.raf); clearInterval(r.timer); try { r.src?.stop(); } catch { /* chưa phát */ } r.bus.disconnect(); r.clicks.disconnect(); r.mic?.close();
  }
  const stopRef = useRef(stop); useEffect(() => { stopRef.current = stop; }); useEffect(() => () => stopRef.current(), []);

  /** Hẹn tiếng gõ và đàn mẫu trước 0,4 giây, để rời trang thì dừng được ngay. */
  function pump(r: Run) {
    const c = audioCtx(), to = c.currentTime - r.t0 + 0.4, all = [...r.job.count.map(t => ({ t, strong: true })), ...r.job.beats];
    while (r.next[0] < all.length && all[r.next[0]].t < to) { const b = all[r.next[0]++]; if (r.t0 + b.t > c.currentTime - 0.05) tick(Math.max(c.currentTime, r.t0 + b.t), b.strong, r.clicks); }
    if (r.mic) return;
    while (r.next[1] < r.job.strokes.length && r.job.strokes[r.next[1]].t < to) {
      const s = r.job.strokes[r.next[1]++], p = r.job.parts.find(x => s.t >= x.t0 - 0.01 && s.t < x.t1 - 0.01), n = r.job.strokes[r.next[1]]?.t ?? s.t + 1.6;
      if (p) strum(p.notes, s.up, Math.max(c.currentTime, r.t0 + s.t), r.t0 + Math.min(n, s.t + 2.5), r.src ? 0.35 : 0.5, r.bus);
    }
  }

  /** Đọc các nhát mới nghe được và chấm lại các nhát gần đây. */
  function judge(r: Run, now: number) {
    const m = r.mic!, want = r.job.strokes.map(s => s.t);
    if (!r.checked && now > 0.05 + r.delay) { // vừa đếm xong: lấy độ trễ từ tiếng gõ nếu loa đang mở
      r.checked = true; const d = clickDelay(m.ear, r.job.count.map(t => r.t0 + t)); if (d != null && d > -0.005) { r.delay = Math.max(0, d); r.synced = true; }
    }
    if (!r.checked) return;
    if (!r.synced && m.ear.found.length !== r.seen) { // đeo tai nghe: tự dời cho khớp nhất với những nhát đã quạt
      r.seen = m.ear.found.length; const g = onsets(r).filter(o => o.t > -0.2).map(o => o.t); if (g.length >= 4) r.delay = Math.max(0, r.delay + bestShift(want.filter(t => t < now + 0.5), g));
    }
    const all = onsets(r), from = now - 3; r.got = all.filter(o => o.t > now - 4).map(o => o.t);
    const lo = want.findIndex(t => t >= from), hi = want.findIndex(t => t > now - r.delay); if (lo < 0) return;
    const part = want.slice(lo, hi < 0 ? want.length : hi), res = matchStrums(part, all.filter(o => o.t > from - 0.1), r.opts.tol);
    part.forEach((t, i) => { const h = res.hits[i], over = now - r.delay > t + reach(want, lo + i) + 0.12; if (h.mark !== 'miss' || over) { if (r.marks[lo + i] !== h.mark) { r.marks[lo + i] = h.mark; setLast(h.mark); } } });
  }

  function finish(r: Run) {
    const m = r.mic!, want = r.job.strokes.map(s => s.t);
    let all = onsets(r); if (!r.synced) { r.delay = Math.max(0, r.delay + bestShift(want, all.filter(o => o.t > -0.2).map(o => o.t))); all = onsets(r); }
    const matched = matchStrums(want, all, r.opts.tol), shift = r.t0 + r.delay;
    const chords = r.job.parts.map(p => judgeChord(m.chord.mean(shift + p.t0 + Math.min(0.12, (p.t1 - p.t0) * 0.15), shift + p.t1 - 0.03), p.notes));
    // Tiếng gõ mà lọt cả vào dải nghe đàn, hoặc đang phát nhạc bài qua loa, thì kết quả kém tin
    const leak = r.job.count.filter(t => all.some(o => Math.abs(o.t - t) < 0.025)).length >= r.job.count.length - 1;
    const res = summarize(r.job, matched, chords, { tuning: m.chord.tuning(), delay: Math.round(r.delay * 1000), synced: r.synced, bleed: r.synced && (leak || !!r.src) });
    const cv = canvas.current; stop(); if (cv) drawLane(cv, r.job, null, res.hits.map(h => h.mark)); done.current(res);
  }

  function loop() {
    const r = run.current; if (!r) return; r.raf = requestAnimationFrame(loop);
    const now = audioCtx().currentTime - r.t0; if (r.mic) judge(r, now);
    const heard = now - (r.mic ? 0 : audioCtx().outputLatency || 0); // vẽ khớp với lúc tai nghe thấy
    let b = -1; for (let i = 0; i < r.job.bars.length && r.job.bars[i] <= heard; i++) b = i; setBar(b);
    if (canvas.current) drawLane(canvas.current, r.job, heard, r.marks, r.got);
    if (now > r.job.end + (r.mic ? 0.45 + r.delay : 0.6)) { if (r.mic) finish(r); else stop(); }
  }

  /** make: dựng lịch (có thể phải chờ đọc nhạc). demo: chỉ nghe mẫu, không mở micro. */
  async function start(make: () => Promise<Start>, opts: Opts, demo: boolean) {
    stop(); setErr(''); setPhase('opening'); const me = turn.current, gone = () => turn.current !== me;
    let mic: Mic | null = null, got: Start; audioCtx(); // mở âm thanh ngay trong lúc bấm, iPhone mới cho phát
    try { got = await make(); } catch (e) { if (!gone()) { setErr((e as Error).message); setPhase('idle'); } return; }
    if (demo) await loadGuitar(); else try { if (!gone()) mic = await listenMic(); } catch { if (!gone()) { setErr(MIC_ERROR); setPhase('idle'); } return; }
    if (gone()) { mic?.close(); return; }
    const c = audioCtx(), bus = newBus(), clicks = newBus(), { job, music } = got, t0 = c.currentTime + 0.4 - job.count[0]; clicks.gain.value = opts.click;
    let src: AudioBufferSourceNode | null = null; if (music) { const g = c.createGain(); g.gain.value = opts.music; src = c.createBufferSource(); src.buffer = music; src.connect(g).connect(bus); src.start(t0); }
    const r: Run = { job, opts, t0, raf: 0, timer: 0, bus, clicks, mic, delay: mic ? guessDelay(mic.stream) : 0, synced: false, checked: false, seen: 0, marks: [], got: [], next: [0, 0], src };
    run.current = r; r.timer = window.setInterval(() => pump(r), 60); pump(r); setPhase(demo ? 'demo' : 'play'); loop();
  }

  return { phase, bar, err, last, start, stop };
}
