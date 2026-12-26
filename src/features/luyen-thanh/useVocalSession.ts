// Chạy một buổi luyện thanh: mở micro, hẹn giờ tiếng đàn từng lượt, đo cao độ, chấm từng nốt, quyết định lượt sau.
// Không có giao diện: trang gọi start/stop và đọc running, live; khi xong gọi onFinish.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { audioCtx, newBus, noteName, playNote } from '../../lib/audio';
import { openEar, type LiveEar } from '../../lib/f0';
import { warmPiano } from '../../lib/piano';
import { closeMic, MIC_ERROR } from '../../lib/mic';
import { drawVocal, SOLFA } from './draw';
import { centsOff, decideDir, repNotes, scoreNote, summarize, type Frame, type NoteScore, type Plan, type Summary } from './score';
import type { VocalConfig } from './settings';

export type VocalResult = Summary & { plan: Plan; scores: NoteScore[] };

interface Session {
  cfg: VocalConfig; plan: Plan; start: number; frames: Frame[]; scores: NoteScore[]; bus: GainNode; raf: number;
  hist: number[]; last: number; root: number; dir: 1 | -1; reps: number; repsDone: number; decided: number; turns: number; note: string;
}

/** Thêm lượt tiếp theo vào lịch và hẹn giờ tiếng đàn. */
function addRep(s: Session) {
  const c = audioCtx(), x = repNotes(s.cfg.v, s.root, s.repsDone, s.plan.end, s.plan.beat, s.cfg.lyrics);
  for (const n of x.notes) if (n.cue || s.cfg.accompany) playNote(n.midi, s.start - c.currentTime + n.t0, Math.max(0.25, Math.min(n.t1 - n.t0, 2.5)), s.bus, n.cue ? 0.4 : 0.28);
  s.plan.notes.push(...x.notes); s.plan.end = x.end; s.repsDone++;
}

/** Quyết định lượt sau: lên, xuống, hay dừng. Gọi khi nốt cuối của lượt hiện tại bắt đầu. */
function planNext(s: Session) {
  const { v, adapt, descend, streak, nReps, lo, hi } = s.cfg;
  if (s.repsDone >= s.reps) return;
  const top = Math.max(...v.steps.map(x => x[0]));
  if (adapt) {
    const cur = s.plan.notes.map((n, i) => ({ n, sc: s.scores[i] })).filter(x => x.n.rep === s.repsDone - 1 && !x.n.cue && x.sc);
    const d = decideDir(cur.map(x => ({ midi: x.n.midi, hit: x.sc.hit })), s.dir, streak);
    if (d.why) { s.turns++; s.note = d.why === 'cao' ? 'Trượt nốt cao liên tiếp, lượt sau đi xuống' : 'Trượt nốt trầm liên tiếp, lượt sau đi lên'; }
    s.dir = d.dir;
    if (s.turns >= 3) return; // đổi hướng 3 lần thì dừng cho đỡ mệt
  } else if (descend && s.repsDone === nReps) s.dir = -1;
  let r = s.root + s.dir;
  if (r + top > hi || r < lo) { if (!adapt) return; s.dir = (s.dir * -1) as 1 | -1; r = s.root + s.dir; }
  s.root = r; addRep(s);
}

/** Dòng chữ hướng dẫn trong lúc hát. */
function liveText(s: Session, t: number, med: number | null) {
  const cur = s.plan.notes.find(n => t >= n.t0 && t < n.t1);
  if (cur && !cur.cue) {
    if (med == null) return `Hát “${cur.lyric ?? ''}” ở nốt ${SOLFA(cur.midi)} (${noteName(cur.midi)})`;
    const cc = Math.round(centsOff(med, cur.midi, s.cfg.anyOct));
    return Math.abs(cc) <= s.cfg.tol ? `${SOLFA(cur.midi)}: đúng (${cc > 0 ? '+' : ''}${cc} cent)` : `${SOLFA(cur.midi)}: ${cc < 0 ? 'thấp' : 'cao'} ${Math.abs(cc)} cent`;
  }
  if (t < s.plan.countIn) return 'Chuẩn bị… ' + (4 - Math.floor(t / s.plan.beat));
  return s.note || 'Nghe nốt mồi';
}

export function useVocalSession(canvas: RefObject<HTMLCanvasElement | null>, onFinish: (r: VocalResult, cfg: VocalConfig) => void) {
  const [running, setRunning] = useState(false);
  const [live, setLive] = useState('');
  const [err, setErr] = useState('');
  const sess = useRef<Session | null>(null);
  const mic = useRef<{ stream: MediaStream; ear: LiveEar } | null>(null);
  useEffect(warmPiano, []);
  const finishRef = useRef(onFinish);
  useEffect(() => { finishRef.current = onFinish; });

  function stop() {
    const s = sess.current; if (!s) return;
    cancelAnimationFrame(s.raf); s.bus.disconnect(); closeMic(mic.current?.stream); mic.current = null; sess.current = null; setRunning(false); setLive('');
  }
  const stopRef = useRef(stop);
  useEffect(() => { stopRef.current = stop; });
  useEffect(() => () => { stopRef.current(); closeMic(mic.current?.stream); }, []);

  function loop() {
    const s = sess.current; if (!s) return;
    s.raf = requestAnimationFrame(loop);
    const c = audioCtx(), t = c.currentTime - s.start, ear = mic.current?.ear;
    if (ear && t - s.last >= 0.03) {
      s.last = t;
      const m = ear.read();
      if (m == null) s.hist = []; else { s.hist.push(m); if (s.hist.length > 3) s.hist.shift(); }
      const med = s.hist.length ? s.hist.slice().sort((a, b) => a - b)[s.hist.length >> 1] : null;
      s.frames.push({ t: t - ear.lag, m: med }); // nốt vừa đọc thật ra được hát trước đó một chút
      setLive(liveText(s, t, med));
      if (s.plan.notes.find(n => t >= n.t0 && t < n.t1)?.cue) s.note = '';
    }
    const lastRep = s.repsDone - 1;
    if (s.decided < lastRep) {
      const repN = s.plan.notes.filter(n => n.rep === lastRep), final = repN[repN.length - 1];
      if (t >= final.t0 + 0.15) { s.decided = lastRep; planNext(s); }
    }
    s.plan.notes.forEach((n, i) => {
      if (!s.scores[i] && t > n.t1 + 0.15) { const r = scoreNote(n, s.frames, s.cfg.tol, s.cfg.anyOct); s.scores[i] = { idx: i, ...r, hit: r.score >= 0.5 }; }
    });
    if (canvas.current) drawVocal(canvas.current, s.plan, t, s.frames, s.scores, false, s.cfg.anyOct);
    if (t > s.plan.end + 0.2) {
      finishRef.current({ ...summarize(s.plan, s.scores), plan: s.plan, scores: s.scores }, s.cfg);
      stop();
    }
  }

  async function start(cfg: VocalConfig) {
    setErr('');
    if (!mic.current) {
      try { mic.current = await openEar(); } catch { setErr(MIC_ERROR); return false; }
    }
    // Lịch được dựng từng lượt một để có thể đổi hướng giữa chừng.
    const c = audioCtx(), bus = newBus(), t0 = c.currentTime + 0.4, beat = 60 / cfg.bpm;
    const plan: Plan = { notes: [], end: 4 * beat, beat, countIn: 4 * beat };
    for (let i = 0; i < 4; i++) playNote(84, 0.4 + i * beat, 0.08, bus, 0.25);
    const total = cfg.adapt ? Math.max(cfg.nReps, 5) * 2 - 1 : cfg.descend ? cfg.nReps * 2 - 1 : cfg.nReps;
    sess.current = { cfg, plan, start: t0, frames: [], scores: [], bus, raf: 0, hist: [], last: 0,
      root: cfg.root, dir: 1, reps: total, repsDone: 0, decided: -1, turns: 0, note: '' };
    addRep(sess.current);
    setRunning(true);
    loop();
    return true;
  }

  return { running, live, err, start, stop };
}
