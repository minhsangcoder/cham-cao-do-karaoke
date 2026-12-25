// Mục Phòng thu: chọn giọng và nhạc nền, bấm một kiểu, chỉnh thêm nếu muốn, rồi tải về. Mọi thứ chạy trên máy người dùng.
// Bộ não ở studio.ts, phần tính nặng ở worker.ts và dsp/, bàn mix chạy trực tiếp ở worklet.ts.
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import StepProgress from '../../components/StepProgress';
import { PHONG_THU } from '../../content/huong-dan';
import { useAllTakes } from '../../lib/takes';
import ExportCard from './ExportCard';
import Panels from './Panels';
import PlayerCard from './PlayerCard';
import { takeFile } from './sound.ts';
import SourceCard from './SourceCard';
import StylePicker from './StylePicker';
import { SyncNotice } from './SyncRow';
import { useStudio } from './useStudio.ts';

export default function PhongThuPage() {
  const { st, voice, work, err } = useStudio(), [q, setQ] = useSearchParams(), takes = useAllTakes(), want = q.get('ban'), opened = useRef('');
  useEffect(() => () => st.player.pause(), [st]);
  useEffect(() => { // mở từ nút Chỉnh giọng ở danh sách bản ghi: /phong-thu?ban=<mã bản ghi>
    const t = takes.find(x => x.id === want); if (!t || opened.current === t.id) return;
    opened.current = t.id; setQ({}, { replace: true }); void st.loadVoice(takeFile(t), t.beat);
  }, [want, takes, st, setQ]);
  return (
    <div className="page">
      <PageHead title="Phòng thu" guide={PHONG_THU} />
      <SourceCard />
      {!voice && work && <div className="card"><StepProgress text={work.text} p={work.p} /></div>}
      {!voice && err && <p className="error" role="alert">{err}</p>}
      {voice && <><PlayerCard /><SyncNotice /><StylePicker /><Panels /><ExportCard /></>}
    </div>
  );
}
