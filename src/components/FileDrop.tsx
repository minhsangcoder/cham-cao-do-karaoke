// Ô chọn file: bấm để chọn hoặc kéo thả vào. Chọn xong hiện tên file và nút bỏ.
import { useRef, useState } from 'react';
import { IconClose, IconUpload } from './Icons';
import css from './FileDrop.module.css';

const size = (n: number) => (n > 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB');

export default function FileDrop({ id, label, file, setFile }: { id: string; label: string; file: File | null; setFile: (f: File | null) => void }) {
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={`${css.drop} fx-press`} data-over={over} data-has={!!file} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}>
      <input ref={input} id={id} type="file" accept="video/*,audio/*" onChange={e => setFile(e.target.files?.[0] ?? null)} />
      <label htmlFor={id}>
        <span className={css.icon}><IconUpload /></span>
        <span className={css.text}><b>{label}</b><span>{file ? `${file.name} · ${size(file.size)}` : 'Bấm để chọn hoặc kéo file vào'}</span></span>
      </label>
      {file && <button type="button" className={css.clear} aria-label={`Bỏ file ${file.name}`} onClick={() => { setFile(null); if (input.current) input.current.value = ''; }}><IconClose /></button>}
    </div>
  );
}
