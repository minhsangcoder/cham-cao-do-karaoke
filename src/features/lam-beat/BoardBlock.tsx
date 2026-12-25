// Hình bảng nốt trong bài học: vẽ đúng như bảng trong Phối nhạc, có nút nghe riêng nhạc cụ đó và nghe cả beat.
import { useEffect, useId, useMemo, useRef } from 'react';
import { IconPause, IconPlay } from '../../components/Icons';
import type { Block } from '../../content/lam-beat/types';
import { useResizeDraw } from '../../lib/canvas';
import { notesOf } from '../phoi-nhac/arrange';
import { boardHeight, boardOf, drawBoard, GUT } from '../phoi-nhac/draw';
import { setBars } from '../phoi-nhac/song';
import { sampleSong } from '../phoi-nhac/tap-lam/recipe';
import css from './LamBeat.module.css';
import { lessonSound, useLessonSound, useStep } from './play';

export default function BoardBlock({ b }: { b: Extract<Block, { type: 'board' }> }) {
  const uid = useId(), cv = useRef<HTMLCanvasElement>(null), { id, wait, err, bad } = useLessonSound(), solo = uid + 'rieng', full = uid + 'ca', step = Math.max(useStep(solo), useStep(full));
  const { song, part, notes, board } = useMemo(() => {
    const s = sampleSong(b.song), one = { ...s, order: s.order.slice(-1) }, cut = b.bars ? setBars(one, one.order[0], b.bars) : one, p = cut.parts.find(x => x.id === cut.order[0])!, t = cut.tracks.find(x => x.kind === b.kind)!, ns = notesOf(cut, p, t), ms = ns.map(n => n[2]);
    return { song: { ...cut, parts: [p] }, part: p, notes: ns, board: boardOf(t, ns, [], b.bars && b.bars < 3 ? 30 : 22, [Math.min(...ms) - 2, Math.max(...ms) + 2]) };
  }, [b]);
  const draw = (c: HTMLCanvasElement) => drawBoard(c, song, part, board, notes, null, 0, step);
  useEffect(() => { const el = cv.current?.parentElement; if (!el || step < 0) return; const x = GUT + step * board.cell, w = el.clientWidth; if (x < el.scrollLeft + GUT || x > el.scrollLeft + w - board.cell) el.scrollLeft = x - GUT; }, [step, board.cell]); // đang nghe thì cuộn theo vạch phát
  useEffect(() => { if (cv.current) draw(cv.current); }); useResizeDraw(cv, draw, []);
  const button = (me: string, label: string, only: boolean) => {
    const on = id === me; return <button type="button" className={on ? 'btn-primary' : ''} aria-pressed={on} data-wait={on && wait} onClick={() => void lessonSound.toggle({ ...song, id: me, tracks: only ? song.tracks.map(t => ({ ...t, solo: t.kind === b.kind })) : song.tracks })}>{on && !wait ? <IconPause /> : <IconPlay />}{label}</button>;
  };
  return (
    <div className={css.box}>
      <div className={css.board}><canvas ref={cv} role="img" aria-label={b.caption ?? 'Bảng nốt mẫu'} style={{ width: GUT + part.bars * song.spb * board.cell, height: boardHeight(board) }} /></div>
      <div className="row">{button(solo, song.tracks.length > 1 ? 'Nghe riêng' : 'Nghe', true)}{song.tracks.length > 1 && button(full, 'Nghe cả beat', false)}<span className="small muted">{song.bpm} BPM</span></div>
      {b.caption && <p className="small muted">{b.caption}</p>}
      {bad?.startsWith(uid) && <p className="error small" role="alert">{err}</p>}
    </div>
  );
}
