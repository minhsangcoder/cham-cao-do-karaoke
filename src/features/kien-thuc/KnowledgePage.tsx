// Trang Kiến thức âm nhạc: chọn nước, sắp xếp, tìm kiếm không cần dấu, mỗi dòng nhạc là một thẻ mở ra xem chi tiết.
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { REGIONS } from '../../content/kien-thuc';
import GenreCard from './GenreCard';
import VoiceTypes from './VoiceTypes';
import { fold, text } from './search';
import { SORTS, isSort, sortGenres } from './sort';
import css from './KienThuc.module.css';

export default function KnowledgePage() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const region = REGIONS.find(r => r.id === params.get('vung')) ?? REGIONS[0];
  const xep = params.get('xep');
  const sort = isSort(xep) ? xep : 'moi'; // mặc định: dòng mới ra đời nằm trên cùng
  // Đổi một tham số trên URL, giữ các tham số khác (để gửi link vẫn đúng nước và cách xếp).
  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    setParams(next, { replace: true });
  };
  const voice = params.get('chu-de') === 'giong'; // phần Loại giọng
  const hits = useMemo(() => {
    const k = fold(q.trim());
    if (!k) return null;
    return sortGenres(REGIONS.flatMap(r => r.genres.filter(g => text(g).includes(k)).map(g => ({ g, r }))), sort);
  }, [q, sort]);
  const list = useMemo(() => sortGenres(region.genres.map(g => ({ g })), sort), [region, sort]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted">Kiến thức âm nhạc</p>
        <h1>{voice ? 'Các loại giọng hát' : 'Các dòng nhạc và thể loại'}</h1>
        <p className="muted">{voice ? 'Nam cao, nam trung, nam trầm, nữ cao, nữ trung, nữ trầm: mỗi loại hát từ nốt nào tới nốt nào, chọn tông và đệm hợp âm sao cho hợp.' : 'Các dòng nhạc hiện có, thời gian ra đời, nghe ra sao, nghệ sĩ tiêu biểu. Bấm vào từng dòng để xem chi tiết.'}</p>
      </header>
      <div className="seg" role="group" aria-label="Chủ đề">
        <button type="button" aria-pressed={!voice} onClick={() => setParam('chu-de', null)}>Dòng nhạc</button>
        <button type="button" aria-pressed={voice} onClick={() => setParam('chu-de', 'giong')}>Loại giọng</button>
      </div>
      {voice ? <VoiceTypes /> : <>

      <div className={css.tools}>
        <input type="text" placeholder="Tìm dòng nhạc, nghệ sĩ hoặc bài hát (vd: bolero, Trịnh, BTS)" value={q} onChange={e => setQ(e.target.value)} aria-label="Tìm kiếm" />
        <select value={sort} onChange={e => setParam('xep', e.target.value === 'moi' ? null : e.target.value)} aria-label="Sắp xếp theo">
          {SORTS.map(o => <option key={o.id} value={o.id}>Sắp xếp: {o.label}</option>)}
        </select>
      </div>

      {hits ? (
        <section className="stack">
          <p className="small muted">{hits.length ? `${hits.length} kết quả` : 'Không tìm thấy. Thử từ khác, không cần gõ dấu.'}</p>
          {hits.map(({ g, r }) => <GenreCard key={r.id + g.id} g={g} region={r} />)}
        </section>
      ) : (
        <>
          <div className="seg" role="group" aria-label="Chọn nước">
            {REGIONS.map(r => (
              <button key={r.id} type="button" aria-pressed={r.id === region.id}
                onClick={() => setParam('vung', r.id === REGIONS[0].id ? null : r.id)}>{r.name}</button>
            ))}
          </div>
          <section className="stack">
            <p className="muted">{region.intro}</p>
            {list.map(({ g }) => <GenreCard key={g.id} g={g} />)}
            <div className="small muted">
              <b>Nguồn tham khảo: </b>
              {region.sources.map((s, i) => <span key={s.url}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}
            </div>
          </section>
        </>
      )}
      </>}
    </div>
  );
}
