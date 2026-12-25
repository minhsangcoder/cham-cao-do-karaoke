// Mở micro dùng chung cho các trang hát (Hát theo nốt, Luyện thanh, Khám phá giọng, Song ca).
import { micClosing, micOpened } from './recorder';
import { audioCtx } from './audio';
import { IS_APP } from './native';

export const MIC_ERROR = IS_APP
  ? 'Không mở được micro. Hãy vào Cài đặt của điện thoại > Ứng dụng > MV Gym > Quyền, rồi bật Micro.'
  : 'Không mở được micro. Hãy cho phép micro trong cài đặt trình duyệt. Nếu đang xem trong claude.ai thì mở bản web riêng, vì claude.ai chặn micro.';

/** Mở micro thô (tắt lọc tiếng vang, lọc ồn, tự chỉnh âm lượng để đo cao độ chuẩn) và nối vào một AnalyserNode. Lỗi thì ném ra, trang tự báo MIC_ERROR.
 * echo = true: bật lọc tiếng vang của trình duyệt, dùng khi phát nhạc ra loa mà không đeo tai nghe (Song ca). */
export async function openMic(echo = false): Promise<{ stream: MediaStream; an: AnalyserNode }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: echo, noiseSuppression: false, autoGainControl: false } });
  const c = audioCtx(), an = c.createAnalyser(); an.fftSize = 2048;
  c.createMediaStreamSource(stream).connect(an);
  micOpened(stream);
  return { stream, an };
}

/** Tắt micro đã mở (đang ghi âm thì cất bản ghi trước). */
export function closeMic(stream: MediaStream | null | undefined) {
  if (stream) micClosing(stream);
  stream?.getTracks().forEach(t => t.stop());
}
