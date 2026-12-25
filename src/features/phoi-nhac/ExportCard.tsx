// Đặt tên, chỉnh chung, tải về và đưa beat sang Phòng thu để hát lên.
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CardHead from '../../components/CardHead';
import { IconDownload, IconMic, IconMixer } from '../../components/Icons';
import More from '../../components/More';
import Slider from '../../components/Slider';
import StepProgress from '../../components/StepProgress';
import { wavFile } from '../../lib/audioFile';
import { burst } from '../../lib/fx';
import { studio } from '../phong-thu/useStudio';
import css from './PhoiNhac.module.css';
import { voiceFor } from './giong-hat/singer.ts';
import { exportSong, finish, RATE, renderSong, type Kind } from './render';
import { useBeat } from './store';

const size = (n: number) => (n > 1e5 ? `${(n / 1e6).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);
interface Made { name: string; url: string; size: number; audio: boolean }

export default function ExportCard() {
  const { st, song } = useBeat(), go = useNavigate(), [step, setStep] = useState<{ text: string; p: number } | null>(null), [err, setErr] = useState(''), [made, setMade] = useState<Made[]>([]), all = useRef<Made[]>([]), list = useRef<HTMLUListElement>(null);
  useEffect(() => () => all.current.forEach(m => URL.revokeObjectURL(m.url)), []);
  useEffect(() => { if (!made.length) return; const row = list.current?.firstElementChild; row?.querySelector<HTMLAnchorElement>('a[download]')?.click(); burst(row ?? null); }, [made]);
  if (!song) return null;
  const run = async (f: (step: (text: string, p?: number) => void) => Promise<void>) => { st.stop(); setErr(''); setStep({ text: 'Đang chuẩn bị', p: 0 }); try { await f((text, p = 0) => setStep({ text, p })); } catch (e) { setErr((e as Error).message || String(e)); } setStep(null); };
  const save = (kind: Kind) => run(async s => { const { name, blob } = await exportSong(song, kind, song.name, s); all.current = [{ name, url: URL.createObjectURL(blob), size: blob.size, audio: kind === 'm4a' || kind === 'wav' }, ...all.current]; setMade(all.current); });
  const sing = () => run(async s => { const chs = finish(await renderSong(song, null, p => s('Đang ghép các nhạc cụ', p))); void studio().loadBeat(new File([wavFile(chs, RATE)], song.name + '.wav', { type: 'audio/wav' })); go('/phong-thu'); });
  /** Đưa cả giọng đã khớp lẫn beat sang Phòng thu. */
  const mix = () => run(async s => {
    const v = await voiceFor(song); if (!v) throw new Error('Bản hát không còn trên máy này. Bấm Hát lên beat này để thu lại.'); const chs = finish(await renderSong(song, null, p => s('Đang ghép các nhạc cụ', p)));
    let a = v.voice.findIndex(x => x !== 0), b = v.voice.findLastIndex(x => x !== 0); a = Math.max(0, a); b = Math.max(a + RATE, b); const at = a / RATE, d = studio();
    void d.loadBeat(new File([wavFile(chs, RATE)], song.name + '.wav', { type: 'audio/wav' })); void d.putRecording(v.voice.slice(a, b), RATE, at, 'Giọng của ' + song.name).then(() => d.moveTo(at)); go('/phong-thu');
  });
  return (
    <section className="card stack" id="pn-xuat">
      <CardHead title="Xong rồi" info="Hát lên beat này: đưa thẳng beat sang Phòng thu để thu giọng, đóng tune và mix. M4A nhẹ, đăng đâu cũng được. WAV giữ nguyên chất lượng. MIDI là bản nốt, mở được trong FL Studio, GarageBand. Từng nhạc cụ là một file ZIP, mỗi nhạc cụ một WAV để mix ở phần mềm khác." />
      <div className={css.create}>
        <div><label htmlFor="pn-ten">Tên bài</label><input id="pn-ten" type="text" value={song.name} onChange={e => st.edit(s => ({ ...s, name: e.target.value }), 'ten')} /></div>
        {song.spb === 16 && <Slider label="Đung đưa" value={song.swing} set={v => st.edit(s => ({ ...s, swing: v }), 'swing')} />}
        <Slider label="Tiếng đĩa than" value={song.vinyl} set={v => st.edit(s => ({ ...s, vinyl: v }), 'vinyl')} />
      </div>
      <div className="row">{song.sing && <button type="button" className="btn-primary" disabled={!!step} onClick={() => void mix()}><IconMixer />Mix giọng với beat</button>}<button type="button" className={song.sing ? undefined : 'btn-primary'} disabled={!!step} onClick={() => void sing()}><IconMic />Hát lên beat này</button><button type="button" disabled={!!step} onClick={() => void save('m4a')}><IconDownload />M4A</button><button type="button" disabled={!!step} onClick={() => void save('wav')}><IconDownload />WAV</button></div>
      <More label="Cho phần mềm làm nhạc"><div className="row"><button type="button" disabled={!!step} onClick={() => void save('midi')}><IconDownload />MIDI</button><button type="button" disabled={!!step} onClick={() => void save('zip')}><IconDownload />Từng nhạc cụ (ZIP)</button></div></More>
      {step && <StepProgress text={step.text} p={step.p} />}
      {err && <p className="error" role="alert">{err}</p>}
      {made.length > 0 && <ul ref={list} className={css.made}>{made.map(m => <li key={m.url}><p><b>{m.name}</b><span className="small muted">{size(m.size)}</span></p>{m.audio && <audio controls preload="metadata" src={m.url} />}<a className="btn btn-outline" href={m.url} download={m.name}><IconDownload />Tải về</a></li>)}</ul>}
    </section>
  );
}
