import { useEffect, useRef, useState } from 'react';
import { lyricFor, RANGES, SYLLABLES, VOCALISES } from '../content/vocalises';
import { audioCtx, newBus, noteName, playNote, solName, yin } from '../lib/audio';
import { buildPlan, centsOff, decideDir, maxReps, repNotes, scoreNote, summarize, type Frame, type NoteScore, type Plan, type Summary } from '../lib/vocalScore';
import { KEYS, loadList, save, useStored } from '../lib/storage';
import { IconPlay } from '../components/Icons';

interface HistItem { name: string; date: string; percent: number; hit: number; total: number; avgCents: number | null }
const SOLFA = (m: number) => solName(m).replace('#', '♯');

interface Session {
  plan: Plan; start: number; frames: Frame[]; scores: NoteScore[]; bus: GainNode; raf: number;
  hist: number[]; last: number; anyOct: boolean; tol: number;
  root: number; dir: 1 | -1; reps: number; repsDone: number; decided: number; turns: number; note: string;
}

export default function VocalPage() {
  const [range, setRange] = useStored('luyen-hat-giong', { v: '48,67' });
  const [vid, setVid] = useState(VOCALISES[0].id);
  const v = VOCALISES.find(x => x.id === vid)!;
  const [lo, hi] = range.v.split(',').map(Number);
  const [rootSel, setRoot] = useState(lo);
  const root = Math.min(Math.max(rootSel, lo), Math.max(lo, hi - 7));
  const [reps, setReps] = useState(5);
  const [speed, setSpeed] = useState(1);
  const [descend, setDescend] = useState(false);
  const [adapt, setAdapt] = useState(false);
  const [streak, setStreak] = useState(2);
  const [sylSel, setSyl] = useState('');
  const syl = SYLLABLES.find(x => x.id === (sylSel || v.syllable)) ?? SYLLABLES[0];
  const lyrics = lyricFor(v, syl);
  const [accompany, setAccompany] = useState(true);
  const [anyOct, setAnyOct] = useState(true);
  const [tol, setTol] = useState(50);
  const [running, setRunning] = useState(false);
  const [live, setLive] = useState('');
  const [err, setErr] = useState('');
  const [sum, setSum] = useState<(Summary & { plan: Plan; scores: NoteScore[] }) | null>(null);
  const [hist, setHist] = useState<HistItem[]>(() => loadList<HistItem>(KEYS.vocal));
  const canvas = useRef<HTMLCanvasElement>(null);
  const sess = useRef<Session | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const an = useRef<AnalyserNode | null>(null);

  const maxR = maxReps(v, root, hi);
  const nReps = Math.min(reps, maxR);
  const bpm = Math.round(v.bpm * speed);

  useEffect(() => () => { stop(); stream.current?.getTracks().forEach(t => t.stop()); }, []);
  useEffect(() => { if (!running) { if (sum) draw(sum.plan, -1, [], sum.scores, true); else draw(previewPlan()); } });

  function previewPlan() { return buildPlan(v, root, nReps, bpm, descend && !adapt, lyrics); }

  function preview() {
    const bus = newBus();
    let t = 0;
    playNote(root, t, 0.9, bus); t += 2 * 60 / bpm;
    for (const [s, b] of v.steps) { playNote(root + s, t, Math.max(0.3, b * 60 / bpm), bus); t += b * 60 / bpm; }
  }

  async function start() {
    setErr(''); setSum(null);
    if (!stream.current) {
      try {
        stream.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        const c = audioCtx(); an.current = c.createAnalyser(); an.current.fftSize = 2048;
        c.createMediaStreamSource(stream.current).connect(an.current);
      } catch {
        setErr('Không mở được micro. Hãy cho phép micro trong cài đặt trình duyệt. Nếu đang xem trong claude.ai thì mở bản web riêng, vì claude.ai chặn micro.');
        return;
      }
    }
    // Lịch được dựng từng lượt một để có thể đổi hướng giữa chừng.
    const c = audioCtx(), bus = newBus(), t0 = c.currentTime + 0.4, beat = 60 / bpm;
    const plan: Plan = { notes: [], end: 4 * beat, beat, countIn: 4 * beat };
    for (let i = 0; i < 4; i++) playNote(84, 0.4 + i * beat, 0.08, bus, 0.25);
    const total = adapt ? Math.max(nReps, 5) * 2 - 1 : descend ? nReps * 2 - 1 : nReps;
    sess.current = { plan, start: t0, frames: [], scores: [], bus, raf: 0, hist: [], last: 0, anyOct, tol,
      root, dir: 1, reps: total, repsDone: 0, decided: -1, turns: 0, note: '' };
    addRep(sess.current);
    setRunning(true);
    loop();
  }

  /** Thêm lượt tiếp theo vào lịch và hẹn giờ tiếng đàn. */
  function addRep(s: Session) {
    const c = audioCtx(), x = repNotes(v, s.root, s.repsDone, s.plan.end, s.plan.beat, lyrics);
    for (const n of x.notes) if (n.cue || accompany) playNote(n.midi, s.start - c.currentTime + n.t0, Math.max(0.25, Math.min(n.t1 - n.t0, 2.5)), s.bus, n.cue ? 0.4 : 0.28);
    s.plan.notes.push(...x.notes); s.plan.end = x.end; s.repsDone++;
  }

  /** Quyết định lượt sau: lên, xuống, hay dừng. Gọi khi nốt cuối của lượt hiện tại bắt đầu. */
  function planNext(s: Session) {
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

  function stop() {
    const s = sess.current; if (!s) return;
    cancelAnimationFrame(s.raf); s.bus.disconnect(); sess.current = null; setRunning(false); setLive('');
  }

  function finish() {
    const s = sess.current!; const res = summarize(s.plan, s.scores);
    setSum({ ...res, plan: s.plan, scores: s.scores });
    const h = [{ name: v.name, date: new Date().toLocaleDateString('vi-VN'), percent: res.percent, hit: res.hit, total: res.total, avgCents: res.avgCents }, ...hist].slice(0, 50);
    setHist(h); save(KEYS.vocal, h);
    stop();
  }

  function loop() {
    const s = sess.current; if (!s) return;
    s.raf = requestAnimationFrame(loop);
    const c = audioCtx(), t = c.currentTime - s.start;
    if (an.current && t - s.last >= 0.03) {
      s.last = t;
      const buf = new Float32Array(an.current.fftSize); an.current.getFloatTimeDomainData(buf);
      const m = yin(buf, c.sampleRate);
      if (m == null) s.hist = []; else { s.hist.push(m); if (s.hist.length > 3) s.hist.shift(); }
      const med = s.hist.length ? s.hist.slice().sort((a, b) => a - b)[s.hist.length >> 1] : null;
      s.frames.push({ t, m: med });
      const cur = s.plan.notes.findIndex(n => t >= n.t0 && t < n.t1);
      if (cur >= 0 && !s.plan.notes[cur].cue) {
        const n = s.plan.notes[cur];
        setLive(med == null ? `Hát “${n.lyric ?? ''}” ở nốt ${SOLFA(n.midi)} (${noteName(n.midi)})` : (() => { const cc = Math.round(centsOff(med, n.midi, s.anyOct)); return Math.abs(cc) <= s.tol ? `${SOLFA(n.midi)}: đúng (${cc > 0 ? '+' : ''}${cc} cent)` : `${SOLFA(n.midi)}: ${cc < 0 ? 'thấp' : 'cao'} ${Math.abs(cc)} cent`; })());
      } else if (t < s.plan.countIn) setLive('Chuẩn bị… ' + (4 - Math.floor(t / s.plan.beat)));
      else setLive(s.note || 'Nghe nốt mồi');
      if (cur >= 0 && s.plan.notes[cur].cue) s.note = '';
    }
    const lastRep = s.repsDone - 1;
    if (s.decided < lastRep) {
      const repN = s.plan.notes.filter(n => n.rep === lastRep), final = repN[repN.length - 1];
      if (t >= final.t0 + 0.15) { s.decided = lastRep; planNext(s); }
    }
    s.plan.notes.forEach((n, i) => {
      if (!s.scores[i] && t > n.t1 + 0.05) { const r = scoreNote(n, s.frames, s.tol, s.anyOct); s.scores[i] = { idx: i, ...r, hit: r.score >= 0.5 }; }
    });
    draw(s.plan, t, s.frames, s.scores);
    if (t > s.plan.end + 0.2) finish();
  }

  function draw(plan: Plan, now = -1, frames: Frame[] = [], scores: NoteScore[] = [], full = false) {
    const cv = canvas.current; if (!cv) return;
    const W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1;
    if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
    const g = cv.getContext('2d')!; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const ms = plan.notes.map(n => n.midi), lo2 = Math.min(...ms) - 2, hi2 = Math.max(...ms) + 2;
    const past = 2.5, ahead = W < 600 ? 4 : 6, playX = W * (past / (past + ahead));
    const T0 = now < 0 ? 0 : now - past, T1 = full ? plan.end : now < 0 ? Math.min(plan.end, past + ahead) : now + ahead;
    const X = (t: number) => (t - T0) / (T1 - T0) * W, Y = (m: number) => 8 + (hi2 - m) / (hi2 - lo2) * (H - 16);
    const rowH = Math.max(10, (H - 16) / (hi2 - lo2) * 0.8);
    for (let m = Math.ceil(lo2); m <= hi2; m++) { g.fillStyle = m % 12 === 0 ? '#3a3a3a' : '#262626'; g.fillRect(0, Y(m), W, 1); }
    g.font = '600 12px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
    plan.notes.forEach((n, i) => {
      if (n.t1 < T0 || n.t0 > T1) return;
      const x = X(n.t0), w = Math.max(4, X(n.t1) - x - 3), y = Y(n.midi) - rowH / 2, sc = scores[i];
      g.fillStyle = n.cue ? '#3d3d3d' : sc ? (sc.hit ? '#ff6b4a' : '#7a2e36') : (now >= n.t0 && now < n.t1 ? '#ffffff' : '#535353');
      g.beginPath(); g.roundRect(x, y, w, rowH, Math.min(6, rowH / 2)); g.fill();
      if (w > 26) { g.fillStyle = sc?.hit || (now >= n.t0 && now < n.t1) ? '#1a0a06' : '#e6e6e6'; g.font = '600 11px "Be Vietnam Pro", sans-serif'; g.fillText(n.cue ? 'mồi' : SOLFA(n.midi), x + 6, Y(n.midi)); }
      if (n.lyric && !full) { g.fillStyle = now >= n.t0 && now < n.t1 ? '#ffffff' : '#b3b3b3'; g.font = '700 14px "Be Vietnam Pro", sans-serif'; g.fillText(n.lyric, x + 2, y + rowH + 11); }
    });
    if (now >= 0) {
      g.strokeStyle = '#7dd3fc'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
      let prev: Frame | null = null;
      for (const f of frames) {
        if (f.t < T0 || f.m == null) { prev = null; continue; }
        let m = f.m;
        const target = plan.notes.find(n => f.t >= n.t0 && f.t < n.t1);
        if (anyOct && target) m -= 12 * Math.round((m - target.midi) / 12);
        if (prev) g.lineTo(X(f.t), Y(m)); else g.moveTo(X(f.t), Y(m));
        prev = f;
      }
      g.stroke();
      g.fillStyle = '#ffffff'; g.fillRect(playX - 1, 0, 2, H);
    }
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Luyện thanh</h1>
        <p className="muted">Chọn mẫu, bấm Bắt đầu rồi hát theo các thanh nốt chạy qua vạch trắng. Đường xanh là giọng bạn; nốt hát đúng chuyển cam, nốt lệch chuyển đỏ. Hết bài sẽ có điểm phần trăm.</p>
      </header>

      <div className="card stack">
        <div className="row between">
          <div><h2>{v.name}</h2><p className="small muted">Hát “{lyrics.join(' ')}” · {adapt ? 'tự điều chỉnh' : `${nReps} lượt`} từ {noteName(root)} · {bpm} BPM</p></div>
          <div className="row">
            <button type="button" className="btn-play" aria-label="Nghe mẫu" onClick={preview} disabled={running}><IconPlay /></button>
            {running ? <button type="button" className="btn-outline" onClick={stop}>Dừng</button> : <button type="button" className="btn-primary" onClick={start}>Bắt đầu</button>}
          </div>
        </div>
        <canvas ref={canvas} className="chart" style={{ height: 300 }} aria-label="Các nốt cần hát và đường cao độ giọng của bạn" />
        <p className="msg" aria-live="polite">{running ? live : sum ? `Xong! Đạt ${sum.percent}%` : 'Đeo tai nghe để micro chỉ nghe giọng bạn'}</p>
        {err && <p className="error">{err}</p>}
      </div>

      {sum && (
        <section className="card stack">
          <h2>Kết quả</h2>
          <div className="stats">
            <div className="stat key"><b>{sum.percent}%</b><span>nốt hát đúng</span></div>
            <div className="stat"><b>{sum.hit}/{sum.total}</b><span>nốt đạt</span></div>
            <div className="stat"><b>{sum.avgCents == null ? '–' : (sum.avgCents > 0 ? '+' : '') + sum.avgCents + ' cent'}</b><span>{sum.avgCents == null ? 'chưa đo được' : sum.avgCents < -15 ? 'thường hát thấp' : sum.avgCents > 15 ? 'thường hát cao' : 'lệch trung bình'}</span></div>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            {sum.perRep.map((p, r) => {
              const rr = sum.plan.notes.find(n => n.rep === r && n.cue)!.midi;
              return (
                <div key={r} className="row" style={{ flexWrap: 'nowrap' }}>
                  <span className="small" style={{ width: 92, flex: 'none' }}>Lượt {r + 1} ({noteName(rr)})</span>
                  <div className="bar" style={{ flex: 1, height: 10 }}><i style={{ width: p + '%' }} /></div>
                  <span className="small" style={{ width: 44, textAlign: 'right' }}>{p}%</span>
                </div>
              );
            })}
          </div>
          <p className="small muted">{sum.percent >= 80 ? 'Rất tốt. Thử tăng tốc độ hoặc thêm lượt cao hơn.' : sum.percent >= 50 ? 'Khá. Xem lượt nào điểm thấp: nếu là lượt cao thì đó là chỗ giọng bắt đầu căng.' : 'Thử chậm lại (tốc độ 0,75) và bật đàn hát cùng để bám nốt dễ hơn.'}</p>
        </section>
      )}

      <div className="grid2">
        <div className="card stack">
          <div><label htmlFor="vv">Mẫu luyện thanh</label>
            <select id="vv" value={vid} disabled={running} onChange={e => setVid(e.target.value)}>{VOCALISES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
            <p className="small muted" style={{ marginTop: 6 }}>{v.desc}</p></div>
          <div><label htmlFor="vsyl">Âm để hát</label>
            <select id="vsyl" value={syl.id} disabled={running} onChange={e => setSyl(e.target.value)}>{SYLLABLES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></div>
          <div><label htmlFor="vr">Giọng</label>
            <select id="vr" value={range.v} disabled={running} onChange={e => setRange({ v: e.target.value })}>{RANGES.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}</select></div>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <div style={{ flex: 1 }}><label htmlFor="vroot">Nốt bắt đầu</label>
              <select id="vroot" value={root} disabled={running} onChange={e => setRoot(+e.target.value)}>
                {Array.from({ length: Math.max(1, hi - lo - 6) }, (_, i) => lo + i).map(m => <option key={m} value={m}>{noteName(m)} ({solName(m)})</option>)}</select></div>
            <div style={{ flex: 1 }}><label htmlFor="vreps">Số lượt</label>
              <select id="vreps" value={reps} disabled={running} onChange={e => setReps(+e.target.value)}>{[1, 3, 5, 7, 9].map(n => <option key={n} value={n}>{n}{n > maxR ? ` (tối đa ${maxR})` : ''}</option>)}</select></div>
          </div>
          <div><label htmlFor="vsp">Tốc độ</label>
            <select id="vsp" value={speed} disabled={running} onChange={e => setSpeed(+e.target.value)}>{[0.75, 1, 1.25].map(x => <option key={x} value={x}>{x === 1 ? 'Bình thường' : x < 1 ? 'Chậm (0,75)' : 'Nhanh (1,25)'}</option>)}</select></div>
        </div>
        <div className="card stack">
          <label className="check"><input type="checkbox" checked={accompany} disabled={running} onChange={e => setAccompany(e.target.checked)} />Đàn hát cùng (tắt để chỉ nghe nốt mồi)</label>
          <label className="check"><input type="checkbox" checked={adapt} disabled={running} onChange={e => setAdapt(e.target.checked)} />Tự điều chỉnh: trượt nốt cao liên tiếp thì đi xuống, trượt nốt trầm liên tiếp thì đi lên</label>
          {adapt ? (
            <div><label htmlFor="vstreak">Số nốt trượt liên tiếp để đổi hướng</label>
              <select id="vstreak" value={streak} disabled={running} onChange={e => setStreak(+e.target.value)}>{[2, 3, 4].map(n => <option key={n} value={n}>{n} nốt</option>)}</select>
              <p className="small muted" style={{ marginTop: 6 }}>Bắt đầu đi lên. Dừng khi đã đổi hướng 3 lần hoặc hết số lượt.</p></div>
          ) : <label className="check"><input type="checkbox" checked={descend} disabled={running} onChange={e => setDescend(e.target.checked)} />Lên xong thì đi xuống lại</label>}
          <label className="check"><input type="checkbox" checked={anyOct} disabled={running} onChange={e => setAnyOct(e.target.checked)} />Chấp nhận khác quãng tám</label>
          <div><label htmlFor="vtol">Độ khắt khe</label>
            <select id="vtol" value={tol} disabled={running} onChange={e => setTol(+e.target.value)}><option value={50}>Dễ (±50 cent)</option><option value={30}>Vừa (±30 cent)</option><option value={20}>Khó (±20 cent)</option></select></div>
          <p className="small muted">Mỗi nốt tính đạt khi ít nhất một nửa thời gian bạn hát nằm trong khoảng cho phép (bỏ qua đoạn đầu nốt để bạn kịp vào).</p>
        </div>
      </div>

      <section className="card stack">
        <h2>Lịch sử luyện thanh</h2>
        {hist.length === 0 ? <p className="muted">Chưa có buổi nào trên máy này.</p> : (
          <div className="scroll"><table className="rtable">
            <thead><tr><th>Mẫu</th><th>Ngày</th><th>Đạt</th><th>Nốt đúng</th><th>Lệch TB</th></tr></thead>
            <tbody>{hist.map((h, i) => <tr key={i}><td data-l="Mẫu">{h.name}</td><td data-l="Ngày">{h.date}</td><td data-l="Đạt" className={h.percent < 50 ? 'bad' : ''}>{h.percent}%</td><td data-l="Nốt đúng">{h.hit}/{h.total}</td><td data-l="Lệch TB">{h.avgCents == null ? '–' : h.avgCents + ' cent'}</td></tr>)}</tbody>
          </table></div>
        )}
      </section>
    </div>
  );
}
