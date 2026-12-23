// Cài file APK lên máy Android đang nối (máy ảo hoặc thật), mở từng mục, chụp ảnh và báo lỗi.
// Chạy: node scripts/android/thu-app.mjs <file.apk>   (cần playwright-core và adb)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { _android } from 'playwright-core';

const PKG = 'io.github.minhsangcoder.mvgym.thu', OUT = 'anh-chay-thu';
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1 << 28 });
setTimeout(() => { console.error('LỖI: quá 8 phút, dừng'); shot('99-luc-dung'); process.exit(1); }, 480_000).unref();
const wait = ms => new Promise(r => setTimeout(r, ms));
const shot = name => writeFileSync(`${OUT}/${name}.png`, adb('exec-out', 'screencap', '-p'));
const errors = [];
const check = (name, ok, more = '') => { console.log(`${ok ? 'OK ' : 'LỖI'} ${name} ${more}`); if (!ok) errors.push(name); };

/** Bấm một nút của hệ thống Android theo mã nút (đọc vị trí từ uiautomator). */
function tapButton(id) {
  adb('shell', 'uiautomator', 'dump', '/sdcard/ui.xml');
  const m = String(adb('shell', 'cat', '/sdcard/ui.xml')).match(new RegExp(id + '"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"'));
  check('hộp hỏi quyền', !!m);
  if (m) adb('shell', 'input', 'tap', String((+m[1] + +m[3]) / 2 | 0), String((+m[2] + +m[4]) / 2 | 0));
}

mkdirSync(OUT, { recursive: true });
adb('install', '-r', process.argv[2]);
adb('shell', 'monkey', '-p', PKG, '-c', 'android.intent.category.LAUNCHER', '1');
await wait(1000); shot('00-mo-app');

const [device] = await _android.devices();
device.setDefaultTimeout(60_000);
console.log('đã nối máy', device.model());
const page = await (await device.webView({ pkg: PKG })).page();
page.setDefaultTimeout(30_000);
console.log('đã nối trang', page.url());
page.on('pageerror', e => check('lỗi trang ' + page.url(), false, e.message));
page.on('console', m => { if (m.type() === 'error') console.log('console:', m.text()); });
await page.waitForSelector('h1'); await wait(3000); shot('01-trang-chu');
console.log('WebView', await page.evaluate(() => navigator.userAgent));

for (const p of ['cham-bai', 'ca-si', 'song-ca', 'phan-tich', 'giong', 'thanh', 'hat', 'dan', 'hoc-nhac', 'hoc-nhac/so-tay', 'nhac-cu', 'kien-thuc', 'sfx', 'rieng-tu']) {
  await page.evaluate(h => { location.hash = '/' + h; }, p);
  await wait(1500);
  check('mục ' + p, await page.locator('main h1').count() > 0);
  shot('10-' + p.replace('/', '-'));
}

// Micro: máy phải hỏi quyền, cho phép xong thì mở được
const mic = page.evaluate(async () => {
  try { const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false } }); const n = s.getAudioTracks().length; s.getTracks().forEach(t => t.stop()); return 'mở được, ' + n + ' luồng'; }
  catch (e) { return 'lỗi ' + e.name; }
});
await wait(2500); shot('20-hoi-quyen-micro');
tapButton('permission_allow_foreground_only_button');
const m = await Promise.race([mic, wait(15000).then(() => 'không trả lời sau 15 giây')]); check('micro', m.startsWith('mở được'), m);

// Các thứ phần AI cần: tải được mô hình, bộ nhớ đệm, bộ chuyển đổi âm thanh
const net = await page.evaluate(async () => ({
  model: await fetch('https://huggingface.co/timcsy/demucs-web-onnx/resolve/main/htdemucs_embedded.onnx', { headers: { Range: 'bytes=0-99' } }).then(r => r.status, e => String(e)),
  ffmpeg: await fetch('https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.js').then(r => r.status, e => String(e)),
  caches: 'caches' in window, gpu: 'gpu' in navigator,
}));
check('tải mô hình AI', [200, 206].includes(net.model), JSON.stringify(net));

// Lưu file: bấm tải WAV phải mở bảng chia sẻ của Android
await page.evaluate(() => { location.hash = '/sfx'; }); await wait(1500);
await page.locator('button', { hasText: /^Tải WAV$|^Tải về|^Tải file/ }).first().evaluate(b => b.click());
await wait(4000); shot('30-luu-file');
const top = String(adb('shell', 'dumpsys', 'activity', 'activities')).match(/topResumedActivity.*/)?.[0] ?? '';
check('bảng chia sẻ khi lưu file', /chooser|resolver/i.test(top), top);
adb('shell', 'input', 'keyevent', 'BACK'); await wait(1500);

// Nút quay lại: lùi một trang trong app
const before = page.url(); adb('shell', 'input', 'keyevent', 'BACK'); await wait(1500);
check('nút quay lại', page.url() !== before, page.url());
await device.close();
if (errors.length) { console.error('Chưa đạt: ' + errors.join(', ')); process.exit(1); }
