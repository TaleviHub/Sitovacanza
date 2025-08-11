import React, { useState } from 'react'

// ==========================
// FONT & THEME (no librerie)
// ==========================
const globalStyles = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Montserrat:wght@400;500;600&display=swap');
:root{
  --head: 'Playfair Display', serif;
  --body: 'Montserrat', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  --ink:#0b3d4b; --muted:#5b6b73; --line:#e5e7eb; --brand:#0ea5e9; --sand:#f6f3ee; --card:#ffffff;
}
*{box-sizing:border-box}
html,body,#root{height:100%}
body{margin:0; font-family:var(--body); color:var(--ink); background:linear-gradient(180deg,#f0fbff,#ffffff 30%)}
a{color:#0369a1; text-decoration:none}
a:hover{text-decoration:underline}

@keyframes fadeInUp{0%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:none}}
.card{border:1px solid var(--line); background:var(--card); border-radius:18px; padding:14px; box-shadow:0 10px 30px rgba(2,6,23,.07)}
.btn{padding:10px 14px; border-radius:999px; border:1px solid #dbeafe; background:#fff; color:#0b3d4b; cursor:pointer; transition:all .2s}
.btn[aria-pressed="true"]{background:var(--brand); color:#fff; transform:translateY(-1px)}
.chip{display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border-radius:999px;background:#fff;border:1px solid var(--line)}
.gallery{display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:10px}
.gallery img{width:100%; height:120px; object-fit:cover; border-radius:14px}
.small{font-size:12px; color:#6b7280}
`;

// ==========================
// DATA (itinerario + immagini + extra)
// ==========================
const gmap = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

const CITY = {
  Sevilla:{ hue:24 },
  Cadice:{ hue:197 },
  Tarifa:{ hue:200 },
  Gibilterra:{ hue:160 },
  Malaga:{ hue:45 },
}

const itinerary = [
  { date:'2025-08-19', city:'Sevilla', title:'Arrivo + check‑in Hesperia', hotel:{name:'Hesperia Sevilla', link:gmap('Hesperia Sevilla')}, blocks:[
    { time:'Mattina', items:['Volo Bologna → Siviglia','Ritiro auto'] },
    { time:'Pomeriggio (caldo)', items:['Check‑in','Piscina','Siesta'] },
    { time:'Sera', items:['Passeggiata Nervión','Tapas leggere'] },
  ]},
  { date:'2025-08-20', city:'Sevilla', title:'Alcázar + Cattedrale (AM) · Metropol Parasol (tramonto)', blocks:[
    { time:'Mattina (fresco)', items:['Reales Alcázares','Cattedrale','Giralda'] },
    { time:'Pomeriggio (caldo)', items:['Piscina + siesta'] },
    { time:'Sera', items:['Metropol Parasol','Cena in centro'] },
  ]},
  { date:'2025-08-21', city:'Sevilla', title:'Plaza de España · Parque María Luisa · Triana', blocks:[
    { time:'Mattina (fresco)', items:['Plaza de España','Parque María Luisa'] },
    { time:'Pomeriggio (caldo)', items:['Piscina + caffè ghiacciato'] },
    { time:'Sera', items:['Mercado de Triana','Passeggiata Guadalquivir'] },
  ]},
  { date:'2025-08-22', city:'Cadice / Tarifa → Gibilterra', title:'Cádiz (AM) + Tarifa (spiaggia) → notte a Gibilterra', hotel:{name:'NH Campo de Gibraltar (La Línea)', link:gmap('NH Campo de Gibraltar, La Línea')}, blocks:[
    { time:'Mattina (fresco)', items:['Drive Siviglia → Cádiz ~1h20','Centro storico','Torre Tavira'] },
    { time:'Pomeriggio', items:['Tarifa: spiaggia / Dune di Bolonia (opz.)'] },
    { time:'Sera', items:['Arrivo La Línea / Gibilterra','Check‑in + piscina'] },
  ]},
  { date:'2025-08-23', city:'Gibilterra → Malaga', title:'Upper Rock + Grotte → Málaga', hotel:{name:'H10 Croma Málaga', link:gmap('H10 Croma Málaga')}, blocks:[
    { time:'Mattina (fresco)', items:["Gibraltar Nature Reserve","St. Michael's Cave","Main Street"] },
    { time:'Pomeriggio', items:['Drive → Málaga ~1h40','Check‑in + piscina'] },
    { time:'Sera', items:['Porto di Málaga','Gelato'] },
  ]},
  { date:'2025-08-24', city:'Malaga', title:'Alcazaba + Cattedrale (AM) · Spiaggia La Malagueta (PM)', blocks:[
    { time:'Mattina (fresco)', items:['Alcazaba','Cattedrale','Centro storico'] },
    { time:'Pomeriggio (caldo)', items:['Spiaggia La Malagueta','Piscina hotel'] },
    { time:'Sera', items:['Cena a Pedregalejo'] },
  ]},
  { date:'2025-08-25', city:'Malaga / Benalmádena', title:'Colomares (AM) · relax (PM)', blocks:[
    { time:'Mattina (fresco)', items:['Castillo de Colomares','Funivia (opz.)'] },
    { time:'Pomeriggio', items:['Rientro a Málaga','Shopping / tuffo'] },
    { time:'Sera', items:['Cena finale'] },
  ]},
  { date:'2025-08-26', city:'Malaga', title:'Check‑out · riconsegna auto · volo', blocks:[
    { time:'Mattina', items:['Colazione','Check‑out H10 Croma','Consegna auto aeroporto'] },
    { time:'Pomeriggio', items:['Volo di rientro'] },
  ]},
]

const APERITIVO = {
  Sevilla:[{name:'La Terraza del EME', link:gmap('La Terraza del EME Sevilla')},{name:'Pura Vida Rooftop', link:gmap('Pura Vida Terraza Sevilla')}],
  Cadice:[{name:'Parador Atlántico Rooftop', link:gmap('Parador de Cadiz rooftop')},{name:'La Quilla (La Caleta)', link:gmap('La Quilla La Caleta')}],
  Tarifa:[{name:'Arte Vida – Chiringuito', link:gmap('Hotel Arte Vida Tarifa')},{name:'Waikiki Beach', link:gmap('Waikiki Beach Tarifa')}],
  Gibilterra:[{name:'Sunborn Sky Bar', link:gmap('Sunborn Gibraltar Sky Bar')},{name:'The Rock Hotel Terrace', link:gmap('The Rock Hotel Gibraltar terrace')}],
  Malaga:[{name:'Ático – AC Hotel', link:gmap('AC Hotel Malaga Palacio Atico')},{name:'La Terraza de Valeria', link:gmap('La Terraza de Valeria Malaga')}],
}

// Gallerie: immagini primarie + fallback automatico (Picsum seeded)
const CITY_GALLERY = {
  Sevilla:[
    'https://images.unsplash.com/photo-1544473244-f6895e69ad87?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200',
  ],
  Cadice:[
    'https://images.unsplash.com/photo-1602416011429-6fd678c8a9bf?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1598262503628-7c2d0c8dfe8a?auto=format&fit=crop&w=1200',
  ],
  Tarifa:[
    'https://images.unsplash.com/photo-1598884439132-7a820ee974a8?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1568880230853-3f6b31dadd39?auto=format&fit=crop&w=1200',
  ],
  Gibilterra:[
    'https://images.unsplash.com/photo-1600961844681-6a40f1e6a1bf?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1553895501-af5b7d973a5d?auto=format&fit=crop&w=1200',
  ],
  Malaga:[
    'https://images.unsplash.com/photo-1616703373126-0a0622a34f38?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1615373148602-4bfb50e0f7b3?auto=format&fit=crop&w=1200',
  ],
}

// EXTRA (ricercati e aggiornabili)
const EXTRA_DATA = {
  '2025-08-19': [
    { label:'Setas di Siviglia (tramonto)', link:gmap('Metropol Parasol'), tag:'vista' },
    { label:'Rooftop Pura Vida', link:gmap('Pura Vida Terraza Sevilla'), tag:'aperitivo' },
    { label:'Barrio de Santa Cruz (serale soft)', link:gmap('Barrio Santa Cruz Sevilla'), tag:'passeggiata' },
  ],
  '2025-08-20': [
    { label:'Real Alcázar — biglietti online', link:'https://realalcazarsevilla.cliqueo.es/es', tag:'prenota' },
    { label:'Cattedrale + Giralda — info orari', link:'https://www.catedraldesevilla.es/en/cultural-visit/schedules-and-rates/', tag:'UNESCO' },
    { label:'Casa de Pilatos (mudéjar)', link:gmap('Casa de Pilatos'), tag:'palazzo' },
    { label:'Museo de Bellas Artes (fresco)', link:gmap('Museo de Bellas Artes Sevilla'), tag:'indoor' },
  ],
  '2025-08-21': [
    { label:'Barchette Plaza de España', link:gmap('Plaza de España barcas'), tag:'romantico' },
    { label:'Mercado de Triana (tapas)', link:gmap('Mercado de Triana'), tag:'food' },
    { label:'Crociera al tramonto sul Guadalquivir', link:gmap('Crucero Guadalquivir atardecer'), tag:'tramonto' },
  ],
  '2025-08-22': [
    { label:'Torre Tavira + Camera Obscura (Cádiz)', link:'https://torretavira.com/en/visiting-the-tavira-tower/', tag:'vista' },
    { label:'Playa di La Caleta (Cádiz)', link:gmap('Playa La Caleta Cadiz'), tag:'spiaggia' },
    { label:'Duna di Bolonia (Monumento Naturale)', link:gmap('Duna de Bolonia'), tag:'natura' },
    { label:'Rovine di Baelo Claudia', link:'https://www.playadebolonia.es/que-ver/ruinas-de-baelo-claudia/', tag:'archeologia' },
  ],
  '2025-08-23': [
    { label:'Upper Rock Nature Reserve', link:'https://naturereserve.gi/', tag:'pass' },
    { label:"St. Michael’s Cave (indoor)", link:'https://gibraltar.com/en/travel/see-and-do/upper-rock-nature-reserve/saint-michaels-cave.php', tag:'indoor' },
    { label:'Windsor Suspension Bridge / Skywalk', link:gmap('Windsor Suspension Bridge Gibraltar'), tag:'panorama' },
  ],
  '2025-08-24': [
    { label:'Alcazaba + Teatro Romano', link:gmap('Alcazaba Malaga'), tag:'storico' },
    { label:'Museo Picasso Málaga', link:gmap('Museo Picasso Malaga'), tag:'indoor' },
    { label:'Centre Pompidou (il cubo)', link:gmap('Centre Pompidou Malaga'), tag:'arte' },
    { label:'Passeggiata e aperitivo a Muelle Uno', link:gmap('Muelle Uno Malaga'), tag:'tramonto' },
  ],
  '2025-08-25': [
    { label:'Castillo de Colomares (fiabesco)', link:gmap('Castillo de Colomares'), tag:'architettura' },
    { label:'Mijas Pueblo (bianco) + mirador', link:gmap('Mijas Pueblo'), tag:'borghi' },
    { label:'Castillo de Gibralfaro (tramonto)', link:gmap('Castillo de Gibralfaro'), tag:'vista' },
  ],
}

// ==========================
// UI HELPERS
// ==========================
function Section({title, subtitle, children}){
  return (
    <section style={{maxWidth:1180, margin:'0 auto', padding:'28px 18px'}}>
      <h2 style={{fontFamily:'var(--head)', fontSize:36, margin:'0 0 6px'}}>{title}</h2>
      {subtitle && <div className="small" style={{marginBottom:10}}>{subtitle}</div>}
      {children}
    </section>
  )
}

function Pill({children}){
  return <span className="chip" style={{boxShadow:'0 4px 14px rgba(14,165,233,.18)'}}>{children}</span>
}

function CityGallery({city}){
  const imgs = CITY_GALLERY[city] || []
  if(!imgs.length) return null
  return (
    <div className="gallery" style={{marginTop:10}}>
      {imgs.map((src,i)=> (
        <img
          key={i}
          src={src}
          alt={city+" photo"}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e)=>{ e.currentTarget.onerror=null; e.currentTarget.src=`https://picsum.photos/seed/${encodeURIComponent(city+'-'+i)}/800/600` }}
        />
      ))}
    </div>
  )
}

function ExtraButton({date}){
  const [open, setOpen] = useState(false)
  const list = EXTRA_DATA[date] || []
  return (
    <div style={{marginTop:10}}>
      <button className="btn" onClick={()=>setOpen(true)}>➕ Attività extra</button>
      {open && (
        <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,.25)', display:'grid', placeItems:'center', zIndex:50}} onClick={()=>setOpen(false)}>
          <div className="card" style={{maxWidth:720, width:'92%', padding:'16px 16px 18px'}} onClick={(e)=>e.stopPropagation()}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <b>Attività extra del giorno</b>
              <button className="btn" onClick={()=>setOpen(false)}>Chiudi</button>
            </div>
            <div style={{marginTop:10, display:'grid', gap:8}}>
              {list.map(x => (
                <div key={x.label} style={{display:'flex', gap:10, alignItems:'center', border:'1px dashed var(--line)', borderRadius:10, padding:'8px 10px', background:'#fff'}}>
                  <span style={{fontWeight:600}}>{x.label}</span>
                  <a href={x.link} target="_blank" rel="noreferrer" className="small">mappa/info</a>
                  <span className="small" style={{marginLeft:'auto'}}>#{x.tag}</span>
                </div>
              ))}
              {list.length===0 && <div className="small">Nessuna proposta extra per questo giorno</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ==========================
// MAIN COMPONENT
// ==========================
export default function App(){
  const [status, setStatus] = useState('ok') // ok | too-hot | tired
  const [mode, setMode] = useState('auto')   // auto | max-relax | packed
  const heroPrimary = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000';

  return (
    <div>
      <style>{globalStyles}</style>

      {/* HERO con fallback immagine */}
      <header style={{position:'relative', overflow:'hidden', color:'#063341'}}>
        <div style={{position:'absolute', inset:0, overflow:'hidden', opacity:.22}}>
          <img src={heroPrimary} alt="Mare di Spagna" style={{width:'100%', height:'100%', objectFit:'cover'}} referrerPolicy="no-referrer"
               onError={(e)=>{ e.currentTarget.onerror=null; e.currentTarget.src='https://picsum.photos/seed/andalucia-sea/2000/1200' }} />
        </div>
        <div style={{position:'relative', backdropFilter:'blur(2px)', background:'linear-gradient(180deg, rgba(186,230,253,.85), rgba(224,242,254,.85))'}}>
          <div style={{maxWidth:1180, margin:'0 auto', padding:'38px 18px'}}>
            <div style={{display:'flex', gap:12, flexWrap:'wrap', alignItems:'center'}}>
              <Pill>Andalucia · 19–26 ago 2025</Pill>
              <span className="chip">Siviglia 3N</span>
              <span className="chip">Cádiz/Tarifa daytrip</span>
              <span className="chip">Gibilterra 1N</span>
              <span className="chip">Málaga 3N</span>
            </div>
            <h1 style={{fontFamily:'var(--head)', fontSize:50, margin:'12px 0 6px', letterSpacing:.2}}>Mia Vacanza in <span style={{color:'#0369a1'}}>Andalucia</span></h1>
            <p style={{maxWidth:760}}>Itinerario <b>interattivo</b> e <b>heat‑safe</b>: visite al mattino/sera, <u>piscina</u> nelle ore più calde, mare sempre a portata. Scegli il tuo stato per rimodulare al volo.</p>

            <div style={{display:'flex', gap:10, flexWrap:'wrap', marginTop:12}}>
              <button className="btn" aria-pressed={status==='ok'} onClick={()=>setStatus('ok')}>✅ Tutto ok</button>
              <button className="btn" aria-pressed={status==='too-hot'} onClick={()=>setStatus('too-hot')}>🔥 Troppo caldo</button>
              <button className="btn" aria-pressed={status==='tired'} onClick={()=>setStatus('tired')}>😴 Siamo stanchi</button>
              <span style={{width:1, background:'var(--line)'}}/>
              <button className="btn" aria-pressed={mode==='auto'} onClick={()=>setMode('auto')}>Auto</button>
              <button className="btn" aria-pressed={mode==='max-relax'} onClick={()=>setMode('max-relax')}>Max Relax</button>
              <button className="btn" aria-pressed={mode==='packed'} onClick={()=>setMode('packed')}>Packed</button>
            </div>
          </div>
        </div>
      </header>

      {/* CLIMA/PISCINE + GALLERIE */}
      <Section title="Clima, pause e piscine" subtitle="Linea guida: pausa 15–18 con piscina/indoor · visite al mattino e al tramonto">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))', gap:12}}>
          {Object.entries(CITY).map(([name, cfg])=> (
            <div key={name} className="card" style={{animation:'fadeInUp .45s both', borderColor:'hsl('+cfg.hue+' 70% 80%)'}}>
              <div style={{fontWeight:700, marginBottom:6}}>{name}</div>
              <div className="small">Piscina hotel • Consiglio: pausa 15–18</div>
              <CityGallery city={name}/>
            </div>
          ))}
        </div>
      </Section>

      {/* ITINERARIO + ATTIVITÀ EXTRA */}
      <Section title="Itinerario giorno per giorno">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(320px,1fr))', gap:14}}>
          {itinerary.map((day, idx)=>{
            const hue = (CITY[day.city.split(' ')[0]]?.hue ?? 200)
            const blocks = transform(day.blocks, status, mode)
            const dateLabel = new Date(day.date).toLocaleDateString('it-IT',{weekday:'long', day:'2-digit', month:'short'})

            return (
              <div key={day.date} className="card" style={{animation:'fadeInUp .45s both', borderColor:'hsl('+hue+' 70% 80%)'}}>
                <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8}}>
                  <div style={{fontWeight:800, color:'hsl('+hue+' 80% 28%)'}}>{dateLabel}</div>
                  <div className="small">#{String(idx+1).padStart(2,'0')}</div>
                </div>

                <div style={{fontWeight:600, marginBottom:8}}>{day.title}</div>
                {day.hotel && (
                  <div className="small" style={{marginBottom:8}}>🏨 <a href={day.hotel.link} target="_blank" rel="noreferrer">{day.hotel.name}</a> · piscina</div>
                )}

                <div style={{display:'grid', gap:8}}>
                  {blocks.map((b)=>{
                    const isHot = b.time.toLowerCase().includes('caldo')
                    return (
                      <div key={b.time} style={{border:'1px solid var(--line)', borderRadius:12, padding:10, background:isHot? 'linear-gradient(180deg,#fff7ed,#fff)':'#fff'}}>
                        <div style={{fontWeight:700}}>{b.time}{isHot? ' · Heat‑safe: pool/siesta':''}</div>
                        <ul style={{margin:'6px 0 0 16px'}}>
                          {b.items.map(it => <li key={it}>{it}</li>)}
                        </ul>
                      </div>
                    )
                  })}
                </div>

                {/* Pulsante e pannello extra */}
                <ExtraButton date={day.date} />
              </div>
            )
          })}
        </div>
      </Section>

      {/* APERITIVI */}
      <Section title="Aperitivi mozzafiato">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px,1fr))', gap:12}}>
          {Object.entries(APERITIVO).map(([city, spots])=> (
            <div key={city} className="card">
              <div style={{fontFamily:'var(--head)', fontWeight:700, marginBottom:8}}>{city}</div>
              <ul style={{margin:'6px 0 0 16px'}}>
                {spots.map(s=> (
                  <li key={s.name}><a href={s.link} target="_blank" rel="noreferrer">{s.name}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{borderTop:'1px solid var(--line)', padding:'18px', background:'#fff', color:'#475569'}}>
        <div style={{maxWidth:1180, margin:'0 auto', display:'flex', gap:10, justifyContent:'space-between', alignItems:'center', flexWrap:'wrap'}}>
          <div>Creato per <b>Mia Vacanza in Andalucia</b> · Agosto 2025</div>
          <div style={{display:'flex', gap:10, flexWrap:'wrap'}}>
            <a href={gmap('Hesperia Sevilla')} target="_blank" rel="noreferrer">Hesperia Sevilla</a>
            <a href={gmap('NH Campo de Gibraltar, La Línea')} target="_blank" rel="noreferrer">NH Campo de Gibraltar</a>
            <a href={gmap('H10 Croma Málaga')} target="_blank" rel="noreferrer">H10 Croma Málaga</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ==========================
// LOGIC (adattamento caldo/stanchezza + modalità)
// ==========================
function transform(blocks, status, mode){
  let out = blocks.map(b=> ({...b, items:[...b.items]}))
  if(status==='too-hot'){
    out.forEach(b=>{ if(/pomeriggio/i.test(b.time) && !/caldo/i.test(b.time)) b.time += ' (sposta dopo le 19:00)' })
  }
  if(status==='tired'){
    out.forEach(b=>{
      if(/mattina/i.test(b.time)) b.items = b.items.length? ['Highlight: '+b.items[0], 'Ritmo lento'] : ['Ritmo lento']
      if(/pomeriggio/i.test(b.time) && !/piscina|siesta/i.test(b.items.join(' '))) b.items.unshift('Piscina/relax')
    })
  }
  if(mode==='max-relax'){
    out = out.filter(b=> !/sera/i.test(b.time) || b.items.join(' ').toLowerCase().includes('passeggiata'))
  }
  if(mode==='packed'){
    out.forEach(b=>{ if(/mattina/i.test(b.time) && b.items.length<3) b.items.push('Extra highlight vicino') })
  }
  return out
}
