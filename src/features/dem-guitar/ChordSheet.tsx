// Bảng hợp âm theo ô nhịp: bấm một ô để tập từ đó, hoặc bật Sửa để gõ lại hợp âm, dời phách đầu, đổi loại nhịp.
import { useEffect, useRef, useState } from 'react';
import CardHead from '../../components/CardHead';
import { setBar, setMeter, setPace, slide, type Bar, type Chart } from './chart';
import { shiftName } from './shapes';
import css from './DemGuitar.module.css';

interface Props { chart: Chart; bars: Bar[]; capo: number; from: number; len: number; now: number; busy: boolean; pick: (bar: number) => void; change: (c: Chart) => void }

/** Ô gõ lại hợp âm. Người dùng gõ tên thế bấm đang thấy, web tự cộng capo thành hợp âm thật. */
function Edit({ b, i, capo, chart, change }: { b: Bar; i: number; capo: number; chart: Chart; change: (c: Chart) => void }) {
  const old = b.ch.map(c => shiftName(c[1], -capo)).join(' '), [v, setV] = useState(old), [bad, setBad] = useState(false);
  const save = () => { if (v.trim() === old) return setBad(false); const c = setBar(chart, b, v); setBad(!c); if (c) change(capo ? setBar(chart, b, v.trim().split(/[\s,–-]+/).map(x => shiftName(x[0].toUpperCase() + x.slice(1), capo)).join(' '))! : c); };
  return <input type="text" aria-label={`Hợp âm ô ${i + 1}`} aria-invalid={bad} data-bad={bad} value={v} onChange={e => setV(e.target.value)} onBlur={save} onKeyDown={e => { if (e.key === 'Enter') save(); }} />;
}

export default function ChordSheet({ chart, bars, capo, from, len, now, busy, pick, change }: Props) {
  const [edit, setEdit] = useState(false), box = useRef<HTMLOListElement>(null);
  useEffect(() => { // giữ ô đang chạy trong tầm nhìn của khung cuộn
    const o = box.current, el = now >= 0 ? o?.children[now] as HTMLElement | undefined : undefined;
    if (o && el) o.scrollTo({ top: el.offsetTop - o.offsetTop - o.clientHeight / 3, behavior: 'smooth' });
  }, [now]);
  const button = (label: string, f: () => void) => <button type="button" className="btn-outline" disabled={busy} onClick={f}>{label}</button>;
  return (
    <section className="card stack">
      <CardHead title="Hợp âm" info="Mỗi ô là một ô nhịp. Bấm một ô để tập từ chỗ đó. Máy đoán nên có thể sai: bấm Sửa rồi gõ lại, hai hợp âm trong một ô thì cách nhau bằng dấu cách.">
        <button type="button" className="btn-outline" aria-pressed={edit} disabled={busy} onClick={() => setEdit(!edit)}>{edit ? 'Xong' : 'Sửa'}</button>
      </CardHead>
      {edit && (
        <div className="row">
          {button('Dời phách đầu', () => change(slide(chart)))}
          {button(chart.meter === 4 ? 'Đổi sang nhịp 3/4' : 'Đổi sang nhịp 4/4', () => change(setMeter(chart, chart.meter === 4 ? 3 : 4)))}
          {button('Nhịp nhanh gấp đôi', () => change(setPace(chart, true)))}
          {button('Nhịp chậm một nửa', () => change(setPace(chart, false)))}
        </div>
      )}
      <ol ref={box} className={css.sheet}>
        {bars.map((b, i) => (
          <li key={b.from} data-in={i >= from && i < from + len} data-now={i === now}>
            {edit ? <Edit key={b.ch.join() + capo} b={b} i={i} capo={capo} chart={chart} change={change} />
              : <button type="button" disabled={busy} aria-pressed={i === from} aria-label={`Tập từ ô ${i + 1}`} onClick={() => pick(i)}>{b.ch.map(([k, n]) => <b key={k}>{shiftName(n, -capo)}</b>)}<span>{i + 1}</span></button>}
          </li>
        ))}
      </ol>
    </section>
  );
}
