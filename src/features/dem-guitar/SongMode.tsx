// Chế độ Đệm theo bài: đưa file nhạc vào để lấy hợp âm, hoặc mở lại bài đã nghe.
import { useState } from 'react';
import EmptyResult from '../../components/EmptyResult';
import FileDrop from '../../components/FileDrop';
import { IconTrash } from '../../components/Icons';
import StepProgress from '../../components/StepProgress';
import { chartOf, barsOf, suggest, usage } from './chart';
import { strumOf } from '../../content/dem-guitar/dieu';
import type { Prefs } from './prefs';
import { listen } from './listen';
import { addSong, dropSong, useSongs, type Song } from './saved';
import { capoPicks } from './shapes';
import SongView from './SongView';
import css from './DemGuitar.module.css';

function Row({ s, open }: { s: Song; open: () => void }) {
  const [sure, setSure] = useState(false);
  return (
    <li>
      <button type="button" className={css.song} onClick={open}><b>{s.name}</b><span className="small muted">{s.chart.key} · {strumOf(s.strum).name} · {s.chart.bpm} BPM</span></button>
      <button type="button" className={`btn-outline ${sure ? 'danger' : ''}`} aria-label={sure ? 'Bấm lần nữa để xóa hẳn' : `Xóa ${s.name}`} onClick={() => { if (sure) dropSong(s.id); else { setSure(true); setTimeout(() => setSure(false), 3000); } }}><IconTrash />{sure && 'Xóa hẳn?'}</button>
    </li>
  );
}

export default function SongMode({ p, set }: { p: Prefs; set: (x: Partial<Prefs>) => void }) {
  const songs = useSongs(), [id, setId] = useState(''), [file, setFile] = useState<File | null>(null), [prog, setProg] = useState<{ text: string; p: number } | null>(null), [err, setErr] = useState('');
  const song = songs.find(s => s.id === id);
  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr(''); if (!file) return setErr('Chọn file bài hát.');
    setProg({ text: 'Đọc âm thanh', p: 0 });
    try {
      const { heard, x } = await listen(file, (text, v) => setProg({ text, p: v })), chart = chartOf(heard), key = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const kept = await addSong({ id: key, name: file.name.replace(/\.[^.]+$/, ''), t: Date.now(), chart, strum: suggest(chart), capo: capoPicks(usage(barsOf(chart)))[0].capo, best: {} }, file, x);
      if (!kept) setErr('Máy không cho cất bài, đóng trang là phải đưa file vào lại.');
      setFile(null); setId(key);
    } catch (er) { setErr((er as Error).message); }
    finally { setProg(null); }
  }
  if (song) return <><SongView key={song.id} s={song} p={p} set={set} onBack={() => setId('')} />{err && <p className="error">{err}</p>}</>;
  return (
    <div className="grid2">
      <form className="card stack" onSubmit={run}>
        <FileDrop id="g-file" label="Bài muốn đệm" file={file} setFile={setFile} />
        <button className="btn-primary" type="submit" disabled={!!prog}>{prog ? 'Đang nghe…' : 'Tìm hợp âm'}</button>
        {prog && <StepProgress text={prog.text} p={prog.p} />}
        {err && <p className="error">{err}</p>}
      </form>
      {songs.length && !prog ? <section className="card stack"><h2>Bài đã có</h2><ul className={css.songs}>{songs.map(s => <Row key={s.id} s={s} open={() => { setErr(''); setId(s.id); }} />)}</ul></section> : <EmptyResult busy={!!prog} text="Hợp âm hiện ở đây" />}
    </div>
  );
}
