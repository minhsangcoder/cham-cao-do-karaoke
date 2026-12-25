// Tải ffmpeg.wasm (khoảng 32 MB một lần, trình duyệt tự giữ lại) để đọc định dạng lạ và ghép tiếng vào video. Chạy trên máy người dùng.
const CORE = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm';

/** Dùng xong nhớ gọi terminate() để trả bộ nhớ. */
export async function loadFfmpeg() {
  const [{ FFmpeg }, { toBlobURL }] = await Promise.all([import('@ffmpeg/ffmpeg'), import('@ffmpeg/util')]);
  const base = new URLSearchParams(location.search).get('ffcore') || CORE, ff = new FFmpeg();
  try { await ff.load({ coreURL: await toBlobURL(base + '/ffmpeg-core.js', 'text/javascript'), wasmURL: await toBlobURL(base + '/ffmpeg-core.wasm', 'application/wasm') }); }
  catch (e) { ff.terminate(); throw e; }
  return ff;
}
