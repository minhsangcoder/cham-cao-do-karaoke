// Sự đồng ý của người dùng trước khi lưu dữ liệu lên tài khoản: nội dung đã đồng ý, thời điểm, và cách lưu bằng chứng.
// Bằng chứng nằm ở users/{uid}/kv/{CONSENT_KEY} trên tài khoản. Bấm đồng ý trước khi đăng nhập thì ghi tạm trên máy, đăng nhập xong mới đẩy lên.
import type { Entry } from './backend/types';

/** Tăng số này khi đổi loại dữ liệu hoặc mục đích: người đã đăng nhập sẽ được hỏi lại. */
export const CONSENT_VERSION = 1;
export const CONSENT_KEY = 'dong-y-du-lieu';

/** Câu người dùng đánh dấu vào. Được lưu kèm trong bằng chứng. */
export const CONSENT_TEXT = 'Tôi đồng ý để MV Gym lưu tên, email, ảnh đại diện Google và kết quả luyện tập của tôi trên máy chủ của Google ở nước ngoài, để đồng bộ giữa các máy.';

interface Consent { version: number; at: string; text: string }

const PENDING = 'dong-y-tam';
const PENDING_MS = 10 * 60_000; // quá 10 phút chưa đăng nhập xong thì phải đồng ý lại

export function newConsent(): Entry {
  const t = Date.now();
  const c: Consent = { version: CONSENT_VERSION, at: new Date(t).toISOString(), text: CONSENT_TEXT };
  return { v: JSON.stringify(c), t };
}
export function savePending() {
  try { sessionStorage.setItem(PENDING, JSON.stringify(newConsent())); } catch { /* bị chặn thì hỏi lại sau khi đăng nhập */ }
}
/** Lấy lần đồng ý vừa bấm trên máy này rồi xóa đi, để không dùng nhầm cho tài khoản khác. */
export function takePending(): Entry | null {
  try {
    const s = sessionStorage.getItem(PENDING);
    sessionStorage.removeItem(PENDING);
    const e = s ? JSON.parse(s) as Entry : null;
    return e && Date.now() - e.t < PENDING_MS ? e : null;
  } catch { return null; }
}
/** Bằng chứng trên tài khoản có đúng bản nội dung hiện tại không. */
export function isCurrent(e: Entry | undefined): boolean {
  try { return !!e && (JSON.parse(e.v) as Consent).version === CONSENT_VERSION; } catch { return false; }
}
