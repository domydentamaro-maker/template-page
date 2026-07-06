import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Map as MapIcon, ArrowRight, Home, Building, Plus, Minus, Search, ChevronDown, Download, FileText } from 'lucide-react';

const trendData = [
  { name: 'Mag 23', value: 1950 },
  { name: 'Lug 23', value: 2000 },
  { name: 'Set 23', value: 2150 },
  { name: 'Nov 23', value: 2100 },
  { name: 'Gen 24', value: 2200 },
  { name: 'Mar 24', value: 2450 },
  { name: 'Mag 24', value: 2380 },
];

const miniTrendData = trendData.map(d => ({ ...d, value2: d.value * 0.8 }));

export default function OsservatorioPage() {
  return (
    <div className="bg-[#f8f9fa] font-sans">
      {/* Header */}
      <header className="bg-[#0b162c] text-white py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-40 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center">
            <Search className="w-4 h-4" />
          </div>
          <span className="font-semibold text-lg tracking-wide">OSSERVATORIO<br/><span className="text-[10px] font-normal tracking-widest text-slate-400">IMMOBILIARE</span></span>
        </div>
        
        <nav className="hidden lg:flex gap-8 text-sm text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Mercato</a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-1">Analisi <ChevronDown className="w-3 h-3"/></a>
          <a href="#" className="hover:text-white transition-colors">Report</a>
          <a href="#" className="hover:text-white transition-colors">Investimenti</a>
          <a href="#" className="hover:text-white transition-colors">Banche Dati</a>
          <a href="#" className="hover:text-white transition-colors">Chi siamo</a>
          <a href="#" className="hover:text-white transition-colors">Contatti</a>
        </nav>
        
        <button className="border border-slate-600 hover:border-slate-400 text-sm px-4 py-2 rounded-md transition-colors hidden md:block">
          Area riservata
        </button>
      </header>

      {/* Hero Dark Section */}
      <section className="bg-[#0b162c] text-white pt-8 pb-16 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="text-xs text-slate-400 mb-8 flex items-center gap-2">
             Home &gt; Mercato Immobiliare &gt; Puglia &gt; <span className="text-white">Monopoli</span>
          </div>
          
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-slate-400 text-lg mb-2">Mercato Immobiliare</h2>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Monopoli</h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-md">
                Dati, analisi e trend del mercato immobiliare di Monopoli. Scopri prezzi, andamento e opportunità di investimento.
              </p>
              <p className="text-xs text-slate-500 mb-8">Ultimo aggiornamento: 13 Maggio 2024</p>
            </div>
            
            <div className="lg:w-1/2 relative group w-full">
              <div className="rounded-xl overflow-hidden h-[250px] shadow-2xl relative z-10 border border-slate-800">
                 <img 
                  src="https://images.unsplash.com/photo-1533588497677-70335bbfa216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Monopoli" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <button className="absolute -bottom-5 right-8 z-20 bg-[#eeb056] hover:bg-[#dba14c] text-[#0b162c] font-semibold px-6 py-3 flex items-center gap-2 transition-colors rounded-sm shadow-lg">
                Scopri il territorio su Visioni <ArrowRight className="w-4 h-4"/>
              </button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 border-t border-slate-800 pt-12">
            <div>
              <p className="text-sm text-slate-400 mb-2">Prezzo medio</p>
              <p className="text-4xl font-bold mb-3">2.380 €/m²</p>
              <p className="text-sm text-emerald-400 flex items-center gap-1"><ArrowUpRight className="w-4 h-4"/> +3,6%</p>
              <p className="text-xs text-slate-500 mt-1">vs. 6 mesi fa</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-2">Affitti medi</p>
              <p className="text-4xl font-bold mb-3">10,8 €/m²</p>
              <p className="text-sm text-emerald-400 flex items-center gap-1"><ArrowUpRight className="w-4 h-4"/> +2,1%</p>
              <p className="text-xs text-slate-500 mt-1">vs. 6 mesi fa</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-2">Tempo vendita medio</p>
              <p className="text-4xl font-bold mb-3">89 giorni</p>
              <p className="text-sm text-emerald-400 flex items-center gap-1"><ArrowDownRight className="w-4 h-4"/> -12%</p>
              <p className="text-xs text-slate-500 mt-1">vs. 6 mesi fa</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-2">Domanda</p>
              <div className="flex items-end gap-3 mb-3">
                 <p className="text-4xl font-bold">Alta</p>
                 <ArrowUpRight className="w-8 h-8 text-emerald-400 mb-1" />
              </div>
              <p className="text-xs text-slate-500 mt-1">In crescita costante</p>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-6 md:px-12 py-16 space-y-20">
        
        {/* Andamento Prezzi & Distribuzione */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#0b162c] mb-6 border-b border-slate-200 pb-4">Andamento prezzi</h2>
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-2">
                <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-white border border-slate-300 shadow-sm">Vendita</button>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-500 hover:bg-slate-100">Affitto</button>
              </div>
              <div className="flex gap-2 text-xs">
                <button className="px-3 py-1 rounded bg-slate-200 font-medium">1 anno</button>
                <button className="px-3 py-1 rounded hover:bg-slate-100">2 anni</button>
                <button className="px-3 py-1 rounded hover:bg-slate-100">5 anni</button>
              </div>
            </div>
            
            <div className="h-[300px] w-full mt-8 relative">
              {/* Highlight box for latest value */}
              <div className="absolute right-10 top-20 bg-white p-3 rounded shadow border border-slate-100 z-10 pointer-events-none">
                <p className="text-lg font-bold">2.380 €/m²</p>
                <p className="text-xs text-slate-500">Maggio 2024</p>
                <p className="text-sm text-emerald-500 font-medium mt-1">+3,6%</p>
              </div>
              
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val) => `${val} €`} />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  {/* Fake scatter points for visual */}
                  <Area type="monotone" dataKey="value" stroke="none" fill="none" dot={{ stroke: '#3b82f6', strokeWidth: 2, fill: 'white', r: 4 }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-[#0b162c] mb-6 border-b border-slate-200 pb-4">Distribuzione prezzi vendita</h2>
            <div className="space-y-6 mt-8">
              {[
                { label: '< 1.500 €/m²', pct: 18 },
                { label: '1.500 - 2.000 €/m²', pct: 27 },
                { label: '2.000 - 2.500 €/m²', pct: 32 },
                { label: '2.500 - 3.000 €/m²', pct: 15 },
                { label: '> 3.000 €/m²', pct: 8 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="w-32 text-sm text-slate-600">{item.label}</span>
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#0b162c] rounded-full" style={{ width: `${item.pct}%` }}></div>
                  </div>
                  <span className="w-10 text-right font-bold text-sm">{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Analisi per zona */}
        <section>
          <h2 className="text-2xl font-bold text-[#0b162c] mb-6 border-b border-slate-200 pb-4">Analisi per zona</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shadow-inner">
               {/* Faux map with colored zones */}
               <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Monopoli,Italy&zoom=13&size=800x800&maptype=roadmap&style=element:labels|visibility:off&sensor=false')] bg-cover bg-center opacity-40"></div>
               <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <path d="M40,20 L60,30 L65,50 L45,60 L30,40 Z" fill="#ef4444" fillOpacity="0.2" stroke="#ef4444" strokeWidth="1"/>
                 <path d="M60,30 L80,40 L75,70 L50,80 L65,50 Z" fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeWidth="1"/>
                 <path d="M45,60 L65,50 L50,80 L20,90 L25,70 Z" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="1"/>
                 <path d="M30,40 L45,60 L25,70 L10,50 Z" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1"/>
                 <text x="48" y="45" fontSize="3" fontWeight="bold" fill="#0b162c">Centro Storico</text>
                 <text x="65" y="55" fontSize="3" fontWeight="bold" fill="#0b162c">Zona Mare</text>
                 <text x="40" y="70" fontSize="3" fontWeight="bold" fill="#0b162c">Semicentro</text>
               </svg>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="pb-3 font-medium text-slate-500">Zona</th>
                    <th className="pb-3 font-medium text-slate-500 text-right">Prezzo medio</th>
                    <th className="pb-3 font-medium text-slate-500 text-right">Variazione</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: 'Centro Storico', price: '3.120 €/m²', var: '+4,8%', pos: true },
                    { name: 'Zona Mare', price: '2.950 €/m²', var: '+3,2%', pos: true },
                    { name: 'Semicentro', price: '2.180 €/m²', var: '+2,1%', pos: true },
                    { name: 'Periferia Nord', price: '1.750 €/m²', var: '+1,3%', pos: true },
                    { name: 'Periferia Sud', price: '1.680 €/m²', var: '-0,4%', pos: false },
                  ].map((zone, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-4 font-medium text-[#0b162c]">{zone.name}</td>
                      <td className="py-4 text-right font-semibold">{zone.price}</td>
                      <td className={`py-4 text-right font-medium flex justify-end items-center gap-1 ${zone.pos ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {zone.pos ? <ArrowUpRight className="w-3 h-3"/> : <ArrowDownRight className="w-3 h-3"/>} {zone.var}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Tipologie */}
        <section>
          <h2 className="text-2xl font-bold text-[#0b162c] mb-6 border-b border-slate-200 pb-4">Tipologie più richieste</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: 'Trilocali', pct: '42%', icon: <Home className="w-8 h-8 mx-auto mb-3 text-slate-700" /> },
              { type: 'Quadrilocali', pct: '28%', icon: <Building className="w-8 h-8 mx-auto mb-3 text-slate-700" /> },
              { type: 'Bilocali', pct: '18%', icon: <Home className="w-8 h-8 mx-auto mb-3 text-slate-700 scale-90" /> },
              { type: 'Ville', pct: '12%', icon: <Home className="w-8 h-8 mx-auto mb-3 text-slate-700 scale-110" /> },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                {item.icon}
                <h3 className="font-medium text-slate-500 text-sm mb-2">{item.type}</h3>
                <p className="text-3xl font-bold text-[#0b162c] mb-1">{item.pct}</p>
                <p className="text-xs text-slate-400">della domanda</p>
              </div>
            ))}
          </div>
        </section>

        {/* Opportunità di investimento */}
        <section>
          <h2 className="text-2xl font-bold text-[#0b162c] mb-6 border-b border-slate-200 pb-4">Opportunità di investimento</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: 'Affitti brevi', stat: 'Alta redditività', sub: 'ROI medio 7,2%' },
              { title: 'Immobili fronte mare', stat: 'Domanda costante', sub: '+4,1% annuo' },
              { title: 'Centro storico', stat: 'In rivalutazione', sub: '+3,8% annuo' },
              { title: 'Nuove costruzioni', stat: 'Alta efficienza', sub: '+3,3% annuo' }
            ].map((item, i) => (
              <div key={i} className="border-l-4 border-[#0b162c] pl-4 py-1">
                <h3 className="font-bold text-[#0b162c] mb-1">{item.title}</h3>
                <p className="text-sm font-medium text-slate-700 mb-1">{item.stat}</p>
                <p className="text-xs text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Report e approfondimenti */}
        <section className="bg-[#0b162c] rounded-2xl p-8 md:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-bold mb-4">Report e approfondimenti</h2>
            <p className="text-slate-300 mb-8">
              Accedi ai nostri report completi su Monopoli per un'analisi dettagliata e previsioni di mercato.
            </p>
            <button className="bg-[#eeb056] hover:bg-[#dba14c] text-[#0b162c] font-medium px-6 py-3 rounded-md transition-colors flex items-center gap-2">
              Vedi tutti i report
            </button>
          </div>
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Report Mercato', date: 'Q1 2024', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
              { title: 'Osservatorio Affitti', date: 'Aprile 2024', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
              { title: 'Focus Investimenti', date: 'Marzo 2024', img: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
            ].map((report, i) => (
              <div key={i} className="bg-white text-[#0b162c] rounded-xl overflow-hidden group cursor-pointer">
                <div className="h-32 overflow-hidden relative">
                   <img src={report.img} alt={report.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                   <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors"></div>
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/90 p-2 rounded-full shadow-lg text-blue-600">
                        <Download className="w-5 h-5" />
                      </div>
                   </div>
                </div>
                <div className="p-4 border-t border-slate-100">
                  <h3 className="font-bold text-sm mb-1">{report.title}</h3>
                  <p className="text-xs text-slate-500">{report.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Conosci Monopoli */}
        <section className="bg-slate-200 rounded-2xl overflow-hidden relative flex flex-col md:flex-row items-stretch">
          <div className="md:w-1/2 p-8 md:p-12 z-10 bg-[#1e293b] text-white flex flex-col justify-center">
             <h2 className="text-3xl font-bold mb-4">Conosci Monopoli?</h2>
             <p className="text-slate-300 mb-8 max-w-sm">
               Scopri tutto sul territorio, servizi, qualità della vita e opportunità offerte dalla città.
             </p>
             <button className="bg-[#eeb056] hover:bg-[#dba14c] text-[#0b162c] font-medium px-6 py-3 rounded-md transition-colors flex items-center gap-2 self-start">
               Scopri il territorio su Visioni <ArrowRight className="w-4 h-4"/>
             </button>
          </div>
          <div className="md:w-1/2 relative min-h-[300px]">
            <img 
              src="https://images.unsplash.com/photo-1533588497677-70335bbfa216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Monopoli panorama" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Comuni Vicini Table */}
        <section>
          <h2 className="text-2xl font-bold text-[#0b162c] mb-6 border-b border-slate-200 pb-4">Comuni vicini – Confronto mercati</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-4 font-semibold text-slate-700 rounded-tl-lg">Comune</th>
                  <th className="p-4 font-semibold text-slate-700">Prezzo medio (€/m²)</th>
                  <th className="p-4 font-semibold text-slate-700">Variazione 6m</th>
                  <th className="p-4 font-semibold text-slate-700">Tempo vendita</th>
                  <th className="p-4 font-semibold text-slate-700 rounded-tr-lg">Domanda</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'Polignano a Mare', price: '2.820 €', var: '+4,2%', time: '78 giorni', demand: 'Alta' },
                  { name: 'Monopoli', price: '2.380 €', var: '+3,6%', time: '89 giorni', demand: 'Alta', bold: true },
                  { name: 'Conversano', price: '1.950 €', var: '+2,1%', time: '94 giorni', demand: 'Media' },
                  { name: 'Castellana Grotte', price: '1.780 €', var: '+1,8%', time: '96 giorni', demand: 'Media' },
                  { name: 'Fasano', price: '2.150 €', var: '+2,7%', time: '85 giorni', demand: 'Alta' },
                ].map((city, i) => (
                  <tr key={i} className={`hover:bg-slate-50 transition-colors ${city.bold ? 'bg-blue-50/50' : ''}`}>
                    <td className={`p-4 ${city.bold ? 'font-bold text-[#0b162c]' : 'font-medium text-slate-700'}`}>{city.name}</td>
                    <td className={`p-4 ${city.bold ? 'font-bold' : ''}`}>{city.price}</td>
                    <td className="p-4 text-emerald-600 font-medium">{city.var}</td>
                    <td className="p-4 text-slate-600">{city.time}</td>
                    <td className="p-4 text-slate-600">{city.demand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#0b162c] text-white pt-16 pb-8 border-t border-slate-800">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-center pb-12 border-b border-slate-800 gap-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Resta aggiornato sul mercato immobiliare</h3>
              <p className="text-slate-400 text-sm">Iscriviti alla nostra newsletter</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input type="email" placeholder="La tua email" className="bg-slate-800/50 border border-slate-700 text-white px-4 py-2 rounded-l-md focus:outline-none focus:border-slate-500 w-full md:w-64" />
              <button className="bg-[#eeb056] hover:bg-[#dba14c] text-[#0b162c] font-medium px-4 py-2 rounded-r-md transition-colors">
                Iscriviti
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12 border-b border-slate-800 text-sm">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-5 h-5 text-[#eeb056]" />
                <span className="font-semibold text-lg tracking-wide">OSSERVATORIO</span>
              </div>
              <p className="text-slate-400 max-w-xs leading-relaxed">
                Il punto di riferimento per l'analisi e i dati del mercato immobiliare italiano.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Mercato</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Puglia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bari e provincia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Lecce e provincia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Foggia e provincia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Taranto e provincia</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Analisi</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Report</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trend e previsioni</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Banche dati</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Indicatori</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Azienda</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Chi siamo</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Metodologia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Collabora con noi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contatti</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs text-slate-500 gap-4">
            <p>© 2024 Osservatorio Immobiliare - Tutti i diritti riservati</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Termini e condizioni</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
