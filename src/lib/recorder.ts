// Ghi âm giọng hát trong lúc micro đang mở. lib/mic.ts báo micro mở hay tắt, công tắc Ghi âm (components/Recorder) báo có muốn ghi không.
// Bật công tắc trước hay giữa lúc hát đều được; tắt công tắc hoặc tắt micro là bản ghi được cất vào lib/takes.ts.
import { useSyncExternalStore } from 'react';
import { addTake } from './takes';

/** armed: mã mục đang bật công tắc; since: lúc bắt đầu ghi (0 là chưa ghi), đã cộng bù các lần tạm ngừng; held: lúc tạm ngừng ghi (0 là đang chạy). */
interface State { armed: string | null; since: number; held: number; err: string }
let state: State = { armed: null, since: 0, held: 0, err: '' };
const listeners = new Set<() => void>();
const set = (p: Partial<State>) => { state = { ...state, ...p }; listeners.forEach(f => f()); };
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const useRecorder = () => useSyncExternalStore(subscribe, () => state);

export const CAN_RECORD = typeof MediaRecorder !== 'undefined';
// Ưu tiên m4a vì điện thoại và app dựng video nào cũng mở được; máy không ghi được m4a thì dùng webm hoặc ogg.
const TYPES = ['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'];
const MIN = 1; // giây: ngắn hơn thì bỏ (bấm nhầm)

let mic: MediaStream | null = null, rec: MediaRecorder | null = null;
/** Số mili giây mỗi bản đã ghi được, không tính lúc tạm ngừng. */
const took = new WeakMap<MediaRecorder, number>();
const measure = (r: MediaRecorder) => took.set(r, (state.held || Date.now()) - state.since);

function begin() {
  const from = state.armed;
  if (!mic || !from || rec) return;
  const t = Date.now(), parts: Blob[] = [];
  let r: MediaRecorder;
  try {
    r = new MediaRecorder(mic, { mimeType: TYPES.find(x => MediaRecorder.isTypeSupported(x)), audioBitsPerSecond: 128_000 });
    r.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
    r.onstop = () => {
      if (rec === r) { rec = null; measure(r); set({ since: 0, held: 0 }); } // micro bị rút giữa chừng
      const dur = took.get(r) ?? 0;
      if (dur < MIN * 1000 || !parts.length) return;
      const blob = new Blob(parts, { type: r.mimeType.split(';')[0] });
      void addTake({ id: `${t}-${Math.random().toString(36).slice(2, 7)}`, from, t, dur: dur / 1000, blob })
        .then(ok => { if (!ok) set({ err: 'Chưa lưu được bản ghi vào máy. Hãy tải về trước khi đóng trang.' }); });
    };
    r.start(1000);
  } catch { set({ err: 'Máy này không ghi âm được.' }); return; }
  rec = r; set({ since: t, held: 0, err: '' });
}
function end() {
  const r = rec; rec = null; if (r) measure(r);
  if (r && r.state !== 'inactive') r.stop();
  if (state.since) set({ since: 0, held: 0 });
}
/** Tạm ngừng rồi ghi tiếp trong cùng một bản ghi, ví dụ lúc video đang dừng (Hát với YouTube). */
export function holdRecording(on: boolean) {
  if (!rec || rec.state === 'inactive' || on === state.held > 0) return;
  if (on) { rec.pause(); set({ held: Date.now() }); }
  else { rec.resume(); set({ since: state.since + Date.now() - state.held, held: 0 }); }
}

/** Bật công tắc Ghi âm cho một mục, hoặc tắt (null). */
export function arm(from: string | null) {
  set({ armed: from, err: '' });
  if (from) begin(); else end();
}
/** mic.ts gọi khi micro vừa mở. */
export function micOpened(stream: MediaStream) { end(); mic = stream; begin(); }
/** mic.ts gọi ngay trước khi tắt micro. */
export function micClosing(stream: MediaStream) { if (mic === stream) { end(); mic = null; } }
