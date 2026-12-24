// Nút bánh răng ở góc trên bên phải, mở ô Cài đặt.
import { useState } from 'react';
import { IconGear } from './Icons';
import Settings from './Settings';

export default function SettingsButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="acct">
      <button type="button" className="btn-outline acct-small acct-gear" aria-label="Cài đặt" aria-expanded={open} onClick={() => setOpen(!open)}><IconGear /></button>
      {open && <div className="acct-menu card"><Settings onBack={() => setOpen(false)} /></div>}
    </div>
  );
}
