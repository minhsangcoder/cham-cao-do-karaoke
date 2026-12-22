// Trang Đoán nốt: phát một nốt, người dùng bấm phím đàn, tính đúng sai và nốt hay nhầm.
import { useRef, useState } from 'react';
import Piano from '../../components/Piano';
import { isBlack, noteName, pc, playNote, SOL, NAMES, solName } from '../../lib/audio';
import { KEYS, useStored } from '../../lib/storage';
import { IconPlay } from '../../components/Icons';
import { DOAN_NOT } from '../../content/huong-dan';
import More from '../../components/More';
import PageHead from '../../components/PageHead';
import { burst } from '../../lib/fx';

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
  const timer = useRef(0), say = useRef<HTMLParagraphElement>(null);
  const good = answered && Object.values(marks).includes('ok');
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
      burst(say.current); setMarks({ [m]: 'ok' }); setMsg(`Đúng, là ${solName(q)} (${noteName(q)})`);
      timer.current = window.setTimeout(next, 1500);
    } else {
      setMarks({ [m]: 'no', [q]: 'ans' }); setMsg(`Chưa đúng: bạn bấm ${solName(m)}, nốt đúng là ${solName(q)} (${noteName(q)})`);
      playNote(q, 0.9, 1.4);
    }
  }

  const per = Object.entries(s.per).map(([k, [n, ok]]) => ({ k: +k, n, ok })).sort((a, b) => a.ok / a.n - b.ok / b.n);
  return (
    <div className="page">
      <PageHead title="Đoán nốt" guide={DOAN_NOT} />
      <div className="grid2 play">
        <div className="card stack">
          <p ref={say} key={msg} className={'msg' + (good ? ' good' : '')} aria-live="polite">{msg}</p>
          <div className="row center">
            <button className="btn-primary" type="button" onClick={next}>Nốt mới</button>
            <button type="button" className="btn-play" aria-label="Nghe lại" disabled={q == null} onClick={() => q != null && playNote(q)}><IconPlay /></button>
            <button type="button" onClick={() => playNote(60)}>Nghe Đô</button>
          </div>
          <Piano from={lo} to={hi} marks={marks} onPress={press} />
        </div>
        <div className="card stack">
          <div><label htmlFor="dr">Tầm đàn</label>
            <select id="dr" value={range} onChange={e => { setRange(e.target.value); setQ(null); setMarks({}); setMsg('Bấm Nốt mới để bắt đầu'); }}>{RANGES.map(r => <option key={r.v} value={r.v}>{r.label}</option>)}</select></div>
          <label className="check"><input type="checkbox" checked={onlyWhite} onChange={e => setOnlyWhite(e.target.checked)} />Chỉ phím trắng</label>
          <label className="check"><input type="checkbox" checked={ref} onChange={e => setRef(e.target.checked)} />Phát Đô làm mốc</label>
          <label className="check"><input type="checkbox" checked={anyOct} onChange={e => setAnyOct(e.target.checked)} />Bỏ qua quãng tám</label>
          <div className="stats">
            <div className="stat key"><b>{s.tries ? Math.round(s.ok / s.tries * 100) + '%' : '0%'}</b><span>đúng ({s.ok}/{s.tries})</span></div>
            <div className="stat"><b>{s.streak}</b><span>chuỗi đúng</span></div>
            <div className="stat"><b>{s.best}</b><span>kỷ lục</span></div>
          </div>
          <button type="button" className="btn-outline" onClick={() => setS({ tries: 0, ok: 0, streak: 0, best: 0, per: {} })}>Xóa thống kê</button>
          {per.length > 0 && <More label="Nốt hay nhầm">
            <table><thead><tr><th>Nốt</th><th>Đã ra</th><th>Đúng</th></tr></thead>
              <tbody>{per.map(r => <tr key={r.k}><td>{SOL[r.k]} ({NAMES[r.k]})</td><td>{r.n}</td><td className={r.ok / r.n < 0.5 ? 'bad' : ''}>{Math.round(r.ok / r.n * 100)}%</td></tr>)}</tbody></table>
          </More>}
        </div>
      </div>
    </div>
  );
}
