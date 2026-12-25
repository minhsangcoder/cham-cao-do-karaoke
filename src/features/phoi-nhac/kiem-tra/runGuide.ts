// Bật tắt giọng dẫn khi nghe. Đang không phát thì bật xong là phát luôn để nghe được ngay.
import type { beatStore } from '../store.ts';
import { withGuide } from './guide.ts';
import { centerOf, myVoice } from './voiceFit.ts';

export async function runGuide(st: ReturnType<typeof beatStore>, on: boolean) {
  const v = myVoice(), center = v ? Math.max(50, Math.min(72, centerOf(v))) : 60; await st.setGuide(on ? s => withGuide(s, center) : null); if (on && !st.player.playing) await st.play();
}
