// Bốn bước chỉnh: Làm sạch, Đóng tune, Mix, Master. Mỗi bước một thẻ, có công tắc bật tắt để nghe khác nhau thế nào.
import { useState } from 'react';
import CardHead from '../../components/CardHead';
import CleanPanel from './CleanPanel';
import MasterPanel from './MasterPanel';
import MixPanel from './MixPanel';
import css from './PhongThu.module.css';
import TunePanel from './TunePanel';
import { useStudio } from './useStudio.ts';

const TABS = [
  { id: 'clean', label: 'Làm sạch', Body: CleanPanel, info: 'Bỏ tiếng ù, tiếng quạt, tiếng lách cách và hạ nhỏ tiếng lấy hơi. Kéo mạnh quá thì giọng nghe bí, nên dừng ở mức vừa hết ồn.' },
  { id: 'tune', label: 'Đóng tune', Body: TunePanel, info: 'Khối màu là nốt sẽ hát, nét xám là giọng gốc, nét trắng là giọng sau khi chỉnh. Khối xanh là nốt bạn tự sửa. Kéo ngang để xem chỗ khác.' },
  { id: 'mix', label: 'Mix', Body: MixPanel, info: 'Trộn giọng với nhạc cho hòa vào nhau. Bấm vào con số cạnh thanh trượt để về mức của kiểu đang chọn.' },
  { id: 'master', label: 'Master', Body: MasterPanel, info: 'Bước cuối: đưa cả bài lên độ to như bài trên mạng mà không vỡ tiếng. TikTok và YouTube đều đưa về khoảng -14 LUFS.' },
] as const;

export default function Panels() {
  const { st, s } = useStudio(), [tab, setTab] = useState<typeof TABS[number]['id']>('clean'), { label, info, Body, id } = TABS.find(t => t.id === tab)!, on = s[id].on;
  return (
    <section className="card stack">
      <div className={`seg ${css.wide}`} role="group" aria-label="Các bước">{TABS.map(t => <button key={t.id} type="button" aria-pressed={tab === t.id} data-off={!s[t.id].on} onClick={() => setTab(t.id)}>{t.label}</button>)}</div>
      <CardHead title={label} info={info}><label className={`check ${css.toggle}`}><input type="checkbox" checked={on} aria-label={`Bật ${label}`} onChange={e => { const v = e.target.checked; st.edit(x => ({ ...x, [id]: { ...x[id], on: v } })); }} /></label></CardHead>
      <div key={id} className={`stack ${css.panel}`} data-off={!on} inert={!on}><Body /></div>
    </section>
  );
}
