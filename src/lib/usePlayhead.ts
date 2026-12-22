// Theo dõi giây đang phát của thẻ <audio> (cập nhật mượt theo khung hình khi đang phát).
import { useEffect, useState, type RefObject } from 'react';

export function usePlayhead(ref: RefObject<HTMLAudioElement | null>, src: string) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const a = ref.current; if (!a) return;
    let raf = 0;
    const loop = () => { setT(a.currentTime); if (!a.paused) raf = requestAnimationFrame(loop); };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
    const once = () => setT(a.currentTime);
    a.addEventListener('play', start); a.addEventListener('seeked', once); a.addEventListener('pause', once);
    return () => { cancelAnimationFrame(raf); a.removeEventListener('play', start); a.removeEventListener('seeked', once); a.removeEventListener('pause', once); };
  }, [ref, src]);
  return t;
}

/** Nhảy tới giây `t` của bản nhạc và phát. */
export function seekPlay(a: HTMLAudioElement | null, t: number) {
  if (!a) return;
  a.currentTime = Math.max(0, t);
  void a.play().catch(() => {});
}
