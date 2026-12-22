// Con số chạy từ 0 lên giá trị thật khi vừa có kết quả.
import { useEffect, useState } from 'react';

export default function CountUp({ to, sign, suffix = '' }: { to: number; sign?: boolean; suffix?: string }) {
  const [v, setV] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? to : 0));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0; const t0 = performance.now(), D = 800;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / D);
      setV(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{sign && v > 0 ? '+' : ''}{v}{suffix}</>;
}
