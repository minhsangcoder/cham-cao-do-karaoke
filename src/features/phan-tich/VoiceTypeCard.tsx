// Thẻ Loại giọng: đoán giọng gần nhất (nam cao, nam trung, nữ trầm...) từ các nốt đã hát, kèm bản đồ giọng trên piano.
import { guessFromNotes, voiceTypeLines } from '../../lib/voiceType';
import CardHead from '../../components/CardHead';
import VoiceMap from '../../components/VoiceMap';
import type { Melody } from './melody';

export default function VoiceTypeCard({ m, singer }: { m: Melody; singer: boolean }) {
  const g = guessFromNotes(m.notes);
  if (!g) return null;
  const you = singer ? 'Ca sĩ' : 'Bạn';
  return (
    <div className="card stack">
      <div>
        <CardHead title="Loại giọng" info="Đây là ước lượng từ các nốt có trong bản thu. Loại giọng còn tùy màu giọng và chỗ chuyển giọng, nên giáo viên thanh nhạc nghe trực tiếp sẽ chắc hơn." />
        <p className={g.sure ? 'review-verdict' : 'review-verdict warn'}>
          Gần nhất với giọng <b>{g.best.name} ({g.best.en})</b>{g.sure ? '' : ' (chưa chắc)'}.
        </p>
        {g.other && <p className="small muted">Giọng nam và nữ chồng lên nhau một khoảng: nếu {singer ? 'ca sĩ' : 'bạn'} là {g.other.gender === 'nu' ? 'nữ' : 'nam'} thì gần với {g.other.name} ({g.other.en}).</p>}
      </div>
      <ul className="bullets">{voiceTypeLines(g, you).map(s => <li key={s}>{s}</li>)}</ul>
      <VoiceMap user={{ low: g.low, high: g.high, label: singer ? 'Ca sĩ' : 'Bạn' }} initial={g.best.id} />
    </div>
  );
}
