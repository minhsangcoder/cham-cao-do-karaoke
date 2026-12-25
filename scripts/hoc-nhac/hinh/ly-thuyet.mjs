// Hình cho các bài lí thuyết âm thanh: bồi âm, dạng sóng, clipping, compressor, ảnh stereo, nhánh EDM, quãng nhạc cụ.
// Đồ thị vẽ từ công thức nên đúng số; muốn sửa thì sửa số trong file này rồi chạy lại ve-hinh.mjs.
import { C, chu, dam, duong, giua, ke, mau, num, o, phai, tron } from './ve.mjs';

const TAU = 2 * Math.PI;

function boiAm() {
  let s = '';
  ['Tần số gốc', 'Bồi âm 1', 'Bồi âm 2', 'Bồi âm 3'].forEach((t, i) => {
    const y = 95 + i * 150, k = i + 1, f = (a, b) => mau(p => [360 + p * 600, y - 46 * a * Math.sin(p * Math.PI * k) * b], 0, 1);
    s += chu(20, y - 6, t, 27, C.text, dam) + chu(20, y + 28, `${k} × 110 = ${k * 110} Hz`, 23, C.muted) + ke(360, y, 960, y, C.line, 2, 'stroke-dasharray="6 6"')
      + duong(f(1, -1), C.line, 3) + duong(f(1, 1), [C.cam, C.vang, C.xanh, C.la][i], 5)
      + Array.from({ length: k + 1 }, (_, j) => tron(360 + 600 * j / k, y, 8, C.text)).join('') + giua(660, y + 74, k === 1 ? 'rung cả dây' : `rung theo 1/${k} dây`, 20, C.muted);
  });
  return [1000, 640, s];
}

/** Bốn dạng sóng: hình sóng và độ lớn bồi âm thứ k so với gốc (công thức Fourier). */
function dangSong() {
  const ds = [
    ['Sine', C.cam, p => Math.sin(TAU * p), k => (k === 1 ? 1 : 0), 'chỉ có tần số gốc'],
    ['Square', C.vang, p => (p % 1 < 0.5 ? 0.8 : -0.8), k => (k % 2 ? 1 / k : 0), 'bồi âm lẻ, giảm chậm'],
    ['Triangle', C.xanh, p => 1 - 4 * Math.abs((p + 0.25) % 1 - 0.5), k => (k % 2 ? 1 / k ** 2 : 0), 'bồi âm lẻ, giảm nhanh'],
    ['Saw', C.la, p => 0.9 * (2 * (p % 1) - 1), k => 1 / k, 'đủ mọi bồi âm'],
  ];
  let s = '';
  ds.forEach(([ten, m, f, a, ghi], i) => {
    const y = 10 + i * 180;
    s += o(10, y, 980, 170) + chu(28, y + 36, ten, 27, C.text, dam) + phai(972, y + 36, ghi, 22, C.muted) + ke(28, y + 105, 380, y + 105) + duong(mau(t => [28 + t * 352, y + 105 - 45 * f(t * 2)], 0, 0.9999, 900), m, 4) + ke(440, y + 146, 972, y + 146, C.muted);
    // chiều cao vạch theo dB: 0 dB cao 100, -48 dB là 0
    for (let k = 1; k <= 12; k++) { const h = a(k) ? Math.max(0, 100 + 20 * Math.log10(a(k)) * 100 / 48) : 0; if (h > 1) s += o(452 + (k - 1) * 43, y + 146 - h, 18, h, m); s += giua(461 + (k - 1) * 43, y + 165, k, 16, C.muted); }
  });
  return [1000, 730, s];
}

function clipping() {
  const f = (x, bien, cat) => mau(t => [x + t * 420, 230 - Math.max(-cat, Math.min(cat, bien * Math.sin(TAU * t * 2)))], 0, 1, 400);
  const nen = (x, t) => o(x, 60, 440, 340) + giua(x + 220, 42, t, 26, C.text, dam) + ke(x, 230, x + 440, 230);
  const tran = (x, chuThich) => [130, 330].map(y => ke(x, y, x + 440, y, C.vang, 3, 'stroke-dasharray="10 7"')).join('') + chu(x + 12, 120, chuThich, 21, C.vang);
  return [1000, 430, nen(30, 'Còn headroom') + tran(30, '0 dBFS') + duong(f(40, 70, 999), C.la, 5) + nen(530, 'Vượt ngưỡng: bị cắt') + tran(530, '') + duong(f(540, 155, 999), C.muted, 3, 'fill="none" stroke-dasharray="7 7"') + duong(f(540, 155, 100), C.cam, 5)];
}

// Đồ thị compressor: vào từ -60 tới 0 dB (trục ngang), ra cùng thang (trục dọc)
const X0 = 130, Y0 = 600, CO = 540, X = d => X0 + (d + 60) / 60 * CO, Y = d => Y0 - (d + 60) / 60 * CO;
const NGUONG = -30;
const luoi = () => o(X0, Y0 - CO, CO, CO, '#0d0e12') + [-48, -36, -24, -12].map(d => ke(X(d), Y(-60), X(d), Y(0), '#2b303a') + ke(X(-60), Y(d), X(0), Y(d), '#2b303a') + giua(X(d), Y0 + 30, d, 20, C.muted) + phai(X0 - 10, Y(d) + 7, d, 20, C.muted)).join('')
  + ke(X(NGUONG), Y(-60), X(NGUONG), Y(0), C.vang, 3, 'stroke-dasharray="9 7"') + giua(X(-30), 42, 'Threshold (ngưỡng)', 23, C.vang) + giua(X0 + CO / 2, Y0 + 66, 'Mức vào (dB)', 23, C.muted) + `<text transform="translate(40 ${Y0 - CO / 2}) rotate(-90)" font-size="23" text-anchor="middle" fill="${C.muted}">Mức ra (dB)</text>`;
const ra = (d, ti, knee = 0) => { const v = d - NGUONG; if (knee && Math.abs(v) < knee / 2) return d + (1 / ti - 1) * (v + knee / 2) ** 2 / (2 * knee); return v <= 0 ? d : NGUONG + v / ti; };
const tiLe = [1000, 690, luoi() + [[1, C.muted, '1:1 (không nén)'], [2, C.la, '2:1'], [4, C.xanh, '4:1'], [1e9, C.cam, '∞:1 (limiter)']].map(([k, m, t]) => duong(mau(d => [X(d), Y(ra(d, k))], k === 1 ? -60 : NGUONG, 0, 60), m, 6) + chu(X(0) + 16, Y(ra(0, k)) + (k === 1 ? 14 : 8), t, 25, m, dam)).join('') + duong([[X(-60), Y(-60)], [X(-30), Y(-30)]], C.text, 6)];
const knee = [1000, 690, luoi() + duong(mau(d => [X(d), Y(ra(d, 4))], -60, 0, 120), C.cam, 6) + duong(mau(d => [X(d), Y(ra(d, 4, 30))], -60, 0, 120), C.la, 6) + chu(700, 210, 'Hard knee', 27, C.cam, dam) + chu(700, 244, 'gãy góc ngay ngưỡng', 22, C.muted) + chu(700, 330, 'Soft knee', 27, C.la, dam) + chu(700, 364, 'cong dần quanh ngưỡng', 22, C.muted)];

function nutNen() {
  const XX = 60, W = 900, th = 150, f = t => (t < 0.2 || t > 0.62 ? 60 : 190);
  // mức sau khi nén: tụt dần trong attack, hồi dần trong release
  const g = t => { if (t < 0.2) return 60; if (t <= 0.62) return 190 - 34 * (1 - Math.exp(-(t - 0.2) * 22)) * 1; return 60 - 30 * Math.exp(-(t - 0.62) * 16); };
  let s = o(10, 10, 980, 380) + [0, 1].map(k => duong(mau(t => [XX + t * W, 330 - (k ? g : f)(t) * 1.35], 0, 1, 600), k ? C.cam : C.muted, k ? 6 : 3, k ? 'fill="none"' : 'fill="none" stroke-dasharray="9 7"')).join('');
  s += ke(XX, 330 - th * 1.35, XX + W, 330 - th * 1.35, C.vang, 3, 'stroke-dasharray="4 7"') + chu(XX + 4, 330 - th * 1.35 - 12, 'Threshold', 23, C.vang, dam) + chu(300, 52, 'Tín hiệu gốc (nét đứt)', 22, C.muted) + chu(620, 52, 'Sau khi nén', 22, C.cam, dam);
  s += ke(XX + 0.2 * W, 350, XX + 0.34 * W, 350, C.xanh, 6) + giua(XX + 0.27 * W, 380, 'Attack', 23, C.xanh, dam) + ke(XX + 0.62 * W, 350, XX + 0.82 * W, 350, C.la, 6) + giua(XX + 0.72 * W, 380, 'Release', 23, C.la, dam);
  [['Threshold', 'nén từ mức nào', 0.45, C.vang], ['Ratio', 'nén mạnh cỡ nào', 0.4, C.cam], ['Attack', 'nén nhanh/chậm', 0.25, C.xanh], ['Release', 'nhả nhanh/chậm', 0.5, C.la], ['Knee', 'gắt hay mượt', 0.6, C.hong], ['Makeup', 'bù lại độ to', 0.55, C.text]].forEach(([t, y, v, m], i) => { const x = 10 + i % 3 * 330, yy = 405 + (i / 3 | 0) * 130; s += o(x, yy, 320, 120) + num(x + 58, yy + 62, 34, v, '', m) + chu(x + 114, yy + 55, t, 26, C.text, dam) + chu(x + 114, yy + 88, y, 21, C.muted); });
  return [1000, 670, s];
}

function anhStereo() {
  const F = f => 790 - 730 * Math.log(f / 30) / Math.log(20000 / 30); // trục tần số theo thang log
  let s = o(130, 40, 850, 760, '#0d0e12') + [50, 100, 250, 500, 1000, 2500, 5000, 10000, 20000].map(f => ke(130, F(f), 980, F(f), '#2b303a') + phai(118, F(f) + 7, f >= 1000 ? f / 1000 + ' kHz' : f + ' Hz', 21, C.muted)).join('') + ke(555, 40, 555, 800, C.line, 3, 'stroke-dasharray="8 8"');
  const khoi = (rong, a, b, t, m, x = 555, co = 25) => `<rect x="${x - rong / 2}" y="${F(b)}" width="${rong}" height="${F(a) - F(b)}" rx="18" fill="${m}" fill-opacity="0.28" stroke="${m}" stroke-width="4"/>` + (t ? giua(x, (F(a) + F(b)) / 2 + 9, t, co, C.text, dam) : '');
  s += khoi(800, 9000, 18000, 'Hi-hat, tiếng gió, reverb', C.vang) + khoi(190, 300, 6500, 'Synth trái', C.xanh, 255) + khoi(190, 300, 6500, 'Synth phải', C.xanh, 855) + khoi(300, 300, 7500, '', C.hong) + giua(555, F(4200), 'Giọng / Lead', 26, C.text, dam) + khoi(170, 600, 2400, 'Snare', C.la) + khoi(210, 90, 260, 'Bass', C.cam) + khoi(130, 38, 80, 'Kick', C.cam);
  return [1000, 860, s + giua(200, 840, 'TRÁI', 25, C.muted, dam) + giua(555, 840, 'GIỮA', 25, C.muted, dam) + giua(910, 840, 'PHẢI', 25, C.muted, dam)];
}

// Mỗi nhánh: tên, tempo hay gặp, ô có kick, snare/clap, hat trong 16 ô của một ô nhịp
const BON = [0, 4, 8, 12], PHACH = [4, 12], LECH = [2, 6, 10, 14], TAM = [0, 2, 4, 6, 8, 10, 12, 14], DU = Array.from({ length: 16 }, (_, i) => i);
const EDM = [
  ['House', '118–130', BON, PHACH, LECH], ['Techno', '125–145', BON, [], DU], ['Trance', '130–142', BON, PHACH, LECH], ['UK Garage', '130–136', [0, 10], PHACH, [2, 5, 7, 10, 13, 15]],
  ['Dubstep', '138–142', [0, 6], [8], TAM], ['Drum & Bass', '165–178', [0, 10], PHACH, TAM], ['Trap', '130–170', [0, 6, 10], [8], DU], ['Hardstyle', '145–160', BON, [], LECH], ['Downtempo', '70–110', [0, 7, 10], PHACH, TAM],
];
function nhanhEdm() {
  let s = chu(20, 44, 'Nhánh', 23, C.muted) + chu(212, 44, 'BPM', 23, C.muted) + [['Kick', C.cam, 340], ['Snare / clap', C.xanh, 440], ['Hi-hat', C.vang, 625]].map(([t, m, x]) => o(x, 26, 20, 20, m) + chu(x + 28, 44, t, 22, C.muted)).join('');
  EDM.forEach(([t, bpm, k, sn, h], i) => { const y = 64 + i * 88; s += o(10, y, 980, 80) + chu(24, y + 49, t, 26, C.text, dam) + chu(206, y + 49, bpm, 24, C.vang);
    for (let c = 0; c < 16; c++) [[h, C.vang], [sn, C.xanh], [k, C.cam]].forEach(([d, m], r) => { s += o(336 + c * 40 + (c >> 2) * 3, y + 8 + r * 22, 35, 19, d.includes(c) ? m : C.panel2); }); });
  return [1000, 64 + EDM.length * 88 + 6, s];
}

// Quãng âm theo số nốt MIDI (60 là Đô giữa C4). Giọng hát lấy đúng số ở src/content/giong-hat.ts.
const QUANG = [
  ['Piano', 21, 108, 0], ['Guitar', 40, 88, 1], ['Guitar bass', 28, 67, 1], ['Ukulele', 60, 81, 1], ['Violin', 55, 103, 2], ['Viola', 48, 88, 2], ['Cello', 36, 81, 2], ['Contrabass', 28, 67, 2],
  ['Sáo flute', 60, 96, 3], ['Clarinet', 50, 94, 3], ['Alto sax', 49, 80, 3], ['Tenor sax', 44, 76, 3], ['Trumpet', 54, 86, 3], ['Trombone', 40, 70, 3],
  ['Nữ cao', 60, 84, 4], ['Nữ trung', 57, 81, 4], ['Nữ trầm', 53, 77, 4], ['Nam cao', 48, 72, 4], ['Nam trung', 45, 69, 4], ['Nam trầm', 40, 64, 4],
];
function quangNhacCu() {
  const TEN = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'], not = m => TEN[m % 12] + (Math.floor(m / 12) - 1);
  const XX = m => 180 + (m - 21) * 800 / 88, day = 20 + QUANG.length * 42; let s = '';
  for (let c = 24; c <= 108; c += 12) s += ke(XX(c), 10, XX(c), day, c === 60 ? C.cam : C.panel2, c === 60 ? 4 : 2);
  QUANG.forEach(([t, a, b, nhom], i) => { const y = 16 + i * 42, m = [C.muted, C.vang, C.hong, C.la, C.xanh][nhom]; s += phai(168, y + 26, t, 23) + o(XX(a), y, XX(b + 1) - XX(a), 34, m) + chu(XX(a) + 8, y + 25, not(a), 20, '#14151a', dam) + phai(XX(b + 1) - 8, y + 25, not(b), 20, '#14151a', dam); });
  for (let m = 21; m <= 108; m++) if (![1, 3, 6, 8, 10].includes(m % 12)) s += `<rect x="${XX(m).toFixed(1)}" y="${day + 6}" width="${(800 / 52).toFixed(1)}" height="80" fill="#e9ebef" stroke="#555"/>`.replace(/x="[\d.]+"/, `x="${(180 + trang(m) * 800 / 52).toFixed(1)}"`);
  for (let m = 21; m <= 108; m++) if ([1, 3, 6, 8, 10].includes(m % 12)) s += `<rect x="${(180 + trang(m) * 800 / 52 - 5).toFixed(1)}" y="${day + 6}" width="10" height="50" fill="#14151a"/>`;
  for (let c = 24; c <= 108; c += 12) s += giua(180 + (trang(c) + 0.5) * 800 / 52, day + 114, not(c), 20, c === 60 ? C.cam : C.muted, dam) + giua(180 + (trang(c) + 0.5) * 800 / 52, day + 140, Math.round(440 * 2 ** ((c - 69) / 12)), 18, C.muted);
  return [1000, day + 156, s + phai(168, day + 140, 'Hz', 20, C.muted)];
}
/** Số phím trắng nằm trước nốt m, tính từ La thấp nhất của piano (21). */
const trang = m => { let k = 0; for (let i = 21; i < m; i++) if (![1, 3, 6, 8, 10].includes(i % 12)) k++; return k; };

export const LY_THUYET = {
  overtones: ['Tần số gốc và bồi âm', boiAm()], waves: ['Bốn dạng sóng và bồi âm', dangSong()], clip: ['Clipping', clipping()], comp_controls: ['Các nút của compressor', nutNen()], comp_ratio: ['Threshold và ratio', tiLe], comp_knee: ['Hard knee và soft knee', knee],
  strobe: ['Ảnh stereo của một bản mix', anhStereo()], edm: ['Các nhánh EDM: tempo và mẫu trống', nhanhEdm()], range_vn: ['Quãng âm nhạc cụ và giọng hát', quangNhacCu()],
};
