// Mục Phối nhạc: tạo beat từ nhiều nhạc cụ. Chọn beat mẫu hoặc dựng mới, sửa hợp âm và nốt, rồi tải về hay đưa sang Phòng thu để hát.
// Bộ não ở store.ts, dựng nốt ở arrange.ts, tiếng ở sounds.ts + synth.ts, phát ở player.ts + mixer.ts, xuất ở render.ts + stem.ts.
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import { styleOf } from '../../content/phoi-nhac/the-loai';
import { PHOI_NHAC } from '../../content/huong-dan';
import ExportCard from './ExportCard';
import VoiceCard from './giong-hat/VoiceCard';
import ModeSwitch from './ModeSwitch';
import PartCard from './PartCard';
import css from './PhoiNhac.module.css';
import StartView from './StartView';
import { useBeat } from './store';
import TrackList from './TrackList';
import Transport from './Transport';

export default function PhoiNhacPage() {
  const { st, song } = useBeat(), [q, setQ] = useSearchParams(), want = q.get('mau'), sung = q.get('giong');
  useEffect(() => () => st.stop(), [st]);
  useEffect(() => { if (want) { st.openSample(want); setQ({}, { replace: true }); } }, [want, st, setQ]); // mở từ bài học: /phoi-nhac?mau=<mã beat mẫu>
  useEffect(() => { if (sung) st.close(); }, [sung, st]); // mở từ một bản ghi: /phoi-nhac?giong=<mã bản ghi>, thẻ Hát rồi tự phối beat lo phần còn lại
  return (
    <div className="page">
      <PageHead title="Phối nhạc" guide={PHOI_NHAC} meta={song ? <span className={css.meta}>{song.name} · {styleOf(song.style).name}<button type="button" className="btn-outline" onClick={() => st.close()}>Beat khác</button></span> : undefined} />
      <ModeSwitch />
      {song ? <><Transport /><VoiceCard /><PartCard /><TrackList /><ExportCard /></> : <StartView />}
    </div>
  );
}
