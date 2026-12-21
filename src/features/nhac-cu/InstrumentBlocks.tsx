// Hiện một khối nội dung bài nhạc cụ: khối thường dùng lại của Học nhạc, thêm sơ đồ hợp âm, tab guitar và khuông nhạc.
import type { Block } from '../../content/nhac-cu/types';
import BlockView from '../hoc-nhac/LessonBlocks';
import { IconPlay } from '../../components/Icons';
import { playSeq } from '../../lib/audio';
import ChordDiagram from './ChordDiagram';
import Staff from './Staff';
import css from './NhacCu.module.css';

export default function InstrumentBlock({ b }: { b: Block }) {
  if (b.type === 'chords') return (
    <div className={css.example}>
      <div className={css.chords}>{b.chords.map(c => <ChordDiagram key={c.name} chord={c} />)}</div>
      {b.caption && <p className="small muted">{b.caption}</p>}
    </div>
  );
  if (b.type === 'tab') return (
    <div className={css.example}>
      <pre className={css.tab}>{b.lines.join('\n')}</pre>
      {b.play && <div><button type="button" className="btn-primary" onClick={() => playSeq(b.play!, b.gap)}><IconPlay />Nghe đoạn này</button></div>}
      {b.caption && <p className="small muted">{b.caption}</p>}
    </div>
  );
  if (b.type === 'staff') return (
    <div className={css.example}>
      <Staff clef={b.clef} notes={b.notes} names={b.names} />
      {b.caption && <p className="small muted">{b.caption}</p>}
    </div>
  );
  return <BlockView b={b} />;
}
