// Thẻ một dòng nhạc: bấm để mở xem đặc điểm, nghệ sĩ và bài tiêu biểu.
import type { Genre, Region } from '../../content/kien-thuc';
import css from './KienThuc.module.css';

/** Link tìm bài trên YouTube. */
const yt = (song: string, by: string) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${song} ${by}`);

export default function GenreCard({ g, region }: { g: Genre; region?: Region }) {
  return (
    <details className={`card ${css.genre}`} id={g.id}>
      <summary>
        <div className="stack tight">
          <div className="row"><span className="badge">{g.period}</span>{region && <span className="small muted">{region.name}</span>}</div>
          <h3>{g.name}</h3>
          <p className="small muted">{g.summary}</p>
        </div>
      </summary>
      <div className={`lesson-body ${css.body}`}>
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

