// Mục Phối nhạc: tạo beat từ nhiều nhạc cụ. Chọn beat mẫu hoặc dựng mới, sửa hợp âm và nốt, rồi tải về hay đưa sang Phòng thu để hát.
// Bộ não ở store.ts, dựng nốt ở arrange.ts, tiếng ở sounds.ts + synth.ts, phát ở player.ts + mixer.ts, xuất ở render.ts + stem.ts.
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import { PHOI_NHAC } from '../../content/huong-dan';
import ExportCard from './ExportCard';
import VoiceCard from './giong-hat/VoiceCard';
import HealthCard from './kiem-tra/HealthCard';
import ModeSwitch from './ModeSwitch';
import { styleName } from './names';
import PartCard from './PartCard';
import css from './PhoiNhac.module.css';
import SongMap from './SongMap';
import StartView from './StartView';
import { useBeat } from './store';
import GuideCard from './tap-lam/GuideCard';
import { startGuide } from './tap-lam/steps';
import { recipeSong } from './tap-lam/recipe';
import TrackList from './TrackList';
import Transport from './Transport';

export default function PhoiNhacPage() {
  const { st, song } = useBeat(), [q, setQ] = useSearchParams(), want = q.get('mau'), sung = q.get('giong'), step = q.get('buoc'), ready = q.get('cong-thuc');
  useEffect(() => () => st.stop(), [st]);
  useEffect(() => { if (want) { st.openSample(want); setQ({}, { replace: true }); } }, [want, st, setQ]); // mở từ bài học: /phoi-nhac?mau=<mã beat mẫu>
  useEffect(() => { if (step) { startGuide(st, step); setQ({}, { replace: true }); } }, [step, st, setQ]); // mở từ bài giảng: /phoi-nhac?buoc=<mã bước>
  useEffect(() => { const s = ready && recipeSong(ready); if (s) st.open(s); if (ready) setQ({}, { replace: true }); }, [ready, st, setQ]); // mở từ bài giảng: /phoi-nhac?cong-thuc=<mã công thức>
  useEffect(() => { if (sung) st.close(); }, [sung, st]); // mở từ một bản ghi: /phoi-nhac?giong=<mã bản ghi>, thẻ Hát rồi tự phối beat lo phần còn lại
  return (
    <div className="page">
      <PageHead title="Phối nhạc" guide={PHOI_NHAC} meta={song ? <span className={css.meta}>{song.name} · {styleName(song)}<button type="button" className="btn-outline" onClick={() => st.close()}>Beat khác</button></span> : undefined} />
      <ModeSwitch />
      {song ? <><Transport /><VoiceCard /><PartCard /><TrackList /><SongMap /><HealthCard /><ExportCard /><GuideCard /></> : <StartView />}
    </div>
  );
}
