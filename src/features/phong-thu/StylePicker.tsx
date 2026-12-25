// Hàng nút chọn kiểu: bấm một cái là xong phần đóng tune, mix và master. Có thể lưu kiểu riêng của mình.
import { useState } from 'react';
import CardHead from '../../components/CardHead';
import { IconClose } from '../../components/Icons';
import { burst } from '../../lib/fx';
import { KEYS, useStoredList } from '../../lib/storage';
import css from './PhongThu.module.css';
import { baseOf, isEdited, STYLES, toOwn, type OwnStyle } from './styles.ts';
import { useStudio } from './useStudio.ts';

export default function StylePicker() {
  const { st, s } = useStudio(), [own, setOwn] = useStoredList<OwnStyle>(KEYS.studio), [name, setName] = useState<string | null>(null);
  const edited = isEdited(s, baseOf(s, own));
  const pick = (id: string) => st.edit(x => ({ ...baseOf({ ...x, style: id }, own), style: id }));
  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const label = name?.trim(); if (!label) return;
    const o = toOwn(s, label.slice(0, 24)); setOwn([...own, o]); st.edit(x => ({ ...x, style: o.id })); setName(null); burst(e.currentTarget);
  }
  return (
    <section className="card stack">
      <CardHead title="Kiểu" info="Bấm một kiểu để nghe ngay, bấm lại để bỏ phần đã sửa. Mỗi kiểu chỉnh sẵn đóng tune, mix và master; phần làm sạch và âm lượng thì giữ nguyên theo bài của bạn.">
        {edited && name == null && <button type="button" className={`btn-outline ${css.small}`} onClick={() => setName('')}>Lưu thành kiểu riêng</button>}
      </CardHead>
      <div className={css.styles} role="group" aria-label="Kiểu">
        {[...STYLES, ...own].map(y => <button key={y.id} type="button" aria-pressed={s.style === y.id} onClick={() => pick(y.id)}>{y.label}{s.style === y.id && edited && <i aria-label="đã sửa" />}</button>)}
        {own.some(o => o.id === s.style) && <button type="button" className={css.x} aria-label="Xóa kiểu riêng này" onClick={() => { setOwn(own.filter(o => o.id !== s.style)); st.edit(x => ({ ...x, style: '' })); }}><IconClose /></button>}
      </div>
      {name != null && <form className="row" onSubmit={save}><input type="text" className={css.name} autoFocus maxLength={24} placeholder="Tên kiểu" aria-label="Tên kiểu" value={name} onChange={e => setName(e.target.value)} /><button className="btn-primary" disabled={!name.trim()}>Lưu</button><button type="button" onClick={() => setName(null)}>Thôi</button></form>}
    </section>
  );
}
