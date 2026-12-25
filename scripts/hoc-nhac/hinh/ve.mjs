// Bút vẽ dùng chung cho hình minh họa sổ tay: màu, ô, chữ, núm vặn, khung thiết bị. Mỗi hàm trả về một đoạn SVG.
export const C = { bg: '#17191f', panel: '#23262e', panel2: '#2e323c', line: '#434956', text: '#eceef3', muted: '#a7afbd', cam: '#ff6b4a', xanh: '#7c9cff', vang: '#ffb86b', la: '#5bd69a', hong: '#e58bd0' };
const FONT = "'Be Vietnam Pro','Segoe UI',Roboto,Arial,sans-serif";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const n = x => +(+x).toFixed(1);

export const o = (x, y, w, h, fill = C.panel, them = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${Math.min(8, n(h / 4))}" fill="${fill}" ${them}/>`;
export const chu = (x, y, s, co = 24, mau = C.text, them = '') => `<text x="${n(x)}" y="${n(y)}" font-size="${co}" fill="${mau}" ${them}>${esc(s)}</text>`;
export const giua = (x, y, s, co = 24, mau = C.text, them = '') => chu(x, y, s, co, mau, `text-anchor="middle" ${them}`);
export const phai = (x, y, s, co = 24, mau = C.text, them = '') => chu(x, y, s, co, mau, `text-anchor="end" ${them}`);
export const dam = 'font-weight="700"';
export const ke = (x1, y1, x2, y2, mau = C.line, day = 2, them = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${mau}" stroke-width="${day}" ${them}/>`;
export const duong = (diem, mau = C.cam, day = 4, them = 'fill="none"') => `<polyline points="${diem.map(p => p.map(n).join(',')).join(' ')}" stroke="${mau}" stroke-width="${day}" stroke-linejoin="round" ${them}/>`;
export const tron = (x, y, r, fill, them = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${them}/>`;
/** Lấy điểm của hàm y = f(t), t từ a tới b, đã đổi ra tọa độ hình. */
export const mau = (f, a, b, so = 200) => Array.from({ length: so + 1 }, (_, i) => f(a + (b - a) * i / so));

/** Núm vặn: muc từ 0 tới 1, có tên bên dưới. */
export function num(x, y, r, muc, ten = '', mauSac = C.cam) {
  const goc = (-225 + 270 * muc) * Math.PI / 180, p = (g, k = 1) => [x + r * k * Math.cos(g), y + r * k * Math.sin(g)].map(n);
  const [ax, ay] = p(-225 * Math.PI / 180), [bx, by] = p(goc), [cx, cy] = p(45 * Math.PI / 180);
  return `<path d="M${ax} ${ay}A${r} ${r} 0 1 1 ${cx} ${cy}" fill="none" stroke="${C.line}" stroke-width="5"/>`
    + `<path d="M${ax} ${ay}A${r} ${r} 0 ${muc > 2 / 3 ? 1 : 0} 1 ${bx} ${by}" fill="none" stroke="${mauSac}" stroke-width="5"/>`
    + ke(x, y, ...p(goc, 0.75), C.text, 4) + (ten ? giua(x, y + r + 26, ten, 21, C.muted) : '');
}
/** Khung một thiết bị (EQ, Compressor...) có thanh tên. */
export const thietBi = (x, y, w, h, ten, sang = false) => o(x, y, w, h, C.panel, `stroke="${sang ? C.cam : C.line}" stroke-width="2"`) + tron(x + 20, y + 22, 8, C.vang) + chu(x + 38, y + 30, ten, 23, C.text, dam);
/** Cột đo mức âm lượng. */
export const dongHo = (x, y, w, h, muc, mauSac = C.la) => o(x, y, w, h, '#0d0e12') + o(x, y + h * (1 - muc), w, h * muc, mauSac);
/** Danh sách chữ, dòng "chon" được tô sáng. */
export const danhSach = (x, y, w, ds, chon = -1, buoc = 36, co = 21) => ds.map((s, i) => (i === chon ? o(x, y + i * buoc, w, buoc - 2, C.cam) : '') + chu(x + 12, y + i * buoc + buoc * 0.68, s, co, i === chon ? '#1a0a06' : C.muted)).join('');
/** Dãy phím đàn dựng dọc: so phím, dưới cùng là nốt MIDI notThap. */
export const phimDoc = (x, y, w, hang, so, notThap) => Array.from({ length: so }, (_, i) => {
  const m = notThap + so - 1 - i, den = [1, 3, 6, 8, 10].includes(m % 12);
  return `<rect x="${x}" y="${n(y + i * hang)}" width="${w}" height="${n(hang)}" fill="${den ? '#101114' : '#e9ebef'}" stroke="#777" stroke-width="0.7"/>`;
}).join('');

export const hinh = (w, h, trong, ten) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}"><title>${esc(ten)}</title><rect width="${w}" height="${h}" fill="${C.bg}"/>${trong}</svg>\n`;
