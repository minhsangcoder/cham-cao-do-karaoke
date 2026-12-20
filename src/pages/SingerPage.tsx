import { useEffect, useRef, useState } from 'react';
import { PitchCore } from '../lib/pitchCore.js';
import { decodeFile, decodeStereo, downsample, noteName, toWav } from '../lib/audio';
import { compare, subtractKaraoke, type CompareResult } from '../lib/singerCompare';
import { fmt, parseStart } from '../lib/time';
import FileDrop from '../components/FileDrop';

type Src = 'ai' | 'acapella' | 'minus';
const SR = PitchCore.SR; // 22050
const HOP = Math.round(SR / 2 * PitchCore.HOP) / (SR / 2);

/** Tách giọng trong Web Worker. Trả về giọng mono 44100 Hz. */
function separate(left: Float32Array, right: Float32Array, onMsg: (text: string, p: number) => void): Promise<Float32Array> {
  return new Promise((resolve, reject) => {
    const w = new Worker(new URL('../lib/sepWorker.ts', import.meta.url), { type: 'module' });
    const qs = new URLSearchParams(location.search), q = qs.get('model');
    w.onmessage = e => {
      const d = e.data;
      if (d.type === 'download') onMsg(`Tải mô hình tách giọng (chỉ lần đầu): ${(d.got / 1e6).toFixed(0)}/${d.total ? (d.total / 1e6).toFixed(0) : '~180'} MB`, d.total ? d.got / d.total : 0);
      else if (d.type === 'log') onMsg(d.msg, 0);
      else if (d.type === 'progress') onMsg('Đang tách giọng ca sĩ', d.p);
      else if (d.type === 'done') { w.terminate(); resolve(d.vocals); }
      else if (d.type === 'error') { w.terminate(); reject(new Error('Tách giọng lỗi: ' + d.msg)); }
    };
    w.onerror = e => { w.terminate(); reject(new Error('Tách giọng lỗi: ' + e.message)); };
    w.postMessage({ left, right, modelUrl: q || undefined, cpu: qs.has('cpu') }, [left.buffer, right.buffer]);
  });
}

async function aiVocals(file: File, from: number | null, to: number | null, step: (t: string, p: number) => void) {
  step('Đọc âm thanh bài gốc', 0);
  let [l, r] = await decodeStereo(file, 44100);
  const a = Math.max(0, Math.floor((from ?? 0) * 44100)), b = to == null ? l.length : Math.min(l.length, Math.ceil(to * 44100));
  l = l.slice(a, b); r = r.slice(a, b);
  const v = await separate(l, r, step);
  return { voice: downsample(v, 2), offset: a / 44100 };
}

function Chart({ res, singer, user, off }: { res: CompareResult; singer: Float32Array; user: Float32Array; off: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const draw = () => {
      const W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1;
      cv.width = W * dpr; cv.height = H * dpr;
      const g = cv.getContext('2d')!; g.scale(dpr, dpr);
      if (!res.notes.length) return;
      const ms = res.notes.map(n => n.midi);
      const lo = Math.floor(Math.min(...ms)) - 2, hi = Math.ceil(Math.max(...ms)) + 2;
      const T0 = res.notes[0].t0 - 1, T1 = res.notes[res.notes.length - 1].t1 + 1;
      const L = 44, R = 10, T = 10, B = 24;
      const X = (t: number) => L + (t - T0) / (T1 - T0) * (W - L - R), Y = (m: number) => T + (hi - m) / (hi - lo) * (H - T - B);
      g.font = '12px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
      for (let m = lo; m <= hi; m++) {
        g.strokeStyle = m % 12 === 0 ? '#5a5a5a' : '#2a2a2a'; g.beginPath(); g.moveTo(L, Y(m)); g.lineTo(W - R, Y(m)); g.stroke();
        if (hi - lo < 18 || m % 2 === 0) { g.fillStyle = '#b3b3b3'; g.fillText(noteName(m), 4, Y(m)); }
      }
      g.textBaseline = 'alphabetic';
      const step = T1 - T0 > 120 ? 30 : T1 - T0 > 50 ? 10 : 5;
      for (let t = Math.ceil(T0 / step) * step; t <= T1; t += step) g.fillText(fmt(t + off).replace(/\.\d$/, ''), X(t) - 14, H - 6);
      // nốt của ca sĩ
      for (const n of res.notes) {
        g.fillStyle = n.cents == null ? '#3a3a3a' : n.hit ? 'rgba(255,107,74,.85)' : 'rgba(233,20,41,.8)';
        g.fillRect(X(n.t0), Y(n.midi) - 4, Math.max(2, X(n.t1) - X(n.t0)), 8);
      }
      // đường ca sĩ (xám) và đường bạn (xanh), đường bạn đã dời về cùng thời gian và cùng tông
      const line = (arr: Float32Array, shiftT: number, shiftM: number, color: string, fold = false) => {
        g.strokeStyle = color; g.lineWidth = 1.6; g.beginPath(); let pen = false;
        for (let i = 0; i < arr.length; i++) {
          const t = i * HOP + shiftT; if (t < T0 || t > T1) { pen = false; continue; }
          let v = arr[i]; if (isNaN(v)) { pen = false; continue; }
          v -= shiftM;
          if (fold) { const sv = singer[Math.round(t / HOP)]; if (!isNaN(sv)) v = sv + (v - sv) - 12 * Math.round((v - sv) / 12); }
          if (v < lo - 1 || v > hi + 1) { pen = false; continue; }
          if (pen) g.lineTo(X(t), Y(v)); else g.moveTo(X(t), Y(v)); pen = true;
        }
        g.stroke();
      };
      line(singer, 0, 0, 'rgba(255,255,255,.35)');
      line(user, res.lag, res.shift + 12 * res.octave, '#4cc9f0', true);
    };
    const ro = new ResizeObserver(draw); ro.observe(cv);
    return () => ro.disconnect();
  }, [res, singer, user, off]);
  return <canvas ref={ref} className="chart" aria-label="Nốt của ca sĩ và đường cao độ của bạn" />;
}

function timingText(ms: number | null) {
  if (ms == null) return '–';
  if (Math.abs(ms) <= 60) return 'đúng nhịp';
  return (ms > 0 ? 'trễ ' : 'sớm ') + Math.abs(ms) + ' ms';
}

export default function SingerPage() {
  const [src, setSrc] = useState<Src>('ai');
  const [orig, setOrig] = useState<File | null>(null);
  const [kar, setKar] = useState<File | null>(null);
  const [mine, setMine] = useState<File | null>(null);
  const [mineMixed, setMineMixed] = useState(false);
  const [start, setStart] = useState('');
  const [tol, setTol] = useState(50);
  const [keyFree, setKeyFree] = useState(true);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ text: string; p: number } | null>(null);
  const [err, setErr] = useState('');
  const [out, setOut] = useState<{ res: CompareResult; singer: Float32Array; user: Float32Array; wav: string | null; offset: number } | null>(null);
  const resRef = useRef<HTMLDivElement>(null);
  const step = (text: string, p: number) => setProg({ text, p });

  useEffect(() => () => { if (out?.wav) URL.revokeObjectURL(out.wav); }, [out]);

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const st = parseStart(start);
    if (!orig) return setErr(src === 'acapella' ? 'Chọn file giọng ca sĩ.' : 'Chọn file bài gốc của ca sĩ.');
    if (src === 'minus' && !kar) return setErr('Chọn file karaoke của đúng bản phối đó.');
    if (!mine) return setErr('Chọn file bạn hát.');
    if (Number.isNaN(st)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 0:32.');
    setBusy(true); setOut(null);
    try {
      // 1. giọng bạn
      let user: Float32Array;
      if (mineMixed) {
        user = (await aiVocals(mine, null, null, (t, p) => step('Bản của bạn: ' + t.toLowerCase(), p))).voice;
      } else {
        step('Đọc âm thanh bản bạn hát', 0);
        user = await decodeFile(mine, SR).catch(() => { throw new Error('Không đọc được file bạn hát. Thử .mp4, .m4a, .mp3 hoặc .wav.'); });
      }
      const userDur = user.length / SR;
      // 2. giọng ca sĩ
      let singer: Float32Array, offset = 0;
      if (src === 'acapella') {
        step('Đọc giọng ca sĩ', 0); singer = await decodeFile(orig, SR);
      } else if (src === 'minus') {
        step('Đọc bài gốc và karaoke', 0);
        const [o, k] = await Promise.all([decodeFile(orig, SR), decodeFile(kar!, SR)]);
        step('Trừ karaoke khỏi bài gốc', 0.5); await new Promise(r => setTimeout(r, 0));
        singer = subtractKaraoke(o, k, SR);
      } else {
        const from = st == null ? null : Math.max(0, st - 3), to = st == null ? null : st + userDur + 3;
        const r = await aiVocals(orig, from, to, step); singer = r.voice; offset = r.offset;
      }
      // 3. đo cao độ, căn và chấm
      step('Đo cao độ giọng ca sĩ', 0);
      const s = (await PitchCore.pitchTrack(singer, p => step('Đo cao độ giọng ca sĩ', p))).midi;
      step('Đo cao độ giọng bạn', 0);
      const u = (await PitchCore.pitchTrack(user, p => step('Đo cao độ giọng bạn', p))).midi;
      step('Căn thời gian và so từng nốt', 0); await new Promise(r => setTimeout(r, 0));
      const res = compare(s, u, HOP, { tol, lag: st == null ? null : st - offset, keyFree });
      if (!res.notes.length) throw new Error('Không tìm thấy đoạn trùng nhau giữa hai bản. Thử điền giây bắt đầu hát trên bản ca sĩ.');
      const wav = src === 'acapella' ? null : URL.createObjectURL(toWav(singer, SR));
      setOut({ res, singer, user: u, wav, offset });
      step('Xong', 1);
      setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  const r = out?.res, off = out?.offset ?? 0;
  const advice: string[] = [];
  if (r) {
    if (r.shift !== 0) advice.push(`Bạn hát ${r.shift > 0 ? 'cao' : 'thấp'} hơn ca sĩ ${Math.abs(r.shift)} nửa cung (${Math.abs(r.shift) / 2} tông). Nếu bạn cố ý hạ/nâng tông thì bỏ qua; điểm từng nốt đã tính theo tông bạn chọn.`);
    if (r.octave !== 0) advice.push(`Bạn hát ${r.octave < 0 ? 'thấp' : 'cao'} hơn ca sĩ ${Math.abs(r.octave)} quãng tám, chuyện bình thường khi ${r.octave < 0 ? 'nam hát bài của nữ' : 'nữ hát bài của nam'}.`);
    if (r.meanCents != null && Math.abs(r.meanCents) > 25) advice.push(`Nhìn chung bạn hát ${r.meanCents < 0 ? 'non (thấp)' : 'phô (cao)'} hơn ca sĩ khoảng ${Math.abs(r.meanCents)} cent.`);
    if (r.lateShare > 0.3) advice.push('Bạn hay vào nốt trễ. Nghe kỹ phách trước câu và lấy hơi sớm hơn một chút.');
    if (r.earlyShare > 0.3) advice.push('Bạn hay vào nốt sớm, thử đợi đúng phách.');
    const worst = r.phrases.filter(p => p.notes >= 3).slice().sort((a, b) => a.hit / a.notes - b.hit / b.notes).slice(0, 2);
    if (worst.length && worst[0].hit / worst[0].notes < 0.7) advice.push('Câu nên tập lại: ' + worst.map(p => fmt(p.t0 + off)).join(' và ') + ' trên bản ca sĩ.');
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>So với ca sĩ</h1>
        <p className="muted">Đưa bài gốc của ca sĩ và bản bạn hát vào. Trang lấy giọng ca sĩ ra, căn thời gian rồi so từng nốt: bạn cao hay thấp hơn ca sĩ bao nhiêu và vào nốt sớm hay trễ. Mọi thứ chạy ngay trên máy bạn, file không gửi đi đâu.</p>
      </header>
      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Lấy giọng ca sĩ bằng cách nào">
            <button type="button" aria-pressed={src === 'ai'} onClick={() => setSrc('ai')}>AI tách giọng</button>
            <button type="button" aria-pressed={src === 'acapella'} onClick={() => setSrc('acapella')}>Đã có giọng riêng</button>
            <button type="button" aria-pressed={src === 'minus'} onClick={() => setSrc('minus')}>Gốc trừ karaoke</button>
          </div>
          <p className="small muted">
            {src === 'ai' && 'AI (htdemucs của Meta) tách giọng ca sĩ khỏi nhạc. Lần đầu phải tải mô hình khoảng 180 MB, nên dùng Wi-Fi; sau đó trình duyệt giữ lại. Máy có WebGPU (Chrome, Edge, Safari mới) tách nhanh, máy khác sẽ chậm.'}
            {src === 'acapella' && 'Dùng file chỉ có giọng ca sĩ (acapella), chính xác và nhanh nhất.'}
            {src === 'minus' && 'Đưa bài gốc và bản karaoke của cùng một bản phối. Trang trừ nhạc đi, phần còn lại là giọng. Chỉ chạy tốt khi hai bản khớp nhau từng mẫu (cùng nguồn).'}
          </p>
          <FileDrop id="fo" label={src === 'acapella' ? 'Giọng ca sĩ (acapella)' : 'Bài gốc của ca sĩ (mp3, m4a, mp4...)'} file={orig} setFile={setOrig} />
          {src === 'minus' && <FileDrop id="fk2" label="Bản karaoke cùng bản phối" file={kar} setFile={setKar} />}
          <FileDrop id="fm" label="Bản bạn hát" file={mine} setFile={setMine} />
          <label className="check"><input type="checkbox" checked={mineMixed} onChange={e => setMineMixed(e.target.checked)} />Bản của tôi có lẫn tiếng nhạc, tách giọng tôi bằng AI luôn</label>
          <div>
            <label htmlFor="sst">Bạn bắt đầu hát ở giây nào của bản ca sĩ (không bắt buộc)</label>
            <input id="sst" type="text" inputMode="decimal" placeholder="ví dụ 0:32" value={start} onChange={e => setStart(e.target.value)} />
            <p className="small muted" style={{ marginTop: 6 }}>Điền thì căn chính xác hơn, và AI chỉ cần tách đúng đoạn đó nên nhanh hơn nhiều. Bỏ trống thì trang tự dò.</p>
          </div>
          <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 160px' }}>
              <label htmlFor="stol">Độ khắt khe</label>
              <select id="stol" value={tol} onChange={e => setTol(+e.target.value)}><option value={50}>Dễ (±50 cent)</option><option value={30}>Vừa (±30 cent)</option><option value={20}>Khó (±20 cent)</option></select>
            </div>
          </div>
          <label className="check"><input type="checkbox" checked={keyFree} onChange={e => setKeyFree(e.target.checked)} />Tôi hát khác tông ca sĩ (đã hạ/nâng tông), chấm theo tông của tôi</label>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang so…' : 'So với ca sĩ'}</button>
          {prog && busy && (
            <div className="stack" style={{ gap: 6 }}>
              <div className="bar"><i style={{ width: Math.round(Math.min(1, prog.p) * 100) + '%' }} /></div>
              <p className="small muted">{prog.text}{prog.p > 0 && prog.p < 1 ? ' ' + Math.round(prog.p * 100) + '%' : ''}</p>
            </div>
          )}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {!r ? (
            <div className="card stack">
              <h2>Cách dùng</h2>
              <ol className="muted" style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
                <li>Chọn cách lấy giọng ca sĩ. Có sẵn acapella thì tốt nhất, không thì để AI tách.</li>
                <li>Thả bài gốc và bản bạn hát (video quay bằng điện thoại cũng được).</li>
                <li>Điền giây bạn bắt đầu hát trên bản ca sĩ nếu biết, rồi bấm So với ca sĩ.</li>
              </ol>
            </div>
          ) : (
            <div className="card stack">
              <h2>Kết quả</h2>
              <p className="small muted">Bản bạn bắt đầu ở {fmt(r.lag + off)} của bản ca sĩ{r.lagAuto ? ' (tự dò)' : ''} · {r.notes.length} nốt · độ khớp khi căn {Math.round(r.match * 100)}%</p>
              <div className="stats">
                <div className="stat key"><b>{r.pct}%</b><span>nốt đúng như ca sĩ</span></div>
                <div className="stat"><b>{r.meanCents == null ? '–' : (r.meanCents > 0 ? '+' : '') + r.meanCents + ' cent'}</b><span>lệch trung bình</span></div>
                <div className="stat"><b>{timingText(r.meanTiming)}</b><span>vào nốt</span></div>
                <div className="stat"><b>{r.shift === 0 ? 'cùng tông' : (r.shift > 0 ? '+' : '') + r.shift + ' nửa cung'}</b><span>so với tông ca sĩ</span></div>
              </div>
              <Chart res={r} singer={out!.singer} user={out!.user} off={off} />
              <p className="small muted">Thanh là nốt của ca sĩ (cam: bạn hát đúng, đỏ: lệch, xám: bạn không hát chỗ đó). Đường xám mờ là giọng ca sĩ, đường xanh là giọng bạn đã dời về cùng thời gian{r.shift || r.octave ? ' và cùng tông' : ''}.{r.lagAuto ? ' Khi tự dò, nếu bạn trễ đều cả bài thì trang coi như đã căn, nên chỉ thấy chỗ trễ/sớm khác thường.' : ''}</p>
              {out?.wav && <div><label>Nghe giọng ca sĩ đã tách</label><audio controls src={out.wav} style={{ width: '100%' }} /></div>}
              {advice.length > 0 && <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>{advice.map(a => <li key={a}>{a}</li>)}</ul>}
            </div>
          )}
        </div>
      </div>

      {r && (
        <section className="card stack">
          <h2>Từng câu</h2>
          <p className="small muted">Câu tách theo chỗ ca sĩ ngắt. Lệch tính bằng cent (100 cent là một phím đàn), âm là thấp hơn ca sĩ.</p>
          <div className="scroll">
            <table className="rtable">
              <thead><tr><th>Giờ trên bản ca sĩ</th><th>Nốt đúng</th><th>Lệch (cent)</th><th></th><th>Vào nốt</th></tr></thead>
              <tbody>
                {r.phrases.map(p => {
                  const w = p.cents == null ? 0 : Math.min(50, Math.abs(p.cents) / 2);
                  return (
                    <tr key={p.t0}>
                      <td data-l="Giờ trên bản ca sĩ">{fmt(p.t0 + off)}</td>
                      <td data-l="Nốt đúng" className={p.hit / p.notes < 0.6 ? 'bad' : ''}>{p.hit}/{p.notes}</td>
                      <td data-l="Lệch (cent)" className={p.cents != null && Math.abs(p.cents) > tol ? 'bad' : ''}>{p.cents == null ? '–' : (p.cents > 0 ? '+' : '') + p.cents}</td>
                      <td data-l=""><div className="devbar"><i style={{ left: `${(p.cents ?? 0) < 0 ? 50 - w : 50}%`, width: `${w}%` }} /></div></td>
                      <td data-l="Vào nốt">{timingText(p.timing)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
