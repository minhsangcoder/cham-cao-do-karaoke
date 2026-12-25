// Hiện một khối nội dung của khóa Làm beat: khối thường mượn của Học nhạc, thêm đoạn nghe so sánh, lưới trống, nút mở beat mẫu và danh sách link.
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { IconBeat, IconPause, IconPlay } from '../../components/Icons';
import type { Block } from '../../content/lam-beat/types';
import BlockView from '../hoc-nhac/LessonBlocks';
import BoardBlock from './BoardBlock';
import GridBlock from './GridBlock';
import css from './LamBeat.module.css';
import { lessonSound, useLessonSound } from './play';
import { clipSong } from './song';

function Clips({ b }: { b: Extract<Block, { type: 'clips' }> }) {
  const uid = useId(), { id, wait, err, bad } = useLessonSound();
  return (
    <div className={css.box}>
      <div className="row">{b.items.map((c, i) => {
        const me = uid + i, on = id === me;
        return <button key={c.label} type="button" className={on ? 'btn-primary' : ''} aria-pressed={on} data-wait={on && wait} onClick={() => void lessonSound.toggle(clipSong(me, c))}>{on && !wait ? <IconPause /> : <IconPlay />}{c.label}</button>;
      })}</div>
      {b.caption && <p className="small muted">{b.caption}</p>}
      {bad?.startsWith(uid) && <p className="error small" role="alert">{err}</p>}
    </div>
  );
}

export default function BeatBlock({ b }: { b: Block }) {
  if (b.type === 'clips') return <Clips b={b} />;
  if (b.type === 'grid') return <GridBlock b={b} />;
  if (b.type === 'open') return <div className={`${css.box} ${css.open}`}><p>{b.text}</p><Link className="btn" to={`/phoi-nhac?mau=${b.beat}`}><IconBeat />Mở trong Phối nhạc</Link></div>;
  if (b.type === 'board') return <BoardBlock b={b} />;
  if (b.type === 'practice') return <div className={`${css.box} ${css.open}`}><p>{b.text}</p><Link className="btn btn-primary" to={`/phoi-nhac?buoc=${b.step}`}><IconBeat />Làm thử ngay</Link></div>;
  if (b.type === 'recipe') return <div className={`${css.box} ${css.open}`}><p>{b.text}</p><Link className="btn" to={`/phoi-nhac?cong-thuc=${b.id}`}><IconBeat />Mở trong Phối nhạc</Link></div>;
  if (b.type === 'image') return <figure className={css.shot}><img src={import.meta.env.BASE_URL + b.src} width={b.w} height={b.h} alt={b.alt} loading="lazy" />{b.caption && <figcaption className="small muted">{b.caption}</figcaption>}</figure>;
  if (b.type === 'links') return <ul className={css.links}>{b.items.map(x => <li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.name}</a><p className="small muted">{x.note}</p></li>)}</ul>;
  return <BlockView b={b} />;
}
