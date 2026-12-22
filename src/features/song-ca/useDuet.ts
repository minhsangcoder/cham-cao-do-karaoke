// Chạy một lần song ca: phát bản ca sĩ, nghe micro cùng lúc, ghi đường cao độ của bạn theo đúng giây đang phát, cuối bài thì chấm.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { audioCtx, yin } from '../../lib/audio';
import { compare, HOP, type CompareResult } from '../../lib/compare';
import type { Key } from '../../lib/key';
import { closeMic, MIC_ERROR, openMic } from '../../lib/mic';
import { pitchAt } from '../../lib/notes';
import { seekPlay } from '../../lib/usePlayhead';
import { frameStats, liveMatch, type FrameStats, type LiveMatch } from './match';
import { keyOfTrack, type Prepared } from './prepare';

export interface DuetResult { res: CompareResult; user: Float32Array; frames: FrameStats; userKey: Key | null }
export interface DuetOpts { tol: number; keyFree: boolean; echo: boolean }
interface Live { t: number; you: number | null; singer: number | null; match: LiveMatch | null; both: number; name: number; oct: number; userKey: Key | null }
const EMPTY: Live = { t: 0, you: null, singer: null, match: null, both: 0, name: 0, oct: 0, userKey: null };

export function useDuet(p: Prepared, audio: RefObject<HTMLAudioElement | null>, opts: DuetOpts) {
  const [phase, setPhase] = useState<'idle' | 'singing' | 'done'>('idle');
  const [live, setLive] = useState<Live>(EMPTY);
  const [out, setOut] = useState<DuetResult | null>(null);
  const [err, setErr] = useState('');
  const n = Math.ceil((p.end - p.start) / HOP) + 1;
  const st = useRef({ raf: 0, stream: undefined as MediaStream | undefined, an: undefined as AnalyserNode | undefined, track: new Float32Array(0), last: -1, max: -1, win: [] as number[], frame: 0, live: EMPTY });

  function loop() {
    const s = st.current, a = audio.current; if (!s.an || !a) return;
    s.raf = requestAnimationFrame(loop);
    const t = a.currentTime - p.start;
    if (t >= p.end - p.start - 0.02 || a.ended) { finish(); return; }
    if (a.paused || t < 0) return;
    const buf = new Float32Array(s.an.fftSize); s.an.getFloatTimeDomainData(buf);
    const m = yin(buf, audioCtx().sampleRate), i = Math.round(t / HOP);
    let you: number | null = null;
    if (m != null) {
      s.win = [...s.win.slice(-4), m]; you = [...s.win].sort((x, y) => x - y)[s.win.length >> 1];
      const from = i - s.last <= 4 ? s.last + 1 : i; // lấp các khung bị nhảy qua giữa hai lần vẽ
      for (let k = Math.max(0, from); k <= i && k < n; k++) s.track[k] = you;
      s.last = i; s.max = Math.max(s.max, i);
    } else s.win = [];
    const L = s.live, match = you == null ? null : liveMatch(you, p.singer, i, opts.tol);
    const next: Live = { ...L, t, you, singer: pitchAt(p.singer, HOP, t), match };
    if (match) { next.both = L.both + 1; next.name = L.name + (match.name ? 1 : 0); next.oct = L.oct + (match.oct ? 1 : 0); }
    if (++s.frame % 60 === 0) next.userKey = keyOfTrack(s.track, s.max + 1); // tông của bạn: đoán lại mỗi giây
    s.live = next; setLive(next);
  }

  async function start() {
    const a = audio.current; if (!a) return;
    setErr(''); setOut(null);
    try { const { stream, an } = await openMic(opts.echo); Object.assign(st.current, { stream, an }); } catch { setErr(MIC_ERROR); return; }
    Object.assign(st.current, { track: new Float32Array(n).fill(NaN), last: -1, max: -1, win: [], frame: 0, live: EMPTY });
    setLive(EMPTY); setPhase('singing');
    seekPlay(a, p.start); // đang tạm dừng thì vòng lặp chỉ chờ, bấm phát trên trình phát là hát tiếp
    st.current.raf = requestAnimationFrame(loop);
  }

  function stop() {
    const s = st.current; cancelAnimationFrame(s.raf); closeMic(s.stream); s.stream = undefined; s.an = undefined; audio.current?.pause();
  }

  /** Hết bài hoặc bấm Hết bài: tắt micro, căn thời gian rồi so từng nốt với ca sĩ. */
  function finish() {
    const s = st.current; if (!s.an) return;
    stop();
    const user = s.track.slice(0, s.max + 1);
    let voiced = 0; for (const v of user) if (!isNaN(v)) voiced++;
    if (voiced * HOP < 3) { setErr('Chưa nghe thấy bạn hát (dưới 3 giây có giọng). Kiểm tra micro, hát to hơn rồi thử lại.'); setPhase('idle'); return; }
    const res = compare(p.singer, user, HOP, { tol: opts.tol, lag: 0, keyFree: opts.keyFree }); // chỉ dò quanh 0 để bù độ trễ tai nghe, micro
    setOut({ res, user, frames: frameStats(user, p.singer, Math.round(res.lag / HOP), opts.tol), userKey: keyOfTrack(user) });
    setPhase('done');
  }

  useEffect(() => () => { const s = st.current; cancelAnimationFrame(s.raf); closeMic(s.stream); }, []);
  const reset = () => { setPhase('idle'); setOut(null); setLive(EMPTY); };
  return { phase, live, out, err, start, finish, reset };
}
