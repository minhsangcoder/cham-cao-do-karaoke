// Trang Phân tích bài hát: chọn bản ca sĩ hát hoặc karaoke, chạy runAnalyze.ts rồi hiện tông, nhịp, giai điệu, hợp âm. Bài đã phân tích thì cất trên máy để mở lại.
import { useEffect, useRef, useState } from 'react';
import { parseStart } from '../../lib/time';
import { PHAN_TICH } from '../../content/huong-dan';
import EmptyResult from '../../components/EmptyResult';
import FileDrop from '../../components/FileDrop';
import PageHead from '../../components/PageHead';
import StepProgress from '../../components/StepProgress';
import { runAnalyze, type AnalyzeOutput, type Kind } from './runAnalyze';
import { dropSong, openSong, saveSong, type SongRow } from '../../lib/songs';
import { KEYS, loadList, useStoredList } from '../../lib/storage';
import { seekPlay, usePlayhead } from '../../lib/usePlayhead';
import type { Stems } from '../../lib/separate';
import SummaryCard from './SummaryCard';
import MelodyView from './MelodyView';
import ChordView from './ChordView';
import InstrumentCard from './nhac-cu/InstrumentCard';
import ExportCard from './ExportCard';
import LiveCard from './LiveCard';
import VoiceTypeCard from './VoiceTypeCard';
import KeyFitNote from './KeyFitNote';
import SongList from './SongList';
import ReviewCard from '../../components/ReviewCard';
import { voicePrompt, voiceReview } from './voiceReview';
import css from './PhanTich.module.css';

const LABEL: Record<Kind, string> = { 'ca-si': 'Bài hát có lời', karaoke: 'Bản karaoke', giong: 'Bản bạn thu giọng' };

/** Nhận xét khung giai điệu (chế độ giọng hát mộc), tính một lần rồi đưa vào thẻ dùng chung. */
function VoiceReview({ r }: { r: AnalyzeOutput }) {
  const rv = voiceReview(r);
  return <ReviewCard rv={rv} prompt={() => voicePrompt(r, rv)} />;
}

export default function AnalyzePage() {
  const [kind, setKind] = useState<Kind>('ca-si');
  const [file, setFile] = useState<File | null>(null);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [split, setSplit] = useState(false);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ text: string; p: number } | null>(null);
  const [err, setErr] = useState('');
  const [out, setOut] = useState<AnalyzeOutput | null>(null);
  const [name, setName] = useState(''); // tên bài đang hiện
  const [url, setUrl] = useState('');   // tiếng để nghe, trống nếu máy không đủ chỗ cất
  const [songs, setSongs] = useStoredList<SongRow>(KEYS.songs);
  const audio = useRef<HTMLAudioElement>(null), resRef = useRef<HTMLDivElement>(null);
  const time = usePlayhead(audio, url);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  function show(r: AnalyzeOutput, title: string, sound?: Blob) {
    setUrl(sound ? URL.createObjectURL(sound) : ''); setName(title); setOut(r);
    setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  }
  async function reopen(x: SongRow) {
    setErr(''); setBusy(true); setProg({ text: 'Mở lại bài', p: 0 });
    const s = await openSong<Omit<AnalyzeOutput, 'stems'>>(x.id);
    setBusy(false);
    if (s) show({ ...s.data, stems: s.layers as Stems | undefined ?? null }, x.name, s.audio); else setErr('Bài này không còn trên máy. Bấm Xóa rồi phân tích lại từ file.');
  }
  function remove(x: SongRow) { void dropSong(x.id); setSongs(loadList<SongRow>(KEYS.songs).filter(s => s.id !== x.id)); }

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    if (!file) return setErr('Chọn file bài hát.');
    const a = parseStart(from), b = parseStart(to);
    if (Number.isNaN(a) || Number.isNaN(b)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 0:32.');
    if (a != null && b != null && b - a < 8) return setErr('Đoạn phân tích cần dài ít nhất 8 giây.');
    setBusy(true); setOut(null);
    try {
      const r = await runAnalyze({ file, kind, from: a, to: b, split }, (text, p) => setProg({ text, p }));
      const title = file.name.replace(/\.[^.]+$/, ''), { stems, ...data } = r;
      show(r, title, file);
      void saveSong({ name: title, kind, key: r.key.short, bpm: r.tempo.bpm, dur: r.duration }, data, file, stems && { ...stems }).then(all => { if (all) setSongs(all); });
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  const seek = (t: number) => out && seekPlay(audio.current, t + out.offset);
  const local = out ? time - out.offset : 0;
  const seg = (v: Kind, label: string) => <button type="button" aria-pressed={kind === v} onClick={() => setKind(v)}>{label}</button>;
  return (
    <div className="page">
      <PageHead title="Phân tích bài hát" guide={PHAN_TICH} />
      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Loại file">{seg('ca-si', 'Bản ca sĩ')}{seg('karaoke', 'Karaoke')}{seg('giong', 'Giọng mộc')}</div>
          <FileDrop id="pf" label={LABEL[kind]} file={file} setFile={setFile} />
          <div className="fields2">
            <div><label htmlFor="pfrom">Từ</label><input id="pfrom" type="text" inputMode="decimal" placeholder="đầu bài" value={from} onChange={e => setFrom(e.target.value)} /></div>
            <div><label htmlFor="pto">Đến</label><input id="pto" type="text" inputMode="decimal" placeholder="hết bài" value={to} onChange={e => setTo(e.target.value)} /></div>
          </div>
          {kind === 'karaoke' && <label className="check"><input type="checkbox" checked={split} onChange={e => setSplit(e.target.checked)} />Tách lớp nhạc cụ bằng AI (chậm hơn)</label>}
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang phân tích…' : 'Phân tích'}</button>
          {(kind === 'ca-si' || split) && !busy && <p className="tiny muted center">Chọn một đoạn ngắn thì nhanh hơn. Lần đầu tải AI khoảng 180 MB.</p>}
          {prog && busy && <StepProgress text={prog.text} p={prog.p} />}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {out ? <SummaryCard r={out} /> : <EmptyResult busy={busy} />}
        </div>
      </div>

      {out && url && (
        <div className={`card ${css.player}`}>
          <label htmlFor="pa">Bấm phát, các bảng bên dưới chạy theo</label>
          <audio id="pa" ref={audio} controls src={url} className={css.audio} />
        </div>
      )}
      {out && out.kind !== 'giong' && <InstrumentCard found={out.instruments} t={local} dur={out.duration} off={out.offset} seek={seek} />}
      {out?.melody && <MelodyView m={out.melody} t={local} off={out.offset} seek={seek} who={out.kind === 'giong' ? 'ban' : out.guide ? 'dan' : 'ca-si'} />}
      {out && <LiveCard r={out} t={local} />}
      {out && <ChordView chords={out.chords} progression={out.progression} tempo={out.tempo} t={local} off={out.offset} seek={seek} melody={out.kind === 'giong' ? out.melody : null} />}
      {out?.melody && !out.guide && <VoiceTypeCard m={out.melody} singer={out.kind === 'ca-si'} />}
      {out?.melody && out.kind !== 'giong' && <KeyFitNote m={out.melody} k={out.key} />}
      {out?.kind === 'giong' && <VoiceReview r={out} />}
      {out && <ExportCard r={out} base={name} />}
      <SongList songs={songs} busy={busy} onOpen={x => void reopen(x)} onRemove={remove} />
    </div>
  );
}
