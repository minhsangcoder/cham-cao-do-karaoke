// Trang Phân tích bài hát: chọn bản ca sĩ hát hoặc karaoke, chạy runAnalyze.ts rồi hiện tông, nhịp, giai điệu, hợp âm.
import { useEffect, useRef, useState } from 'react';
import { parseStart } from '../../lib/time';
import FileDrop from '../../components/FileDrop';
import StepProgress from '../../components/StepProgress';
import { runAnalyze, type AnalyzeOutput, type Kind } from './runAnalyze';
import { seekPlay, usePlayhead } from '../../lib/usePlayhead';
import SummaryCard from './SummaryCard';
import MelodyView from './MelodyView';
import ChordView from './ChordView';
import ExportCard from './ExportCard';
import LiveCard from './LiveCard';
import VoiceTypeCard from './VoiceTypeCard';
import KeyFitNote from './KeyFitNote';
import ReviewCard from '../../components/ReviewCard';
import { voicePrompt, voiceReview } from './voiceReview';
import css from './PhanTich.module.css';

const LABEL: Record<Kind, string> = { 'ca-si': 'Bài hát có lời (mp3, m4a, mp4...)', karaoke: 'Bản karaoke (mp3, m4a, mp4...)', giong: 'Bản bạn thu giọng (ghi âm điện thoại cũng được)' };

const HELP: Record<Kind, string> = {
  'ca-si': 'Bản có ca sĩ hát. AI tách bài thành 4 lớp: giọng, trống, bass, còn lại (lần đầu tải mô hình khoảng 180 MB, nên dùng Wi-Fi). Rồi chép giai điệu và bass thành nốt, xem ca sĩ hát đúng tông nhạc nền chưa, kèm tông, nhịp, hợp âm và file MIDI.',
  giong: 'Bản bạn tự thu giọng, không có nhạc (hát hay ngân "la la" đều được). Trang chép các nốt bạn hát, đoán tông, gợi ý nhịp và hợp âm đệm, kèm nhận xét và nút chép để hỏi AI xem khung giai điệu có làm thành bài được không.',
  karaoke: 'Bản nhạc nền không lời. Trang đoán tông, nhịp và hợp âm theo thời gian, gợi ý cách lấy tông để hát. Nếu bản karaoke có đàn chạy giai điệu thì trang thử chép luôn nốt.',
};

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
  const [url, setUrl] = useState('');
  const audio = useRef<HTMLAudioElement>(null), resRef = useRef<HTMLDivElement>(null);
  const time = usePlayhead(audio, url);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    if (!file) return setErr('Chọn file bài hát.');
    const a = parseStart(from), b = parseStart(to);
    if (Number.isNaN(a) || Number.isNaN(b)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 0:32.');
    if (a != null && b != null && b - a < 8) return setErr('Đoạn phân tích cần dài ít nhất 8 giây.');
    setBusy(true); setOut(null);
    try {
      const r = await runAnalyze({ file, kind, from: a, to: b, split }, (text, p) => setProg({ text, p }));
      setUrl(URL.createObjectURL(file)); setOut(r);
      setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  const seek = (t: number) => out && seekPlay(audio.current, t + out.offset);
  const local = out ? time - out.offset : 0;
  const seg = (v: Kind, label: string) => <button type="button" aria-pressed={kind === v} onClick={() => setKind(v)}>{label}</button>;
  return (
    <div className="page">
      <header className="page-head">
        <h1>Phân tích bài hát</h1>
        <p className="muted">Đưa một bài vào để biết bài ở tông gì, nhịp bao nhiêu, ca sĩ hát những nốt nào và đệm hợp âm gì. Có đàn piano để bấm thử từng nốt. Mọi thứ chạy ngay trên máy bạn, file không gửi đi đâu.</p>
      </header>
      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Loại file">{seg('ca-si', 'Bản ca sĩ hát')}{seg('karaoke', 'Karaoke')}{seg('giong', 'Giọng hát mộc')}</div>
          <p className="small muted">{HELP[kind]}</p>
          <FileDrop id="pf" label={LABEL[kind]} file={file} setFile={setFile} />
          <div className={css.range}>
            <div><label htmlFor="pfrom">Từ giây</label><input id="pfrom" type="text" inputMode="decimal" placeholder="0:00" value={from} onChange={e => setFrom(e.target.value)} /></div>
            <div><label htmlFor="pto">Đến giây</label><input id="pto" type="text" inputMode="decimal" placeholder="hết bài" value={to} onChange={e => setTo(e.target.value)} /></div>
          </div>
          {kind === 'karaoke' && <label className="check"><input type="checkbox" checked={split} onChange={e => setSplit(e.target.checked)} />Tách lớp nhạc cụ bằng AI (trống, bass, còn lại) để nghe riêng, tải về và chép đường bass. Chậm hơn.</label>}
          <p className="hint">Không bắt buộc. Chọn một đoạn (ví dụ 0:30 đến 1:30) thì chạy nhanh hơn nhiều, nhất là khi AI phải tách giọng trên máy yếu.</p>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang phân tích…' : 'Phân tích'}</button>
          {prog && busy && <StepProgress text={prog.text} p={prog.p} />}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {!out ? (
            <div className="card stack">
              <h2>Trang cho bạn biết gì</h2>
              <ul className="muted bullets">
                <li><b>Bản ca sĩ hát:</b> giai điệu từng câu (Đô Rê Mi và C D E), tầm giọng, ca sĩ hát chuẩn đàn hay lệch bao nhiêu cent.</li>
                <li><b>Karaoke:</b> tông, nhịp, vòng hợp âm, cách lấy tông trước khi hát.</li>
                <li><b>Giọng hát mộc:</b> bạn tự hát một ý tưởng, trang cho biết tông, các nốt, gợi ý hợp âm đệm và nhận xét khung giai điệu.</li>
                <li>Cả hai đều có đàn piano sáng phím theo bài để bạn bấm thử, và tải được file MIDI cùng các lớp nhạc đã tách.</li>
              </ul>
              <p className="small muted">Karaoke không có giọng nên không biết chính xác từng nốt phải hát. Hợp âm và nhịp là ước lượng, có thể sai ở bài phối phức tạp.</p>
            </div>
          ) : <SummaryCard r={out} />}
        </div>
      </div>

      {out && (
        <div className={`card ${css.player}`}>
          <label htmlFor="pa">Nghe bản gốc (giai điệu và hợp âm bên dưới chạy theo)</label>
          <audio id="pa" ref={audio} controls src={url} className={css.audio} />
        </div>
      )}
      {out?.melody && <MelodyView m={out.melody} t={local} off={out.offset} seek={seek} who={out.kind === 'giong' ? 'ban' : out.guide ? 'dan' : 'ca-si'} />}
      {out && <LiveCard r={out} t={local} />}
      {out && <ChordView chords={out.chords} progression={out.progression} t={local} off={out.offset} seek={seek} melody={out.kind === 'giong' ? out.melody : null} />}
      {out?.melody && !out.guide && <VoiceTypeCard m={out.melody} singer={out.kind === 'ca-si'} />}
      {out?.melody && out.kind !== 'giong' && <KeyFitNote m={out.melody} k={out.key} />}
      {out?.kind === 'giong' && <VoiceReview r={out} />}
      {out && file && <ExportCard r={out} base={file.name.replace(/\.[^.]+$/, '')} />}
    </div>
  );
}
