// Ghi file M4A (AAC): nhờ trình duyệt nén bằng WebCodecs rồi tự đóng gói MP4, khỏi phải tải thêm bộ chuyển đổi nào.
const u32 = (...v: number[]) => { const b = new Uint8Array(v.length * 4), d = new DataView(b.buffer); v.forEach((x, i) => d.setUint32(i * 4, x)); return b; };
const u16 = (...v: number[]) => { const b = new Uint8Array(v.length * 2), d = new DataView(b.buffer); v.forEach((x, i) => d.setUint16(i * 2, x)); return b; };
const txt = (s: string) => Uint8Array.from(s, c => c.charCodeAt(0));
const join = (p: Uint8Array[]) => { const o = new Uint8Array(p.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of p) { o.set(x, i); i += x.length; } return o; };
/** Một hộp MP4: độ dài, tên 4 chữ, nội dung. */
const box = (name: string, ...p: Uint8Array[]) => { const b = join(p); return join([u32(b.length + 8), txt(name), b]); };
const MATRIX = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);

/** Gói các khung AAC (mỗi khung 1024 mẫu) thành file M4A. asc: AudioSpecificConfig do bộ nén đưa ra. */
export function muxM4a(frames: Uint8Array[], asc: Uint8Array, sr: number, ch: number): Blob {
  const n = frames.length, dur = n * 1024, size = frames.reduce((s, f) => s + f.length, 0), rate = Math.round(size * 8 * sr / dur);
  const desc = (tag: number, ...p: Uint8Array[]) => { const b = join(p); return join([Uint8Array.of(tag, b.length), b]); };
  const esds = box('esds', u32(0), desc(3, Uint8Array.of(0, 1, 0), desc(4, Uint8Array.of(0x40, 0x15, 0, 0, 0), u32(rate, rate), desc(5, asc)), desc(6, Uint8Array.of(2))));
  const mp4a = box('mp4a', new Uint8Array(6), u16(1), new Uint8Array(8), u16(ch, 16, 0, 0), u32(sr * 65536), esds);
  const moov = (at: number) => box('moov',
    box('mvhd', u32(0, 0, 0, sr, dur, 0x10000), u16(0x100, 0), u32(0, 0), MATRIX, new Uint8Array(24), u32(2)),
    box('trak', box('tkhd', u32(7, 0, 0, 1, 0, dur, 0, 0), u16(0, 0, 0x100, 0), MATRIX, u32(0, 0)),
      box('mdia', box('mdhd', u32(0, 0, 0, sr, dur), u16(0x55c4, 0)), box('hdlr', u32(0, 0), txt('soun'), new Uint8Array(13)),
        box('minf', box('smhd', u32(0, 0)), box('dinf', box('dref', u32(0, 1), box('url ', u32(1)))),
          box('stbl', box('stsd', u32(0, 1), mp4a), box('stts', u32(0, 1, n, 1024)), box('stsc', u32(0, 1, 1, n, 1)), box('stsz', u32(0, 0, n, ...frames.map(f => f.length))), box('stco', u32(0, 1, at)))))));
  const head = box('ftyp', txt('M4A '), u32(512), txt('M4A mp42isom'));
  return new Blob([head, moov(head.length + moov(0).length + 8), u32(size + 8), txt('mdat'), ...frames] as BlobPart[], { type: 'audio/mp4' });
}

const config = (sr: number, ch: number): AudioEncoderConfig => ({ codec: 'mp4a.40.2', sampleRate: sr, numberOfChannels: ch, bitrate: 256_000 });
/** Máy này tự nén AAC được không (Chrome trên Android, Windows, Mac và Safari mới thì được). */
export const canEncode = async (sr: number, ch: number) => typeof AudioEncoder !== 'undefined' && !!(await AudioEncoder.isConfigSupported(config(sr, ch)).catch(() => null))?.supported;

export async function encodeM4a(chs: Float32Array[], sr: number, onProg: (p: number) => void, bitrate = 256_000): Promise<Blob> {
  const n = chs[0].length, C = chs.length, STEP = 1024 * 16, frames: Uint8Array[] = []; let asc = Uint8Array.of(0x11, 0x80 | (C << 3)), bad: Error | null = null;
  const enc = new AudioEncoder({
    output: (c, m) => { const b = new Uint8Array(c.byteLength); c.copyTo(b); frames.push(b); const d = m?.decoderConfig?.description; if (d) asc = ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength).slice() : new Uint8Array(d as ArrayBuffer).slice(); },
    error: e => { bad = e; },
  });
  enc.configure({ ...config(sr, C), bitrate, aac: { format: 'aac' } } as AudioEncoderConfig);
  for (let o = 0; o < n; o += STEP) {
    const m = Math.min(STEP, n - o), data = new Float32Array(m * C); chs.forEach((c, i) => data.set(c.subarray(o, o + m), i * m));
    const a = new AudioData({ format: 'f32-planar', sampleRate: sr, numberOfFrames: m, numberOfChannels: C, timestamp: Math.round(o / sr * 1e6), data }); enc.encode(a); a.close();
    while (enc.encodeQueueSize > 20 && !bad) await new Promise(r => setTimeout(r, 5));
    if (bad) throw bad; onProg(o / n);
  }
  await enc.flush(); enc.close(); if (bad) throw bad; if (!frames.length) throw new Error('Bộ nén không trả kết quả'); return muxM4a(frames, asc, sr, C);
}
