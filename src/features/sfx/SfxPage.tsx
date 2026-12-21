// Mục "Tạo SFX": tạo tiếng hiệu ứng cho game (nhặt xu, nhảy, nổ...) rồi tải file WAV dùng ngay.
// Logic ở cùng thư mục: params.ts (thông số), synth.ts (bộ tạo tiếng), presets.ts (mẫu), wav.ts (xuất WAV); giao diện con: ParamSliders, WaveView, SfxLibrary.
import { useRef, useState } from 'react';
import { IconPlay } from '../../components/Icons';
import ParamSliders from './ParamSliders';
import SfxLibrary from './SfxLibrary';
import { useSfxLibrary } from './library';
import WaveView from './WaveView';
import { DEFAULT, WAVES, normalize } from './params';
import { puzzlePack } from './pack';
import { PRESETS, PRESET_GROUPS, fromPreset, mutate, randomSfx } from './presets';
import SeriesPanel from './SeriesPanel';
import { useSfxEditor } from './useSfxEditor';
import { download, encodeWav, type Bits } from './wav';
import css from './Sfx.module.css';

const RATES = [44100, 22050, 11025];

export default function SfxPage() {
  const [sr, setSr] = useState(44100);
  const [bits, setBits] = useState<Bits>(16);
  const ed = useSfxEditor(sr);
  const lib = useSfxLibrary();
  const [name, setName] = useState('tieng-bip');
  const [msg, setMsg] = useState('');
  const count = useRef(0);   // đánh số tên file cho mỗi lần bấm mẫu

  function preset(id: string) {
    const pr = PRESETS.find(x => x.id === id)!;
    ed.set(fromPreset(pr)); setName(`${pr.id}-${++count.current}`); setMsg('');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(JSON.stringify(ed.p)); setMsg('Đã chép thông số. Gửi cho bạn bè để họ dán vào.'); }
    catch { setMsg('Trình duyệt không cho chép.'); }
  }
  async function paste() {
    try { ed.set(normalize(JSON.parse(await navigator.clipboard.readText()))); setMsg('Đã dán thông số.'); }
    catch { setMsg('Không đọc được thông số. Hãy chép đúng đoạn bắt đầu bằng {"wave"...'); }
  }

  return (
    <div className={`page ${css.tool}`}>
      <header className="page-head">
        <h1>Tạo SFX cho game</h1>
        <p className="muted">Chọn một kiểu tiếng, bấm nhiều lần để ra biến thể khác, chỉnh thêm bằng thanh trượt rồi tải file WAV dùng ngay trong game. Mọi thứ chạy trên trình duyệt.</p>
      </header>

      <section className="card stack">
        <h3>Kiểu tiếng</h3>
        {PRESET_GROUPS.map(g => (
          <div key={g.id} className="stack">
            <p className="small muted">{g.label}</p>
            <div className={css.presets}>
              {PRESETS.filter(pr => pr.group === g.id).map(pr => <button key={pr.id} type="button" onClick={() => preset(pr.id)}>{pr.label}</button>)}
            </div>
          </div>
        ))}
        <div className={css.presets}>
          <button type="button" className="btn-outline" onClick={() => { ed.set(randomSfx()); setName(`ngau-nhien-${++count.current}`); }}>Ngẫu nhiên</button>
          <button type="button" className="btn-outline" onClick={() => ed.set(mutate(ed.p))}>Biến tấu nhẹ</button>
          <button type="button" className="btn-outline" onClick={() => download(puzzlePack(sr, bits), 'bo-tieng-puzzle.zip')}>Tải trọn bộ puzzle (ZIP)</button>
        </div>
      </section>

      <section className="card stack">
        <div className="row">
          <button type="button" className="btn-play" onClick={ed.play} aria-label="Nghe thử"><IconPlay /></button>
          <WaveView x={ed.samples} sr={sr} />
        </div>
        <div className={`seg ${css.waves}`} role="group" aria-label="Kiểu sóng">
          {WAVES.map(w => (
            <button key={w.id} type="button" aria-pressed={ed.p.wave === w.id} onClick={() => ed.setOne('wave', w.id)}>{w.label}</button>
          ))}
        </div>
        <div className="row">
          <button type="button" onClick={ed.back} disabled={!ed.canUndo}>Quay lại</button>
          <button type="button" onClick={() => ed.set(DEFAULT)}>Về tiếng gốc</button>
          <button type="button" onClick={copy}>Chép thông số</button>
          <button type="button" onClick={paste}>Dán thông số</button>
          <label className="check"><input type="checkbox" checked={ed.autoPlay} onChange={e => ed.setAutoPlay(e.target.checked)} /> Tự nghe khi chỉnh</label>
        </div>
        <div className={css.export}>
          <div><label htmlFor="sfx-name">Tên file</label>
            <input id="sfx-name" type="text" value={name} onChange={e => setName(e.target.value)} /></div>
          <div><label htmlFor="sfx-sr">Tần số lấy mẫu</label>
            <select id="sfx-sr" value={sr} onChange={e => setSr(+e.target.value)}>{RATES.map(r => <option key={r} value={r}>{r.toLocaleString('vi-VN')} Hz</option>)}</select></div>
          <div><label htmlFor="sfx-bits">Độ sâu</label>
            <select id="sfx-bits" value={bits} onChange={e => setBits(+e.target.value as Bits)}><option value={16}>16-bit</option><option value={8}>8-bit (nhẹ hơn)</option></select></div>
          <button type="button" className="btn-primary" onClick={() => download(encodeWav(ed.samples, sr, bits), (name || 'sfx') + '.wav')}>Tải WAV</button>
          <button type="button" onClick={() => { lib.add(name || 'sfx', ed.p); setMsg('Đã lưu vào thư viện.'); }}>Lưu vào thư viện</button>
        </div>
        {msg && <p className="small muted" role="status">{msg}</p>}
      </section>

      <SeriesPanel p={ed.p} sr={sr} bits={bits} name={name} />

      <ParamSliders p={ed.p} onChange={(k, v) => ed.setOne(k, v)} onReset={k => ed.setOne(k, DEFAULT[k])} />

      <section className="card stack">
        <h3>Thư viện của bạn</h3>
        <SfxLibrary lib={lib} sr={sr} bits={bits} onOpen={s => { ed.set(normalize(s.p)); setName(s.name); }} />
      </section>
    </div>
  );
}
