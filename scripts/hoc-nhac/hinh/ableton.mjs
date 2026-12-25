// Hình vẽ lại các màn hình Ableton Live cho bài "Ableton từng bước": sơ đồ đơn giản, chỉ giữ những chỗ bài có nhắc tới.
// Mỗi hình: [rộng, cao, nội dung, các số đánh dấu [số, x, y] theo tọa độ hình].
import { C, chu, dam, danhSach, dongHo, duong, giua, ke, mau, num, o, phimDoc, thietBi, tron } from './ve.mjs';

const thanhTren = (w, giuaX = w / 2) => o(0, 0, w, 70, C.panel) + o(14, 14, 130, 42, C.bg) + giua(79, 44, '120 BPM', 23, C.text, dam) + tron(172, 35, 11, C.vang)
  + ['▶', '■', '●', '+', '⟳'].map((s, i) => o(giuaX - 125 + i * 52, 14, 44, 42, C.bg) + giua(giuaX - 103 + i * 52, 45, s, 25, i === 2 ? C.cam : C.text)).join('');
const nutKenh = (x, y, w, so) => o(x, y, w / 3 - 4, 34, C.vang) + giua(x + w / 6 - 2, y + 25, so, 20, '#1a1206', dam) + o(x + w / 3, y, w / 3 - 4, 34, C.panel2) + giua(x + w / 2 - 2, y + 25, 'S', 20) + o(x + 2 * w / 3, y, w / 3 - 4, 34, C.panel2) + tron(x + w * 5 / 6 - 2, y + 17, 7, C.cam);
const clip = (x, y, w, h, mauSac) => o(x, y, w, h, mauSac) + giua(x + 16, y + h / 2 + 8, '▶', 18, '#14151a');

function session() {
  let s = thanhTren(1000, 560) + o(0, 80, 232, 570) + chu(14, 112, 'CATEGORIES', 19, C.text, dam) + danhSach(8, 122, 216, ['Sounds', 'Drums', 'Instruments', 'Audio Effects', 'MIDI Effects', 'Plug-ins', 'Samples'], -1, 38)
    + chu(14, 430, 'PLACES', 19, C.text, dam) + danhSach(8, 440, 216, ['Packs', 'User Library', 'Sample của tôi', '+ Add Folder…'], -1, 38);
  const kenh = [['1 Trống', C.cam, 242], ['2 Bass', C.vang, 366], ['3 Giọng', C.xanh, 490], ['A Reverb', C.la, 640], ['B Delay', C.la, 758], ['Master', C.muted, 876]];
  kenh.forEach(([ten, m, x], i) => {
    const w = i < 3 ? 118 : 112;
    s += o(x, 80, w, 570) + o(x, 80, w, 40, m) + giua(x + w / 2, 108, ten, 21, '#14151a', dam);
    for (let r = 0; r < 5; r++) s += i < 3 && [[0, 1, 3], [0, 1], [1, 2, 3]][i].includes(r) ? clip(x + 5, 128 + r * 42, w - 10, 36, m) : i < 3 || i === 5 ? o(x + 5, 128 + r * 42, w - 10, 36, C.panel2) + (i === 5 ? giua(x + w / 2, 154 + r * 42, '▶ ' + (r + 1), 19, C.muted) : '') : '';
    if (i < 3) s += o(x + 5, 348, w - 10, 34, C.bg) + chu(x + 12, 372, i === 2 ? 'Ext. In' : 'All Ins', 18, C.muted) + o(x + 5, 388, w - 10, 34, C.bg) + chu(x + 12, 412, '→ Master', 18, C.muted)
      + num(x + 32, 458, 18, [0.1, 0, 0.6][i]) + num(x + 86, 458, 18, [0, 0, 0.35][i]);
    s += dongHo(x + w - 30, 494, 16, 106, [0.75, 0.6, 0.55, 0.3, 0.25, 0.8][i]) + num(x + 28, 520, 15, 0.5, '', C.xanh) + ke(x + w - 48, 494, x + w - 48, 600) + o(x + w - 60, 528 + i % 3 * 10, 24, 14, C.text) + nutKenh(x + 5, 610, w - 8, ['1', '2', '3', 'A', 'B', 'M'][i]);
  });
  s += o(0, 660, 232, 230) + chu(14, 694, 'Info View', 21, C.text, dam) + chu(14, 850, 'Rê chuột vào', 19, C.muted) + chu(14, 874, 'nút để xem', 19, C.muted) + o(242, 660, 746, 230) + thietBi(256, 674, 220, 202, 'Drum Rack') + thietBi(490, 674, 220, 202, 'EQ Eight') + num(366, 780, 34, 0.6) + duong(mau(t => [505 + t * 190, 790 - 40 * Math.exp(-((t - 0.6) ** 2) * 40)], 0, 1));
  return [1000, 900, s, [[1, 225, 35], [2, 735, 35], [3, 196, 100], [4, 196, 420], [5, 425, 235], [6, 336, 368], [7, 590, 458], [8, 536, 580], [9, 366, 627], [10, 728, 180], [11, 932, 440], [12, 116, 775], [13, 850, 775]]];
}

function arrangement() {
  let s = thanhTren(1000, 560) + o(0, 80, 210, 600) + chu(14, 112, 'Samples', 21, C.text, dam) + danhSach(6, 126, 198, ['Kick 01', 'Kick 02', 'Snare 01', 'Clap 01', 'Hi-hat 01', 'Shaker 01', 'Tom 01', 'Crash 01', 'Vocal 01', 'Pad 01', 'Riser 01', 'Bass 808'], 2, 44);
  s += o(220, 80, 550, 44);
  for (let i = 0; i < 8; i++) s += chu(230 + i * 68, 112, 1 + i * 4, 21, C.muted) + ke(224 + i * 68, 126, 224 + i * 68, 540, C.panel2);
  s += o(292, 116, 204, 10, C.cam);
  [['1 Trống', C.cam, [[0, 4], [5, 3]]], ['2 Bass', C.vang, [[1, 3], [5, 3]]], ['3 Hợp âm', C.xanh, [[0, 8]]], ['4 Giọng', C.la, [[2, 2], [5, 2]]]].forEach(([ten, m, cl], i) => {
    const y = 134 + i * 102;
    s += o(220, y, 550, 94, C.panel, 'opacity="0.55"') + cl.map(([a, d]) => o(226 + a * 68, y + 6, d * 68 - 6, 82, m, 'opacity="0.35"') + o(226 + a * 68, y + 6, d * 68 - 6, 20, m) + duong(mau(t => [234 + a * 68 + t * (d * 68 - 22), y + 58 + 20 * Math.sin(t * d * 25) * Math.sin(t * d * 4.1)], 0, 1, 60 * d), m, 2)).join('');
    s += o(780, y, 212, 94) + o(780, y, 212, 36, m) + chu(792, y + 26, ten, 21, '#14151a', dam) + nutKenh(790, y + 48, 190, i + 1);
  });
  ['A Reverb', 'B Delay', 'Master'].forEach((t, i) => { s += o(220, 550 + i * 44, 550, 38, C.panel, 'opacity="0.55"') + o(780, 550 + i * 44, 212, 38, i < 2 ? C.la : C.muted) + chu(792, 577 + i * 44, t, 21, '#14151a', dam); });
  return [1000, 690, s, [[1, 590, 82], [2, 600, 390], [3, 965, 152], [4, 955, 613], [5, 170, 330]]];
}

function drumRack() {
  let s = o(10, 10, 330, 480) + chu(24, 44, 'CATEGORIES', 19, C.text, dam) + danhSach(18, 58, 314, ['Sounds', 'Drums', 'Instruments', 'Audio Effects', 'MIDI Effects', 'Samples'], 1, 44, 23)
    + o(350, 10, 400, 480) + chu(366, 44, 'Name', 19, C.text, dam) + danhSach(358, 58, 384, ['Drum Rack', 'Kit 606', 'Kit 707', 'Kit 808', 'Kit 909', 'Kit Acoustic', 'Kit Lo-fi', 'Kit Trap', 'Kit House'], 3, 44, 23);
  s += `<path d="M600 230C680 330 580 420 500 480" fill="none" stroke="${C.vang}" stroke-width="5" stroke-dasharray="12 10"/><path d="M484 496l32-6-22-24z" fill="${C.vang}"/>` + thietBi(10, 505, 740, 385, 'Drum Rack', true);
  ['Tom', 'Crash', 'Ride', 'Perc', 'Hat đóng', 'Hat mở', 'Rim', 'Shaker', 'Clap', 'Snare', 'Snare 2', 'Fill', 'Kick', 'Kick 2', '808', 'FX'].forEach((t, i) => { const m = i === 12 || i === 9 || i === 4; s += o(28 + i % 4 * 178, 552 + (i >> 2) * 82, 168, 72, m ? C.cam : C.panel2) + giua(112 + i % 4 * 178, 596 + (i >> 2) * 82, t, 24, m ? '#1a0a06' : C.text, m ? dam : ''); });
  return [760, 900, s, [[1, 290, 123], [2, 690, 210], [3, 700, 528]]];
}

/** Khung viết nốt MIDI: nốt là [hàng tính từ trên, ô bắt đầu, số ô, tô khác màu?], lưới 32 ô 1/16. */
function vietNot({ hang, cao, trai, nots, them = '', loop = 32, so, fold = false, luoi = '1/16', oDau = 0, lech = 0 }) {
  const X = 300, W = 690, cot = W / 32, Y = 70, day = Y + hang * cao;
  let s = o(8, 8, 172, day + 80) + chu(22, 42, 'Clip', 23, C.text, dam) + ['Dài: ' + loop / 16 + ' ô nhịp', 'Loop', 'Transpose'].map((t, i) => o(18, 58 + i * 48, 152, 40, i === 1 ? C.vang : C.bg) + chu(28, 85 + i * 48, t, 19, i === 1 ? '#1a1206' : C.muted)).join('');
  s += o(190, 8, 100, 40, fold ? C.vang : C.panel2) + giua(240, 36, 'Fold', 22, fold ? '#1a1206' : C.muted, dam) + o(X, 8, W, 40);
  for (let i = 0; i < 4; i++) s += chu(X + 6 + lech * cot + i * W / 4, 36, i < 2 ? `1.${i * 2 + 1}` : `2.${i * 2 - 3}`, 20, C.muted);
  s += o(X + lech * cot, 48, (loop - lech) * cot, 12, C.cam) + trai(Y);
  for (let r = 0; r < hang; r++) s += `<rect x="${X}" y="${Y + r * cao}" width="${W}" height="${cao - 1}" fill="${r % 2 ? '#1f222a' : '#272b34'}"/>`;
  for (let i = 0; i <= 32; i++) s += ke(X + i * cot, Y, X + i * cot, day, (i - lech) % 16 === 0 ? '#6a7180' : (i - lech) % 4 === 0 ? '#474d5a' : '#30343e', (i - lech) % 4 ? 1 : 2);
  s += them + nots.map(([r, c, d, m]) => `<rect x="${(X + c * cot + 1).toFixed(1)}" y="${Y + r * cao + 2}" width="${(d * cot - 2).toFixed(1)}" height="${cao - 5}" rx="3" fill="${m || C.cam}"/>`).join('');
  s += o(X, day + 10, W, 78, C.panel) + chu(196, day + 56, 'Velocity', 21, C.muted) + nots.filter(k => k[1] >= oDau).map(([r, c], i) => { const h = 34 + (i * 17 + r * 11) % 32; return ke(X + c * cot + 4, day + 84, X + c * cot + 4, day + 84 - h, C.cam, 4) + tron(X + c * cot + 4, day + 84 - h, 5, C.cam); }).join('');
  return [1000, day + 98, s + chu(935, day + 38, luoi, 21, C.vang, dam), so(X, Y, cot, cao, day)];
}
const tenHang = (ds, cao) => Y => ds.map((t, i) => `<rect x="190" y="${Y + i * cao}" width="104" height="${cao - 1}" fill="${C.panel2}"/>` + chu(198, Y + i * cao + cao * 0.68, t, 21)).join('');

const trong = vietNot({
  hang: 5, cao: 46, trai: tenHang(['Crash', 'Hat', 'Clap', 'Snare', 'Kick'], 46), loop: 32,
  nots: [[0, 0, 1], ...Array.from({ length: 16 }, (_, i) => [1, i * 2, 1, C.vang]), ...[4, 12, 20, 28].map(c => [3, c, 1, C.xanh]), ...[0, 8, 11, 16, 24, 27].map(c => [4, c, 1])],
  so: (X, Y, c, h, d) => [[1, 660, 54], [2, 282, Y + 2.5 * h], [3, X + 12.5 * c, Y + 2.5 * h], [4, X + 14 * c, d + 48], [5, 150, 32], [6, 888, d + 34]],
});
// Bass La thứ: hàng 0 là nốt La cao, đi xuống từng nửa cung tới Mi (18 hàng)
const bass = vietNot({
  hang: 18, cao: 17, loop: 32, luoi: '1/8', trai: Y => phimDoc(190, Y, 104, 17, 18, 40),
  them: `<rect x="645" y="70" width="345" height="306" fill="${C.xanh}" opacity="0.2"/>`,
  nots: [[12, 0, 3], [12, 4, 2], [12, 8, 3], [9, 12, 3], [16, 16, 3], [16, 20, 2], [14, 24, 3], [14, 28, 3]],
  so: (X, Y, c, h) => [[1, X + 5 * c, Y + 9 * h], [2, 860, 120], [3, 242, Y + 5 * h]],
});
const giaiDieu = vietNot({
  hang: 8, cao: 34, fold: true, loop: 32, oDau: 2, lech: 2, trai: tenHang(['A', 'G', 'F', 'E', 'D', 'C', 'B', 'A'], 34),
  nots: [...Array.from({ length: 8 }, (_, r) => [r, 0, 1.6, C.muted]), [2, 2, 3], [3, 6, 3], [4, 10, 2], [3, 12, 2], [5, 14, 4], [4, 18, 2], [3, 20, 2], [1, 22, 3], [3, 26, 6]],
  so: (X, Y, c, h) => [[1, X + 18 * c, Y + 3 * h], [2, X + 2.6 * c, Y + 6 * h], [3, 290, 20]],
});
// Hợp âm: 14 hàng nốt, tên theo Ableton (Đô giữa là C3)
const hopAm = vietNot({
  hang: 14, cao: 22, loop: 32, trai: Y => phimDoc(190, Y, 104, 22, 14, 58),
  nots: [[2, 0, 16], [6, 0, 16], [9, 0, 16], [4, 16, 16, C.xanh], [7, 16, 16, C.xanh], [11, 16, 16, C.xanh]],
  them: '', so: (X, Y, c, h) => [[1, X + 8 * c, Y + 4.6 * h], [2, X + 24 * c, Y + 6 * h]],
});
hopAm[2] += [['A3', 2, 0], ['F3', 6, 0], ['D3', 9, 0], ['G3', 4, 16], ['E3', 7, 16], ['C3', 11, 16]].map(([t, r, c]) => chu(308 + c * 690 / 32, 70 + r * 22 + 18, t, 18, '#14151a', dam)).join('');

/** Đồ thị EQ: các đỉnh [vị trí 0..1, dB, độ hẹp], dB từ -18 tới 18; cat = cắt trầm. */
function eq(x, y, w, h, dinh, cat = 0, catCao = 0) {
  const f = t => dinh.reduce((a, [p, g, q]) => a + g * Math.exp(-(((t - p) * q) ** 2)), 0) - (cat && t < cat ? ((cat - t) * 32) ** 1.7 : 0) - (catCao && t > catCao ? ((t - catCao) * 40) ** 1.7 : 0);
  const yy = d => y + h / 2 - Math.max(-18, Math.min(18, d)) * h / 36;
  return o(x, y, w, h, '#0d0e12') + [-12, 0, 12].map(d => ke(x, yy(d), x + w, yy(d), '#2b303a', 1.5) + (h > 170 ? chu(x + 6, yy(d) - 6, d > 0 ? '+' + d : d, 18, C.muted) : '')).join('') + duong(mau(t => [x + t * w, yy(f(t))], 0, 1)) + dinh.map(([p]) => tron(x + p * w, yy(f(p)), 9, C.text)).join('');
}
function eqVaNen() {
  const s = eq(10, 10, 980, 370, [[0.12, 0, 6], [0.32, -7, 9], [0.55, 2, 6], [0.8, 4, 5]], 0.08) + ['50 Hz', '200 Hz', '1 kHz', '5 kHz'].map((t, i) => giua([180, 370, 600, 830][i], 368, t, 20, C.muted)).join('')
    + thietBi(10, 400, 190, 260, 'Bass 808') + num(105, 520, 40, 0.6) + chu(207, 540, '→', 26, C.muted) + thietBi(236, 400, 320, 260, 'EQ Eight') + num(296, 500, 30, 0.35, 'Freq') + num(396, 500, 30, 0.4, 'Gain') + num(496, 500, 30, 0.5, 'Q') + eq(256, 570, 280, 74, [[0.4, -7, 7]], 0.1)
    + chu(562, 540, '→', 26, C.muted) + thietBi(590, 400, 400, 260, 'Compressor', true) + o(606, 446, 160, 40, C.vang) + giua(686, 474, 'Sidechain', 22, '#1a1206', dam) + chu(608, 520, 'Audio From', 20, C.muted) + o(606, 532, 160, 40, C.bg) + chu(618, 560, 'Kick ▾', 22) + o(784, 446, 190, 196, '#0d0e12') + ke(784, 642, 974, 452, '#3a404c', 2, 'stroke-dasharray="6 6"') + duong([[784, 642], [884, 542], [974, 512]]);
  return [1000, 670, s, [[1, 680, 90], [2, 446, 448], [3, 745, 612], [4, 940, 480]]];
}
const quetEq = [1000, 400, thietBi(10, 10, 980, 380, 'EQ Eight') + [['Freq', 0.62], ['Gain', 0.95], ['Q', 0.75]].map(([t, v], i) => num(66, 105 + i * 105, 34, v) + chu(112, 113 + i * 105, t, 23, C.muted)).join('') + eq(190, 56, 785, 320, [[0.2, 0, 8], [0.66, 15, 22]], 0.1) + chu(520, 100, '←', 40, C.vang) + chu(800, 100, '→', 40, C.vang), [[1, 770, 90]]];

function kickNen() {
  const X = 200, W = 780, kick = [0, 0.25, 0.5, 0.75];
  const nen = t => { const d = (t % 0.25) / 0.25; return Math.exp(-d * 4.5); };
  let s = thietBi(10, 10, 980, 400, 'Compressor trên track Bass, sidechain từ Kick');
  [['Kick', 60, 90], ['Bass', 165, 90], ['Mức nén', 270, 100]].forEach(([t, y, h]) => { s += chu(28, y + h / 2 + 8, t, 24, C.text, dam) + o(X, y, W, h, '#0d0e12'); });
  s += kick.map(k => duong(mau(t => [X + (k + t * 0.09) * W, 105 - 40 * Math.exp(-t * 3.2) * Math.sin(t * 38)], 0, 1, 90), C.vang, 3) + ke(X + k * W, 60, X + k * W, 370, C.vang, 2, 'stroke-dasharray="5 7"')).join('');
  s += duong(mau(t => [X + t * W, 210 - 38 * (1 - 0.85 * nen(t)) * Math.sin(t * 210)], 0, 0.999, 700), C.xanh, 3);
  s += duong([[X, 274], ...mau(t => [X + t * W, 274 + 88 * nen(t)], 0, 0.999, 400), [X + W, 274]], C.cam, 3, `fill="${C.cam}" fill-opacity="0.35"`);
  return [1000, 420, s + chu(X + 6, 398, 'Mỗi cú kick: bass nhỏ xuống rồi to lại', 21, C.muted), []];
}

function guiReturn() {
  let s = '';
  [['Snare', C.cam, 0.2, 0.05], ['Synth', C.xanh, 0.45, 0.6], ['Giọng', C.hong, 0.6, 0.3]].forEach(([t, m, a, b], i) => {
    const x = 10 + i * 150;
    s += o(x, 10, 142, 430) + o(x, 10, 142, 44, m) + giua(x + 71, 40, t, 23, '#14151a', dam) + num(x + 42, 130, 28, a, 'A') + num(x + 102, 130, 28, b, 'B') + dongHo(x + 90, 220, 22, 200, 0.5 + i * 0.1) + ke(x + 50, 220, x + 50, 420, C.line, 4) + o(x + 32, 280 - i * 14, 36, 20, C.text);
  });
  [['A Reverb', 560], ['B Delay', 710], ['Master', 860]].forEach(([t, x], i) => { s += o(x, 10, 130, 430) + o(x, 10, 130, 44, i < 2 ? C.la : C.muted) + giua(x + 65, 40, t, 22, '#14151a', dam) + dongHo(x + 80, 220, 22, 200, [0.35, 0.3, 0.75][i]) + ke(x + 44, 220, x + 44, 420, C.line, 4) + o(x + 26, 270, 36, 20, C.text); });
  s += `<path d="M430 120C490 90 520 110 552 140" fill="none" stroke="${C.vang}" stroke-width="5" stroke-dasharray="10 9"/><path d="M560 150l-26-6 16-18z" fill="${C.vang}"/>`;
  s += thietBi(10, 455, 980, 215, 'Ping Pong Delay (trên Return B)') + num(90, 560, 38, 0.45, 'Time') + num(210, 560, 38, 0.55, 'Feedback') + num(330, 560, 38, 1, 'Dry/Wet') + o(410, 500, 564, 154, '#0d0e12') + chu(424, 532, 'Trái', 20, C.muted) + chu(424, 640, 'Phải', 20, C.muted) + ke(410, 577, 974, 577);
  for (let i = 0; i < 6; i++) { const h = 62 * 0.75 ** i; s += o(500 + i * 78, i % 2 ? 580 : 574 - h, 26, h, i % 2 ? C.xanh : C.cam); }
  return [1000, 680, s, [[1, 118, 88], [2, 690, 90], [3, 960, 90], [4, 960, 480], [5, 38, 340]]];
}
const reverb = [1000, 420, thietBi(10, 10, 980, 400, 'Reverb') + num(90, 120, 40, 0.3, 'Predelay') + num(90, 250, 40, 0.55, 'Decay') + num(210, 120, 40, 0.65, 'Size') + num(210, 250, 40, 0.35, 'Dry/Wet')
  + o(290, 60, 685, 330, '#0d0e12') + ke(320, 340, 950, 340) + ke(340, 340, 340, 100, C.text, 8) + chu(356, 112, 'Tiếng gốc', 22) + duong([[460, 340], ...mau(t => [460 + t * 460, 340 - 180 * Math.exp(-t * 3.4) * (0.8 + 0.2 * Math.sin(t * 190))], 0, 1, 260), [920, 340]], C.cam, 3, `fill="${C.cam}" fill-opacity="0.35"`)
  + ke(344, 362, 456, 362, C.vang, 4) + giua(400, 384, 'Predelay', 21, C.vang) + ke(464, 362, 920, 362, C.xanh, 4) + giua(692, 384, 'Decay: đuôi vang', 21, C.xanh) + chu(560, 190, 'Size lớn: tiếng vang thưa, phòng rộng', 21, C.muted), []];

function mucMaster() {
  let s = '';
  [['Trống', C.cam, 0.7], ['Bass', C.vang, 0.62], ['Hợp âm', C.xanh, 0.45], ['Giọng', C.hong, 0.6]].forEach(([t, m, v], i) => { const x = 10 + i * 128; s += o(x, 10, 120, 360) + o(x, 10, 120, 42, m) + giua(x + 60, 39, t, 22, '#14151a', dam) + dongHo(x + 72, 70, 24, 284, v) + ke(x + 36, 70, x + 36, 354, C.line, 4) + o(x + 18, 130 + i * 12, 36, 20, C.text); });
  const Y = d => 70 + 284 * -d / 60;
  s += o(540, 10, 450, 360, C.panel, `stroke="${C.cam}" stroke-width="2"`) + chu(560, 44, 'Master', 25, C.text, dam) + dongHo(640, 70, 36, 284, 0.85) + dongHo(684, 70, 36, 284, 0.83) + [0, -6, -12, -24, -48].map(d => ke(622, Y(d), 636, Y(d), C.muted) + `<text x="614" y="${Y(d) + 7}" font-size="20" text-anchor="end" fill="${C.muted}">${d}</text>`).join('')
    + `<rect x="730" y="${Y(-6)}" width="244" height="${Y(-12) - Y(-6)}" fill="${C.la}" opacity="0.35"/>` + chu(742, Y(-9) + 8, 'Đỉnh nên ở đây', 24, C.la, dam) + chu(742, 88, 'Vượt 0 là méo', 22, C.cam);
  return [1000, 640, s + thietBi(10, 385, 980, 245, 'EQ Eight (trên kênh Master)') + eq(30, 432, 940, 184, [[0.3, -2, 7], [0.75, 2.5, 5]], 0.06, 0.95), [[1, 800, 200], [2, 480, 408]]];
}
function chuoiMaster() {
  const s = thietBi(10, 10, 310, 340, 'EQ Eight (2 cái)') + eq(26, 60, 278, 210, [[0.3, -2, 7], [0.7, 2.5, 5]], 0.12, 0.9) + giua(165, 306, 'Cắt 40 Hz', 21, C.muted) + giua(165, 334, 'và 17,5 kHz', 21, C.muted) + chu(326, 190, '→', 28, C.muted)
    + thietBi(360, 10, 320, 340, 'Multiband') + ['Cao', 'Trung', 'Trầm'].map((t, i) => o(376, 66 + i * 80, 288, 66, '#0d0e12') + o(376, 66 + i * 80, 190 - i * 22, 66, [C.vang, C.cam, C.xanh][i], 'opacity="0.75"') + chu(390, 107 + i * 80, t, 24, C.text, dam)).join('') + giua(520, 334, 'Nén từng dải', 21, C.muted) + chu(686, 190, '→', 28, C.muted)
    + thietBi(720, 10, 270, 340, 'Limiter', true) + o(736, 60, 238, 230, '#0d0e12') + duong(mau(t => [742 + t * 226, 175 - Math.max(-70, Math.min(70, 105 * Math.sin(t * 75) * (0.55 + 0.45 * Math.sin(t * 9))))], 0, 1, 500), C.la, 2.5) + ke(736, 105, 974, 105, C.cam, 4) + ke(736, 245, 974, 245, C.cam, 4) + giua(855, 334, 'Chặn đỉnh', 21, C.muted);
  return [1000, 360, s, [[1, 286, 86], [2, 644, 40], [3, 950, 40]]];
}
function automation() {
  const X = 10, W = 690; let s = o(X, 10, W, 48);
  [['Build Up', 0], ['Drop 1.1', 0.3], ['Drop 1.2', 0.55], ['Breakdown', 0.78]].forEach(([t, p]) => { s += chu(X + 8 + p * W, 42, '▸ ' + t, 21, C.vang, dam) + ke(X + 2 + p * W, 58, X + 2 + p * W, 540, C.vang, 2, 'stroke-dasharray="6 8"'); });
  const lan = [['Serum: Bass', C.hong, 'Pitch Bend'], ['Synth', C.xanh, 'Filter Freq'], ['Giọng', C.la, 'Volume']];
  const f = [t => t < 0.3 || t > 0.78 ? 0.5 : 0.5 + 0.45 * (1 - ((t - 0.3) * 12 % 1)) * ((t - 0.3) * 12 % 2 < 1 ? 1 : -1), t => t < 0.3 ? 0.08 + 0.85 * (t / 0.3) ** 2 : t < 0.78 ? 0.93 : 0.3, t => t < 0.27 ? 0.7 : t < 0.3 ? 0.05 : t < 0.78 ? 0.8 : 0.8 - 2.5 * (t - 0.78)];
  lan.forEach(([ten, m, ts], i) => { const y = 70 + i * 160; s += o(X, y, W, 150, C.panel, 'opacity="0.6"') + o(X, y, W, 22, m, 'opacity="0.55"') + duong(mau(t => [X + t * W, y + 142 - 112 * f[i](t)], 0, 1, 600)) + o(710, y, 280, 150) + o(710, y, 280, 38, m) + chu(722, y + 27, ten, 22, '#14151a', dam) + o(722, y + 50, 256, 40, C.bg) + chu(734, y + 78, ts + ' ▾', 22) + chu(724, y + 128, 'Thông số', 20, C.muted); });
  return [1000, 550, s, [[1, 420, 150], [2, 945, 140], [3, 178, 34]]];
}

export const ABLETON = {
  v1_22: ['Session View', session()], v1_165: ['Arrangement View', arrangement()], v2_50: ['Drum Rack', drumRack()], v2_300: ['Viết nốt trống', trong], v3_260: ['Viết bass', bass], v4_240: ['Viết giai điệu với Fold', giaiDieu], v5_160: ['Hợp âm Rê thứ và Đô trưởng', hopAm],
  v7_140: ['EQ và sidechain', eqVaNen()], v7_380: ['Quét tìm chỗ chói', quetEq], v7_600: ['Bass nhường kick', kickNen()], v8_80: ['Send và Return', guiReturn()], v8_380: ['Reverb', reverb], v9_100: ['Mức Master', mucMaster()], v9_800: ['Chuỗi master', chuoiMaster()], vC_560: ['Automation và Locator', automation()],
};
