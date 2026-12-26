// Tiếng piano thật cho playNote (audio.ts): tải file thu sẵn của Phối nhạc một lần, chỉnh đúng chuẩn 440 Hz. Chưa tải xong thì playNote dùng tiếng tổng hợp.
interface Key { k: number; at: number; len: number; cent: number; gain: number }
let keys: Key[] | null = null, sound: AudioBuffer | null = null, job: Promise<void> | null = null;

/** Đàn thật lên dây trầm hơi thấp, cao hơi cao. Đây là số cent mỗi tiếng thu (nốt 28, 33, ... 98) lệch so với chuẩn, để kéo về cho đúng khi so với giọng hát. */
const OFF = [-15.4, -13, -15.6, -12, -1.9, -4.5, -3.1, -1.8, -1.4, -1.3, 0.9, 0.9, 7, 11.2, 10.5];
const SR = 44100, LOUD = 0.2;

async function get() {
  const [{ MARK, ZONES }, res] = await Promise.all([import('../content/phoi-nhac/tieng.gen.ts'), fetch(`${import.meta.env.BASE_URL}phoi-nhac/piano.mp3`)]);
  if (!res.ok) throw new Error(String(res.status));
  const buf = await new OfflineAudioContext(1, 1, SR).decodeAudioData(await res.arrayBuffer()), x = buf.getChannelData(0);
  let top = 0; for (let i = 0; i < 5600; i++) if (Math.abs(x[i]) > Math.abs(x[top])) top = i; // tiếng tách đánh dấu, xem phoi-nhac/sounds.ts
  const off = (top - MARK) / SR;
  keys = ZONES.piano.map((z, i) => { // các phím to đều nhau
    const at = z.at + off, a = Math.round(at * SR), n = Math.round(0.3 * SR); let e = 0; for (let j = a; j < a + n; j++) e += x[j] * x[j];
    return { k: z.k as number, at, len: z.len, cent: OFF[i] ?? 0, gain: LOUD / Math.sqrt(e / n + 1e-9) };
  });
  sound = buf;
}
/** Tải sẵn tiếng piano. Trang có đàn gọi khi mở để nốt đầu tiên đã là tiếng thật; mất mạng thì lần sau thử lại. */
export function warmPiano() { job ??= get().catch(() => { job = null; }); }

/** Phát một nốt piano vào `out` lúc `t` (giây của AudioContext), nhả phím sau `dur` giây. Trả false nếu tiếng chưa tải xong. */
export function playPiano(c: AudioContext, m: number, t: number, dur: number, vol: number, out: AudioNode): boolean {
  if (!keys || !sound) { warmPiano(); return false; }
  let z = keys[0]; for (const k of keys) if (Math.abs(k.k - m) < Math.abs(z.k - m)) z = k;
  const s = c.createBufferSource(), g = c.createGain(), rate = 2 ** ((m - z.k - z.cent / 100) / 12), at = Math.max(t, c.currentTime), end = at + Math.min(dur, z.len / rate - 0.3);
  s.buffer = sound; s.playbackRate.value = rate;
  g.gain.setValueAtTime(vol * z.gain, at); g.gain.setTargetAtTime(0, end, 0.05);
  s.connect(g).connect(out); s.start(at, z.at); s.stop(end + 0.3);
  return true;
}
