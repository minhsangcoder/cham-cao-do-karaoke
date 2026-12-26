// Cả quy trình Phân tích bài hát: đọc tệp → (AI tách 4 lớp) → nhịp, tông, hợp âm, chép giai điệu và bass → nghe tìm nhạc cụ.
import { decodeFile, downsample } from '../../lib/audio';
import { PitchCore } from '../../lib/pitchCore.js';
import { aiStems, type Stems, type Step } from '../../lib/separate';
import { detectChords, mainProgression, type Chord } from './chords';
import { detectKeys, voiceShift, type Key } from '../../lib/key';
import { guideMelody, transcribe, type Melody } from './melody';
import { spectra } from '../../lib/spectrum';
import { detectTempo, type Tempo } from '../../lib/tempo';
import { detectInstruments } from './nhac-cu/detect';
import type { Found } from './nhac-cu/segments';
import { harmonize, voiceKeys, voiceTempo } from './voice';

export type Kind = 'ca-si' | 'karaoke' | 'giong';   // giong: giọng hát mộc, không có nhạc
export interface AnalyzeInput { file: File; kind: Kind; from: number | null; to: number | null; split: boolean }
export interface AnalyzeOutput {
  kind: Kind; offset: number; duration: number;
  key: Key; altKey: Key; tempo: Tempo; chords: Chord[]; progression: string[];
  melody: Melody | null;      // bản ca sĩ: giai điệu giọng hát; karaoke: giai điệu đàn dẫn nếu dò được
  guide: boolean;             // true nếu giai điệu lấy từ đàn dẫn của karaoke
  bass: Melody | null;        // đường bass chép từ lớp bass (khi có tách lớp)
  stems: Stems | null;        // 4 lớp đã tách, 44100 Hz mono
  instruments: Found[] | null; // nhạc cụ AI nghe thấy và các đoạn; null: giọng mộc, hoặc AI không chạy được
  mixTuning: number;          // cent: nhạc đệm lệch bao nhiêu so với đàn chuẩn A440
  vsBeat: number | null;      // cent: giọng ca sĩ cao (+) hay thấp (-) hơn nhạc đệm; null nếu không có giọng
}

const SR = PitchCore.SR, HOP = Math.round(SR / 2 * PitchCore.HOP) / (SR / 2);
const tick = () => new Promise(r => setTimeout(r, 0));
const sumChroma = (ch: Float32Array[]) => { const s = new Array(12).fill(0); for (const c of ch) for (let k = 0; k < 12; k++) s[k] += c[k]; return s; };

async function track(x: Float32Array, label: string, step: Step, fmin?: number) {
  step(label, 0);
  const pt = await PitchCore.pitchTrack(x, p => step(label, p), fmin);
  return transcribe(pt.midi, HOP);
}

export async function runAnalyze(x: AnalyzeInput, step: Step): Promise<AnalyzeOutput> {
  step('Đọc âm thanh', 0);
  let mix = await decodeFile(x.file, SR, t => step(t, 0));
  const a = Math.max(0, Math.floor((x.from ?? 0) * SR)), b = x.to == null ? mix.length : Math.min(mix.length, Math.ceil(x.to * SR));
  mix = mix.slice(a, b);
  const offset = a / SR, duration = mix.length / SR;
  if (duration < 8) throw new Error('Đoạn phân tích quá ngắn, cần ít nhất 8 giây.');

  if (x.kind === 'giong') return analyzeVoice(mix, offset, duration, step);
  const stems = x.kind === 'ca-si' || x.split ? (await aiStems(x.file, x.from, x.to, step)).stems : null;
  step('Nghe nhịp và hòa âm', 0);
  const sp = await spectra(mix, SR, p => step('Nghe nhịp và hòa âm', p));
  const tempo = detectTempo(sp.onset, sp.onsetHop);
  // Hòa âm lấy từ nhạc đệm không có giọng và trống (bass + còn lại) nếu đã tách, cho tông và hợp âm sạch hơn.
  let acc = sp;
  if (stems) {
    const s = downsample(stems.bass.map((v, i) => v + stems.other[i]), 2);
    acc = await spectra(s, SR, p => step('Nghe hòa âm của nhạc đệm', p));
  }

  let melody: Melody | null = null, guide = false, bass: Melody | null = null;
  if (x.kind === 'ca-si') melody = await track(downsample(stems!.vocals, 2), 'Chép giai điệu giọng hát', step);
  else {
    melody = guideMelody(await track(mix, 'Tìm giai điệu đàn dẫn (nếu có)', step, 150));
    guide = !!melody;
  }
  if (stems) bass = await track(downsample(stems.bass, 2), 'Chép đường bass', step, 35);
  await tick();

  const cw = sumChroma(acc.chroma), keys = detectKeys(cw), key = keys[0];
  const altKey = keys.find(k => k.minor !== key.minor && k.scale.every(s => key.scale.includes(s))) ?? keys[1]; // tông song song (cùng hóa biểu)
  const vsBeat = melody && !guide && melody.notes.length >= 10 ? -100 * voiceShift(melody.notes, acc.chroma, acc.chromaHop) + melody.tuning - acc.tuning : null;
  step('Đoán hợp âm', 0); await tick();
  const chords = detectChords(acc.chroma, acc.bass, acc.chromaHop, tempo.beats, key, duration);
  const instruments = await detectInstruments(x.file, offset, duration, stems, step);
  return { kind: x.kind, offset, duration, key, altKey, tempo, chords, progression: mainProgression(chords), melody, guide, bass, stems, instruments, mixTuning: acc.tuning, vsBeat };
}

/** Giọng hát mộc: không tách lớp, mọi thứ (tông, nhịp, hợp âm) suy ra từ chính các nốt bạn hát. */
async function analyzeVoice(mix: Float32Array, offset: number, duration: number, step: Step): Promise<AnalyzeOutput> {
  const melody = await track(mix, 'Chép các nốt bạn hát', step);
  if (melody.notes.length < 8) throw new Error('Trang nghe được quá ít nốt hát. Thu lại ở chỗ yên tĩnh, hát rõ từng nốt (ngân "la la" cũng được), đoạn dài hơn 10 giây.');
  const keys = voiceKeys(melody), key = keys[0];
  const altKey = keys.find(k => k.minor !== key.minor && k.scale.every(s => key.scale.includes(s))) ?? keys[1];
  const tempo = voiceTempo(melody.notes, duration);
  step('Gợi ý hợp âm đệm', 0); await tick();
  const chords = harmonize(melody, key, tempo, duration);
  return { kind: 'giong', offset, duration, key, altKey, tempo, chords, progression: mainProgression(chords), melody, guide: false, bass: null, stems: null, instruments: null, mixTuning: melody.tuning, vsBeat: null };
}
