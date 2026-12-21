// Chuỗi combo và nhạc ngắn làm từ tiếng đang chỉnh: nghe thử, tải từng file hoặc tải cả bộ ZIP.
import { useState } from 'react';
import { COMBO_COUNT, seriesFiles } from './pack';
import type { SfxParams } from './params';
import { JINGLES, renderCombo, renderJingle } from './sequence';
import { playSamples } from './useSfxEditor';
import { download, encodeWav, type Bits } from './wav';
import { makeZip } from './zip';
import css from './Sfx.module.css';

/** Nối các tiếng combo, cách nhau một khoảng, để nghe cả chuỗi một lần. */
function chain(xs: Float32Array[], sr: number, gap = 0.28) {
  const step = Math.round(gap * sr), out = new Float32Array(step * (xs.length - 1) + xs.at(-1)!.length);
  xs.forEach((x, i) => { for (let k = 0; k < x.length && i * step + k < out.length; k++) out[i * step + k] += x[k]; });
  for (let i = 0; i < out.length; i++) out[i] = Math.max(-1, Math.min(1, out[i]));
  return out;
}

interface Props { p: SfxParams; sr: number; bits: Bits; name: string }

export default function SeriesPanel({ p, sr, bits, name }: Props) {
  const [jingle, setJingle] = useState(JINGLES[0].id);
  const j = JINGLES.find(x => x.id === jingle)!;
  const base = name || 'sfx';

  return (
    <section className="card stack">
      <h3>Chuỗi combo và nhạc ngắn</h3>
      <p className="small muted">
        Dùng tiếng đang chỉnh làm "nhạc cụ". Chuỗi combo gồm {COMBO_COUNT} tiếng cao dần theo gam ngũ cung (ăn liền nhiều lần thì phát lần lượt combo-1, combo-2...).
        Nhạc ngắn dùng cho lúc qua màn, được sao hay thua. Tiếng ngắn, trong (chuông, mộc cầm, sin) nghe hợp nhất.
      </p>
      <div className="row">
        <button type="button" onClick={() => playSamples(chain(renderCombo(p, COMBO_COUNT, sr), sr), sr)}>Nghe chuỗi combo</button>
        <select className={css.jingle} aria-label="Chọn nhạc ngắn" value={jingle} onChange={e => setJingle(e.target.value)}>
          {JINGLES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}
        </select>
        <button type="button" onClick={() => playSamples(renderJingle(p, j, sr), sr)}>Nghe nhạc ngắn</button>
        <button type="button" onClick={() => download(encodeWav(renderJingle(p, j, sr), sr, bits), `${base}-${j.id}.wav`)}>Tải nhạc ngắn này</button>
        <button type="button" className="btn-primary" onClick={() => download(makeZip(seriesFiles(p, sr, bits, base + '-')), `${base}-bo-tieng.zip`)}>
          Tải cả chuỗi (ZIP)
        </button>
      </div>
    </section>
  );
}
