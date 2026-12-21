// Danh sách tiếng đã lưu: nghe, mở ra chỉnh tiếp, tải WAV, xóa.
import type { SavedSfx, SfxLibrary as Lib } from '../../lib/sfx/library';
import { normalize } from '../../lib/sfx/params';
import { renderSfx } from '../../lib/sfx/synth';
import { download, encodeWav, type Bits } from '../../lib/sfx/wav';
import { playSamples } from '../../lib/sfx/useSfxEditor';
import css from '../../pages/Sfx.module.css';

interface Props {
  lib: Lib;
  sr: number; bits: Bits;
  onOpen: (s: SavedSfx) => void;
}

export default function SfxLibrary({ lib, sr, bits, onOpen }: Props) {
  if (!lib.list.length) return <p className="small muted">Chưa có tiếng nào. Bấm "Lưu vào thư viện" để giữ lại tiếng bạn thích.</p>;
  return (
    <ul className={css.lib}>
      {lib.list.map(s => (
        <li key={s.id} className={css.libItem}>
          <b>{s.name}</b>
          <div className="row">
            <button type="button" onClick={() => playSamples(renderSfx(normalize(s.p), sr), sr)}>Nghe</button>
            <button type="button" onClick={() => onOpen(s)}>Chỉnh tiếp</button>
            <button type="button" onClick={() => download(encodeWav(renderSfx(normalize(s.p), sr), sr, bits), s.name + '.wav')}>Tải WAV</button>
            <button type="button" className="btn-outline danger" onClick={() => lib.remove(s.id)}>Xóa</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
