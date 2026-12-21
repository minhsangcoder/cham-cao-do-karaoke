// Thẻ Tách lớp và tải về: nghe/tải từng lớp nhạc AI đã tách (giọng, trống, bass, còn lại) và tải file MIDI.
import { useEffect, useMemo } from 'react';
import { noteName, toWav } from '../../lib/audio';
import type { Stems } from '../../lib/separate';
import { analysisTracks, buildMidi } from './midi';
import type { AnalyzeOutput } from './runAnalyze';
import css from './PhanTich.module.css';

const LABEL: Record<keyof Stems, [string, string]> = {
  vocals: ['Giọng hát', 'giong-hat'],
  drums: ['Trống', 'trong'],
  bass: ['Bass', 'bass'],
  other: ['Còn lại (piano, guitar, dây, synth...)', 'con-lai'],
};

/** Độ to (RMS) của mỗi lớp, tính theo % tổng, để biết lớp nào nổi trong bài. */
function share(st: Stems) {
  const rms = (x: Float32Array) => { let s = 0; for (let i = 0; i < x.length; i += 4) s += x[i] * x[i]; return Math.sqrt(s / (x.length / 4 || 1)); };
  const r = (Object.keys(LABEL) as (keyof Stems)[]).map(k => rms(st[k])), tot = r.reduce((a, b) => a + b, 0) || 1;
  return r.map(v => Math.round(100 * v / tot));
}

export default function ExportCard({ r, base }: { r: AnalyzeOutput; base: string }) {
  const urls = useMemo(() => r.stems && (Object.keys(LABEL) as (keyof Stems)[]).map(k => URL.createObjectURL(toWav(r.stems![k], 44100))), [r.stems]);
  const pct = useMemo(() => r.stems && share(r.stems), [r.stems]);
  const midi = useMemo(() => {
    const tracks = analysisTracks(r.melody?.notes ?? null, r.guide ? 'Giai điệu đàn dẫn' : 'Giai điệu', r.bass?.notes ?? null, r.chords);
    return URL.createObjectURL(buildMidi(r.tempo.bpm, tracks));
  }, [r]);
  useEffect(() => () => { urls?.forEach(u => URL.revokeObjectURL(u)); }, [urls]);
  useEffect(() => () => URL.revokeObjectURL(midi), [midi]);
  const parts = [r.melody && (r.guide ? 'giai điệu đàn dẫn' : 'giai điệu'), r.bass && 'bass', r.chords.length && 'hợp âm'].filter(Boolean).join(', ');
  return (
    <div className="card stack">
      <div>
        <h2>Tách lớp và tải về</h2>
        <p className="small muted">File MIDI gồm {parts}, theo nhịp {r.tempo.bpm} BPM. Mở bằng FL Studio, GarageBand, MuseScore... để xem nốt và sửa tiếp. Nốt do máy chép nên cần nghe lại và chỉnh.</p>
      </div>
      <a className={`btn btn-primary ${css.dl}`} href={midi} download={`${base}.mid`}>Tải file MIDI</a>
      {r.stems && urls && pct ? (
        <div className="stack tight">
          <h3>Các lớp AI đã tách</h3>
          <ul className={css.stems}>
            {(Object.keys(LABEL) as (keyof Stems)[]).map((k, i) => (
              <li key={k}>
                <div className="row between"><b>{LABEL[k][0]}</b><span className="small muted">{pct[i]}% độ to</span></div>
                {k === 'bass' && r.bass && r.bass.notes.length > 5 && <span className="small muted">Bass đi từ {noteName(r.bass.low)} đến {noteName(r.bass.high)}, đã chép vào file MIDI.</span>}
                <div className="row">
                  <audio controls preload="none" src={urls[i]} className={css.stemAudio} />
                  <a className="btn btn-outline" href={urls[i]} download={`${base}-${LABEL[k][1]}.wav`}>Tải WAV</a>
                </div>
              </li>
            ))}
          </ul>
          <p className="tiny muted">AI chỉ tách được 4 lớp này. Các nhạc cụ khác (piano, guitar, dây, synth) nằm chung trong lớp Còn lại, trang chưa tự gọi tên từng nhạc cụ được.</p>
        </div>
      ) : (
        <p className="small muted">Muốn tách riêng giọng, trống, bass để nghe và tải về, chọn ô "Tách lớp nhạc cụ bằng AI" rồi phân tích lại.</p>
      )}
    </div>
  );
}
