// Trang Kiến thức âm nhạc: chọn nước, tìm kiếm không cần dấu, mỗi dòng nhạc là một thẻ mở ra xem chi tiết.
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { REGIONS } from '../../content/kien-thuc';
import GenreCard from './GenreCard';
import { fold, text } from './search';

export default function KnowledgePage() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const region = REGIONS.find(r => r.id === params.get('vung')) ?? REGIONS[0];
  const hits = useMemo(() => {
    const k = fold(q.trim());
    if (!k) return null;
    return REGIONS.flatMap(r => r.genres.filter(g => text(g).includes(k)).map(g => ({ g, r })));
  }, [q]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted">Kiến thức âm nhạc</p>
        <h1>Các dòng nhạc và thể loại</h1>
        <p className="muted">Việt Nam có những dòng nhạc nào, ra đời từ khi nào, nghe ra sao, ai tiêu biểu và nên nghe bài nào. Kèm nhạc Mỹ, Anh, Hàn Quốc, Trung Quốc và Nhật Bản. Bấm vào từng dòng để xem chi tiết.</p>
      </header>

      <input type="text" placeholder="Tìm dòng nhạc, nghệ sĩ hoặc bài hát (vd: bolero, Trịnh, BTS)" value={q} onChange={e => setQ(e.target.value)} aria-label="Tìm kiếm" />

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
                onClick={() => setParams(r.id === REGIONS[0].id ? {} : { vung: r.id }, { replace: true })}>{r.name}</button>
            ))}
          </div>
          <section className="stack">
            <p className="muted">{region.intro}</p>
            {region.genres.map(g => <GenreCard key={g.id} g={g} />)}
            <div className="small muted">
              <b>Nguồn tham khảo: </b>
              {region.sources.map((s, i) => <span key={s.url}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
