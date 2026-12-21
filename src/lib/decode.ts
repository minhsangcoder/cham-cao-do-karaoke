// Đọc âm thanh từ file người dùng chọn, có đường lùi khi trình duyệt không tự giải mã được.
// Lỗi hay gặp: ghi âm "Lossless" của iPhone (mã ALAC) mà Chrome/Android không đọc được,
// hoặc tệp còn nằm trên Drive/Zalo chưa tải hẳn về máy.

/** Lỗi đọc file, kèm lời khuyên tiếng Việt cho người dùng. */
export class FileReadError extends Error {}

const CORE = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm';

async function readBytes(file: File): Promise<ArrayBuffer> {
  try { return await file.arrayBuffer(); }
  catch {
    throw new FileReadError(`Trình duyệt không mở được tệp "${file.name}". Nếu tệp nằm trên Google Drive, Zalo hay Messenger, hãy tải hẳn về máy rồi chọn lại.`);
  }
}

/** Tìm mã âm thanh trong tệp mp4/m4a/mov bằng cách dò tên hộp stsd (alac, mp4a, samr...). */
function sniffCodec(buf: ArrayBuffer): string | null {
  const b = new Uint8Array(buf), n = b.length;
  const scan = (from: number, to: number) => {
    for (let i = from; i < to - 4; i++) {
      if (b[i] === 0x73 && b[i + 1] === 0x74 && b[i + 2] === 0x73 && b[i + 3] === 0x64) { // 'stsd'
        return String.fromCharCode(b[i + 16], b[i + 17], b[i + 18], b[i + 19]);
      }
    }
    return null;
  };
  // hộp moov thường nằm ở đầu hoặc cuối tệp
  return scan(0, Math.min(n, 4 << 20)) ?? scan(Math.max(0, n - (8 << 20)), n);
}

async function viaBrowser(buf: ArrayBuffer, sr: number, ch: number): Promise<AudioBuffer> {
  return new OfflineAudioContext(ch, 1, sr).decodeAudioData(buf.slice(0));
}

/** Đường lùi: giải mã bằng ffmpeg chạy trong trình duyệt (tải khoảng 32 MB một lần, trình duyệt tự giữ lại). */
async function viaFfmpeg(buf: ArrayBuffer, sr: number, ch: number, onStep?: (t: string) => void): Promise<AudioBuffer> {
  onStep?.('Định dạng này trình duyệt không tự đọc được, đang tải bộ chuyển đổi (khoảng 32 MB, chỉ lần đầu)');
  const [{ FFmpeg }, { toBlobURL }] = await Promise.all([import('@ffmpeg/ffmpeg'), import('@ffmpeg/util')]);
  const base = new URLSearchParams(location.search).get('ffcore') || CORE;
  const ff = new FFmpeg();
  try {
    await ff.load({ coreURL: await toBlobURL(base + '/ffmpeg-core.js', 'text/javascript'), wasmURL: await toBlobURL(base + '/ffmpeg-core.wasm', 'application/wasm') });
    onStep?.('Đang chuyển định dạng tệp');
    await ff.writeFile('in', new Uint8Array(buf));
    const code = await ff.exec(['-i', 'in', '-vn', '-ac', String(ch), '-ar', String(sr), '-f', 'wav', 'out.wav']);
    if (code !== 0) throw new Error('ffmpeg ' + code);
    const out = await ff.readFile('out.wav') as Uint8Array;
    return await viaBrowser(out.slice().buffer, sr, ch);
  } finally { ff.terminate(); }
}

/** Giải mã file thành AudioBuffer ở tần số sr. */
export async function decodeAudio(file: File, sr: number, ch: 1 | 2, onStep?: (t: string) => void): Promise<AudioBuffer> {
  const buf = await readBytes(file);
  try { return await viaBrowser(buf, sr, ch); }
  catch (e1) {
    const codec = sniffCodec(buf);
    try { return await viaFfmpeg(buf, sr, ch, onStep); }
    catch (e2) {
      const why = codec === 'alac'
        ? 'Đây là ghi âm chất lượng "Lossless" của iPhone (mã ALAC). Hãy mở web bằng Safari, hoặc trên iPhone vào Cài đặt > Ghi âm > Chất lượng âm thanh > chọn "Đã nén" rồi ghi lại.'
        : 'Thử đổi sang tệp .mp3, .m4a (AAC), .mp4 hoặc .wav.';
      throw new FileReadError(`Không đọc được âm thanh trong tệp "${file.name}"${codec ? ` (mã ${codec.trim()})` : ''}. ${why} Chi tiết: ${(e1 as Error).name || e1}; ${(e2 as Error).message || e2}`);
    }
  }
}
