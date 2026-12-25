// Kiểm tra phần xử lý âm thanh của Phòng thu bằng giọng và nhạc tạo sẵn. Chạy: npm run test:studio
import assert from 'node:assert/strict';

const at = p => import('../src/features/phong-thu/' + p);
const { lufs, truePeak } = await at('../../lib/dsp/loudness.ts'), { trackPitch, decimate } = await at('dsp/pitch.ts'), { findOffset, searchOffset } = await at('dsp/align.ts'), { shapeOf } = await at('dsp/tune.ts');
const P = await at('dsp/pipeline.ts'), { toChain, DEFAULTS, FLAT_LEVELS } = await at('settings.ts'), { STYLES, applyStyle, baseOf, isEdited, toOwn } = await at('styles.ts'), { muxM4a } = await at('../../lib/m4a.ts');

const SR = 48000; let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 1073741824 - 1;
const hz = m => 440 * 2 ** ((m - 69) / 12), db = v => 20 * Math.log10(v), rms = x => Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length);
/** Giọng giả: chuỗi nốt [số MIDI, giây], nhiều họa âm, rung nhẹ, giữa các nốt có khoảng nghỉ. */
function sing(notes, gap = 0.25) {
  const out = []; let ph = 0;
  for (const [m, d] of notes) {
    const n = d * SR; for (let i = 0; i < n; i++) { const t = i / SR; ph += hz(m + 0.12 * Math.sin(2 * Math.PI * 5.5 * t)) / SR; let v = 0; for (let k = 1; k <= 12; k++) v += Math.sin(2 * Math.PI * k * ph) / k; out.push(0.12 * v * Math.min(1, t / 0.03, (d - t) / 0.05)); }
    for (let i = 0; i < gap * SR; i++) out.push(0);
  }
  return Float32Array.from(out);
}
/** Nhạc giả: hợp âm đổi mỗi giây cộng tiếng gõ ngẫu nhiên. */
function band(sec) {
  const n = sec * SR, x = new Float32Array(n), CH = [[48, 52, 55], [53, 57, 60], [55, 59, 62], [57, 60, 64]]; let tap = 0;
  for (let i = 0; i < n; i++) { const c = CH[Math.floor(i / SR) % 4]; if (i % 12000 === 0) tap = 0.5 + 0.4 * rnd(); tap *= 0.9994; x[i] = 0.05 * c.reduce((s, m) => s + Math.sin(2 * Math.PI * hz(m) * i / SR) + 0.4 * Math.sin(4 * Math.PI * hz(m) * i / SR), 0) + 0.3 * tap * rnd(); }
  return x;
}
const ok = name => console.log('✓ ' + name);

// 1. Độ to: sin 997 Hz đỉnh 0 dB một kênh phải ra -3,01 LUFS (chuẩn BS.1770)
{ const s = Float32Array.from({ length: SR * 4 }, (_, i) => Math.sin(2 * Math.PI * 997 * i / SR)); assert.ok(Math.abs(lufs([s], SR) + 3.01) < 0.1); ok('đo LUFS đúng chuẩn'); }

// 2. Đóng tune: giọng hát thấp hơn 40 cent, vài nốt lệch thêm, phải về đúng nốt và ra đúng cao độ đã định
const melody = [60, 64, 67, 65, 64, 62, 60, 67, 69, 67, 65, 64], wrong = [0, 0.2, 0, -0.18, 0, 0.1, 0, 0, 0.2, 0, -0.1, 0], voice = sing(melody.map((m, i) => [m - 0.4 + wrong[i], 0.8])), major = [0, 2, 4, 5, 7, 9, 11], scale = Array.from({ length: 12 }, (_, i) => major.includes(i));
const heard = P.analyze(voice, SR), plan = a => P.planTune(heard, { scale, shape: shapeOf(a), harmony: null, pins: {}, tuning: 0 });
{
  const hard = plan(100), soft = plan(25); assert.deepEqual(hard.targets, melody); assert.ok(hard.before > 30 && hard.after <= 3, `${hard.before} → ${hard.after}`);
  assert.ok(Math.abs(hard.shift - 0.4) <= 0.06); assert.ok(soft.after < 14, 'kéo nhẹ vẫn phải bù đủ phần cả bài hát thấp: ' + soft.after);
  const y = P.renderTune(voice, SR, heard, hard), t = trackPitch(y, SR).midi, miss = []; for (let f = 0; f < t.length; f++) if (!isNaN(t[f]) && !isNaN(hard.line[f])) miss.push(Math.abs(t[f] - hard.line[f]) * 100);
  miss.sort((a, b) => a - b); assert.ok(miss[miss.length >> 1] < 6, 'lệch ' + miss[miss.length >> 1]);
  const pin = P.planTune(heard, { scale, shape: shapeOf(100), harmony: null, pins: { 1: 65, 2: 'giu' }, tuning: 0 }); assert.equal(pin.targets[1], 65); assert.equal(pin.targets[2], null); ok('đóng tune, bù lệch cả bài, sửa tay từng nốt');
}

// 3. Làm sạch: thêm tiếng xì vào giọng, lọc xong phải gần bản sạch hơn hẳn
{
  const noise = Float32Array.from(voice, () => 0.012 * rnd()), dirty = voice.map((v, i) => v + noise[i]), h = P.analyze(dirty, SR), { out } = P.clean(dirty, SR, h, { noise: 60, click: 0, breath: 0 }, null), rest = h.zones.quiet;
  let a = 0, b = 0; for (let f = 0; f < rest.length; f++) if (rest[f]) for (let i = f * 480; i < (f + 1) * 480; i++) { a += dirty[i] ** 2; b += out[i] ** 2; }
  assert.ok(10 * Math.log10(a / b) > 12, 'ồn chỉ giảm ' + 10 * Math.log10(a / b)); assert.ok(Math.abs(db(rms(out) / rms(voice))) < 1); ok('giảm ồn mà giọng không bị nhỏ đi');
}

// 4. Căn nhịp: giọng lọt tiếng nhạc nhỏ hơn 30 dB, vào ở giây 21,37
const beat = band(60);
{
  const from = Math.round(21.37 * SR), y = voice.map((v, i) => v + 0.03 * beat[from + i]), b = decimate(beat, 2, SR), v = decimate(y, 2, SR), r = searchOffset(b, v, SR / 2, 0);
  assert.ok(r && Math.abs(r.at - 21.37) < 0.004, JSON.stringify(r)); assert.equal(findOffset(decimate(band(40), 2, SR).map(x => -x), decimate(voice, 2, SR), SR / 2, null), null); ok('tự căn đúng chỗ, không đoán bừa khi giọng thu kín');
}

// 5. Mix và master: kiểu nào cũng phải ra -14 LUFS, đỉnh không quá -1 dB, không có mẫu hỏng
{
  const bl = beat.slice(0, voice.length), smp = { voice, raw: voice, bl, br: bl }, g = P.trims(smp, SR);
  for (const y of STYLES) {
    const s = applyStyle(DEFAULTS, y), make = (level, out) => toChain(s, heard.tone, 100, { ...FLAT_LEVELS, ...g, level, out }, { raw: false, solo: false }), b = P.balance(smp, SR, make, -14), m = P.master(make(b.level, b.out), SR, voice, bl, bl, voice.length, -14);
    assert.ok(Math.abs(m.lufs + 14) < 0.5, `${y.id}: ${m.lufs}`); assert.ok(m.peak <= -0.9 && Math.abs(m.peak - truePeak([m.l, m.r])) < 0.01, `${y.id}: ${m.peak}`); assert.ok(m.l.every(Number.isFinite));
  }
  ok('8 kiểu đều ra -14 LUFS, đỉnh -1 dB');
}

// 6. Kiểu riêng và file M4A
{
  const s = applyStyle(DEFAULTS, STYLES[1]); assert.equal(isEdited(s, baseOf(s, [])), false); const mine = { ...s, mix: { ...s.mix, reverb: 77 } }, own = toOwn(mine, 'thử'); assert.equal(isEdited(mine, baseOf(mine, [])), true);
  assert.equal(isEdited({ ...mine, style: own.id }, baseOf({ ...mine, style: own.id }, JSON.parse(JSON.stringify([own])))), false);
  const b = new Uint8Array(await muxM4a([new Uint8Array(10).fill(1), new Uint8Array(20).fill(2)], Uint8Array.of(0x11, 0x90), SR, 2).arrayBuffer()), i = Buffer.from(b).indexOf('stco'), off = new DataView(b.buffer).getUint32(i + 12);
  assert.ok(b[off] === 1 && b[off + 10] === 2 && b.length === off + 30); ok('lưu kiểu riêng, đóng gói M4A');
}
