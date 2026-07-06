import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import VisioniPage from './components/VisioniPage';
import OsservatorioPage from './components/OsservatorioPage';
import './index.css';

// Mount Visioni Page
const visioniRoot = document.getElementById('visioni-react-root');
if (visioniRoot) {
  createRoot(visioniRoot).render(
    <StrictMode>
      <VisioniPage />
    </StrictMode>
  );
}

// Mount Osservatorio Page
const osservatorioRoot = document.getElementById('osservatorio-react-root');
if (osservatorioRoot) {
  createRoot(osservatorioRoot).render(
    <StrictMode>
      <OsservatorioPage />
    </StrictMode>
  );
}
