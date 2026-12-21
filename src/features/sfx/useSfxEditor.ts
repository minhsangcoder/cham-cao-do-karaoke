// Trạng thái của trình tạo SFX: thông số đang chỉnh, tiếng đã tạo, nghe thử và quay lại bước trước.
import { useEffect, useMemo, useRef, useState } from 'react';
import { audioCtx } from '../../lib/audio';
import { DEFAULT, type SfxParams } from './params';
import { renderSfx } from './synth';

const UNDO_MAX = 30;

/** Phát một mảng mẫu; phát tiếng mới thì tắt tiếng cũ. */
let current: AudioBufferSourceNode | null = null;
export function playSamples(x: Float32Array, sr: number) {
  const c = audioCtx();
  current?.stop();
  const buf = c.createBuffer(1, x.length, sr);
  buf.copyToChannel(new Float32Array(x), 0);
  const src = c.createBufferSource();
  src.buffer = buf; src.connect(c.destination); src.start();
  current = src;
}

export function useSfxEditor(sr: number) {
  const [p, setP] = useState<SfxParams>(DEFAULT);
  const [autoPlay, setAutoPlay] = useState(true);
  const [undo, setUndo] = useState<SfxParams[]>([]);
  const samples = useMemo(() => renderSfx(p, sr), [p, sr]);

  // Tự nghe lại sau khi ngừng kéo thanh trượt một chút (không phát liên tục khi đang kéo).
  const wantPlay = useRef(false);
  useEffect(() => {
    if (!autoPlay || !wantPlay.current) return;
    const t = setTimeout(() => { playSamples(samples, sr); wantPlay.current = false; }, 180);
    return () => clearTimeout(t);
  }, [samples, sr, autoPlay]);

  /** Đổi sang tiếng mới. snapshot: lưu tiếng cũ để "Quay lại"; kéo thanh trượt thì chỉ lưu lúc bắt đầu kéo. */
  function set(next: SfxParams, snapshot = true) {
    if (snapshot) setUndo(u => [...u.slice(-(UNDO_MAX - 1)), p]);
    wantPlay.current = true;
    setP(next);
  }

  // Gom các lần kéo liên tiếp của cùng một thanh trượt thành một bước quay lại.
  const lastKey = useRef<string | null>(null);
  function setOne<K extends keyof SfxParams>(key: K, v: SfxParams[K]) {
    set({ ...p, [key]: v }, lastKey.current !== key);
    lastKey.current = key;
  }

  function back() {
    const prev = undo.at(-1);
    if (!prev) return;
    setUndo(undo.slice(0, -1));
    lastKey.current = null; wantPlay.current = true; setP(prev);
  }

  return {
    p, samples, autoPlay, setAutoPlay,
    canUndo: undo.length > 0,
    set: (next: SfxParams) => { lastKey.current = null; set(next); },
    setOne, back,
    play: () => playSamples(samples, sr),
  };
}
