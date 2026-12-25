// Bỏ tiếng "tách" ngắn (lưỡi, môi, chạm micro, bàn phím): tìm chỗ sóng nhảy bất thường dưới 4 ms rồi vẽ lại đoạn đó theo quy luật của âm xung quanh.

const ORDER = 32, BLOCK = 2048;

/** Hệ số dự đoán tuyến tính (Levinson–Durbin): âm liền trước quyết định mẫu tiếp theo thế nào. */
function lpc(x: Float32Array, o: number, n: number, win: Float64Array): Float64Array | null {
  const r = new Float64Array(ORDER + 1), y = new Float64Array(n);
  for (let i = 0; i < n; i++) y[i] = x[o + i] * win[i];
  for (let k = 0; k <= ORDER; k++) { let s = 0; for (let i = k; i < n; i++) s += y[i] * y[i - k]; r[k] = s; }
  if (r[0] < 1e-9) return null;
  r[0] *= 1.0001;
  const a = new Float64Array(ORDER + 1), t = new Float64Array(ORDER + 1); a[0] = 1; let e = r[0];
  for (let i = 1; i <= ORDER; i++) {
    let k = r[i]; for (let j = 1; j < i; j++) k += a[j] * r[i - j]; k = -k / e;
    t.set(a); for (let j = 1; j < i; j++) a[j] = t[j] + k * t[i - j]; a[i] = k; e *= 1 - k * k;
    if (e <= 0) return null;
  }
  return a;
}

/** Vẽ lại các mẫu [p, q) sao cho sai số dự đoán nhỏ nhất (nội suy tự hồi quy). */
function patch(y: Float32Array, p: number, q: number, a: Float64Array) {
  const m = q - p; if (p < ORDER || q + ORDER >= y.length) return;
  const b = new Float64Array(ORDER + 1); // tự tương quan của a
  for (let k = 0; k <= ORDER; k++) for (let i = k; i <= ORDER; i++) b[k] += a[i] * a[i - k];
  const M: Float64Array[] = [], v = new Float64Array(m);
  for (let i = 0; i < m; i++) {
    const row = new Float64Array(i + 1); for (let j = Math.max(0, i - ORDER); j <= i; j++) row[j] = b[i - j]; row[i] += b[0] * 1e-11; M.push(row);
    let s = 0; for (let k = -ORDER; k <= ORDER; k++) { const g = p + i + k; if (g < p || g >= q) s -= b[Math.abs(k)] * y[g]; } v[i] = s;
  }
  for (let i = 0; i < m; i++) for (let j = Math.max(0, i - ORDER); j <= i; j++) { // Cholesky dải hẹp
    let s = M[i][j]; for (let k = Math.max(0, i - ORDER, j - ORDER); k < j; k++) s -= M[i][k] * M[j][k];
    M[i][j] = i === j ? Math.sqrt(Math.max(s, 1e-30)) : s / M[j][j];
  }
  for (let i = 0; i < m; i++) { let s = v[i]; for (let k = Math.max(0, i - ORDER); k < i; k++) s -= M[i][k] * v[k]; v[i] = s / M[i][i]; }
  for (let i = m - 1; i >= 0; i--) { let s = v[i]; for (let k = i + 1; k < Math.min(m, i + ORDER + 1); k++) s -= M[k][i] * v[k]; v[i] = s / M[i][i]; }
  for (let i = 0; i < m; i++) y[p + i] = v[i];
}

/** Vẽ thử một đoạn lành cùng độ dài ngay bên cạnh để biết cách vẽ này sai bao nhiêu, rồi mới quyết định sửa đoạn hỏng. */
function repair(y: Float32Array, p: number, q: number, a: Float64Array): boolean {
  const m = q - p, L = m + 2 * ORDER + 2; let miss = Infinity;
  for (const o of [p - L - m, q + ORDER + 4]) {
    if (o < ORDER || o + L + ORDER >= y.length) continue;
    const t = y.slice(o, o + L), u = t.slice(); patch(u, ORDER + 1, ORDER + 1 + m, a);
    let e = 0; for (let i = 0; i < L; i++) e += (u[i] - t[i]) ** 2; miss = Math.min(miss, e);
  }
  const old = y.slice(p, q); patch(y, p, q, a);
  let d = 0; for (let i = 0; i < m; i++) d += (y[p + i] - old[i]) ** 2;
  if (d > 2.5 * miss) return true;
  y.set(old, p); return false;
}

/** amount 0–100: càng cao càng bắt cả tiếng tách nhỏ. count: số tiếng đã bỏ. */
export function declick(x: Float32Array, sr: number, amount: number): { out: Float32Array; count: number } {
  const y = x.slice(); let count = 0; if (amount <= 0) return { out: y, count };
  const K = 16 - 0.09 * amount, far = Math.round(sr * 0.016), near = Math.round(sr * 0.0022), maxLen = Math.round(sr * 0.004);
  const win = Float64Array.from({ length: BLOCK }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / BLOCK)), H = BLOCK / 2;
  const e = new Float32Array(H + 2 * far), abs = new Float32Array(H);
  for (let o = 0; o + BLOCK < x.length; o += H) {
    const a = lpc(x, o, BLOCK, win); if (!a) continue;
    const s0 = o + H / 2; // xử lý nửa giữa khung
    for (let i = 0; i < e.length; i++) { const g = s0 - far + i; let v = 0; if (g >= ORDER && g < x.length) for (let k = 0; k <= ORDER; k++) v += a[k] * y[g - k]; e[i] = Math.abs(v); }
    abs.set(e.subarray(far, far + H)); const med = abs.slice().sort()[H >> 1] + 1e-7;
    for (let i = far; i < far + H; i++) {
      if (e[i] < K * med) continue;
      let top = i; for (let j = i; j < Math.min(e.length, i + near); j++) if (e[j] > e[top]) top = j;
      let ring = 0, before = 0, after = 0; // giọng đang ngân cũng có đỉnh đều đặn mỗi chu kỳ: chỉ bắt đỉnh đứng một mình
      for (let j = Math.max(0, top - far); j < top - near; j++) { if (e[j] > ring) ring = e[j]; before += e[j]; }
      for (let j = top + near; j < Math.min(e.length, top + far); j++) { if (e[j] > ring) ring = e[j]; after += e[j]; }
      if (e[top] < (2.6 - 0.01 * amount) * ring || after > 4 * before) { i = top + 1; continue; } // sau đỉnh mà to hẳn lên là phụ âm bật ("t", "k"), giữ lại
      let p = top, q = top + 1; const lim = Math.max(3.5 * med, e[top] * 0.06);
      for (let j = top; j > Math.max(0, top - near); j--) if (e[j] > lim) p = j;
      for (let j = top; j < Math.min(e.length, top + near); j++) if (e[j] > lim) q = j + 1;
      p -= 3; q += 4;
      if (q - p <= maxLen && repair(y, s0 - far + p, s0 - far + q, a)) count++;
      i = q + near;
    }
  }
  return { out: y, count };
}
