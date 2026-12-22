// Hiệu ứng khi bấm: vòng sóng lan từ chỗ bấm trên mọi nút, link menu và thẻ; và chùm nốt nhạc bay lên khi làm đúng.
// Vẽ bằng lớp phủ riêng rồi tự xóa, không đụng vào phần tử do React quản lý.

const PRESSABLE = 'button, .btn, a.card, nav a, summary, .fx-press';
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Lớp phủ phải nằm trong hộp thoại đang mở (nếu có), vì hộp thoại luôn nổi trên mọi thứ khác. */
const layer = (el?: Element | null) => el?.closest('dialog') ?? document.body;

function ripple(e: PointerEvent) {
  if (e.button !== 0 || calm()) return;
  const el = (e.target as Element).closest?.(PRESSABLE);
  if (!el || el.closest('.piano') || (el as HTMLButtonElement).disabled) return;
  const r = el.getBoundingClientRect(), cs = getComputedStyle(el), box = document.createElement('div'), dot = document.createElement('i');
  const x = e.clientX - r.left, y = e.clientY - r.top;
  const size = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
  box.className = 'fx-ripple';
  Object.assign(box.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: cs.borderRadius, color: cs.color });
  Object.assign(dot.style, { left: x - size / 2 + 'px', top: y - size / 2 + 'px', width: size + 'px', height: size + 'px' });
  box.append(dot); layer(el).append(box);
  setTimeout(() => box.remove(), 600);
}

/** Gọi một lần khi mở web. */
export function initFx() {
  document.addEventListener('pointerdown', ripple, { passive: true });
}

/** Chùm nốt nhạc bay lên từ giữa phần tử: dùng khi trả lời đúng, hát trúng nốt. */
export function burst(el: Element | null, n = 9) {
  if (!el || calm()) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'fx-note'; s.textContent = i % 2 ? '♪' : '♫';
    const size = 16 + Math.random() * 16, a = -Math.PI / 2 + (i / (n - 1) - 0.5) * 2.4, d = 70 + Math.random() * 70;
    Object.assign(s.style, { left: cx - size / 2 + 'px', top: cy - size / 2 + 'px', fontSize: size + 'px' });
    layer(el).append(s);
    s.animate([
      { transform: 'translate(0, 0) scale(0.4)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) rotate(${(Math.random() - 0.5) * 70}deg) scale(1)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${Math.cos(a) * d * 1.15}px, ${Math.sin(a) * d - 26}px) scale(0.9)`, opacity: 0 },
    ], { duration: 750 + Math.random() * 250, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove();
  }
}
