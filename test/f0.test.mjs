// Kiểm tra AI dò cao độ (lib/f0): giọng giả biết trước cao độ, có ồn, phải ra đúng nốt và đúng tới vài cent. Chạy: npm run test:f0
import assert from 'node:assert/strict';
import fs from 'node:fs';
const at = p => import('../src/' + p), { PitchNet } = await at('lib/f0/net.ts'), { to16k } = await at('lib/f0/resample.ts'), { PitchCore } = await at('lib/pitchCore.js'), { trackPitch } = await at('features/phong-thu/dsp/pitch.ts');

const net = await PitchNet.load(fs.readFileSync(new URL('../public/nhan-dien/cao-do.onnx', import.meta.url))), pitch = t => 50 + 3 * Math.floor(t) + 0.3 * Math.sin(2 * Math.PI * 5.5 * t);
for (const [sr, hop, track] of [[22050, 0.02, async (x, g) => (await PitchCore.pitchTrack(x, undefined, 70, g)).midi], [48000, 0.01, (x, g) => trackPitch(x, 48000, undefined, g).midi]]) {
  const x = new Float32Array(sr * 8); let ph = 0, seed = 7;
  for (let i = 0; i < x.length; i++) { const t = i / sr; ph += 440 * 2 ** ((pitch(t) - 69) / 12) / sr; let v = 0; for (let k = 1; k <= 10; k++) v += Math.sin(2 * Math.PI * k * ph) / k; seed = seed * 16807 % 2147483647; x[i] = (t % 1 < 0.8 ? 0.12 * v : 0) + 0.05 * (seed / 1073741824 - 1); }
  const m = await track(x, await net.hear(to16k(x, sr))), off = []; let quiet = 0, rests = 0;
  m.forEach((v, f) => { const t = f * hop, r = t % 1; if (r > 0.06 && r < 0.74) off.push(isNaN(v) ? 1200 : Math.abs(v - pitch(t)) * 100); if (r > 0.86 && r < 0.96) { rests++; if (isNaN(v)) quiet++; } });
  off.sort((a, b) => a - b); console.log(`  ${sr} Hz: lệch giữa ${off[off.length >> 1].toFixed(1)} cent, 95% dưới ${off[Math.floor(off.length * 0.95)].toFixed(1)} cent, chỗ nghỉ im ${quiet}/${rests}`);
  assert(off[off.length >> 1] < 4 && off[Math.floor(off.length * 0.95)] < 15); assert(quiet > rests * 0.9);
}
console.log('✓ dò đúng nốt khi có ồn');
