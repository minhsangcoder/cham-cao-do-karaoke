// Đọc link YouTube người dùng dán vào: lấy mã video và giây bắt đầu (nếu link có).

export interface YtLink { id: string; at: number }

const HOSTS = /^(?:www\.|m\.|music\.)?(?:youtube\.com|youtube-nocookie\.com)$/;
const ID = /^[\w-]{11}$/;

/** "90", "90s", "1m30s", "1h2m3s" thành giây. */
function seconds(s: string | null): number {
  if (!s) return 0;
  if (/^\d+$/.test(s)) return +s;
  const m = s.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  return m ? +(m[1] ?? 0) * 3600 + +(m[2] ?? 0) * 60 + +(m[3] ?? 0) : 0;
}

/** Trả về null nếu không phải link một video YouTube. Nhận cả đoạn chữ có link ở giữa (nút Chia sẻ trên điện thoại hay chép kèm tên bài). */
export function parseLink(text: string): YtLink | null {
  const raw = text.match(/(?<![\w.-])(?:https?:\/\/)?(?:[\w-]+\.)*(?:youtube(?:-nocookie)?\.com|youtu\.be)\/\S+/i)?.[0];
  if (!raw) return null;
  let u: URL;
  try { u = new URL(/^https?:/i.test(raw) ? raw : 'https://' + raw); } catch { return null; }
  const host = u.hostname.toLowerCase(), path = u.pathname.split('/').filter(Boolean);
  const id = host === 'youtu.be' || host === 'www.youtu.be' ? path[0]
    : !HOSTS.test(host) ? null
    : path[0] === 'watch' ? u.searchParams.get('v')
    : ['shorts', 'embed', 'live', 'v'].includes(path[0]) ? path[1] : null;
  return id && ID.test(id) ? { id, at: seconds(u.searchParams.get('t') ?? u.searchParams.get('start')) } : null;
}

/** Trang tìm bản karaoke của một bài trên YouTube. */
export const searchUrl = (song: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(/karaoke|beat/i.test(song) ? song : song + ' karaoke')}`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
