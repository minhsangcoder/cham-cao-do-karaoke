import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ITEMS, groupOf, lessonPath } from '../../content/hoc-nhac';
import { getReadProgress, setRead } from './progress';
import { HOME, SO_TAY, SO_TAY_INFO } from './paths';
import { useRemoteVersion } from '../../lib/storage';
import ExerciseSection from './ExerciseSection';
import css from './HocNhac.module.css';

const PAGE = import.meta.env.BASE_URL + 'hoc-nhac/index.html';
const src = (id: string, vid: string | null, t: string | null) =>
  PAGE + '?muc=' + id + (vid ? '&vid=' + encodeURIComponent(vid) + '&t=' + (t ?? 0) : '');

/**
 * Một bài của mục Học nhạc. Nội dung (có nút nghe, giọng mẫu, phòng hát...) là trang tĩnh
 * public/hoc-nhac/index.html, nhúng bằng iframe. Iframe chỉ tải một lần: đổi bài thì báo
 * cho trang trong iframe đổi mục, nên chuyển bài nhanh và không phải tải lại giọng mẫu.
 */
export default function HocNhacLessonPage() {
  useRemoteVersion();
  const { bai } = useParams();
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const idx = ITEMS.findIndex(i => i.id === bai);
  const item = ITEMS[idx];
  const vid = search.get('vid'), t = search.get('t');
  const frame = useRef<HTMLIFrameElement>(null);
  const loaded = useRef(false);
  const [first] = useState(() => (item ? src(item.id, vid, t) : ''));
  const [, rerender] = useState(0);
  const [height, setHeight] = useState(0); // chiều cao nội dung bài, do trang trong iframe báo lên

  // Đổi bài: nhờ trang trong iframe đổi mục (iframe chưa tải xong thì onLoad sẽ gửi)
  const show = () => {
    if (item && loaded.current) frame.current?.contentWindow?.postMessage({ type: 'hoc-nhac:show', id: item.id, vid, t: t ? +t : null }, location.origin);
  };
  const showRef = useRef(show);
  useEffect(() => { showRef.current = show; });
  useEffect(() => { showRef.current(); }, [item?.id, vid, t]);

  // Trang trong iframe báo chiều cao (iframe cao vừa đủ, chỉ cuộn trang chính) và link sang mục khác
  useEffect(() => {
    function onMsg(e: MessageEvent) {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type === 'hoc-nhac:height') { setHeight(e.data.h); return; }
      if (e.data?.type !== 'hoc-nhac:go') return;
      const to = ITEMS.find(i => i.id === e.data.id);
      if (to) navigate(lessonPath(to) + (e.data.vid ? `?vid=${encodeURIComponent(e.data.vid)}&t=${e.data.t ?? 0}` : ''));
    }
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [navigate]);

  if (!item) return <div className="page"><h1>Không tìm thấy bài</h1><Link className="btn" to={HOME}>Về Học nhạc</Link></div>;
  const group = groupOf(item), prev = ITEMS[idx - 1], next = ITEMS[idx + 1];
  const done = !!getReadProgress()[item.id]?.done;

  return (
    <div className={`page ${css.lessonPage}`}>
      <header className={css.lessonHead}>
        <div className="page-head">
          <p className="small muted"><Link to={HOME}>Học nhạc</Link> · <Link to={SO_TAY}>{SO_TAY_INFO.short}</Link> · <Link to={`${HOME}/${group.slug}`}>{group.title}</Link> · Bài {item.num}/{ITEMS.length - 1}</p>
          <h1>{item.title}</h1>
        </div>
        <div className="row">
          {prev && <Link className="btn" to={lessonPath(prev)} title={prev.title}>← Bài trước</Link>}
          <button type="button" className={done ? 'btn-outline' : 'btn-primary'} aria-pressed={done} onClick={() => { setRead(item.id, !done); rerender(x => x + 1); }}>
            {done ? '✓ Đã học' : 'Đánh dấu đã học'}
          </button>
          {next && <Link className="btn" to={lessonPath(next)} title={next.title}>Bài sau →</Link>}
        </div>
      </header>
      <iframe ref={frame} className={css.frame} style={height ? { height } : undefined} src={first} scrolling="no" title={item.title} allow="microphone; autoplay; fullscreen"
        onLoad={() => { loaded.current = true; showRef.current(); }} />
      <ExerciseSection key={item.id} item={item} next={next} onChange={() => rerender(x => x + 1)} />
    </div>
  );
}
