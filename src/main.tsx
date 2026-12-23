import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './index.css';
import './fx.css';
import App from './App';
import { initFx } from './lib/fx';
import { initNative } from './lib/native';
import { initTheme } from './lib/theme';

initTheme();
initFx();
initNative();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter><App /></HashRouter>
  </StrictMode>,
);
