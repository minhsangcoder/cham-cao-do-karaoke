// Luyện cảm âm: hát theo nốt (micro) và đoán nốt trên đàn.
{
const $ = id => document.getElementById(id);
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const SOL = ['Đô', 'Đô#', 'Rê', 'Rê#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
const nn = m => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
const sol = m => SOL[((m % 12) + 12) % 12];
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };

// ---------- Âm thanh ----------
let ctx = null;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
let wave = null;
function piano(m, when = 0, dur = 1.6) {
  const c = ac(), t = c.currentTime + when;
  if (!wave) {
    const amp = [0, 1, 0.55, 0.32, 0.22, 0.13, 0.08, 0.05, 0.03];
    wave = c.createPeriodicWave(new Float32Array(amp.length), new Float32Array(amp));
  }
  const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.setPeriodicWave(wave); o.frequency.value = hz(m);
  f.type = 'lowpass'; f.frequency.setValueAtTime(hz(m) * 8, t); f.frequency.exponentialRampToValueAtTime(hz(m) * 2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.45, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.12, t + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(c.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

// ---------- Đo cao độ từ micro (YIN) ----------
function yin(buf, sr) {
  const W = 1024, maxT = Math.min(buf.length - W - 1, Math.floor(sr / 75)), minT = Math.floor(sr / 1100);
  let e = 0;
  for (let j = 0; j < W; j++) e += buf[j] * buf[j];
  if (Math.sqrt(e / W) < 0.012) return null;
  const d = new Float32Array(maxT + 1); let run = 0; d[0] = 1;
  for (let t = 1; t <= maxT; t++) {
    let s = 0;
    for (let j = 0; j < W; j++) { const v = buf[j] - buf[j + t]; s += v * v; }
    run += s; d[t] = run ? s * t / run : 1;
  }
  let best = -1;
  for (let t = minT; t < maxT; t++) if (d[t] < 0.12) { while (t + 1 < maxT && d[t + 1] < d[t]) t++; best = t; break; }
  if (best < 0) return null;
  const a = d[best - 1], b = d[best], c = d[best + 1], den = a - 2 * b + c;
  const tau = best + (den ? 0.5 * (a - c) / den : 0);
  return 69 + 12 * Math.log2(sr / tau / 440);
}

// ---------- Giao diện chung ----------
const css = document.createElement('style');
css.textContent = `
.tr{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:28px;align-items:start}
@media(max-width:860px){.tr{grid-template-columns:minmax(0,1fr)}}
.tr select{width:100%;font:inherit;font-size:16px;padding:10px;border:1.5px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);min-height:44px}
.chk{display:flex;gap:10px;align-items:center;font-weight:400;min-height:44px}
.chk input{width:22px;height:22px;accent-color:var(--red)}
.stage{background:var(--card);border-radius:16px;padding:20px;display:grid;gap:16px;text-align:center}
.big{font-size:clamp(56px,14vw,104px);line-height:1;font-weight:800;margin:0}
.big small{display:block;font-size:20px;font-weight:600;color:var(--mut);margin-top:6px}
.meter{position:relative;height:64px;border-radius:12px;background:linear-gradient(90deg,var(--line),var(--line))}
.meter .zone{position:absolute;left:40%;width:20%;top:0;bottom:0;background:var(--yel);opacity:.55;border-radius:6px}
.meter .mid{position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--ink)}
.meter .ndl{position:absolute;top:6px;bottom:6px;width:8px;margin-left:-4px;border-radius:4px;background:var(--red);left:50%;transition:left .08s}
@media(prefers-reduced-motion:reduce){.meter .ndl{transition:none}}
.scale{display:flex;justify-content:space-between;font-size:13px;color:var(--mut)}
.msg{font-size:20px;font-weight:600;min-height:1.6em;margin:0}
.btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.btns button{flex:1 1 130px}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.hold{height:8px;background:var(--line);border-radius:5px;overflow:hidden}.hold i{display:block;height:100%;width:0;background:var(--red)}
.kb{position:relative;display:flex;height:190px;user-select:none;touch-action:manipulation;margin-top:4px}
.kb .w{flex:1 1 0;border:1px solid #2a2530;border-radius:0 0 8px 8px;background:#fff;color:#1d1a24;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:8px;font-size:13px;cursor:pointer;min-width:0}
.kb .b{position:absolute;top:0;height:60%;background:#1d1a24;border-radius:0 0 6px 6px;z-index:2;cursor:pointer;color:#fff;font-size:11px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px}
.kb .ok{background:#ffc93c!important;color:#1d1a24!important}
.kb .no{background:#e5432f!important;color:#fff!important}
.kb .ans{outline:4px solid #ffc93c;outline-offset:-4px}
.kb>*:focus-visible{outline:3px solid var(--yel);outline-offset:-3px}
.kbwrap{overflow-x:auto}.kbwrap .kb{min-width:520px}
.nt td,.nt th{padding:6px 8px}
`;
document.head.appendChild(css);

// ---------- Hát theo nốt ----------
$('v-hat').innerHTML = `
<main class="band"><div class="wrap tr">
  <form id="hf" onsubmit="return false">
    <div><label for="hv">Giọng của bạn</label>
      <select id="hv"><option value="48,67">Nam (C3–G4)</option><option value="55,74">Nữ (G3–D5)</option><option value="43,62">Nam trầm (G2–D4)</option><option value="60,79">Nữ cao (C4–G5)</option></select></div>
    <div><label for="hs">Nốt được ra</label>
      <select id="hs"><option value="all">Tất cả 12 nốt</option><option value="white">Chỉ nốt tự nhiên (Đô Rê Mi Fa Sol La Si)</option></select></div>
    <label class="chk"><input type="checkbox" id="ho" checked> Chấp nhận khác quãng tám</label>
    <label class="chk"><input type="checkbox" id="ha" checked> Đúng rồi thì tự ra nốt mới</label>
    <p class="hint">Giữ đúng nốt (lệch dưới 20 cent) trong 1 giây là tính đúng. Nên đeo tai nghe để micro không bắt tiếng đàn.</p>
    <p class="err" id="herr" hidden></p>
  </form>
  <div class="stage">
    <p class="big" id="htarget">Đô<small>C4 · bấm Nốt mới để bắt đầu</small></p>
    <div class="btns"><button type="button" class="go" id="hnew">Nốt mới</button><button type="button" id="hrep">Nghe lại</button><button type="button" id="hmic">Bật micro</button></div>
    <div><div class="meter" aria-hidden="true"><div class="zone"></div><div class="mid"></div><div class="ndl" id="hndl"></div></div>
    <div class="scale"><span>thấp 100 cent</span><span>đúng</span><span>cao 100 cent</span></div></div>
    <div class="hold"><i id="hhold"></i></div>
    <p class="msg" id="hmsg" aria-live="polite">Micro đang tắt</p>
    <div class="stats" id="hstats"></div>
    <button type="button" id="hreset">Xóa thống kê</button>
  </div>
</div></main>`;

let hTarget = 60, hStream = null, hAn = null, hBuf = null, hHist = [], holdT = 0, lastT = 0, done = false, hRaf = 0;
const hS = Object.assign({ tries: 0, ok: 0, sumAbs: 0 }, store('luyen-hat') || {});
function hStats() {
  $('hstats').innerHTML = [[hS.tries, 'nốt đã ra'], [hS.ok, 'nốt hát đúng'], [hS.ok ? Math.round(hS.sumAbs / hS.ok) + ' cent' : '–', 'lệch TB khi đúng']]
    .map(([b, s]) => `<div class="fig"><b>${b}</b><span>${s}</span></div>`).join('');
  store('luyen-hat', hS);
}
function hNew() {
  const [lo, hi] = $('hv').value.split(',').map(Number);
  const pool = []; for (let m = lo; m <= hi; m++) if ($('hs').value === 'all' || [0, 2, 4, 5, 7, 9, 11].includes(m % 12)) pool.push(m);
  let m; do { m = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && m === hTarget);
  hTarget = m; done = false; holdT = 0; hS.tries++; hStats();
  $('htarget').innerHTML = `${sol(m)}<small>${nn(m)}</small>`;
  $('hmsg').textContent = hStream ? 'Hát nốt này' : 'Nghe xong thì bật micro rồi hát';
  piano(m);
}
$('hnew').onclick = hNew;
$('hrep').onclick = () => piano(hTarget);
$('hreset').onclick = () => { hS.tries = hS.ok = hS.sumAbs = 0; hStats(); };
$('hmic').onclick = async () => {
  if (hStream) { hStream.getTracks().forEach(t => t.stop()); hStream = null; cancelAnimationFrame(hRaf); $('hmic').textContent = 'Bật micro'; $('hmsg').textContent = 'Micro đang tắt'; return; }
  $('herr').hidden = true;
  try {
    hStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  } catch (e) {
    $('herr').textContent = 'Không mở được micro. Nếu bạn đang xem trong claude.ai, hãy mở bản web riêng (GitHub Pages) vì claude.ai chặn micro. Nếu đã ở bản web riêng, hãy cho phép micro trong cài đặt trình duyệt.';
    $('herr').hidden = false; hStream = null; return;
  }
  const c = ac(), src = c.createMediaStreamSource(hStream);
  hAn = c.createAnalyser(); hAn.fftSize = 2048; src.connect(hAn); hBuf = new Float32Array(hAn.fftSize);
  $('hmic').textContent = 'Tắt micro'; $('hmsg').textContent = 'Hát nốt này'; lastT = performance.now(); hHist = [];
  hLoop();
};
function hLoop() {
  hRaf = requestAnimationFrame(hLoop);
  const now = performance.now(), dt = (now - lastT) / 1000;
  if (dt < 0.05) return; lastT = now;
  hAn.getFloatTimeDomainData(hBuf);
  const m = yin(hBuf, ctx.sampleRate);
  if (m == null) { hHist = []; holdT = Math.max(0, holdT - dt); $('hhold').style.width = holdT / 1.2 * 100 + '%'; if (!done) $('hmsg').textContent = 'Hát nốt này'; return; }
  hHist.push(m); if (hHist.length > 5) hHist.shift();
  const med = hHist.slice().sort((a, b) => a - b)[hHist.length >> 1];
  let diff = med - hTarget, oct = 0;
  if ($('ho').checked) { oct = Math.round(diff / 12); diff -= oct * 12; }
  const cents = Math.round(diff * 100);
  $('hndl').style.left = Math.max(2, Math.min(98, 50 + cents / 2)) + '%';
  if (done) return;
  if (Math.abs(cents) <= 20) {
    holdT += dt;
    $('hmsg').textContent = 'Đúng rồi, giữ nguyên' + (oct ? ` (${oct > 0 ? 'cao' : 'thấp'} hơn ${Math.abs(oct)} quãng tám)` : '');
    if (holdT >= 1.2) {
      done = true; hS.ok++; hS.sumAbs += Math.abs(cents); hStats();
      $('hmsg').textContent = `Chuẩn! Lệch ${cents > 0 ? '+' : ''}${cents} cent`;
      if ($('ha').checked) setTimeout(() => { if (hStream) hNew(); }, 1200);
    }
  } else {
    holdT = Math.max(0, holdT - dt);
    $('hmsg').textContent = Math.abs(cents) > 100 ? `Đang hát ${sol(Math.round(med))} (${nn(Math.round(med))}), cần ${sol(hTarget)}`
      : cents < 0 ? `Thấp ${-cents} cent, nâng lên chút` : `Cao ${cents} cent, hạ xuống chút`;
  }
  $('hhold').style.width = Math.min(100, holdT / 1.2 * 100) + '%';
}
hStats();

// ---------- Đoán nốt trên đàn ----------
$('v-dan').innerHTML = `
<main class="band"><div class="wrap tr">
  <form id="df" onsubmit="return false">
    <div><label for="dr">Tầm đàn</label>
      <select id="dr"><option value="60,71">1 quãng tám (C4–B4)</option><option value="48,71">2 quãng tám (C3–B4)</option><option value="55,76">G3–E5</option></select></div>
    <label class="chk"><input type="checkbox" id="dw" checked> Chỉ ra nốt phím trắng</label>
    <label class="chk"><input type="checkbox" id="dc"> Phát Đô làm mốc trước mỗi câu</label>
    <label class="chk"><input type="checkbox" id="do" checked> Đúng tên nốt là được, bỏ qua quãng tám</label>
    <p class="hint">Bấm Nốt mới, nghe, rồi bấm phím đàn bạn nghĩ là đúng. Bấm phím khi chưa có câu hỏi thì chỉ phát tiếng để bạn dò.</p>
  </form>
  <div class="stage">
    <p class="msg" id="dmsg" aria-live="polite">Bấm Nốt mới để bắt đầu</p>
    <div class="btns"><button type="button" class="go" id="dnew">Nốt mới</button><button type="button" id="drep">Nghe lại</button><button type="button" id="dref">Nghe Đô</button></div>
    <div class="kbwrap"><div class="kb" id="kb"></div></div>
    <div class="stats" id="dstats"></div>
    <details><summary>Nốt hay nhầm</summary><div class="scroll"><table class="nt"><thead><tr><th>Nốt</th><th>Đã ra</th><th>Đúng</th></tr></thead><tbody id="dnt"></tbody></table></div></details>
    <button type="button" id="dreset">Xóa thống kê</button>
  </div>
</div></main>`;

let dQ = null, dTried = false;
const dS = Object.assign({ tries: 0, ok: 0, streak: 0, best: 0, per: {} }, store('luyen-dan') || {});
function dStats() {
  $('dstats').innerHTML = [[dS.tries ? Math.round(dS.ok / dS.tries * 100) + '%' : '–', `đúng (${dS.ok}/${dS.tries})`], [dS.streak, 'chuỗi đúng hiện tại'], [dS.best, 'chuỗi dài nhất']]
    .map(([b, s]) => `<div class="fig"><b>${b}</b><span>${s}</span></div>`).join('');
  $('dnt').innerHTML = SOL.map((s, i) => [s + ' (' + NAMES[i] + ')', dS.per[i] || [0, 0]]).filter(r => r[1][0])
    .sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).map(([s, [n, k]]) => `<tr><td>${s}</td><td>${n}</td><td>${Math.round(k / n * 100)}%</td></tr>`).join('') || '<tr><td colspan="3">Chưa có</td></tr>';
  store('luyen-dan', dS);
}
function kb() {
  const [lo, hi] = $('dr').value.split(',').map(Number), k = $('kb');
  const whites = []; for (let m = lo; m <= hi; m++) if (![1, 3, 6, 8, 10].includes(m % 12)) whites.push(m);
  const ww = 100 / whites.length;
  let h = whites.map(m => `<button type="button" class="w" data-m="${m}" aria-label="${sol(m)} ${nn(m)}">${sol(m)}<br>${nn(m)}</button>`).join('');
  for (let m = lo; m <= hi; m++) if ([1, 3, 6, 8, 10].includes(m % 12)) {
    const i = whites.indexOf(m - 1);
    if (i >= 0) h += `<button type="button" class="b" data-m="${m}" aria-label="${sol(m)} ${nn(m)}" style="left:${(i + 1) * ww - ww * 0.3}%;width:${ww * 0.6}%"></button>`;
  }
  k.innerHTML = h;
}
function mark(m, cls) { const el = $('kb').querySelector(`[data-m="${m}"]`); if (el) { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 1400); } }
function dNew() {
  const [lo, hi] = $('dr').value.split(',').map(Number), pool = [];
  for (let m = lo; m <= hi; m++) if (!$('dw').checked || ![1, 3, 6, 8, 10].includes(m % 12)) pool.push(m);
  let m; do { m = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && m === dQ);
  dQ = m; dTried = false;
  $('dmsg').textContent = 'Nốt này là nốt gì?';
  if ($('dc').checked) { piano(60); piano(m, 1.1); } else piano(m);
}
$('dnew').onclick = dNew;
$('drep').onclick = () => dQ != null && piano(dQ);
$('dref').onclick = () => piano(60);
$('dr').onchange = () => { kb(); dQ = null; $('dmsg').textContent = 'Bấm Nốt mới để bắt đầu'; };
$('dreset').onclick = () => { Object.assign(dS, { tries: 0, ok: 0, streak: 0, best: 0, per: {} }); dStats(); };
$('kb').onclick = e => {
  const el = e.target.closest('[data-m]'); if (!el) return;
  const m = +el.dataset.m; piano(m, 0, 1.2);
  if (dQ == null || dTried) return;
  dTried = true;
  const right = $('do').checked ? (m - dQ) % 12 === 0 : m === dQ, pc = ((dQ % 12) + 12) % 12;
  dS.tries++; dS.per[pc] = dS.per[pc] || [0, 0]; dS.per[pc][0]++;
  if (right) {
    dS.ok++; dS.per[pc][1]++; dS.streak++; dS.best = Math.max(dS.best, dS.streak); mark(m, 'ok');
    $('dmsg').textContent = `Đúng, là ${sol(dQ)} (${nn(dQ)})`;
    setTimeout(() => { if (dTried) dNew(); }, 1500);
  } else {
    dS.streak = 0; mark(m, 'no'); mark(dQ, 'ans');
    $('dmsg').textContent = `Chưa đúng: bạn bấm ${sol(m)}, nốt đúng là ${sol(dQ)} (${nn(dQ)})`;
    piano(dQ, 0.9, 1.4);
  }
  dStats();
};
kb(); dStats();

// ---------- Chuyển trang ----------
function route() {
  const v = ['cham', 'hat', 'dan'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'cham';
  for (const k of ['cham', 'hat', 'dan']) { $('v-' + k).hidden = k !== v; $('t-' + k).toggleAttribute('aria-current', k === v); if (k === v) $('t-' + k).setAttribute('aria-current', 'page'); }
  if (v !== 'hat' && hStream) $('hmic').click();
}
addEventListener('hashchange', route); route();
}
