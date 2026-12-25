// Chụp ba ảnh màn hình cho khóa Tự làm beat (public/tu-lam-beat/*.webp). Giao diện Phối nhạc đổi thì chạy lại.
// Cần có Playwright và ffmpeg trên máy. Chạy: npx vite --port 5199, rồi NODE_PATH=$(npm root -g) node scripts/tu-lam-beat/chup.cjs
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), { tmpdir } = require('os'), { join } = require('path');
const URL_ = 'http://127.0.0.1:5199/', OUT = join(__dirname, '../../public/tu-lam-beat');

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1180, height: 2300 }, deviceScaleFactor: 2 });
  const save = async (name, clip) => {
    const png = join(tmpdir(), name + '.png'); await p.screenshot({ path: png, clip: { ...clip, x: Math.round(clip.x), y: Math.round(clip.y), width: Math.round(clip.width), height: Math.round(clip.height) } });
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', png, '-c:v', 'libwebp', '-quality', '82', join(OUT, name + '.webp')]); console.log(name, Math.round(clip.width), Math.round(clip.height));
  };
  const box = sel => p.locator(sel).first().boundingBox();
  await p.goto(URL_ + '#/phoi-nhac?buoc=tai-ve'); await p.waitForTimeout(1500); await p.click('[aria-label="Tắt hướng dẫn"]');
  await p.click('[aria-label="Sửa Trống thật"]'); await p.waitForTimeout(600);
  await p.evaluate(() => { let el = document.querySelector('#pn-doan'); while (el && el.scrollHeight <= el.clientHeight + 1) el = el.parentElement; if (el) el.scrollTop = 0; });
  await p.waitForTimeout(300);
  await p.evaluate(() => {
    const at = [document.querySelector('[aria-label="Nghe"]').closest('section'), '#pn-doan', '#pn-nhac-cu', '#pn-luoi', '#pn-sap-xep', '#pn-xuat'];
    at.forEach((x, i) => { const r = (typeof x === 'string' ? document.querySelector(x) : x).getBoundingClientRect(), d = document.createElement('div'); d.className = 'so-anh'; d.textContent = i + 1; Object.assign(d.style, { position: 'fixed', left: r.left - 14 + 'px', top: r.top - 12 + 'px', width: '38px', height: '38px', borderRadius: '50%', background: '#ffd84a', color: '#111', font: '800 20px/38px sans-serif', textAlign: 'center', zIndex: 99, boxShadow: '0 2px 8px #000' }); document.body.append(d); });
  });
  const top = await box('section:has([aria-label="Nghe"])'), end = await box('#pn-xuat');
  await save('man-hinh', { x: top.x - 18, y: top.y - 18, width: top.width + 36, height: end.y + end.height - top.y + 30 });
  await p.evaluate(() => document.querySelectorAll('.so-anh').forEach(x => x.remove()));
  await save('sap-xep', await box('#pn-sap-xep'));
  await p.click('button:text-is("Chơi tay")'); await p.waitForTimeout(400);
  const pad = await p.locator('[class*=pads]').locator('..').boundingBox(); await save('choi-tay', pad);
  await b.close();
})();
