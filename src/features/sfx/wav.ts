// Ghi mảng mẫu âm thanh thành file WAV (PCM mono) để dùng ngay trong game.
// 16-bit là chuẩn chung; 8-bit nhẹ hơn một nửa, hợp với game pixel.

import { IS_APP, shareFile } from '../../lib/native';

export type Bits = 8 | 16;

/** Nội dung file WAV dạng byte (dùng để gói ZIP). */
export function wavBytes(x: Float32Array, sr: number, bits: Bits = 16): Uint8Array {
  const bytes = bits / 8, n = x.length;
  const v = new DataView(new ArrayBuffer(44 + n * bytes));
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * bytes, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);                 // PCM
  v.setUint16(22, 1, true);                 // mono
  v.setUint32(24, sr, true);
  v.setUint32(28, sr * bytes, true);
  v.setUint16(32, bytes, true);
  v.setUint16(34, bits, true);
  str(36, 'data'); v.setUint32(40, n * bytes, true);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, x[i]));
    if (bits === 16) v.setInt16(44 + i * 2, Math.round(s * 32767), true);
    else v.setUint8(44 + i, Math.round(s * 127) + 128);   // WAV 8-bit là số không dấu, 128 là im lặng
  }
  return new Uint8Array(v.buffer);
}

export function encodeWav(x: Float32Array, sr: number, bits: Bits = 16): Blob {
  return new Blob([wavBytes(x, sr, bits) as BlobPart], { type: 'audio/wav' });
}

/** Tải file về máy. */
export function download(blob: Blob, name: string) {
  if (IS_APP) { shareFile(blob, name).catch(e => alert('Chưa lưu được tệp: ' + (e as Error).message)); return; }
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
