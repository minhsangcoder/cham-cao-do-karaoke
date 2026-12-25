// Bộ lọc bậc hai (RBJ cookbook): cắt trầm, cắt cao, chuông, kệ. Dùng cho EQ, đo độ to, lọc chói.

export type Coef = [b0: number, b1: number, b2: number, a1: number, a2: number];
export type FilterKind = 'hp' | 'lp' | 'bp' | 'peak' | 'low' | 'high';

export function coef(kind: FilterKind, f: number, sr: number, q = Math.SQRT1_2, db = 0): Coef {
  const w = 2 * Math.PI * Math.min(f, sr * 0.49) / sr, c = Math.cos(w), al = Math.sin(w) / (2 * q), A = Math.pow(10, db / 40);
  let b0: number, b1: number, b2: number, a0: number, a1: number, a2: number;
  if (kind === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (kind === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (kind === 'bp') { b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (kind === 'peak') { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * c; a2 = 1 - al / A; }
  else {
    const s = kind === 'low' ? 1 : -1, r = 2 * Math.sqrt(A) * al;
    b0 = A * ((A + 1) - s * (A - 1) * c + r); b1 = s * 2 * A * ((A - 1) - s * (A + 1) * c); b2 = A * ((A + 1) - s * (A - 1) * c - r);
    a0 = (A + 1) + s * (A - 1) * c + r; a1 = -s * 2 * ((A - 1) + s * (A + 1) * c); a2 = (A + 1) + s * (A - 1) * c - r;
  }
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}

/** Một bộ lọc chạy từng mẫu (dạng chuyển vị II, đổi hệ số giữa chừng không lụp bụp). */
export class Biquad {
  c: Coef; z1 = 0; z2 = 0;
  constructor(c: Coef = [1, 0, 0, 0, 0]) { this.c = c; }
  run(x: number) {
    const c = this.c, y = c[0] * x + this.z1;
    this.z1 = c[1] * x - c[3] * y + this.z2; this.z2 = c[2] * x - c[4] * y;
    return y;
  }
  /** Lọc n mẫu ngay trong mảng. */
  block(x: Float64Array, n: number) {
    const [b0, b1, b2, a1, a2] = this.c; let { z1, z2 } = this;
    for (let i = 0; i < n; i++) { const v = x[i], y = b0 * v + z1; z1 = b1 * v - a1 * y + z2; z2 = b2 * v - a2 * y; x[i] = y; }
    this.z1 = z1; this.z2 = z2;
  }
}

/** Lọc cả mảng, trả mảng mới. */
export function filter(x: Float32Array, ...cs: Coef[]): Float32Array {
  const fs = cs.map(c => new Biquad(c)), y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) { let v = x[i]; for (const f of fs) v = f.run(v); y[i] = v; }
  return y;
}

export const db = (v: number) => 20 * Math.log10(Math.max(v, 1e-9));
export const lin = (d: number) => Math.pow(10, d / 20);
