// Thẻ "Tự làm từ trang trống" ở trang chọn: mở bài chưa có gì, hoặc làm beat đầu tay theo hướng dẫn từng bước.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CardHead from '../../components/CardHead';
import { IconPlay } from '../../components/Icons';
import More from '../../components/More';
import { HAND_BEAT_PATH } from '../hoc-nhac/paths';
import { blankSong } from './hand';
import { useBeat } from './store';
import { startGuide, STEPS } from './tap-lam/steps';

export default function BlankCard() {
  const { st } = useBeat(), [minor, setMinor] = useState(true), [spb, setSpb] = useState<16 | 12>(16);
  return (
    <section className="card stack">
      <CardHead title="Tự làm từ trang trống" info="Bạn tự thêm từng nhạc cụ, tự đặt từng nốt, tự xếp các đoạn, giống FL Studio hay BandLab. Chưa làm bao giờ thì bấm Hướng dẫn từng bước: web chỉ chỗ cần bấm ngay trên bảng nốt cho tới khi xong một beat." />
      <div className="row">
        <button type="button" className="btn-primary" onClick={() => startGuide(st, STEPS[0].id, true)}><IconPlay />Hướng dẫn từng bước</button>
        <button type="button" onClick={() => st.create(blankSong({ minor, spb, bpm: spb === 12 ? 64 : 90 }))}>Mở trang trống</button>
        <Link className="btn btn-outline" to={HAND_BEAT_PATH}>Xem bài giảng</Link>
      </div>
      <More label="Màu bài, loại nhịp"><div className="row">
        <div className="seg" role="group" aria-label="Màu của trang trống"><button type="button" aria-pressed={minor} onClick={() => setMinor(true)}>Thứ, buồn</button><button type="button" aria-pressed={!minor} onClick={() => setMinor(false)}>Trưởng, sáng</button></div>
        <div className="seg" role="group" aria-label="Loại nhịp"><button type="button" aria-pressed={spb === 16} onClick={() => setSpb(16)}>Nhịp 4/4</button><button type="button" aria-pressed={spb === 12} onClick={() => setSpb(12)}>Phách chia ba</button></div>
      </div></More>
    </section>
  );
}
