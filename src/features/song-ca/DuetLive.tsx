// Hai bảng xem nốt khi song ca: bảng trên là nốt ca sĩ ở giây đang phát, bảng dưới là nốt micro đang nghe; chế độ so trực tiếp có thêm dòng trùng hay lệch.
import LiveNotes from '../../components/LiveNotes';
import type { Key } from '../../lib/key';
import type { LiveMatch } from './match';
import css from './SongCa.module.css';

export type Mode = 'live' | 'after';
interface Props {
  mode: Mode;
  singer: number | null; you: number | null;
  singerKey: Key | null; userKey: Key | null;
  match: LiveMatch | null; both: number; name: number; oct: number;
  singing: boolean;
}

function verdict(m: LiveMatch | null, you: number | null, singer: number | null) {
  if (m == null) return { cls: '', text: you == null ? (singer == null ? 'Đang chờ câu hát…' : 'Hát theo đi!') : 'Ca sĩ đang nghỉ' };
  if (m.oct) return { cls: css.ok, text: 'Trùng nốt với ca sĩ' };
  if (m.name) return { cls: css.ok, text: `Trùng tên nốt, ${m.diff < 0 ? 'thấp' : 'cao'} hơn ${Math.abs(Math.round(m.diff / 12))} quãng tám` };
  const d = ((m.diff % 12) + 18) % 12 - 6; // quy về -6..5 nửa cung
  return { cls: css.bad, text: `${d < 0 ? 'Thấp' : 'Cao'} hơn ca sĩ ${Math.abs(d)} nửa cung` };
}

export default function DuetLive(p: Props) {
  const pct = (x: number) => (p.both ? Math.round(100 * x / p.both) + '%' : '–');
  const v = verdict(p.match, p.you, p.singer);
  return (
    <>
      {p.mode === 'live' && (
        <div className="card stack" aria-live="polite">
          <p className={`${css.verdict} ${v.cls}`}>{p.singing ? v.text : 'Bấm Bắt đầu hát để so trực tiếp.'}</p>
          <div className="stats">
            <div className="stat key"><b>{pct(p.name)}</b><span>trùng tên nốt (bỏ qua quãng tám)</span></div>
            <div className="stat"><b>{pct(p.oct)}</b><span>trùng cả quãng tám</span></div>
          </div>
          <p className="tiny muted">Tính trên những lúc cả hai cùng hát. Trang cho phép bạn chậm hơn ca sĩ tới 0,35 giây (độ trễ tai nghe và phản xạ).</p>
        </div>
      )}
      <section className="card stack">
        <h2>Bản ca sĩ</h2>
        <LiveNotes alt voices={[{ label: 'Ca sĩ', midi: p.singer }]} keyName={p.singerKey?.name ?? null} tonic={p.singerKey?.tonic ?? null}
          hint="Nốt lấy từ giọng ca sĩ đã đo trước, chạy theo đúng giây đang phát." />
      </section>
      <section className="card stack">
        <h2>Micro của bạn</h2>
        <LiveNotes voices={p.mode === 'live' ? [{ label: 'Bạn', midi: p.you }, { label: 'Ca sĩ', midi: p.singer }] : [{ label: 'Bạn', midi: p.you }]}
          keyName={p.userKey?.name ?? null} tonic={p.userKey?.tonic ?? null}
          hint={p.mode === 'live' ? 'Hai phím trùng nhau là bạn đang hát đúng nốt ca sĩ.' : 'Tông của bạn đoán dần sau vài giây hát.'} />
      </section>
    </>
  );
}
