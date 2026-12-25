// Khối "Chỉnh tiếng" của một nhạc cụ: trái phải, vang, nhại, tối sáng, nhún theo trống cái, và nút bỏ nhạc cụ khỏi bài.
import More from '../../components/More';
import Slider from '../../components/Slider';
import css from './PhoiNhac.module.css';
import { dropTrack, editTrack, type Song, type Track } from './song';
import { useBeat } from './store';

export default function ToneSliders({ song, t }: { song: Song; t: Track }) {
  const { st } = useBeat();
  const bar = (label: string, k: 'pan' | 'rev' | 'echo' | 'tone' | 'duck', min = 0, show?: (v: number) => string) => <Slider label={label} value={t[k]} min={min} set={v => st.edit(s => editTrack(s, t.id, { [k]: v }), k + t.id)} show={show} />;
  return (
    <More label="Chỉnh tiếng">
      <div className={css.sliders}>
        {bar('Trái, phải', 'pan', -100, v => (v === 0 ? 'Giữa' : v < 0 ? `Trái ${-v}` : `Phải ${v}`))}{bar('Vang', 'rev')}{bar('Nhại', 'echo')}{bar('Tối, sáng', 'tone')}{t.kind !== 'drum' && bar('Nhún theo trống cái', 'duck')}
      </div>
      <div><button type="button" className="btn-outline danger" disabled={!song.hand && song.tracks.length < 2} onClick={() => { st.set({ open: null }); st.edit(s => dropTrack(s, t.id)); }}>Bỏ nhạc cụ này khỏi bài</button></div>
    </More>
  );
}
