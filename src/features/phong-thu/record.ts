// Thu giọng trên nền beat: beat phát ra tai nghe, micro ghi lại không nén. Biết beat chạy từ lúc nào nên giọng khớp sẵn, trừ độ trễ của máy.
import { audioCtx } from '../../lib/audio';
import { closeMic, openMic } from '../../lib/mic';
import { loadWorklet } from './player.ts';

/** x: âm thanh đã thu ở tần số sr; at: giây giọng bắt đầu trên beat (0 nếu không có beat). */
export interface Recorded { x: Float32Array; sr: number; at: number }
export interface Session { level: () => number; time: () => number; stop: () => Recorded; cancel: () => void }

/** beat: nhạc phát kèm (null: thu chay). from: bắt đầu từ giây nào của beat. onEnd: gọi khi beat chạy hết. */
export async function startRecording(beat: AudioBuffer | null, from: number, onEnd: () => void): Promise<Session> {
  const c = audioCtx(); await loadWorklet();
  const { stream, an } = await openMic(), mic = c.createMediaStreamSource(stream), cap = new AudioWorkletNode(c, 'phong-thu-thu', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }), mute = c.createGain();
  const parts: { at: number; x: Float32Array }[] = [], buf = new Float32Array(an.fftSize); let src: AudioBufferSourceNode | null = null, over = false;
  cap.port.onmessage = e => { if (!over) parts.push(e.data); };
  mute.gain.value = 0; mic.connect(cap).connect(mute).connect(c.destination);
  const t0 = c.currentTime + 0.3;
  if (beat) { const g = c.createGain(); g.gain.value = 0.8; src = c.createBufferSource(); src.buffer = beat; src.connect(g).connect(c.destination); src.start(t0, from); src.onended = () => { if (!over) onEnd(); }; }
  const close = () => { over = true; src?.stop(); mic.disconnect(); cap.disconnect(); mute.disconnect(); closeMic(stream); };

  return {
    time: () => Math.max(0, c.currentTime - t0),
    level: () => { an.getFloatTimeDomainData(buf); let p = 0; for (const v of buf) p = Math.max(p, Math.abs(v)); return p; },
    cancel: close,
    stop: () => {
      close(); const sr = c.sampleRate, n = parts.reduce((s, p) => s + p.x.length, 0), all = new Float32Array(n); let o = 0; for (const p of parts) { all.set(p.x, o); o += p.x.length; }
      if (!n) return { x: all, sr, at: from };
      // Người hát nghe beat trễ một chút (outputLatency), rồi giọng tới máy cũng trễ một chút (latency của micro)
      const late = (c.outputLatency || c.baseLatency || 0.02) + ((stream.getAudioTracks()[0]?.getSettings() as { latency?: number } | undefined)?.latency ?? 0.01);
      const at = beat ? parts[0].at / sr - t0 - late : parts[0].at / sr - t0, drop = Math.min(n, Math.max(0, Math.round(-at * sr)));
      return { x: all.slice(drop), sr, at: beat ? from + at + drop / sr : 0 };
    },
  };
}
