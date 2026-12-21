// Vẽ canvas sắc nét trên màn hình độ phân giải cao, và vẽ lại khi khung đổi kích thước.
import { useEffect, type RefObject } from 'react';

/** Đặt kích thước điểm ảnh của canvas theo màn hình. Trả về bút vẽ đã scale, chiều rộng và cao theo CSS. */
export function fitCanvas(cv: HTMLCanvasElement) {
  const W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1;
  if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
  const g = cv.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  return { g, W, H };
}

/** Gọi `draw` mỗi khi canvas đổi kích thước (và lần đầu). `deps` đổi thì vẽ lại. */
export function useResizeDraw(ref: RefObject<HTMLCanvasElement | null>, draw: (cv: HTMLCanvasElement) => void, deps: unknown[]) {
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ro = new ResizeObserver(() => draw(cv)); ro.observe(cv);
    return () => ro.disconnect();
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- người gọi tự liệt kê dữ liệu cần vẽ lại trong deps
  }, deps);
}
