// Trình phát nhúng chính thức của YouTube (IFrame Player API). Chỉ tải khi người dùng mở một video.
// Quy định của YouTube: không tải hay lấy tiếng của video, không che hay sửa trình phát, không phát khi video không hiện trên màn hình.

interface YtPlayer {
  playVideo(): void; pauseVideo(): void; seekTo(s: number, ahead: boolean): void;
  getCurrentTime(): number; getPlayerState(): number; destroy(): void;
}
interface YtApi { Player: new (el: HTMLElement, o: object) => YtPlayer }
declare global { interface Window { YT?: YtApi; onYouTubeIframeAPIReady?: () => void } }

export const PLAYING = 1, ENDED = 0;

let api: Promise<YtApi> | null = null;
const loadApi = () => api ??= new Promise<YtApi>((ok, fail) => {
  if (window.YT?.Player) { ok(window.YT); return; }
  const s = document.createElement('script');
  const lost = () => { api = null; s.remove(); fail(new Error('Chưa tải được trình phát YouTube. Kiểm tra mạng rồi thử lại.')); };
  const late = setTimeout(lost, 20_000);
  window.onYouTubeIframeAPIReady = () => { clearTimeout(late); ok(window.YT!); };
  s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => { clearTimeout(late); lost(); };
  document.head.append(s);
});

// YouTube dùng chung mã này cho video bị chặn nhúng và lúc bắt xác nhận không phải robot, nên chỉ người dùng đọc khung video mới biết là gì.
const NO_EMBED = 'YouTube chưa cho phát video này ở đây. Xem lý do trên khung video, hoặc chọn bản karaoke khác nhé.';
const ERRORS: Record<number, string> = {
  2: 'Link video không đúng. Chép lại link rồi thử nhé.',
  5: 'Trình duyệt này không phát được video đó.',
  100: 'Video đã bị xóa hoặc để riêng tư.',
  101: NO_EMBED, 150: NO_EMBED,
  153: 'YouTube không nhận ra trang này nên không cho phát. Tắt tiện ích chặn theo dõi rồi mở lại.',
};

export interface Tube { play(): void; pause(): void; seek(s: number): void; time(): number; state(): number }
interface On { ready(t: Tube): void; state(s: number): void; error(text: string): void }

/** Đặt trình phát vào `box`. Trả về hàm gỡ bỏ. */
export function mountTube(box: HTMLElement, id: string, at: number, on: On): () => void {
  let gone = false, p: YtPlayer | null = null;
  loadApi().then(YT => {
    if (gone) return;
    const el = document.createElement('div'); box.replaceChildren(el);
    const made = p = new YT.Player(el, {
      videoId: id, width: '100%', height: '100%',
      playerVars: { playsinline: 1, rel: 0, hl: 'vi', start: Math.floor(at), origin: location.origin },
      events: {
        onReady: () => { if (!gone) on.ready({
          play: () => made.playVideo(), pause: () => made.pauseVideo(), seek: s => made.seekTo(s, true),
          time: () => made.getCurrentTime() || 0, state: () => made.getPlayerState(),
        }); },
        onStateChange: (e: { data: number }) => { if (!gone) on.state(e.data); },
        onError: (e: { data: number }) => { if (!gone) on.error(ERRORS[e.data] ?? 'Không phát được video này. Thử video khác nhé.'); },
      },
    });
  }).catch((e: Error) => { if (!gone) on.error(e.message); });
  return () => { gone = true; try { p?.destroy(); } catch { /* trình phát chưa kịp sẵn sàng */ } box.replaceChildren(); };
}
