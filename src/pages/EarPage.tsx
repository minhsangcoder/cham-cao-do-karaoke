import { useRef, useState } from 'react';
import Piano from '../components/Piano';
import { isBlack, noteName, pc, playNote, SOL, NAMES, solName } from '../lib/audio';
import { KEYS, useStored } from '../lib/storage';
import { IconPlay } from '../components/Icons';

const RANGES = [{ v: '60,71', label: '1 quãng tám (C4–B4)' }, { v: '48,71', label: '2 quãng tám (C3–B4)' }, { v: '55,76', label: 'G3–E5' }];

export default function EarPage() {
  const [range, setRange] = useState('60,71');
  const [onlyWhite, setOnlyWhite] = useState(true);
  const [ref, setRef] = useState(false);
  const [anyOct, setAnyOct] = useState(true);
  const [q, setQ] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [marks, setMarks] = useState<Record<number, 'ok' | 'no' | 'ans'>>({});
  const [msg, setMsg] = useState('Bấm Nốt mới để bắt đầu');
  const [s, setS] = useStored(KEYS.ear, { tries: 0, ok: 0, streak: 0, best: 0, per: {} as Record<number, [number, number]> });
  const timer = useRef(0);
  const [lo, hi] = range.split(',').map(Number);

  function next() {
    clearTimeout(timer.current);
    const pool: number[] = [];
    for (let m = lo; m <= hi; m++) if (!onlyWhite || !isBlack(m)) pool.push(m);
    let m: number;
    do { m = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && m === q);
    setQ(m); setAnswered(false); setMarks({}); setMsg('Nốt này là nốt gì?');
    if (ref) { playNote(60); playNote(m, 1.1); } else playNote(m);
  }

  function press(m: number) {
    if (q == null || answered) return;
    setAnswered(true);
    const right = anyOct ? (m - q) % 12 === 0 : m === q, k = pc(q);
    setS(x => {
      const per = { ...x.per, [k]: [(x.per[k]?.[0] ?? 0) + 1, (x.per[k]?.[1] ?? 0) + (right ? 1 : 0)] as [number, number] };
      const streak = right ? x.streak + 1 : 0;
      return { tries: x.tries + 1, ok: x.ok + (right ? 1 : 0), streak, best: Math.max(x.best, streak), per };
    });
    if (right) {
      setMarks({ [m]: 'ok' }); setMsg(`Đúng, là ${solName(q)} (${noteName(q)})`);
      timer.current = window.setTimeout(next, 1500);
    } else {
      setMarks({ [m]: 'no', [q]: 'ans' }); setMsg(`Chưa đúng: bạn bấm ${solName(m)}, nốt đúng là ${solName(q)} (${noteName(q)})`);
      playNote(q, 0.9, 1.4);
    }
  }

  const per = Object.entries(s.per).map(([k, [n, ok]]) => ({ k: +k, n, ok })).sort((a, b) => a.ok / a.n - b.ok / b.n);
  return (
    <div className="page">
      <header className="page-head">
        <h1>Đoán nốt trên đàn</h1>
        <p className="muted">Nghe một nốt rồi bấm phím bạn nghĩ là đúng. Bấm phím khi chưa có câu hỏi thì chỉ phát tiếng để bạn dò.</p>
      </header>
      <div className="grid2">
        <div className="card stack">
          <div><label htmlFor="dr">Tầm đàn</label>
            <select id="dr" value={range} onChange={e => { setRange(e.target.value); setQ(null); setMarks({}); setMsg('Bấm Nốt mới để bắt đầu'); }}>{RANGES.map(r => <option key={r.v} value={r.v}>{r.label}</option>)}</select></div>
          <label className="check"><input type="checkbox" checked={onlyWhite} onChange={e => setOnlyWhite(e.target.checked)} />Chỉ ra nốt phím trắng</label>
          <label className="check"><input type="checkbox" checked={ref} onChange={e => setRef(e.target.checked)} />Phát Đô làm mốc trước mỗi câu</label>
          <label className="check"><input type="checkbox" checked={anyOct} onChange={e => setAnyOct(e.target.checked)} />Đúng tên nốt là được, bỏ qua quãng tám</label>
          <details>
            <summary className="small" style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center' }}>Nốt hay nhầm</summary>
            {per.length === 0 ? <p className="small muted">Chưa có</p> : (
              <table><thead><tr><th>Nốt</th><th>Đã ra</th><th>Đúng</th></tr></thead>
                <tbody>{per.map(r => <tr key={r.k}><td>{SOL[r.k]} ({NAMES[r.k]})</td><td>{r.n}</td><td className={r.ok / r.n < 0.5 ? 'bad' : ''}>{Math.round(r.ok / r.n * 100)}%</td></tr>)}</tbody></table>
            )}
          </details>
        </div>
        <div className="card stack">
          <p className="msg" aria-live="polite">{msg}</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn-primary" type="button" onClick={next}>Nốt mới</button>
            <button type="button" className="btn-play" aria-label="Nghe lại" disabled={q == null} onClick={() => q != null && playNote(q)}><IconPlay /></button>
            <button type="button" onClick={() => playNote(60)}>Nghe Đô</button>
          </div>
          <Piano from={lo} to={hi} marks={marks} onPress={press} />
          <div className="stats">
            <div className="stat key"><b>{s.tries ? Math.round(s.ok / s.tries * 100) + '%' : '–'}</b><span>đúng ({s.ok}/{s.tries})</span></div>
            <div className="stat"><b>{s.streak}</b><span>chuỗi đúng</span></div>
            <div className="stat"><b>{s.best}</b><span>chuỗi dài nhất</span></div>
          </div>
          <button type="button" className="btn-outline" onClick={() => setS({ tries: 0, ok: 0, streak: 0, best: 0, per: {} })}>Xóa thống kê</button>
        </div>
      </div>
    </div>
  );
}
