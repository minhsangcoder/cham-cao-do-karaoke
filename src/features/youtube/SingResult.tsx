// Kết quả một lượt hát với YouTube: vài con số về riêng giọng bạn, và hai lối chấm kỹ khi người dùng có file nhạc.
import { Link } from 'react-router-dom';
import CardHead from '../../components/CardHead';
import CountUp from '../../components/CountUp';
import { IconDuet, IconWave } from '../../components/Icons';
import { noteName } from '../../lib/audio';
import { useTakes } from '../../lib/takes';
import { fmt } from '../../lib/time';
import { FROM, type SingResult as Res } from './useSing';

const INFO = 'Các số này chỉ xét riêng giọng bạn, không so với nhạc, vì web không đọc tiếng của video YouTube. Muốn biết có lệch nhạc không thì chấm kỹ bằng file nhạc của bạn.';

export default function SingResult({ res }: { res: Res }) {
  const take = useTakes(FROM).find(t => t.t >= res.since), { sum } = res; // bản ghi của đúng lượt này, hiện sau khi cất xong
  return (
    <section className="card stack">
      <CardHead title="Giọng bạn vừa hát" info={INFO} />
      {sum ? (
        <div className="stats">
          <div className="stat key"><b>{sum.steady == null ? '–' : <CountUp to={sum.steady} suffix="%" />}</b><span>nốt dài giữ vững</span></div>
          <div className="stat"><b>{sum.off} cent</b><span>lệch so với phím đàn</span></div>
          <div className="stat"><b>{noteName(sum.low)}–{noteName(sum.high)}</b><span>quãng đã hát</span></div>
          <div className="stat"><b>{sum.key?.short ?? '–'}</b><span>{sum.key ? `tông ước lượng, ${sum.key.name.replace(/ \(.*/, '')}` : 'chưa đoán được tông'}</span></div>
        </div>
      ) : <p className="muted">Chưa nghe rõ giọng nên chưa có nhận xét. Bản ghi vẫn được giữ.</p>}
      {take && (
        <div className="row">
          <Link className="btn btn-outline" to={`/cham-bai?ban=${take.id}&vao=${fmt(res.entry)}`}><IconWave />Chấm kỹ với file karaoke</Link>
          <Link className="btn btn-outline" to={`/ca-si?ban=${take.id}`}><IconDuet />So với file ca sĩ</Link>
        </div>
      )}
    </section>
  );
}
