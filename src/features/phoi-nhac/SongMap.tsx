// Thẻ "Sắp xếp bài": bảng nhìn cả bài, mỗi hàng một nhạc cụ, mỗi cột một đoạn. Bấm ô để cho nhạc cụ vào hay ra khỏi đoạn.
import { Fragment, type CSSProperties } from 'react';
import CardHead from '../../components/CardHead';
import { notesOf } from './arrange';
import { isLoop, trackName } from './file-rieng/clip';
import { addPart } from './hand';
import css from './SongMap.module.css';
import { editLane, PART_NAME, repeatPart, songParts } from './song';
import { useBeat } from './store';

export default function SongMap() {
  const { st, song, at } = useBeat(); if (!song?.tracks.length) return null; const parts = songParts(song);
  const add = (f: typeof addPart) => { st.edit(s => f(s, at)); st.pick(at + 1); };
  return (
    <section className="card stack" id="pn-sap-xep">
      <CardHead title="Sắp xếp bài" info="Đọc từ trái sang phải là cả bài. Ô cam: nhạc cụ có chơi trong đoạn đó. Ô viền đứt: đang bật nhưng chưa có nốt. Bấm tên đoạn để mở đoạn đó ra sửa. Chép thành đoạn mới: bản sao riêng, sửa không ảnh hưởng đoạn cũ. Đoạn lặp dùng chung một bản nên bấm một ô là các lần lặp đổi theo.">
        <button type="button" className="btn-outline" onClick={() => add((s, i) => repeatPart(s, i, true))}>Chép thành đoạn mới</button>
        <button type="button" className="btn-outline" onClick={() => add(addPart)}>Thêm đoạn trống</button>
      </CardHead>
      <div className={css.box}><div className={css.map} style={{ '--n': parts.length } as CSSProperties}>
        <span />
        {parts.map((p, i) => <button key={i} type="button" className={css.part} aria-pressed={i === at} onClick={() => st.pick(i)}><b>{PART_NAME[p.kind]}</b><small>{p.bars} ô</small></button>)}
        {song.tracks.map(t => { const name = trackName(t); return (
          <Fragment key={t.id}>
            <span className={css.name}>{name}</span>
            {parts.map((p, i) => { const on = !!p.tr[t.id]?.on; return <button key={i} type="button" className={css.cell} aria-pressed={on} data-empty={on && !isLoop(t) && !notesOf(song, p, t).length} aria-label={`${name} trong đoạn ${i + 1}, ${PART_NAME[p.kind]}`} onClick={() => st.edit(s => editLane(s, p.id, t.id, { on: !on }))} />; })}
          </Fragment>
        ); })}
      </div></div>
    </section>
  );
}
