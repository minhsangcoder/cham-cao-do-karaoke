import { useEffect, useRef, useState } from 'react';
import { PitchCore, type Analysis, type PhraseRow } from '../lib/pitchCore.js';
import { decodeFile, NAMES } from '../lib/audio';
import { KEYS, loadList, save } from '../lib/storage';

interface Result extends Analysis { name: string; date: string }
interface HistItem { name: string; date: string; lech: number; even: number; low: string; high: string }

const fmt = (t: number) => { t = Math.max(0, t); const m = Math.floor(t / 60); return m + ':' + (t - m * 60).toFixed(1).padStart(4, '0'); };
const STEPS = ['Đọc âm thanh', 'Đo cao độ giọng hát', 'Tìm đoạn bạn hát trên karaoke', 'Đọc hòa âm của beat', 'So tông và chấm từng câu', 'Xong'];

function parseStart(s: string): number | null {
  s = s.trim().replace(',', '.'); if (!s) return null;
  const p = s.split(':').map(Number); if (p.some(isNaN)) return NaN;
  return p.length === 1 ? p[0] : p.length === 2 ? p[0] * 60 + p[1] : p[0] * 3600 + p[1] * 60 + p[2];
}
function lechText(c: number) {
  const a = Math.abs(c), dir = c < 0 ? 'thấp' : 'cao';
  if (a <= 15) return 'Đúng tông';
  return (a <= 35 ? 'Hơi ' + dir : dir[0].toUpperCase() + dir.slice(1)) + ' hơn beat ' + a + ' cent';
}
function rowNote(r: PhraseRow, all: Analysis) {
  const n: string[] = [], d = r.cents - all.lech;
  if (Math.abs(r.cents) <= 15) n.push('đúng tông');
  else if (Math.abs(d) >= 25) n.push(d < 0 ? 'tụt thấp hơn phần còn lại' : 'cao hơn phần còn lại');
  if (r.even < 65) n.push('nốt chênh vênh'); else if (r.even >= 85) n.push('giữ nốt rất đều');
  if (r.fit != null && r.fit < 40) n.push('có thể sai nốt');
  return n.join(', ');
}

function FileDrop({ id, label, file, setFile }: { id: string; label: string; file: File | null; setFile: (f: File | null) => void }) {
  const [over, setOver] = useState(false);
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <span className={'drop' + (over ? ' over' : '')} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={e => { e.preventDefault(); setOver(false); if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}>
        <input id={id} type="file" accept="video/*,audio/*" onChange={e => setFile(e.target.files?.[0] ?? null)} />
        {file && <b>{file.name}</b>}
      </span>
    </div>
  );
}

function PitchChart({ r }: { r: Result }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const draw = () => {
      const W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1;
      cv.width = W * dpr; cv.height = H * dpr;
      const g = cv.getContext('2d')!; g.scale(dpr, dpr);
      const pts = r.curve.map((m, i) => [i * r.curveHop, m] as const).filter((p): p is readonly [number, number] => p[1] != null);
      if (!pts.length) return;
      const ms = pts.map(p => p[1]).sort((a, b) => a - b);
      const lo = Math.floor(ms[Math.floor(ms.length * 0.02)]) - 1, hi = Math.ceil(ms[Math.floor(ms.length * 0.98)]) + 1;
      const L = 44, R = 10, T = 12, B = 26, T0 = Math.max(0, r.tFirst - 1), T1 = r.duration;
      const X = (t: number) => L + (t - T0) / (T1 - T0) * (W - L - R), Y = (m: number) => T + (hi - m) / (hi - lo) * (H - T - B);
      g.font = '12px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
      for (let m = lo; m <= hi; m++) {
        g.strokeStyle = m % 12 === 0 ? '#5a5a5a' : '#2e2e2e'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(L, Y(m)); g.lineTo(W - R, Y(m)); g.stroke();
        if (hi - lo < 16 || m % 2 === 0) { g.fillStyle = '#b3b3b3'; g.fillText(NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1), 4, Y(m)); }
      }
      g.textBaseline = 'alphabetic'; g.fillStyle = '#b3b3b3';
      const step = T1 - T0 > 120 ? 30 : T1 - T0 > 50 ? 10 : 5;
      for (let t = Math.ceil(T0 / step) * step; t <= T1; t += step) g.fillText(fmt(t + (r.mixed ? 0 : r.offset)).replace(/\.\d$/, ''), X(t) - 14, H - 6);
      g.strokeStyle = '#ff6b4a'; g.lineWidth = 2; g.beginPath();
      let prev: readonly [number, number] | null = null;
      for (const p of pts) {
        if (p[0] < T0) continue;
        if (prev && p[0] - prev[0] < 0.2 && Math.abs(p[1] - prev[1]) < 2) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1]));
        prev = p;
      }
      g.stroke();
    };
    const ro = new ResizeObserver(draw); ro.observe(cv);
    return () => ro.disconnect();
  }, [r]);
  return <canvas ref={ref} className="chart" aria-label="Đường cao độ giọng hát theo thời gian" />;
}

export default function ScorePage() {
  const [mode, setMode] = useState<1 | 2>(2);
  const [sing, setSing] = useState<File | null>(null);
  const [kar, setKar] = useState<File | null>(null);
  const [start, setStart] = useState('');
  const [song, setSong] = useState('');
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ text: string; p: number } | null>(null);
  const [err, setErr] = useState('');
  const [res, setRes] = useState<Result | null>(null);
  const [hist, setHist] = useState<HistItem[]>(() => loadList<HistItem>(KEYS.history));
  const [copied, setCopied] = useState('');
  const resRef = useRef<HTMLDivElement>(null);

  const step = (text: string, p: number) => setProg({ text, p });
  const stepIdx = prog ? Math.max(0, STEPS.findIndex(s => prog.text.startsWith(s))) : 0;

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const st = mode === 2 ? parseStart(start) : null;
    if (!sing) return setErr('Chọn file giọng hát trước đã.');
    if (mode === 2 && !kar) return setErr('Chọn file karaoke, hoặc chuyển sang "Một video có cả hai".');
    if (Number.isNaN(st)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 2:35.');
    setBusy(true);
    try {
      step('Đọc âm thanh từ file giọng hát', 0);
      const a = await decodeFile(sing, PitchCore.SR).catch(() => { throw new Error('Không đọc được âm thanh trong file giọng hát. Thử file .mp4, .m4a, .mp3 hoặc .wav.'); });
      let b: Float32Array | null = null;
      if (mode === 2 && kar) { step('Đọc âm thanh từ file karaoke', 0); b = await decodeFile(kar, PitchCore.SR).catch(() => { throw new Error('Không đọc được âm thanh trong file karaoke.'); }); }
      const r = await PitchCore.analyze(a, b, st, step);
      const out: Result = { ...r, name: song.trim() || sing.name.replace(/\.[^.]+$/, ''), date: new Date().toLocaleDateString('vi-VN') };
      setRes(out);
      const h = [{ name: out.name, date: out.date, lech: out.lech, even: out.even, low: out.low, high: out.high }, ...hist].slice(0, 50);
      setHist(h); save(KEYS.history, h);
      setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  const advice: string[] = [];
  if (res) {
    if (res.lech <= -35) advice.push('Bạn hát thấp hơn beat. Nếu thấy tông gốc cao, hạ beat 1 tông (-1). Nếu không, đeo tai nghe để nghe beat rõ hơn rồi bám theo.');
    if (res.lech >= 35) advice.push('Bạn hát cao hơn beat. Thử nâng beat 1 tông (+1), hoặc nghe kỹ nốt đầu câu trước khi vào.');
    if (res.even < 70) advice.push('Nốt còn chênh vênh. Tập giữ hơi đều ở cuối câu, luyện thêm ở mục Hát theo nốt.');
    const worst = res.rows.filter(x => x.len >= 1).slice().sort((a, b) => (a.even - b.even) || (Math.abs(b.cents - res.lech) - Math.abs(a.cents - res.lech))).slice(0, 2);
    if (worst.length) advice.push('Câu nên tập lại: ' + worst.map(x => fmt(x.t) + (res.mixed ? '' : ' trên karaoke')).join(' và ') + '.');
    if (Math.abs(res.lech) <= 15 && res.even >= 75) advice.push('Bài này hợp giọng bạn: đúng tông và giữ nốt khá vững.');
  }
  const best = hist.length > 1 ? hist.slice().sort((a, b) => (Math.abs(a.lech) - a.even / 4) - (Math.abs(b.lech) - b.even / 4))[0] : null;

  async function copy() {
    if (!res) return;
    const lines = [`${res.name}: ${lechText(res.lech)}; giữ nốt đều ${res.even}%; tầm ${res.low}–${res.high}`, 'Giờ karaoke | Lệch (cent) | Giữ nốt đều | Hợp hợp âm | Tầm | Nhận xét',
      ...res.rows.map(x => `${fmt(x.t)} | ${x.cents} | ${x.even}% | ${x.fit ?? '-'}% | ${x.lo}-${x.hi} | ${rowNote(x, res)}`)];
    try { await navigator.clipboard.writeText(lines.join('\n')); setCopied('Đã chép'); } catch { setCopied('Không chép được'); }
    setTimeout(() => setCopied(''), 1800);
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Chấm bài hát</h1>
        <p className="muted">Thả video bạn hát và video karaoke vào. Trang đo cao độ, so với tông của beat rồi chấm từng câu. File được xử lý ngay trên máy bạn.</p>
      </header>

      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Số file">
            <button type="button" aria-pressed={mode === 2} onClick={() => setMode(2)}>Giọng và karaoke riêng</button>
            <button type="button" aria-pressed={mode === 1} onClick={() => setMode(1)}>Một video có cả hai</button>
          </div>
          <FileDrop id="fs" label={mode === 2 ? 'Video hoặc file thu giọng bạn hát' : 'Video có cả giọng bạn và tiếng beat'} file={sing} setFile={setSing} />
          {mode === 2 && <FileDrop id="fk" label="Video hoặc file karaoke" file={kar} setFile={setKar} />}
          {mode === 2 && (
            <div>
              <label htmlFor="start">Chữ đầu tiên bạn hát nằm ở phút nào của karaoke?</label>
              <input id="start" type="text" inputMode="decimal" placeholder="ví dụ 2:35" value={start} onChange={e => setStart(e.target.value)} />
              <p className="small muted" style={{ marginTop: 6 }}>Nên điền để căn chính xác. Bỏ trống thì trang tự dò, nhưng có thể dò sai chỗ.</p>
            </div>
          )}
          <div>
            <label htmlFor="song">Tên bài</label>
            <input id="song" type="text" placeholder="ví dụ Xa" value={song} onChange={e => setSong(e.target.value)} />
          </div>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang chấm…' : 'Chấm điểm'}</button>
          {prog && busy && (
            <div className="stack" style={{ gap: 6 }}>
              <div className="bar"><i style={{ width: Math.min(100, (stepIdx + Math.min(1, prog.p)) / (STEPS.length - 1) * 100) + '%' }} /></div>
              <p className="small muted">{prog.text}{prog.p > 0 && prog.p < 1 ? ' ' + Math.round(prog.p * 100) + '%' : ''}</p>
            </div>
          )}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {!res ? (
            <div className="card stack">
              <h2>Kết quả sẽ hiện ở đây</h2>
              <ol className="muted" style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
                <li>Video bạn hát: quay bằng điện thoại, có hay không có tiếng beat đều được.</li>
                <li>Video karaoke: đúng bản bạn đã hát theo.</li>
                <li>Phút bắt đầu: lúc chữ đầu tiên bạn hát bắt đầu chạy màu trên karaoke.</li>
              </ol>
            </div>
          ) : (
            <>
              <div className="stack" style={{ gap: 4 }}>
                <p className="small muted">{res.name} · {res.duration} giây hát · {res.mixed ? 'giọng và beat chung file' : `căn ${res.alignHow}, chữ đầu ở ${fmt(res.offset + res.tFirst)}`}</p>
                <h2 style={{ fontSize: 32 }}>{lechText(res.lech)}</h2>
              </div>
              <div className="stats">
                <div className="stat key"><b>{res.lech > 0 ? '+' : ''}{res.lech}</b><span>cent so với beat</span></div>
                <div className="stat"><b>{res.even}%</b><span>nốt giữ đều</span></div>
                <div className="stat"><b>{res.low}–{res.high}</b><span>tầm giọng</span></div>
                <div className="stat"><b>{res.wobble} cent</b><span>độ rung trong nốt</span></div>
              </div>
              <PitchChart r={res} />
              <p className="small muted">{res.mixed ? 'Chế độ một file chỉ dùng tiếng bass của beat làm mốc nên là ước lượng. ' : ''}Đường cam là cao độ giọng bạn, vạch ngang là các nốt theo tông của beat. Karaoke không có giọng mẫu nên đây là so với tông và hợp âm, không so từng nốt với ca sĩ.</p>
              <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>{advice.map(a => <li key={a}>{a}</li>)}</ul>
            </>
          )}
        </div>
      </div>

      {res && (
        <section className="card stack">
          <div className="row between"><h2>Chấm từng câu</h2><button type="button" className="btn-outline" onClick={copy}>{copied || 'Chép kết quả'}</button></div>
          <p className="small muted">Mỗi dòng là một câu, tách theo chỗ bạn ngắt hơi. Thanh lệch: giữa là đúng tông, trái là thấp, phải là cao (đầy thanh là 100 cent, tức một phím đàn).</p>
          <div className="scroll">
            <table className="rtable">
              <thead><tr><th>Giờ karaoke</th><th>Giây trong video</th><th>Lệch (cent)</th><th></th><th>Giữ nốt đều</th><th>Hợp hợp âm</th><th>Tầm nốt</th><th>Nhận xét</th></tr></thead>
              <tbody>
                {res.rows.map(x => {
                  const w = Math.min(50, Math.abs(x.cents) / 2);
                  return (
                    <tr key={x.ts}>
                      <td data-l="Giờ karaoke">{fmt(x.t)}</td><td data-l="Giây trong video">{x.ts.toFixed(1)}s</td>
                      <td data-l="Lệch (cent)" className={Math.abs(x.cents) > 35 ? 'bad' : ''}>{x.cents > 0 ? '+' : ''}{x.cents}</td>
                      <td data-l=""><div className="devbar"><i style={{ left: `${x.cents < 0 ? 50 - w : 50}%`, width: `${w}%` }} /></div></td>
                      <td data-l="Giữ nốt đều">{x.even}%</td><td data-l="Hợp hợp âm">{x.fit == null ? '–' : x.fit + '%'}</td>
                      <td data-l="Tầm nốt">{x.lo}–{x.hi}</td><td data-l="Nhận xét">{rowNote(x, res)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="card stack">
        <h2>So sánh các bài đã chấm</h2>
        <p className="small muted">Chỉ lưu trên trình duyệt này, người khác không xem được. Bài lệch ít và giữ nốt đều nhất thường là bài hợp giọng nhất.</p>
        {hist.length === 0 ? <p className="muted">Chưa chấm bài nào trên máy này.</p> : (
          <div className="scroll">
            <table className="rtable">
              <thead><tr><th>Bài</th><th>Ngày</th><th>Lệch tông</th><th>Giữ nốt đều</th><th>Tầm giọng</th><th></th></tr></thead>
              <tbody>
                {hist.map((x, i) => (
                  <tr key={i}>
                    <td data-l="Bài">{x.name}</td><td data-l="Ngày">{x.date}</td>
                    <td data-l="Lệch tông" className={Math.abs(x.lech) > 35 ? 'bad' : ''}>{x.lech > 0 ? '+' : ''}{x.lech} cent</td>
                    <td data-l="Giữ nốt đều">{x.even}%</td><td data-l="Tầm giọng">{x.low}–{x.high}</td>
                    <td data-l=""><button type="button" className="btn-outline" onClick={() => { const h = hist.filter((_, j) => j !== i); setHist(h); save(KEYS.history, h); }}>Xóa</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {best && <p className="small">Hợp giọng nhất hiện tại: <strong>{best.name}</strong></p>}
      </section>
    </div>
  );
}
