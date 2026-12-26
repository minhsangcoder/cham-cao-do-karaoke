// Chọn AI tách giọng: bản kỹ (RoFormer, 464 MB, cần card đồ họa) hay bản nhanh (htdemucs, 180 MB). Mặc định bản kỹ nếu máy chạy được.
import { KEYS, load } from '../storage';

export const BIG = 464, SMALL = 180;
/** Máy tính có WebGPU và đủ bộ nhớ. Điện thoại, máy tính bảng thì không, vì dễ hết bộ nhớ giữa chừng. */
export function canBest(): boolean {
  const n = navigator as Navigator & { deviceMemory?: number }, ua = n.userAgent;
  return 'gpu' in n && !/Android|iPhone|iPad|Mobile/.test(ua) && !(/Macintosh/.test(ua) && n.maxTouchPoints > 1) && (n.deviceMemory ?? 8) >= 8;
}
export const wantBest = () => canBest() && !load(KEYS.sep, { fast: false }).fast;
