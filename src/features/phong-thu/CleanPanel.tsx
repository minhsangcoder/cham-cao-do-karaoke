// Bước Làm sạch: giảm ồn, bỏ tiếng lách cách, hạ tiếng thở, và lọc bằng AI khi bản thu lẫn nhạc hay tiếng người khác.
import More from '../../components/More';
import css from './PhongThu.module.css';
import { DEFAULTS, type Clean } from './settings.ts';
import Slider from '../../components/Slider';
import { useStudio } from './useStudio.ts';

export default function CleanPanel() {
  const { st, s, voice, out, work } = useStudio(), c = s.clean, set = (p: Partial<Clean>) => st.edit(x => ({ ...x, clean: { ...x.clean, ...p } }));
  return (
    <>
      <div className={css.sliders}>
        <Slider label="Giảm ồn" value={c.noise} set={noise => set({ noise })} />
        <Slider label="Tiếng lặt vặt" value={c.click} def={DEFAULTS.clean.click} set={click => set({ click })} />
        <Slider label="Tiếng thở" value={c.breath} def={DEFAULTS.clean.breath} set={breath => set({ breath })} />
      </div>
      {voice && <p className="small muted">Giọng to hơn tiếng ồn nền {Math.round(voice.info.snr)} dB{out && out.clicks > 0 ? `, đã bỏ ${out.clicks} tiếng lách cách` : ''}.</p>}
      {voice && voice.info.clip > 0.05 && <p className="review-warn small">Bản thu có chỗ to quá nên bị vỡ, web không cứu lại được. Lần sau hãy để micro xa miệng hơn.</p>}
      {!voice?.ai && <More label="Lẫn nhạc hoặc tiếng người khác?"><div className="row"><button type="button" className="btn-outline" disabled={!!work} onClick={() => void st.isolateVoice()}>Chỉ giữ giọng bằng AI</button><span className="small muted">Tải 180 MB lần đầu, xử lý vài phút</span></div></More>}
    </>
  );
}
