// Bảng nốt: lưới gõ cho trống, cuộn nốt cho nhạc cụ khác. Bấm ô trống để thêm, bấm nốt để chọn rồi sửa ở hàng dưới. Dùng chuột thì kéo được.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { IconTrash } from '../../components/Icons';
import { chordLine, notesOf } from './arrange';
import { boardHeight, boardOf, drawBoard, GUT, noteLabel, rangeOf, TOP } from './draw';
import { loopNotes, stack } from './hand';
import css from './PhoiNhac.module.css';
import { BASIC_LANES, LANE_NAME, LANES, partSteps, type Note, type Part, type Song, type Track } from './song';
import { useBeat, useLiveCanvas } from './store';
import { goal, missing } from './tap-lam/steps';

const FORCE: [string, number, number][] = [['Mạnh', 0.95, 1], ['Vừa', 0.65, 1], ['Nhẹ', 0.38, 1], ['Rền 2', 0.6, 2], ['Rền 3', 0.6, 3], ['Rền 4', 0.6, 4]];
const same = (a: Note, b: Note | null) => !!b && a[0] === b[0] && a[2] === b[2];

export default function NoteBoard({ song, part, t }: { song: Song; part: Part; t: Track }) {
  const { st, at, pro } = useBeat(), drum = t.kind === 'drum', notes = notesOf(song, part, t), total = partSteps(song, part), beat = song.spb / 4;
  const [sel, setSel] = useState<Note | null>(null), [len, setLen] = useState(t.kind === 'chord' ? beat * 2 : beat / (song.spb === 16 ? 2 : 1)), [brush, setBrush] = useState(0), [extra, setExtra] = useState<number[]>([]), [big, setBig] = useState(false), [whole, setWhole] = useState(!!song.hand && t.kind === 'chord'), want = missing(song, part, t, notes), shown = want.length ? [...notes, ...want] : notes, [wide] = useState(() => rangeOf(t, notes)), aim = goal(song, part, t).map(n => n[2]), range: [number, number] = aim.length ? [Math.min(...aim) - 2, Math.max(...aim) + 2] : wide; // đang theo hướng dẫn thì bảng chỉ vừa đủ các nốt cần đặt
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), drag = useRef<{ x: number; y: number; n: Note; end: boolean; moved: boolean } | null>(null), dropped = useRef(0);
  const b = boardOf(t, shown, extra, big ? 34 : 22, range), cur = sel && notes.find(n => same(n, sel)) ? sel : null, height = boardHeight(b);
  useLiveCanvas(cv, c => {
    const p = st.player.place(), head = st.player.playing && p.at === at ? p.step : -1, el = box.current; if (!el) return;
    if (head >= 0 && !drag.current) { const x = head * b.cell, w = el.clientWidth - GUT; if (x < el.scrollLeft || x > el.scrollLeft + w - 10) el.scrollLeft = Math.floor(x / w) * w; } // đang nghe thì lật trang theo
    drawBoard(c, song, part, b, notes, cur, el.scrollLeft, head, want);
  });
  useEffect(() => { const el = box.current!, f = () => { if (cv.current) drawBoard(cv.current, song, part, b, notes, cur, el.scrollLeft, -1, want); }; el.addEventListener('scroll', f, { passive: true }); return () => el.removeEventListener('scroll', f); });

  const first = want[0]?.[0]; // theo hướng dẫn: nốt cần đặt kế tiếp nằm ngoài khung nhìn thì tự cuộn tới
  useEffect(() => { const el = box.current; if (!el || first == null || st.player.playing) return; const x = first * b.cell, w = el.clientWidth - GUT; if (x < el.scrollLeft || x > el.scrollLeft + w - b.cell) el.scrollTo({ left: Math.max(0, x - b.cell), behavior: 'smooth' }); }, [first, b.cell, st]);

  const spot = (e: { clientX: number; clientY: number }) => { const r = cv.current!.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return x < GUT || y < TOP ? null : { step: (x - GUT + box.current!.scrollLeft) / b.cell, row: b.rows[Math.floor((y - TOP) / b.rowH)] }; };
  const under = (p: { step: number; row: number }) => notes.find(n => n[2] === p.row && (drum ? Math.floor(n[0]) === Math.floor(p.step) : p.step >= n[0] - 0.1 && p.step < n[0] + Math.max(n[1], 0.8)));
  const change = (n: Note, to: Note | null, key = '') => { st.notes(t, all => all.flatMap(x => (same(x, n) ? (to ? [to] : []) : to && x[0] === to[0] && x[2] === to[2] ? [] : [x])), key); setSel(to); };
  const hear = (n: Note) => { if (!st.player.playing) st.player.tap(song, t, n); };

  function press(p: { step: number; row: number }) { // bấm một lần: trống thì bật tắt, nhạc cụ khác thì thêm nốt hoặc chọn nốt
    const step = Math.floor(p.step), hit = under(p); if (p.row == null || step >= total || step < 0) return;
    if (drum) {
      const here = (n: Note) => n[2] === p.row && Math.floor(n[0]) === step; if (hit) { st.notes(t, all => all.filter(n => !here(n))); return; }
      const [, v, k] = FORCE[brush], add = Array.from({ length: k }, (_, i): Note => [step + i / k, 1, p.row, k > 1 ? v * (0.75 + 0.35 * i / k) : v]); st.notes(t, all => [...all, ...add]); hear(add[0]); return;
    }
    if (hit) { setSel(hit); hear(hit); return; }
    const spot = want.find(w => w[2] === p.row && p.step >= w[0] && p.step < w[0] + Math.max(1, w[1])); // bấm đâu trong khung nét đứt cũng đặt đúng nốt của khung
    if (spot) { const add = whole ? want.filter(w => w[0] === spot[0]) : [spot]; st.notes(t, all => [...all, ...add.map(n => [...n] as Note)]); setSel(spot); add.forEach(hear); return; }
    if (whole) { // đặt cả hợp âm đang vang ở chỗ bấm, nốt bấm là nốt thấp nhất
      const add = stack(chordLine(part, song.minor)[Math.floor(step / (song.spb / 2))], song.key, p.row).map((m): Note => [step, Math.min(len, total - step), m, 0.7]);
      st.notes(t, all => [...all.filter(x => !add.some(n => same(x, n))), ...add]); setSel(add[0]); add.forEach(hear); return;
    }
    const n: Note = [step, Math.min(len, total - step), p.row, 0.75]; st.notes(t, all => [...all.filter(x => !same(x, n)), n]); setSel(n); hear(n);
  }
  function down(e: PointerEvent) { if (drum || e.pointerType !== 'mouse' || e.button) return; const p = spot(e), n = p && under(p); if (!p || !n) return; const rest = (n[0] + n[1] - p.step) * b.cell; drag.current = { x: p.step, y: p.row, n, end: rest < 8 && n[1] * b.cell > 14, moved: false }; setSel(n); e.currentTarget.setPointerCapture(e.pointerId); }
  function move(e: PointerEvent) {
    const d = drag.current, p = d && spot(e); if (!d || !p || p.row == null) return; const n = d.n, by = Math.round(p.step - d.x), to: Note = d.end ? [n[0], Math.max(1, Math.min(total - n[0], Math.round(n[1] + p.step - d.x))), n[2], n[3]] : [Math.max(0, Math.min(total - 1, n[0] + by)), n[1], p.row, n[3]];
    const now = d.moved ? sel! : n; if (to[0] === now[0] && to[1] === now[1] && to[2] === now[2]) return; if (to[2] !== now[2]) hear([to[0], 1, to[2], to[3]]); change(now, to, 'keo' + n[0] + n[2]); d.moved = true;
  }
  const up = () => { const d = drag.current; if (d) { if (d.moved) dropped.current = performance.now(); drag.current = null; } };
  const tweak = (f: (n: Note) => Note) => { if (!cur) return; const n = f([...cur] as Note); n[0] = Math.max(0, Math.min(total - 1, n[0])); n[1] = Math.max(0.5, Math.min(total - n[0], n[1])); n[2] = Math.max(21, Math.min(108, n[2])); n[3] = Math.max(0.15, Math.min(1, n[3])); change(cur, n, 'nut'); hear(n); };
  function keys(e: KeyboardEvent) {
    const m: Record<string, () => void> = { ArrowUp: () => tweak(n => (n[2]++, n)), ArrowDown: () => tweak(n => (n[2]--, n)), ArrowLeft: () => tweak(n => (n[0]--, n)), ArrowRight: () => tweak(n => (n[0]++, n)), Delete: () => cur && change(cur, null), Backspace: () => cur && change(cur, null) };
    if (cur && m[e.key]) { e.preventDefault(); m[e.key](); }
  }
  const lens: [string, number][] = song.spb === 16 ? [['1/16', 1], ['1/8', 2], ['1/4', 4], ['1/2', 8], ['Cả ô', 16]] : [['1/3 phách', 1], ['1 phách', 3], ['2 phách', 6], ['Cả ô', 12]];
  return (
    <div className="stack tight" id="pn-bang">
      <div className={css.tools}>
        {drum ? <div className="seg" role="group" aria-label="Cách gõ">{FORCE.map(([l], i) => <button key={l} type="button" aria-pressed={brush === i} onClick={() => setBrush(i)}>{l}</button>)}</div>
          : <div className="seg" role="group" aria-label="Độ dài nốt mới">{lens.map(([l, v]) => <button key={l} type="button" aria-pressed={len === v} onClick={() => setLen(v)}>{l}</button>)}</div>}
        {drum && <select aria-label="Thêm tiếng" value="" onChange={e => setExtra([...extra, +e.target.value])}><option value="">Thêm tiếng</option>{LANES.slice(0, pro ? undefined : BASIC_LANES).map((l, i) => !b.rows.includes(i) && <option key={l} value={i}>{LANE_NAME[l]}</option>)}</select>}
        {!drum && <div className="seg" role="group" aria-label="Mỗi lần bấm đặt"><button type="button" aria-pressed={!whole} onClick={() => setWhole(false)}>Từng nốt</button><button type="button" aria-pressed={whole} onClick={() => setWhole(true)}>Cả hợp âm</button></div>}
        {part.bars > 1 && <select aria-label="Lặp nốt" value="" onChange={e => { const k = +e.target.value * song.spb; st.notes(t, all => loopNotes(all, k, total)); setSel(null); }}><option value="">Lặp nốt</option>{[1, 2, 4, 8].filter(k => k < part.bars).map(k => <option key={k} value={k}>{k === 1 ? 'Ô 1' : `${k} ô đầu`} ra cả đoạn</option>)}</select>}
        <button type="button" className="btn-outline" onClick={() => setBig(!big)}>{big ? 'Thu nhỏ' : 'Phóng to'}</button>
      </div>
      <div ref={box} id="pn-luoi" className={css.board} tabIndex={0} role="group" aria-label={`Bảng nốt, ${notes.length} nốt. Chọn một nốt rồi dùng phím mũi tên để dời, Delete để xóa.`} onKeyDown={keys}>
        <div style={{ width: GUT + total * b.cell, height }}><canvas ref={cv} style={{ height }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={e => { if (performance.now() - dropped.current < 120) return; /* cú bấm sinh ra khi vừa thả nốt */ const p = spot(e); if (p) press(p); }} /></div>
      </div>
      {!drum && <div className={css.noteBar}>{cur ? <>
        <p><b>{noteLabel(cur[2], song)}</b> <span className="small muted">ô {Math.floor(cur[0] / song.spb) + 1}, phách {Math.floor(cur[0] % song.spb / beat) + 1}</span></p>
        <button type="button" onClick={() => tweak(n => (n[2]++, n))}>Cao hơn</button><button type="button" onClick={() => tweak(n => (n[2]--, n))}>Thấp hơn</button><button type="button" onClick={() => tweak(n => (n[1] = n[1] < 2 ? n[1] + 1 : n[1] + 2, n))}>Dài thêm</button><button type="button" onClick={() => tweak(n => (n[1] = n[1] <= 2 ? n[1] - 1 : n[1] - 2, n))}>Ngắn bớt</button><button type="button" onClick={() => tweak(n => (n[3] += 0.12, n))}>Mạnh hơn</button><button type="button" onClick={() => tweak(n => (n[3] -= 0.12, n))}>Nhẹ hơn</button>
        {whole && <button type="button" onClick={() => { st.notes(t, all => all.filter(n => n[0] !== cur[0])); setSel(null); }}>Xóa cả hợp âm</button>}<button type="button" className={css.icon} aria-label="Xóa nốt" onClick={() => change(cur, null)}><IconTrash /></button>
      </> : <p className="small muted">{t.clip ? 'Hàng Gốc phát file đúng độ cao thật. Lên trên là cao hơn, xuống dưới là trầm hơn.' : 'Ô màu cam nhạt là nốt thuộc hợp âm, đặt vào đó là thuận tai.'}</p>}</div>}
    </div>
  );
}
