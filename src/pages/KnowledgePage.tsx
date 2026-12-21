import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { REGIONS, type Genre, type Region } from '../content/genres';

// Bỏ dấu để tìm "bolero", "trinh", "kpop" vẫn ra.
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const text = (g: Genre) => fold([g.name, g.period, g.summary, g.sound, g.themes, g.people, g.more, ...g.songs.flat()].join(' '));
const yt = (song: string, by: string) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${song} ${by}`);

function GenreCard({ g, region }: { g: Genre; region?: Region }) {
  return (
    <details className="card genre" id={g.id}>
      <summary>
        <div className="stack" style={{ gap: 6 }}>
          <div className="row"><span className="badge">{g.period}</span>{region && <span className="small muted">{region.name}</span>}</div>
          <h3>{g.name}</h3>
          <p className="small muted">{g.summary}</p>
        </div>
      </summary>
      <div className="lesson-body genre-body">
        {g.sound && <p><strong>Nghe ra sao: </strong>{g.sound}</p>}
        {g.themes && <p><strong>Chủ đề: </strong>{g.themes}</p>}
        {g.people && <p><strong>Tiêu biểu: </strong>{g.people}</p>}
        {g.more && <p>{g.more}</p>}
        {g.table && (
          <div className="scroll"><table>
            <thead><tr>{g.table.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{g.table.rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table></div>
        )}
        <div className="scroll"><table>
          <thead><tr><th>Bài tiêu biểu</th><th>Tác giả / nghệ sĩ</th><th /></tr></thead>
          <tbody>{g.songs.map(([s, by]) => (
            <tr key={s}><td><b>{s}</b></td><td className="muted">{by}</td>
              <td><a className="small" href={yt(s, by)} target="_blank" rel="noreferrer">Nghe thử</a></td></tr>
          ))}</tbody>
        </table></div>
      </div>
    </details>
  );
}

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
