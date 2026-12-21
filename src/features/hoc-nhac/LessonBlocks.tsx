// Hiện nội dung một bài Nhạc lý căn bản: đoạn văn, bàn phím, nút nghe, bảng (kiểu Block trong content/nhac-ly/types.ts).
import { Fragment, type ReactNode } from 'react';
import type { Block } from '../../content/nhac-ly/types';
import Piano from '../../components/Piano';
import { IconPlay } from '../../components/Icons';
import { playSeq } from '../../lib/audio';
import css from './HocNhac.module.css';

// Định dạng tối giản: **đậm**, đoạn cách nhau một dòng trống, dòng "- " là gạch đầu dòng.
function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>);
}
function Md({ md }: { md: string }) {
  return <>{md.trim().split(/\n\s*\n/).map((para, i) => {
    const lines = para.split('\n');
    if (lines.every(l => l.trim().startsWith('- '))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2))}</li>)}</ul>;
    return <p key={i}>{inline(para.replace(/\n/g, ' '))}</p>;
  })}</>;
}

export default function BlockView({ b }: { b: Block }) {
  if (b.type === 'text') return <div className={css.text}><Md md={b.md} /></div>;
  if (b.type === 'piano') return <div className={css.example}><Piano from={b.from} to={b.to} highlight={b.highlight} />{b.caption && <p className="small muted">{b.caption}</p>}</div>;
  if (b.type === 'listen') return (
    <div className={css.example}>
      <div className="row">{b.items.map(it => <button key={it.label} type="button" onClick={() => playSeq(it.seq, it.gap)}><IconPlay />{it.label}</button>)}</div>
      {b.caption && <p className="small muted">{b.caption}</p>}
    </div>
  );
  return (
    <div className={`${css.example} scroll`}>
      <table>
        <thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}{b.play && <th />}</tr></thead>
        <tbody>{b.rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}
            {b.play && <td><button type="button" className={`btn-play ${css.playSmall}`} aria-label={'Nghe ' + r[1]} onClick={() => playSeq(b.play![i])}><IconPlay /></button></td>}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}
