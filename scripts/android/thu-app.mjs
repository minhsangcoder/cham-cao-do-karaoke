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

const topActivity = () => String(adb('shell', 'dumpsys', 'activity', 'activities')).match(/topResumedActivity.*/)?.[0] ?? '';
const sharing = () => /chooser|resolver/i.test(topActivity());

/** Tìm một nút của hệ thống Android theo mã nút (đọc vị trí từ uiautomator) và bấm. Trả về false nếu không thấy. */
function tapId(id) {
  let ui = '';
  try { ui = String(adb('shell', 'rm -f /sdcard/ui.xml; uiautomator dump /sdcard/ui.xml > /dev/null; cat /sdcard/ui.xml')); }
  catch { console.log('chưa đọc được màn hình máy ảo'); } // màn hình đang chuyển cảnh thì uiautomator không đọc được
  const m = ui.match(new RegExp(id + '"[^>]*bounds="\\[(\\d+),(\\d+)\\]\\[(\\d+),(\\d+)\\]"'));
  if (m) adb('shell', 'input', 'tap', String((+m[1] + +m[3]) / 2 | 0), String((+m[2] + +m[4]) / 2 | 0));
  return !!m;
}
/** Máy ảo khởi động chậm hay hiện "Pixel Launcher isn't responding", có khi trước cả lúc tắt được loại hộp này. Bấm Wait để nó không che app. */
async function closeAnr() {
  for (let i = 0; i < 3 && tapId('android:id/aerr_wait'); i++) { console.log('đã đóng hộp báo máy ảo bị chậm'); await wait(1000); }
}

mkdirSync(OUT, { recursive: true });
adb('shell', 'settings', 'put', 'global', 'hide_error_dialogs', '1'); // máy ảo chậm hay hiện "Pixel Launcher isn't responding" che mất app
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
await page.waitForSelector('h1'); await wait(3000); await closeAnr(); shot('01-trang-chu');
console.log('WebView', await page.evaluate(() => navigator.userAgent));

for (const p of ['cham-bai', 'ca-si', 'song-ca', 'youtube', 'phan-tich', 'giong', 'thanh', 'hat', 'dan', 'hoc-nhac', 'hoc-nhac/so-tay', 'nhac-cu', 'kien-thuc', 'sfx', 'rieng-tu']) {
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
await closeAnr();
check('hộp hỏi quyền', tapId('permission_allow_foreground_only_button'));
const m = await Promise.race([mic, wait(15000).then(() => 'không trả lời sau 15 giây')]); check('micro', m.startsWith('mở được'), m);

// Ghi âm: bật công tắc, hát vài giây, tắt micro, rồi nghe lại và tải về
await page.evaluate(() => { location.hash = '/hat'; }); await wait(1500);
await page.locator('label', { hasText: 'Ghi âm' }).locator('input').evaluate(x => x.click());
await page.locator('button', { hasText: 'Bật micro' }).evaluate(b => b.click());
await wait(4500); shot('21-dang-ghi-am');
await page.locator('button', { hasText: 'Tắt micro' }).evaluate(b => b.click());
await wait(2500); shot('22-ban-ghi-am');
const played = await page.evaluate(async () => {
  const a = document.querySelector('audio[aria-label^="Bản ghi"]'); if (!a) return 'không thấy bản ghi';
  a.muted = true;
  try { await a.play(); } catch (e) { return 'không phát được: ' + e.message; }
  await new Promise(r => setTimeout(r, 1500));
  return a.currentTime > 0.5 ? 'phát được, dài ' + a.duration.toFixed(1) + ' giây, ' + a.closest('li').querySelector('a[download]').download : 'đứng yên ở ' + a.currentTime;
});
check('ghi âm và nghe lại', played.startsWith('phát được'), played);
await page.locator('a[download^="ghi-am"]').first().evaluate(a => a.click());
await wait(4000); shot('23-tai-ban-ghi');
check('tải bản ghi âm', sharing(), topActivity());
adb('shell', 'input', 'keyevent', 'BACK'); await wait(1500);

// Hát với YouTube: video thật trong app. YouTube hay chặn máy chủ thử nghiệm nên chỉ ghi lại kết quả, không tính là lỗi.
await page.evaluate(() => { location.hash = '/youtube'; }); await wait(1500);
await page.fill('#ylink', 'https://www.youtube.com/watch?v=M7lc1UVf-VE'); // video mẫu của YouTube cho người làm web
await page.locator('button', { hasText: 'Mở video' }).evaluate(b => b.click());
await wait(8000); shot('24-youtube');
const tube = await page.evaluate(async () => {
  const sing = [...document.querySelectorAll('main button')].find(b => b.textContent.includes('Hát và ghi âm'));
  if (!sing) return 'chưa mở được: ' + (document.querySelector('main .error')?.textContent ?? 'đang tải');
  sing.click(); await new Promise(r => setTimeout(r, 12000));
  return [...document.querySelectorAll('main .msg, main .msg + .row, main .error')].map(x => x.textContent).join(' | ');
});
console.log('YouTube trong app:', tube); shot('25-youtube-dang-hat');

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
check('bảng chia sẻ khi lưu file', sharing(), topActivity());
adb('shell', 'input', 'keyevent', 'BACK'); await wait(1500);

// Nút quay lại: lùi một trang trong app
const before = page.url(); adb('shell', 'input', 'keyevent', 'BACK'); await wait(1500);
check('nút quay lại', page.url() !== before, page.url());
await device.close();
if (errors.length) { console.error('Chưa đạt: ' + errors.join(', ')); process.exit(1); }
