// Thẻ "Thử với giọng hát": bật giọng dẫn đè lên beat, và các mục kiểm tra tiếng tự động.
import CardHead from '../../../components/CardHead';
import { IconCheck, IconWarn } from '../../../components/Icons';
import { useBeat } from '../store';
import { runGuide } from './runGuide';
import { useHealth } from './runHealth';
import type { Song } from '../song';
import css from './Health.module.css';

function Inner({ song }: { song: Song }) {
  const { st, guide } = useBeat(), { list, busy } = useHealth(song), bad = list?.filter(c => !c.ok) ?? [];
  return (
    <section className="card stack" id="pn-kiem-tra">
      <CardHead title="Thử với giọng hát" info="Giọng dẫn là tiếng hát máy tự nghĩ theo hợp âm, để bạn nghe beat có nuốt giọng không. Bật tắt lúc đang nghe để so. Giọng này không có trong file tải về. Các mục bên dưới do máy tự đo trên một đoạn Lời và một đoạn Điệp khúc mỗi khi bạn sửa xong, chỉ là gợi ý, tai bạn vẫn quyết định. Độ to thì lúc tải về luôn được đưa về cùng một mức nên beat nào cũng to ngang nhau." />
      {!song.sing && <label className="check"><input type="checkbox" checked={guide} onChange={e => void runGuide(st, e.target.checked)} />Giọng dẫn</label>}
      <div aria-live="polite" className="stack tight">
        {list ? <ul className={css.list} data-busy={busy}>{list.map(c => <li key={c.id} data-ok={c.ok}>{c.ok ? <IconCheck /> : <IconWarn />}{c.ok ? c.name : c.bad}</li>)}</ul> : <p className="small muted">Đang đo tiếng</p>}
        {bad.map(c => <p key={c.id} className="small">{c.fix}</p>)}
      </div>
    </section>
  );
}
export default function HealthCard() { const { song } = useBeat(); return song?.tracks.length ? <Inner song={song} /> : null; }
