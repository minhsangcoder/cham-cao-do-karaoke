// Danh sách nhạc cụ của đoạn đang chọn: bật tắt, tắt tiếng, nghe riêng, to nhỏ, hình nốt. Bấm vào thì mở bảng sửa ngay bên dưới.
import { useRef, useState } from 'react';
import CardHead from '../../components/CardHead';
import { IconChevron } from '../../components/Icons';
import { KIND_NAME } from '../../content/phoi-nhac/nhac-cu';
import { notesOf } from './arrange';
import { drawMini } from './draw';
import AddClip from './file-rieng/AddClip';
import { loopOf } from './file-rieng/bank';
import { clipBars, isLoop, pieces, trackName } from './file-rieng/clip';
import ClipPanel from './file-rieng/ClipPanel';
import { drawLoop } from './file-rieng/drawClip';
import { addTrack } from './hand';
import css from './PhoiNhac.module.css';
import { editLane, editTrack, newId, PART_NAME, type Kind, type Part, type Song, type Track } from './song';
import { useBeat, useLiveCanvas } from './store';
import TrackPanel from './TrackPanel';

function Mini({ song, part, t }: { song: Song; part: Part; t: Track }) {
  const { st, at } = useBeat(), cv = useRef<HTMLCanvasElement>(null);
  useLiveCanvas(cv, c => { const p = st.player.place(), head = st.player.playing && p.at === at ? p.step : -1; if (isLoop(t)) drawLoop(c, song, part, pieces(song, t, 'doan', at), loopOf(song, t), head); else drawMini(c, song, part, t, notesOf(song, part, t), head); });
  return <canvas ref={cv} aria-hidden="true" />;
}

function Row({ song, part, t }: { song: Song; part: Part; t: Track }) {
  const { st, open } = useBeat(), lane = part.tr[t.id], on = !!lane?.on, name = trackName(t), isOpen = open === t.id;
  return (
    <li className={css.track} data-on={on} data-open={isOpen}>
      <div className={css.trackRow}>
        <label className="check"><input type="checkbox" checked={on} aria-label={`${name} chơi trong đoạn này`} onChange={e => st.edit(s => editLane(s, part.id, t.id, { on: e.target.checked }))} /></label>
        <button type="button" className={css.trackName} aria-expanded={isOpen} onClick={() => st.set({ open: isOpen ? null : t.id })}><b>{name}</b><small>{t.clip ? 'File của bạn' : KIND_NAME[t.kind]}{isLoop(t) ? ` · ${clipBars(t.clip!, song.bpm)} ô` : lane?.notes ? (lane.notes.length ? ' · sửa tay' : ' · chưa có nốt') : ''}</small></button>
        <button type="button" className={css.mini} tabIndex={-1} aria-hidden="true" onClick={() => st.set({ open: isOpen ? null : t.id })}><Mini song={song} part={part} t={t} /></button>
        <div className={css.ms}><button type="button" aria-pressed={!!t.mute} aria-label={`Tắt tiếng ${name}`} title="Tắt tiếng" onClick={() => st.edit(s => editTrack(s, t.id, { mute: !t.mute }))}>M</button><button type="button" aria-pressed={!!t.solo} aria-label={`Chỉ nghe ${name}`} title="Chỉ nghe nhạc cụ này" onClick={() => st.edit(s => editTrack(s, t.id, { solo: !t.solo }))}>S</button></div>
        <input type="range" min={0} max={100} value={t.vol} aria-label={`To nhỏ ${name}`} className={css.vol} onChange={e => st.edit(s => editTrack(s, t.id, { vol: +e.target.value }), 'vol' + t.id)} />
        <button type="button" className={css.icon} aria-label={isOpen ? `Đóng ${name}` : `Sửa ${name}`} onClick={() => st.set({ open: isOpen ? null : t.id })}><span className={isOpen ? css.up : ''}><IconChevron /></span></button>
      </div>
      {isOpen && (t.clip ? <ClipPanel key={t.id + part.id} song={song} part={part} t={t} /> : <TrackPanel key={t.id + part.id} song={song} part={part} t={t} />)}
    </li>
  );
}

export default function TrackList() {
  const { st, song } = useBeat(), [adding, setAdding] = useState(false), [file, setFile] = useState(false), [own, setOwn] = useState<boolean | null>(null), part = st.part; if (!song || !part) return null;
  function add(kind: Kind) {
    const id = newId(); st.edit(s => addTrack(s, part!.id, kind, mine, id)); st.set({ open: id }); setAdding(false);
  }
  const mine = own ?? !!song.hand, choose = adding || !song.tracks.length;
  return (
    <section className="card stack" id="pn-nhac-cu">
      <CardHead title="Nhạc cụ" info={`Công tắc bên trái: nhạc cụ có chơi trong đoạn ${PART_NAME[part.kind]} này không. M là tắt tiếng ở mọi đoạn, S là chỉ nghe riêng nhạc cụ đó. Thanh trượt là to nhỏ. Bấm tên để đổi nhạc cụ, đổi kiểu chơi và sửa từng nốt.`}>
        {song.tracks.length > 0 && <button type="button" className="btn-outline" aria-expanded={adding} onClick={() => setAdding(!adding)}>Thêm nhạc cụ</button>}
      </CardHead>
      {choose && <div className={css.adding}>
        <div className={css.chips} role="group" aria-label="Loại nhạc cụ muốn thêm">{(Object.keys(KIND_NAME) as Kind[]).map(k => <button key={k} type="button" onClick={() => add(k)}>+ {KIND_NAME[k]}</button>)}<button type="button" aria-pressed={file} onClick={() => setFile(!file)}>+ File của bạn</button></div>
        <div className="seg" role="group" aria-label="Nốt của nhạc cụ mới" hidden={file}><button type="button" aria-pressed={mine} onClick={() => setOwn(true)}>Tự đặt nốt</button><button type="button" aria-pressed={!mine} onClick={() => setOwn(false)}>Có sẵn mẫu</button></div>
        {file && <div className={css.addFile}><AddClip onDone={() => { setFile(false); setAdding(false); }} /></div>}
      </div>}
      <ul className={css.tracks}>{song.tracks.map(t => <Row key={t.id} song={song} part={part} t={t} />)}</ul>
    </section>
  );
}
