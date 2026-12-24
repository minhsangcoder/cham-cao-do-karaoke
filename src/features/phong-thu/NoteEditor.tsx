// Bảng nốt của phần Đóng tune: khối màu là nốt sẽ hát, nét xám là giọng gốc, nét trắng là giọng sau khi chỉnh. Bấm một nốt để tự sửa, kéo ngang để xem chỗ khác.
import { useRef, useState, type PointerEvent } from 'react';
import { IconChevron } from '../../components/Icons';
import { noteName, playNote, solName } from '../../lib/audio';
import { scaleOf } from '../../lib/key';
import { drawRoll, GUTTER, rangeOf, rowY } from './draw.ts';
import { HOP } from './dsp/pitch.ts';
import css from './PhongThu.module.css';
import { usePlayCanvas, useStudio } from './useStudio.ts';

const PPS = 84; // điểm ảnh mỗi giây

export default function NoteEditor() {
  const { st, voice, out, pins, s, at } = useStudio(), cv = useRef<HTMLCanvasElement>(null), view = useRef({ from: Math.max(0, (voice?.info.first ?? 0) - 0.5), hold: false });
  const [sel, setSel] = useState<number | null>(null), [, redraw] = useState(0), grab = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const notes = voice?.info.notes ?? [], targets = out?.tuned.targets ?? [], off = out?.tuning ?? 0, scale = s.tune.tonic < 0 ? out?.key.scale ?? [] : scaleOf(s.tune.tonic, s.tune.minor);
  const limit = (f: number, W: number) => Math.max(-0.2, Math.min((voice?.dur ?? 0) - (W - GUTTER) / PPS + 0.5, f));

  usePlayCanvas(cv, c => {
    if (!voice || !out) return; const v = view.current, t = st.player.time - at, span = (c.clientWidth - GUTTER) / PPS;
    if (st.player.playing && !grab.current) { if (v.hold && t > v.from && t < v.from + span) v.hold = false; if (!v.hold) v.from = limit(t - span * 0.35, c.clientWidth); }
    drawRoll(c, { midi: voice.info.midi, line: s.tune.on ? out.tuned.line : null, notes, targets, pins, scale, tuning: off, from: v.from, pps: PPS, t, sel });
  });
  if (!voice || !out) return null;

  function down(e: PointerEvent) { e.currentTarget.setPointerCapture(e.pointerId); grab.current = { x: e.clientX, from: view.current.from, moved: false }; }
  function move(e: PointerEvent) {
    const g = grab.current; if (!g) return; const dx = e.clientX - g.x; if (!g.moved && Math.abs(dx) < 6) return;
    g.moved = true; view.current = { from: limit(g.from - dx / PPS, e.currentTarget.clientWidth), hold: true }; redraw(n => n + 1);
  }
  function up(e: PointerEvent) {
    const g = grab.current; grab.current = null; if (!g || g.moved) return;
    const r = e.currentTarget.getBoundingClientRect(), t = view.current.from + (e.clientX - r.left - GUTTER) / PPS, y = e.clientY - r.top, R = rangeOf(notes, targets); let best: number | null = null, bd = 34;
    notes.forEach((n, i) => { if (t < n.a * HOP - 0.05 || t > n.b * HOP + 0.05) return; const d = Math.abs(rowY((targets[i] ?? n.center) - off, R, r.height) - y); if (d < bd) { bd = d; best = i; } });
    setSel(best); if (!st.player.playing) st.player.seek(at + (best == null ? t : notes[best].a * HOP));
    if (best != null && !st.player.playing) playNote(Math.round((targets[best] ?? notes[best].center) - off), 0, 0.8);
  }
  const cur = sel == null ? null : notes[sel], goal = sel == null ? null : targets[sel], semi = cur ? Math.round((goal ?? cur.center) - off) : 0;
  const shift = (d: number) => { if (sel == null) return; st.pin(sel, semi + d); playNote(semi + d, 0, 0.6); };

  return (
    <div className="stack tight">
      <canvas ref={cv} className={css.roll} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { grab.current = null; }} role="img" aria-label="Bảng nốt. Bấm một nốt để sửa" />
      {cur && sel != null ? (
        <div className={css.noteBar}>
          <p><b>{goal == null ? 'Giữ như gốc' : `${solName(semi)} (${noteName(semi)})`}</b></p>
          <button type="button" onClick={() => shift(1)} aria-label="Nâng nửa cung" className={css.up}><IconChevron /></button>
          <button type="button" onClick={() => shift(-1)} aria-label="Hạ nửa cung"><IconChevron /></button>
          <button type="button" aria-pressed={pins[sel] === 'giu'} onClick={() => st.pin(sel, 'giu')}>Để như gốc</button>
          {pins[sel] != null && <button type="button" onClick={() => st.pin(sel, null)}>Tự động</button>}
        </div>
      ) : <p className="tiny muted">Bấm một nốt để tự sửa{Object.keys(pins).length > 0 && <>. Đã sửa {Object.keys(pins).length} nốt <button type="button" className={css.link} onClick={() => st.unpin()}>Bỏ hết</button></>}</p>}
    </div>
  );
}
