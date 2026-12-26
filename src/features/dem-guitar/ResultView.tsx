// Kết quả một lượt tập: số chính, từng nhát trong điệu, từng hợp âm, rồi thẻ nhận xét.
import CardHead from '../../components/CardHead';
import CountUp from '../../components/CountUp';
import ReviewCard from '../../components/ReviewCard';
import type { Strum } from '../../content/dem-guitar/dieu';
import PatternRow from './PatternRow';
import { promptOf, reviewOf, type StrumResult } from './result';
import css from './DemGuitar.module.css';

const INFO = 'Đúng, sớm hay chậm tính theo độ khắt khe đã chọn. Máy không phân biệt được quạt lên với quạt xuống, chỉ biết lúc nào dây vang. Phần hợp âm nghe xem các nốt vang lên có khớp hợp âm cần bấm không.';

export default function ResultView({ r, st, title }: { r: StrumResult; st: Strum; title: string }) {
  const rv = reviewOf(r, st.div, st.meter), c = r.count;
  return (
    <>
      <section className="card stack">
        <CardHead title="Kết quả" info={INFO + (r.synced ? ` Độ trễ của máy đo được: ${r.delay} ms, đã trừ.` : ' Bạn đang đeo tai nghe nên máy tự dời cho khớp nhất, vì vậy chỉ thấy nhát lệch so với các nhát khác, không thấy cả bài cùng sớm hay cùng chậm.')} />
        <div className="stats">
          <div className="stat key"><b><CountUp to={r.percent} suffix="%" /></b><span>đúng nhịp</span></div>
          <div className="stat"><b>{c.early}</b><span>sớm</span></div>
          <div className="stat"><b>{c.late}</b><span>chậm</span></div>
          <div className="stat"><b>{c.miss}</b><span>thiếu</span></div>
          <div className="stat"><b>{r.extra.length}</b><span>thừa</span></div>
          {r.chordPercent != null && <div className="stat"><b>{r.chordPercent}%</b><span>hợp âm rõ</span></div>}
        </div>
        {r.slots.length > 0 && <div className="stack tight"><h3>Từng nhát trong điệu</h3><PatternRow st={st} stats={r.slots} /></div>}
        {r.chords.length > 0 && (
          <div className="stack tight">
            <h3>Từng hợp âm</h3>
            <ul className={css.chips}>{r.chords.map(x => <li key={x.name} data-low={x.ok < x.n * 0.6}><b>{x.name}</b> {x.ok}/{x.n}{x.ok < x.n && x.heard && <span className="muted">, nghe giống {x.heard}</span>}</li>)}</ul>
          </div>
        )}
      </section>
      <ReviewCard rv={rv} prompt={() => promptOf(r, title, rv, st.div, st.meter)} />
    </>
  );
}
