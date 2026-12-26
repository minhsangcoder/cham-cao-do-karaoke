// Kiểm tra phần cắt và ghép quanh AI tách giọng (lib/tach/roformer): mô hình trả nguyên đầu vào thì phải ra lại đúng bài gốc. Chạy: npm run test:tach
import assert from 'node:assert/strict';
const { vocalsOf } = await import('../src/lib/tach/roformer.ts');
for (const sec of [3, 20.3]) {
  const n = Math.round(sec * 44100), make = f => Float32Array.from({ length: n }, (_, i) => 0.3 * Math.sin(i * f) + 0.2 * Math.sin(i * f * 7.3 + 1)), l = make(0.031), r = make(0.05);
  const [a, b] = await vocalsOf(l, r, async s => s); let worst = 0;
  for (let i = 0; i < n; i++) worst = Math.max(worst, Math.abs(a[i] - l[i]), Math.abs(b[i] - r[i]));
  console.log(`  ${sec} giây: lệch nhiều nhất ${worst.toExponential(1)}`); assert(worst < 1e-4);
}
console.log('✓ cắt đoạn, đổi phổ và ghép lại không làm hỏng tiếng');
