// Chú thích màu dưới biểu đồ và đàn: mỗi màu một chấm (hoặc vạch) kèm vài chữ, thay cho đoạn văn giải thích.
import css from './Legend.module.css';

/** you: cam · alt: xanh · bad: đỏ · off: xám · soft: phím sáng nhạt · ring: viền cam · line, lineAlt, lineOff: vạch cam, xanh, xám */
export type Mark = 'you' | 'alt' | 'bad' | 'off' | 'soft' | 'ring' | 'line' | 'lineAlt' | 'lineOff';

export default function Legend({ items }: { items: ([Mark, string] | false | null | undefined | '')[] }) {
  const xs = items.filter((x): x is [Mark, string] => !!x);
  if (!xs.length) return null;
  return <ul className={css.legend}>{xs.map(([m, t]) => <li key={m + t}><i className={css[m]} />{t}</li>)}</ul>;
}
