// Kho tiếng nhạc cụ: tải file MP3 khi cần tới (mỗi nhạc cụ 0,1 đến 0,8 MB), hoặc tạo tiếng điện tử, rồi giữ lại để dùng tiếp.
import { instOf } from '../../content/phoi-nhac/nhac-cu.ts';
import { MARK, ZONES } from '../../content/phoi-nhac/tieng.gen.ts';
import { LANES, type Song } from './song.ts';
import { dusty, SR, synthDrum, synthTone, synthZones } from './synth.ts';

/** Một tiếng: buf phát từ giây at, dài len. loop: đoạn lặp (giây tuyệt đối trong buf). k: cao độ gốc hoặc tên tiếng trống. */
export interface Hit { k: number | string; buf: AudioBuffer; at: number; len: number; loop?: [number, number] }
export type Voice = Hit[];

const PERC = new Set<string>(ZONES['bo-go'].map(z => String(z.k)));
const ready = new Map<string, Voice>(), jobs = new Map<string, Promise<Voice>>();
const toBuf = (x: Float32Array) => { const b = new AudioBuffer({ length: x.length, numberOfChannels: 1, sampleRate: SR }); b.copyToChannel(x as Float32Array<ArrayBuffer>, 0); return b; };
const rest = () => new Promise(r => setTimeout(r));

async function sampled(id: string): Promise<Voice> {
  const res = await fetch(`${import.meta.env.BASE_URL}phoi-nhac/${id}.mp3`); if (!res.ok) throw new Error('Không tải được tiếng nhạc cụ. Kiểm tra mạng rồi thử lại.');
  const buf = await new OfflineAudioContext(1, 1, SR).decodeAudioData(await res.arrayBuffer()), x = buf.getChannelData(0);
  let top = 0; for (let i = 0; i < 5600; i++) if (Math.abs(x[i]) > Math.abs(x[top])) top = i; // tiếng tách đánh dấu cho biết bộ giải mã đẩy âm thanh đi bao nhiêu mẫu
  const off = (top - MARK) / SR; return ZONES[id].map(z => ({ k: z.k, buf, at: z.at + off, len: z.len, ...(z.loop ? { loop: [z.at + off + z.loop[0], z.at + off + z.loop[1]] as [number, number] } : {}) }));
}
async function create(id: string): Promise<Voice> {
  if (instOf(id).kinds[0] === 'drum') {
    if (id === 'trong-lofi') return (await load('trong-that')).map(h => { const a = Math.round(h.at * SR), x = dusty(h.buf.getChannelData(0).slice(a, a + Math.round(h.len * SR))); return { k: h.k, buf: toBuf(x), at: 0, len: h.len }; });
    return LANES.flatMap(l => { const x = synthDrum(id, l); return x ? [{ k: l, buf: toBuf(x), at: 0, len: x.length / SR }] : []; });
  }
  const out: Voice = []; for (const m of synthZones(id)) { const { x, loop } = synthTone(id, m); out.push({ k: m, buf: toBuf(x), at: 0, len: x.length / SR, ...(loop ? { loop } : {}) }); await rest(); } return out;
}
export function load(id: string): Promise<Voice> {
  let j = jobs.get(id); if (j) return j;
  j = (id in ZONES ? sampled(id) : create(id)).then(v => { ready.set(id, v); return v; }, e => { jobs.delete(id); throw e; }); jobs.set(id, j); return j;
}

/** Mọi tiếng một bài cần. File riêng của người dùng thì file-rieng/bank.ts lo. */
export const needs = (s: Song) => [...new Set([...s.tracks.filter(t => !t.clip).map(t => t.inst), ...(s.tracks.some(t => t.kind === 'drum') ? ['bo-go'] : [])])];
export async function loadSong(s: Song, onStep?: (p: number) => void) {
  const ids = needs(s); let n = 0; await Promise.all(ids.map(id => load(id).then(() => onStep?.(++n / ids.length))));
}
export const isReady = (s: Song) => needs(s).every(id => ready.has(id));

/** Tiếng gần cao độ `m` nhất của nhạc cụ. null nếu chưa tải xong. */
export function findHit(id: string, m: number): Hit | null {
  const v = ready.get(id); if (!v) return null; let best = v[0]; for (const h of v) if (Math.abs((h.k as number) - m) < Math.abs((best.k as number) - m)) best = h; return best;
}
export function findDrum(id: string, lane: number): Hit | null { const k = LANES[lane]; return ready.get(PERC.has(k) ? 'bo-go' : id)?.find(h => h.k === k) ?? null; }
