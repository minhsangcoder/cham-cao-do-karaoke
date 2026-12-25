// Bước Master: độ to cả bài, sáng tối, dán giọng với nhạc, độ rộng hai tai.
import { loadList, KEYS } from '../../lib/storage';
import css from './PhongThu.module.css';
import type { Master } from './settings.ts';
import Slider from '../../components/Slider';
import { baseOf } from './styles.ts';
import { usePlayTime, useStudio } from './useStudio.ts';

export default function MasterPanel() {
  const { st, s } = useStudio(), { on } = usePlayTime(), m = s.master, d = baseOf(s, loadList(KEYS.studio)).master, set = (p: Partial<Master>) => st.edit(x => ({ ...x, master: { ...x.master, ...p } }));
  const { squash } = st.player.meter;
  return (
    <>
      <div className={css.sliders}>
        <Slider label="Độ to" value={m.loud} def={-14} min={-20} max={-8} step={0.5} show={v => `${String(v).replace('-', '−').replace('.', ',')} LUFS`} set={loud => set({ loud })} ends={['Nhẹ', 'To']} />
        <Slider label="Tối, sáng" value={m.tilt} def={d.tilt} min={-100} set={tilt => set({ tilt })} />
        <Slider label="Dán giọng với nhạc" value={m.glue} def={d.glue} set={glue => set({ glue })} />
        <Slider label="Độ rộng" value={m.width} def={d.width} set={width => set({ width })} />
      </div>
      {on && squash > 6 && <p className="review-warn small">Đang ép đỉnh {Math.round(squash)} dB, tiếng dễ bị bí. Hạ Độ to xuống một chút.</p>}
    </>
  );
}
