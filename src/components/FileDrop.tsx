import { useState } from 'react';

export default function FileDrop({ id, label, file, setFile, hint }: { id: string; label: string; file: File | null; setFile: (f: File | null) => void; hint?: string }) {
  const [over, setOver] = useState(false);
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <span className={'drop' + (over ? ' over' : '')} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={e => { e.preventDefault(); setOver(false); if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}>
        <input id={id} type="file" accept="video/*,audio/*" onChange={e => setFile(e.target.files?.[0] ?? null)} />
        {file && <b>{file.name}</b>}
      </span>
      {hint && <p className="small muted" style={{ marginTop: 6 }}>{hint}</p>}
    </div>
  );
}

