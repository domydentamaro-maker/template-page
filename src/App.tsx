import { useState } from 'react';
import VisioniPage from './components/VisioniPage';
import OsservatorioPage from './components/OsservatorioPage';

export default function App() {
  const [activePage, setActivePage] = useState<'visioni' | 'osservatorio'>('visioni');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation to switch between the two layouts for demo purposes */}
      <div className="fixed bottom-4 right-4 z-50 flex gap-2 bg-white p-2 rounded-lg shadow-lg border border-slate-200">
        <button
          onClick={() => setActivePage('visioni')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activePage === 'visioni' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Visioni Immobiliari
        </button>
        <button
          onClick={() => setActivePage('osservatorio')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activePage === 'osservatorio' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Osservatorio Immobiliare
        </button>
      </div>

      {activePage === 'visioni' ? <VisioniPage /> : <OsservatorioPage />}
    </div>
  );
}
