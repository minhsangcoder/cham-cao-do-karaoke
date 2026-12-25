// Xử lý bấm phím đệm: phát tiếng ngay, và khi đang ghi thì đưa nốt vào ô lưới gần nhất của bảng nốt.
import { useEffect, useRef, useState } from 'react';
import { partSteps, stepSec, type Note, type Song, type Track } from './song';
import { useBeat } from './store';

const CODES = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'];
export const KEY_NAMES = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';'];

export function usePads(song: Song, t: Track, pads: number[][]) {
  const { st, rec } = useBeat(), [lit, setLit] = useState<number[]>([]), held = useRef(new Map<number, { step: number; at: number; notes: number[]; part: string }>());
  function down(i: number) {
    const notes = pads[i], part = st.part; if (!notes || !part) return; setLit(l => [...l, i]);
    notes.forEach(m => st.player.tap(song, t, [0, t.kind === 'drum' ? 1 : song.spb / 4, m, 0.8]));
    if (rec && st.player.playing) held.current.set(i, { step: st.player.heard(), at: performance.now(), notes, part: part.id });
  }
  function up(i: number) {
    setLit(l => l.filter(x => x !== i)); const h = held.current.get(i); if (!h) return; held.current.delete(i);
    const step = stepSec(song) * 1000, passed = performance.now() - h.at, part = song.parts.find(p => p.id === h.part); if (!part) return;
    const total = partSteps(song, part), at = Math.round(h.step) % total, len = t.kind === 'drum' ? 1 : Math.min(total - at, Math.max(1, Math.round(passed / step))), add = h.notes.map((m): Note => [at, len, m, 0.8]);
    // Đợi vạch phát chạy qua ô đó rồi mới đặt nốt, không thì vừa bấm xong lại nghe thêm một lần nữa
    setTimeout(() => { if (st.part?.id === h.part) st.notes(t, all => [...all.filter(n => !(Math.floor(n[0]) === at && h.notes.includes(n[2]))), ...add], 'ghi' + t.id); }, Math.max(0, 1.4 * step - passed));
  }
  const now = useRef({ down, up }); useEffect(() => { now.current = { down, up }; });
  useEffect(() => {
    const on = new Set<number>(), typing = (e: KeyboardEvent) => e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof HTMLElement && !!e.target.closest('input:not([type=range]):not([type=checkbox]), select, textarea'));
    const press = (e: KeyboardEvent) => { const i = CODES.indexOf(e.code); if (i < 0 || e.repeat || typing(e)) return; e.preventDefault(); on.add(i); now.current.down(i); };
    const release = (e: KeyboardEvent) => { const i = CODES.indexOf(e.code); if (on.delete(i)) now.current.up(i); }, all = () => { on.forEach(i => now.current.up(i)); on.clear(); };
    addEventListener('keydown', press); addEventListener('keyup', release); addEventListener('blur', all);
    return () => { removeEventListener('keydown', press); removeEventListener('keyup', release); removeEventListener('blur', all); };
  }, []);
  useEffect(() => () => { st.set({ rec: false }); st.setMetro(false); }, [st]); // đóng bảng thì tắt ghi và gõ nhịp
  return { down, up, lit };
}
