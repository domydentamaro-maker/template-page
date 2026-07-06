import { Heart, Search, MapPin, CheckCircle2, TrendingUp, Info, Sun, Building2, User, HelpCircle, ArrowRight, BedDouble, Bath, Maximize } from 'lucide-react';

export default function VisioniPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <header className="bg-slate-900 text-white py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center text-slate-900 font-bold text-xl">V</div>
          <span className="font-semibold text-lg tracking-wider uppercase">Visioni<br/><span className="text-[10px] font-normal tracking-widest text-slate-300">Immobiliari</span></span>
        </div>
        
        <nav className="hidden lg:flex gap-6 text-sm text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Territori</a>
          <a href="#" className="hover:text-white transition-colors">Immobili</a>
          <a href="#" className="hover:text-white transition-colors">Nuove Costruzioni</a>
          <a href="#" className="hover:text-white transition-colors">Servizi</a>
          <a href="#" className="hover:text-white transition-colors">Magazine</a>
          <a href="#" className="hover:text-white transition-colors">Chi siamo</a>
          <a href="#" className="hover:text-white transition-colors">Contatti</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <button className="text-slate-300 hover:text-white"><Heart className="w-5 h-5" /></button>
          <button className="text-slate-300 hover:text-white"><User className="w-5 h-5" /></button>
          <button className="text-slate-300 hover:text-white"><Search className="w-5 h-5" /></button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[500px] bg-slate-200">
        <img 
          src="https://images.unsplash.com/photo-1533588497677-70335bbfa216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Monopoli coastal view" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/40"></div>
        
        <div className="relative z-10 container mx-auto px-6 md:px-12 h-full flex flex-col justify-center">
          <div className="text-sm text-slate-200 mb-4 flex items-center gap-2">
             Home &gt; Territori &gt; <span className="text-white font-medium">Monopoli</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-md">Monopoli</h1>
          <p className="text-xl md:text-2xl text-white font-medium mb-6 drop-shadow-md">Vivere, investire, crescere.</p>
          <p className="text-slate-100 max-w-xl text-sm leading-relaxed drop-shadow">
            Scopri il fascino autentico di una delle città più affascinanti della Puglia. 
            Tra mare cristallino, centro storico e masserie, Monopoli offre una 
            qualità della vita ineguagliabile e opportunità di investimento.
          </p>
        </div>
      </section>

      {/* Key Stats Bar */}
      <div className="container mx-auto px-6 md:px-12 -mt-10 relative z-20">
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-amber-500" />
            <div>
              <p className="text-sm text-slate-500">Città Metropolitana</p>
              <p className="font-semibold text-slate-900">di Bari</p>
            </div>
          </div>
          
          <div className="hidden md:block w-px h-10 bg-slate-200"></div>
          
          <div>
            <p className="text-2xl font-bold text-slate-900">48.004</p>
            <p className="text-sm text-slate-500">Abitanti</p>
          </div>
          
          <div className="hidden md:block w-px h-10 bg-slate-200"></div>
          
          <div>
            <p className="text-2xl font-bold text-slate-900">156,23 <span className="text-lg">km²</span></p>
            <p className="text-sm text-slate-500">Superficie</p>
          </div>
          
          <div className="hidden md:block w-px h-10 bg-slate-200"></div>
          
          <div>
            <p className="text-2xl font-bold text-slate-900">23 <span className="text-lg">m s.l.m.</span></p>
            <p className="text-sm text-slate-500">Altitudine</p>
          </div>
          
          <button className="flex items-center gap-2 border border-slate-300 rounded-full px-4 py-2 text-sm font-medium hover:bg-slate-50 transition-colors ml-auto">
            <Heart className="w-4 h-4" /> Aggiungi ai preferiti
          </button>
        </div>
      </div>

      <main className="container mx-auto px-6 md:px-12 py-16 space-y-24">
        
        {/* Sintesi */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Monopoli in sintesi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Qualità della vita', score: '8,6/10', desc: 'Molto alta', icon: <Sun className="w-8 h-8 text-emerald-500" /> },
              { title: 'Servizi', score: 'Completi', desc: 'Scuole, sanità e trasporti', icon: <Building2 className="w-8 h-8 text-blue-500" /> },
              { title: 'Attrattività', score: 'Alta', desc: 'Ideale per famiglie', icon: <Heart className="w-8 h-8 text-rose-500" /> },
              { title: 'Opportunità', score: 'In crescita', desc: 'Turismo e investimenti', icon: <TrendingUp className="w-8 h-8 text-amber-500" /> }
            ].map((item, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                <div className="mb-4">{item.icon}</div>
                <h3 className="font-medium text-slate-900 mb-2">{item.title}</h3>
                <p className="text-2xl font-bold text-slate-900 mb-1">{item.score}</p>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dati Principali & Mappa */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Dati principali</h2>
            <div className="space-y-4">
              {[
                { label: 'Codice ISTAT', value: '072030' },
                { label: 'CAP', value: '70043' },
                { label: 'Prefisso', value: '080' },
                { label: 'Patrono', value: 'Madonna della Madia' },
                { label: 'Frazioni', value: 'Antonelli, Capitolo, L\'Assunta' },
                { label: 'Sito istituzionale', value: <a href="#" className="text-blue-600 hover:underline">comune.monopoli.ba.it</a> }
              ].map((row, i) => (
                <div key={i} className="flex border-b border-slate-100 pb-3 last:border-0">
                  <span className="w-1/3 text-slate-500 font-medium">{row.label}</span>
                  <span className="w-2/3 text-slate-900">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[300px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Monopoli,Italy&zoom=12&size=800x400&maptype=roadmap&style=element:labels.icon|visibility:off&style=element:labels.text.fill|color:0x616161&style=element:labels.text.stroke|color:0xf5f5f5&style=feature:administrative.land_parcel|element:labels.text.fill|color:0xbdbdbd&style=feature:poi|element:geometry|color:0xeeeeee&style=feature:poi|element:labels.text.fill|color:0x757575&style=feature:poi.park|element:geometry|color:0xe5e5e5&style=feature:poi.park|element:labels.text.fill|color:0x9e9e9e&style=feature:road|element:geometry|color:0xffffff&style=feature:road.arterial|element:labels.text.fill|color:0x757575&style=feature:road.highway|element:geometry|color:0xdadada&style=feature:road.highway|element:labels.text.fill|color:0x616161&style=feature:road.local|element:labels.text.fill|color:0x9e9e9e&style=feature:transit.line|element:geometry|color:0xe5e5e5&style=feature:transit.station|element:geometry|color:0xeeeeee&style=feature:water|element:geometry|color:0xc9c9c9&style=feature:water|element:labels.text.fill|color:0x9e9e9e&sensor=false')] bg-cover bg-center opacity-50 grayscale"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full font-medium shadow-lg hover:bg-white transition-colors flex items-center gap-2">
                  Esplora la mappa
                </button>
             </div>
          </div>
        </section>

        {/* Perché scegliere */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Perché scegliere Monopoli</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: 'Mare e natura', desc: 'Spiagge e calette incantevoli', icon: <Sun className="w-10 h-10 text-blue-500" /> },
              { title: 'Centro storico', desc: 'Borghi autentici e cultura', icon: <Building2 className="w-10 h-10 text-slate-700" /> },
              { title: 'Vita attiva', desc: 'Eventi, sport e tempo libero', icon: <CheckCircle2 className="w-10 h-10 text-emerald-500" /> },
              { title: 'Collegamenti', desc: 'Bari a soli 40 km', icon: <MapPin className="w-10 h-10 text-amber-500" /> }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-3">
                {item.icon}
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Callout Osservatorio */}
        <section className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="md:w-1/2 relative z-10">
            <h2 className="text-3xl font-bold mb-4">Vuoi sapere quanto vale davvero Monopoli?</h2>
            <p className="text-slate-300 mb-8 max-w-md">
              Scopri l'analisi completa del mercato immobiliare, prezzi, trend e opportunità di investimento.
            </p>
            <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-medium px-6 py-3 rounded-md transition-colors flex items-center gap-2">
              Analizza il mercato immobiliare <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="md:w-1/2 relative">
             <div className="bg-white rounded-lg p-4 shadow-2xl transform rotate-3 translate-x-8 translate-y-4 opacity-90">
               {/* Faux chart for visual */}
               <div className="h-40 border-b border-slate-100 relative">
                  <svg className="w-full h-full text-blue-500" viewBox="0 0 100 40" preserveAspectRatio="none">
                    <path d="M0,30 Q10,20 20,25 T40,15 T60,20 T80,5 T100,10 L100,40 L0,40 Z" fill="currentColor" fillOpacity="0.1" />
                    <path d="M0,30 Q10,20 20,25 T40,15 T60,20 T80,5 T100,10" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="80" cy="5" r="2" fill="currentColor" />
                  </svg>
               </div>
             </div>
          </div>
        </section>

        {/* Immobili */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Immobili a Monopoli</h2>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-900 text-white">In vendita</button>
              <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200">In affitto</button>
              <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200">Nuove costruzioni</button>
              <button className="ml-auto md:ml-4 px-4 py-1.5 rounded-md text-sm font-medium text-blue-600 border border-blue-200 hover:bg-blue-50">Vedi tutti gli immobili</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { price: '€ 320.000', title: 'Appartamento centro storico', specs: '120 m² • 3 locali • 2 bagni', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
              { price: '€ 450.000', title: 'Villa con piscina', specs: '180 m² • 4 locali • 3 bagni', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
              { price: '€ 210.000', title: 'Trilocale vista mare', specs: '85 m² • 3 locali • 1 bagno', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
              { price: '€ 680.000', title: 'Attico con terrazza', specs: '150 m² • 4 locali • 2 bagni', img: 'https://images.unsplash.com/photo-1502672260266-1c1de2d9667b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
            ].map((prop, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative rounded-xl overflow-hidden mb-3 aspect-[4/3]">
                  <img src={prop.img} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button className="absolute top-3 right-3 p-1.5 bg-white/80 rounded-full hover:bg-white text-slate-600 hover:text-rose-500 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-bold text-lg text-slate-900">{prop.price}</h3>
                <p className="font-medium text-slate-800 text-sm mb-1">{prop.title}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Maximize className="w-3 h-3"/> {prop.specs.split('•')[0]}</span>
                  <span className="flex items-center gap-1"><BedDouble className="w-3 h-3"/> {prop.specs.split('•')[1]}</span>
                  <span className="flex items-center gap-1"><Bath className="w-3 h-3"/> {prop.specs.split('•')[2]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Progetti e sviluppi */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Progetti e sviluppi</h2>
            <button className="text-sm font-medium text-blue-600 hover:underline">Vedi tutti</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
               { title: 'Porto di Monopoli', desc: 'Riqualificazione area porto', img: 'https://images.unsplash.com/photo-1544458920-802525141029?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
               { title: 'Nuovo Polo scolastico', desc: 'Scuola primaria e secondaria', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
               { title: 'Parco Costa Sud', desc: 'Nuova area verde attrezzata', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
               { title: 'Piano Urbano Mobilità', desc: 'Mobilità sostenibile', img: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
            ].map((proj, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="rounded-xl overflow-hidden mb-3 h-32">
                  <img src={proj.img} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900">{proj.title}</h3>
                <p className="text-xs text-slate-500">{proj.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Approfondimenti */}
        <section>
           <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Approfondimenti su Monopoli</h2>
            <button className="text-sm font-medium text-blue-600 hover:underline">Vedi tutti gli articoli</button>
          </div>
          <div className="flex gap-4 mb-6 border-b border-slate-200">
            <button className="pb-2 border-b-2 border-slate-900 font-medium text-sm">Articoli</button>
            <button className="pb-2 text-slate-500 font-medium text-sm">Guide</button>
            <button className="pb-2 text-slate-500 font-medium text-sm">Notizie</button>
            <button className="pb-2 text-slate-500 font-medium text-sm">Eventi</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {[
               { title: 'Monopoli: turismo in crescita', date: '12 Maggio 2024', img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
               { title: 'Investire a Monopoli nel 2024', date: '5 Maggio 2024', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
               { title: 'Il centro storico si rinnova', date: '28 Aprile 2024', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
               { title: 'Monopoli tra mare e cultura', date: '20 Aprile 2024', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
            ].map((art, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="rounded-xl overflow-hidden mb-3 h-40">
                  <img src={art.img} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1 leading-snug">{art.title}</h3>
                <p className="text-xs text-slate-500">{art.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comuni vicini */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Comuni vicini</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
               { name: 'Polignano a Mare', dist: '8 km', img: 'https://images.unsplash.com/photo-1627409594024-e6922650058e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
               { name: 'Conversano', dist: '12 km', img: 'https://images.unsplash.com/photo-1610016302534-6f67f1c968d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
               { name: 'Castellana Grotte', dist: '15 km', img: 'https://images.unsplash.com/photo-1549420063-e38053f3e1a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
               { name: 'Alberobello', dist: '18 km', img: 'https://images.unsplash.com/photo-1563969567926-267f53f932e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
               { name: 'Fasano', dist: '22 km', img: 'https://images.unsplash.com/photo-1533588497677-70335bbfa216?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
            ].map((comune, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="rounded-full overflow-hidden mb-3 aspect-square max-w-[120px] mx-auto">
                  <img src={comune.img} alt={comune.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-semibold text-sm text-slate-900 text-center">{comune.name}</h3>
                <p className="text-xs text-slate-500 text-center">{comune.dist}</p>
              </div>
            ))}
          </div>
        </section>

      </main>
      
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-xs mt-12">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-4">
              <span>Home &gt; Territori &gt; Monopoli</span>
           </div>
           <div className="flex gap-4">
             <a href="#" className="hover:text-white">Privacy</a>
             <a href="#" className="hover:text-white">Cookie Policy</a>
             <a href="#" className="hover:text-white">Termini e condizioni</a>
           </div>
        </div>
      </footer>
    </div>
  );
}
