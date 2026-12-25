// Nối Phòng thu (studio.ts) với React. Cả web chỉ có một Phòng thu, tạo ra khi mở trang lần đầu.
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { Studio } from './studio.ts';

let one: Studio | null = null;
/** Phòng thu đang dùng. Mục Phối nhạc gọi để đưa beat sang làm nhạc nền. */
export const studio = () => one ??= new Studio();

export function useStudio() { const st = studio(); return { st, ...useSyncExternalStore(st.subscribe, st.get) }; }

/** Giây đang nghe (làm tròn 0,1 giây cho đỡ vẽ lại) và đang phát hay không. */
export function usePlayTime() {
  const { player } = studio(), [v, set] = useState({ t: player.time, on: player.playing });
  useEffect(() => {
    const f = () => set(o => { const t = Math.round(player.time * 10) / 10, on = player.playing; return o.t === t && o.on === on ? o : { t, on }; }); f(); return player.on(f);
  }, [player]);
  return v;
}

/** Vẽ canvas theo trình phát: vẽ mỗi khung hình khi đang phát, khi khung đổi cỡ và mỗi khi trang vẽ lại. */
export function usePlayCanvas(ref: RefObject<HTMLCanvasElement | null>, draw: (cv: HTMLCanvasElement) => void) {
  const { player } = studio(), last = useRef(draw);
  useEffect(() => { last.current = draw; if (ref.current) draw(ref.current); });
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const f = () => last.current(cv), ro = new ResizeObserver(f); ro.observe(cv); const off = player.on(f);
    return () => { ro.disconnect(); off(); };
  }, [ref, player]);
}
