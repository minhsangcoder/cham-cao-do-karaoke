// Trang Đệm guitar: hai chế độ Luyện điệu và Đệm theo bài (?che-do=bai).
import { useSearchParams } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import { DEM_GUITAR } from '../../content/huong-dan';
import { KEYS, useStored } from '../../lib/storage';
import { PREFS, type Prefs } from './prefs';
import DrillMode from './DrillMode';
import SongMode from './SongMode';

export default function GuitarPage() {
  const [q, setQ] = useSearchParams(), song = q.get('che-do') === 'bai', [p, setP] = useStored<Prefs>(KEYS.strumPrefs, PREFS);
  const set = (x: Partial<Prefs>) => setP(v => ({ ...v, ...x }));
  return (
    <div className="page">
      <PageHead title="Đệm guitar" guide={DEM_GUITAR} />
      <div className="seg" role="group" aria-label="Chế độ">
        <button type="button" aria-pressed={!song} onClick={() => setQ({}, { replace: true })}>Luyện điệu</button>
        <button type="button" aria-pressed={song} onClick={() => setQ({ 'che-do': 'bai' }, { replace: true })}>Đệm theo bài</button>
      </div>
      {song ? <SongMode p={p} set={set} /> : <DrillMode p={p} set={set} />}
    </div>
  );
}
