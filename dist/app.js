const STORAGE_KEY = 'mi-ruta-v1';
const icon = (name) => {
  const icons = {
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="m3 6 5-3 8 3 5-3v15l-5 3-8-3-5 3V6Z"/><path d="M8 3v15M16 6v15"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="m7 14 5-5 5 5"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M13.5 6.5 17.5 10.5M4 20l4.5-1 10-10a2.8 2.8 0 0 0-4-4l-10 10L4 20Z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 20h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4m0 0 5 5m-5-5L7 9M5 20h14"/></svg>',
    magic: '<svg viewBox="0 0 24 24"><path d="m14 4 6 6L8 22H2v-6L14 4Z"/><path d="m13 5 6 6M6 4v4M4 6h4M18 16v5M15.5 18.5h5"/></svg>',
    walk: '<svg viewBox="0 0 24 24"><circle cx="14" cy="4" r="2"/><path d="m10 21 2-7-3-3m3-4 3 3 4 1m-5-4-3 3-3 5m6 0 4 6"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
    museum: '<svg viewBox="0 0 24 24"><path d="m3 9 9-5 9 5M5 10v7m4-7v7m6-7v7m4-7v7M3 20h18"/></svg>',
    food: '<svg viewBox="0 0 24 24"><path d="M7 3v7m3-7v7M7 7h3m-1.5 3v11M16 3v18m0-18c3 2 4 5 4 8h-4"/></svg>',
    shop: '<svg viewBox="0 0 24 24"><path d="M5 8h14l1 13H4L5 8Zm4 0V6a3 3 0 0 1 6 0v2"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>'
  };
  return icons[name] || icons.pin;
};

const seed = {
  trip: { name: 'Londres & Brujas', start: '2026-12-12', end: '2026-12-17', pace: 'normal' },
  cities: [
    { id: 'london', name: 'Londres', flag: '🇬🇧', start: '2026-12-12', end: '2026-12-15' },
    { id: 'bruges', name: 'Brujas', flag: '🇧🇪', start: '2026-12-16', end: '2026-12-17' }
  ],
  places: [
    { id: 'p1', name: 'Tower of London', city: 'london', category: 'visita', priority: 'must', duration: 150, address: 'Tower Hill, London', day: '2026-12-12', time: '09:30', notes: '' },
    { id: 'p2', name: 'Borough Market', city: 'london', category: 'comida', priority: 'must', duration: 90, address: '8 Southwark St, London', day: '2026-12-12', time: '13:00', notes: '' },
    { id: 'p3', name: 'Tate Modern', city: 'london', category: 'museo', priority: 'like', duration: 120, address: 'Bankside, London', day: '2026-12-12', time: '15:30', notes: '' },
    { id: 'p4', name: 'British Museum', city: 'london', category: 'museo', priority: 'must', duration: 150, address: 'Great Russell St, London', day: '2026-12-13', time: '10:00', notes: '' },
    { id: 'p5', name: 'Covent Garden', city: 'london', category: 'tienda', priority: 'like', duration: 90, address: 'Covent Garden, London', day: '2026-12-13', time: '14:00', notes: '' },
    { id: 'p6', name: 'West End', city: 'london', category: 'experiencia', priority: 'must', duration: 180, address: 'West End, London', day: '2026-12-13', time: '19:00', notes: 'Elegir obra y comprar entradas' },
    { id: 'p7', name: 'Camden Market', city: 'london', category: 'comida', priority: 'like', duration: 120, address: 'Camden Lock Pl, London', day: '', time: '', notes: '' },
    { id: 'p8', name: 'Grote Markt', city: 'bruges', category: 'visita', priority: 'must', duration: 90, address: 'Markt, Brugge', day: '2026-12-16', time: '10:00', notes: '' },
    { id: 'p9', name: 'Paseo por los canales', city: 'bruges', category: 'experiencia', priority: 'must', duration: 75, address: 'Rozenhoedkaai, Brugge', day: '2026-12-16', time: '12:00', notes: '' },
    { id: 'p10', name: 'The Chocolate Line', city: 'bruges', category: 'tienda', priority: 'like', duration: 45, address: 'Simon Stevinplein 19, Brugge', day: '', time: '', notes: '' }
  ]
};

let state = loadState();
let view = 'route';
let selectedDay = state.trip.start;
let placeFilter = 'all';

function loadState() {
  try {
    const data=JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(seed);
    const repaired=repairAssignments(data);
    if(repaired) localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
    return data;
  }
  catch { return structuredClone(seed); }
}
function repairAssignments(data) {
  let repaired=0;
  (data.places||[]).forEach(place=>{if(!place.day)return;const valid=(data.cities||[]).some(city=>place.day>=city.start&&place.day<=city.end&&city.id===place.city);if(!valid){place.day='';place.time='';repaired++;}});
  return repaired;
}
function saveState(message) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (message) toast(message);
}
function datesBetween(start, end) {
  const result = [];
  const date = new Date(start + 'T12:00:00');
  const last = new Date(end + 'T12:00:00');
  while (date <= last) { result.push(date.toISOString().slice(0,10)); date.setDate(date.getDate() + 1); }
  return result;
}
function formatDate(value, style = 'short') {
  const d = new Date(value + 'T12:00:00');
  return new Intl.DateTimeFormat('es-MX', style === 'full' ? { weekday:'long', day:'numeric', month:'long' } : { weekday:'short', day:'numeric' }).format(d);
}
function citiesForDay(day) { return state.cities.filter(city => day >= city.start && day <= city.end); }
function cityForDay(day) { const matches=citiesForDay(day);return matches[matches.length-1]||{id:'',name:'Sin ciudad asignada',flag:'📍'}; }
function cityName(id) { return state.cities.find(c => c.id === id)?.name || 'Sin ciudad'; }
function uniqueCities() { return [...new Map(state.cities.map(c => [c.id,c])).values()]; }
function cityIdentity(name) {
  const clean=String(name||'').trim();
  const id=clean.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const known={londres:['london','🇬🇧'],london:['london','🇬🇧'],brujas:['bruges','🇧🇪'],bruges:['bruges','🇧🇪']};
  const match=known[clean.toLowerCase()];
  return {id:match?.[0]||id,flag:match?.[1]||'🌍'};
}
function categoryName(cat) { return ({visita:'Visita',museo:'Museo',comida:'Comida',tienda:'Tienda',experiencia:'Experiencia'})[cat] || cat; }
function categoryIcon(cat) { return ({museo:'museum',comida:'food',tienda:'shop',experiencia:'star'})[cat] || 'pin'; }
function durationText(min) { if (min < 60) return `${min} min`; const h = Math.floor(min/60), m=min%60; return m ? `${h} h ${m} min` : `${h} h`; }
function escapeHTML(value='') { return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }

function render() {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  const app = document.querySelector('#app');
  app.innerHTML = view === 'route' ? renderRoute() : view === 'places' ? renderPlaces() : renderTrip();
  bindViewEvents();
}

function hero(title, subtitle, eyebrow='Tu próximo viaje') {
  return `<section class="hero"><div class="hero-copy"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${subtitle}</p></div></section>`;
}
function tripSummary() {
  const days = datesBetween(state.trip.start, state.trip.end).length;
  return `<aside class="trip-summary"><div class="route-line"><span></span>${state.cities.map(c=>escapeHTML(c.name)).join('<i></i>')}</div><button class="summary-edit" id="editDatesQuick">${icon('edit')} Editar fechas</button><h2>${escapeHTML(state.trip.name)}</h2><p>${formatDate(state.trip.start)} – ${formatDate(state.trip.end)}</p><div class="route-stats"><div><strong>${days}</strong>días</div><div><strong>${state.places.length}</strong>lugares</div><div><strong>${state.cities.length}</strong>ciudades</div></div></aside>`;
}

function renderRoute() {
  const days = datesBetween(state.trip.start, state.trip.end);
  if (!days.includes(selectedDay)) selectedDay = days[0];
  const city = cityForDay(selectedDay);
  const dayCities = citiesForDay(selectedDay);
  const places = state.places.filter(p => p.day === selectedDay).sort((a,b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
  const total = places.reduce((s,p)=>s+p.duration,0);
  return `${hero('Tu viaje, día a día.', 'Todo lo que quieres conocer, ordenado en una ruta flexible y fácil de cambiar.')}
    <div class="route-content">
      ${tripSummary()}
      <section class="day-panel">
        <div class="section-head"><div><h2>Plan diario</h2><p class="muted">Toca las flechas para ajustar el orden.</p></div><button class="button button-primary button-small" id="addPlaceRoute">${icon('plus')} Lugar</button></div>
        <div class="date-tabs" aria-label="Días del viaje">${days.map(d=>`<button class="date-pill ${d===selectedDay?'active':''}" data-day="${d}"><span>${formatDate(d).split(' ')[0]}</span><strong>${new Date(d+'T12:00:00').getDate()}</strong></button>`).join('')}</div>
        <div class="day-card">
          <div class="day-card-head"><div><h2>${dayCities.length?dayCities.map(item=>`${item.flag} ${escapeHTML(item.name)}`).join(' → '):`${city.flag} ${escapeHTML(city.name)}`}</h2><p>${formatDate(selectedDay,'full')} · ${places.length} paradas · ${durationText(total)}</p>${dayCities.length>1?'<span class="transfer-day">Día de traslado</span>':''}</div><button class="row-action" id="generateButton" title="Sugerir itinerario" aria-label="Sugerir itinerario">${icon('magic')}</button></div>
          ${places.length ? `<ol class="place-list">${places.map((p,i)=>`<li class="place-row"><span class="time">${p.time || '—'}</span><div class="place-main" data-edit="${p.id}"><h3>${escapeHTML(p.name)}</h3><div class="place-meta cat-${p.category}"><span class="dot"></span>${categoryName(p.category)} · ${durationText(p.duration)}</div></div><div class="row-actions"><button class="row-action" data-move="up" data-id="${p.id}" aria-label="Mover ${escapeHTML(p.name)} antes" ${i===0?'disabled':''}>${icon('up')}</button><button class="row-action" data-move="down" data-id="${p.id}" aria-label="Mover ${escapeHTML(p.name)} después" ${i===places.length-1?'disabled':''}>${icon('down')}</button><button class="row-action" data-map="${p.id}" aria-label="Abrir ruta en Google Maps">${icon('walk')}</button></div></li>`).join('')}</ol>` : `<div class="empty-state"><div class="empty-icon">${icon('map')}</div><h3>Este día está libre</h3><p class="muted">Añade lugares o deja que Mi Ruta prepare una sugerencia.</p><button class="button button-forest button-small" id="emptyGenerate">${icon('magic')} Crear sugerencia</button></div>`}
        </div>
      </section>
    </div>`;
}

function renderPlaces() {
  const filtered = placeFilter === 'all' ? state.places : state.places.filter(p => p.category === placeFilter);
  return `${hero('Tus lugares.', 'Guarda todo lo que no te quieres perder. Después lo acomodamos por día.', 'Ideas del viaje')}
    <div class="section-head"><div><h2>${state.places.length} lugares guardados</h2><p class="muted">${state.places.filter(p=>!p.day).length} aún sin planear</p></div><div class="actions-row"><button class="button button-secondary button-small" id="importMaps">${icon('map')} Maps</button><button class="button button-primary button-small" id="addPlace">${icon('plus')} Añadir</button></div></div>
    <div class="filters">${['all','visita','museo','comida','tienda','experiencia'].map(f=>`<button class="filter ${placeFilter===f?'active':''}" data-filter="${f}">${f==='all'?'Todos':categoryName(f)}</button>`).join('')}</div>
    <div class="places-grid">${filtered.map(p=>`<article class="place-card"><div class="category-icon ${p.category}">${icon(categoryIcon(p.category))}</div><div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(cityName(p.city))} · ${durationText(p.duration)}${p.day?' · '+formatDate(p.day):''}</p><span class="priority ${p.priority==='must'?'must':''}">${p.priority==='must'?'Imprescindible':'Me gustaría'}</span></div><button class="row-action" data-edit="${p.id}" aria-label="Editar ${escapeHTML(p.name)}">${icon('chevron')}</button></article>`).join('') || `<div class="empty-state"><h3>No hay lugares en esta categoría</h3></div>`}</div>`;
}

function renderTrip() {
  return `${hero('Tu viaje.', 'Ajusta las fechas y lleva una copia a cualquier otro teléfono.', 'Configuración')}
    <div class="trip-layout">
      <section class="info-card"><div class="section-head"><div><h2>${escapeHTML(state.trip.name)}</h2><p>${formatDate(state.trip.start,'full')} – ${formatDate(state.trip.end,'full')}</p></div><button class="row-action" id="editTrip" aria-label="Editar viaje">${icon('edit')}</button></div>
        ${state.cities.map(c=>`<div class="city-row"><span class="city-flag">${c.flag}</span><div><h3>${escapeHTML(c.name)}</h3><p>${formatDate(c.start)} – ${formatDate(c.end)}</p></div><span class="muted">${datesBetween(c.start,c.end).length} días</span></div>`).join('')}
      </section>
      <section class="info-card"><h2>Copia y comparte</h2><p class="muted">Los datos viven en este dispositivo. Exporta una copia para guardarla o abrirla en otro móvil.</p><div class="data-actions"><button class="button button-secondary" id="exportButton">${icon('download')} Exportar</button><button class="button button-secondary" id="importButton">${icon('upload')} Importar</button></div><button class="button button-danger" id="resetButton" style="width:100%;margin-top:10px">${icon('trash')} Restaurar ejemplo</button></section>
    </div>`;
}

function bindViewEvents() {
  document.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => { selectedDay=b.dataset.day; render(); }));
  document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => { placeFilter=b.dataset.filter; render(); }));
  document.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => openPlaceSheet(b.dataset.edit)));
  document.querySelectorAll('[data-map]').forEach(b => b.addEventListener('click', () => openMap(b.dataset.map)));
  document.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () => movePlace(b.dataset.id,b.dataset.move)));
  document.querySelector('#addPlace')?.addEventListener('click', () => openPlaceSheet());
  document.querySelector('#importMaps')?.addEventListener('click', openMapsImportSheet);
  document.querySelector('#addPlaceRoute')?.addEventListener('click', () => openPlaceSheet(null,selectedDay));
  document.querySelector('#generateButton')?.addEventListener('click', generateItinerary);
  document.querySelector('#emptyGenerate')?.addEventListener('click', generateItinerary);
  document.querySelector('#editTrip')?.addEventListener('click', openTripSheet);
  document.querySelector('#editDatesQuick')?.addEventListener('click', openTripSheet);
  document.querySelector('#exportButton')?.addEventListener('click', exportData);
  document.querySelector('#importButton')?.addEventListener('click', () => document.querySelector('#importFile').click());
  document.querySelector('#resetButton')?.addEventListener('click', () => { if(confirm('¿Restaurar los datos de ejemplo? Se reemplazarán tus cambios.')) { state=structuredClone(seed); selectedDay=state.trip.start; saveState('Datos de ejemplo restaurados'); render(); }});
}

function openPlaceSheet(id, defaultDay='') {
  const p = state.places.find(x=>x.id===id) || { name:'',city:cityForDay(defaultDay||selectedDay)?.id||state.cities[0].id,category:'visita',priority:'like',duration:90,address:'',day:defaultDay,time:'',notes:'' };
  showSheet(`<div class="sheet-head"><div><h2 id="sheetTitle">${id?'Editar lugar':'Añadir lugar'}</h2><p>Completa solo lo que te sea útil.</p></div><button class="sheet-close" data-close aria-label="Cerrar">${icon('close')}</button></div>
    <form id="placeForm" class="form-grid">
      <div class="field"><label for="placeName">Nombre</label><input id="placeName" name="name" value="${escapeHTML(p.name)}" placeholder="Ej. National Gallery" required autofocus></div>
      <div class="field-row"><div class="field"><label for="placeCity">Ciudad</label><select id="placeCity" name="city">${uniqueCities().map(c=>`<option value="${c.id}" ${p.city===c.id?'selected':''}>${escapeHTML(c.name)}</option>`).join('')}</select></div><div class="field"><label for="placeCategory">Categoría</label><select id="placeCategory" name="category">${['visita','museo','comida','tienda','experiencia'].map(c=>`<option value="${c}" ${p.category===c?'selected':''}>${categoryName(c)}</option>`).join('')}</select></div></div>
      <div class="field-row"><div class="field"><label for="placePriority">Prioridad</label><select id="placePriority" name="priority"><option value="must" ${p.priority==='must'?'selected':''}>Imprescindible</option><option value="like" ${p.priority==='like'?'selected':''}>Me gustaría</option></select></div><div class="field"><label for="placeDuration">Duración</label><select id="placeDuration" name="duration">${[30,45,60,75,90,120,150,180,240].map(d=>`<option value="${d}" ${p.duration===d?'selected':''}>${durationText(d)}</option>`).join('')}</select></div></div>
      <div class="field"><label for="placeAddress">Dirección o referencia</label><input id="placeAddress" name="address" value="${escapeHTML(p.address)}" placeholder="Dirección para abrir en Maps"></div>
      <div class="field-row"><div class="field"><label for="placeDay">Día</label><input id="placeDay" type="date" name="day" min="${state.trip.start}" max="${state.trip.end}" value="${p.day||''}"></div><div class="field"><label for="placeTime">Hora</label><input id="placeTime" type="time" name="time" value="${p.time||''}"></div></div>
      <div class="field"><label for="placeNotes">Notas</label><textarea id="placeNotes" name="notes" placeholder="Reserva, entradas, algo que recordar…">${escapeHTML(p.notes)}</textarea></div>
      <div class="form-actions">${id?`<button type="button" class="button button-danger" id="deletePlace">Eliminar</button>`:''}<button class="button button-primary" type="submit">${id?'Guardar cambios':'Añadir lugar'}</button></div>
    </form>`, () => {
      document.querySelector('#placeForm').addEventListener('submit', e => { e.preventDefault(); const data=Object.fromEntries(new FormData(e.target)); data.duration=Number(data.duration); if(id) Object.assign(p,data); else state.places.push({...data,id:'p'+Date.now()}); saveState(id?'Lugar actualizado':'Lugar añadido'); closeSheet(); render(); });
      document.querySelector('#deletePlace')?.addEventListener('click',()=>{ if(confirm(`¿Eliminar ${p.name}?`)){state.places=state.places.filter(x=>x.id!==p.id);saveState('Lugar eliminado');closeSheet();render();}});
    });
}

function openTripSheet() {
  const totalDays = datesBetween(state.trip.start,state.trip.end).length;
  let draftCities=state.cities.map((city,index)=>({...city,sourceId:city.id,segmentId:city.segmentId||`segment-${Date.now()}-${index}`}));
  showSheet(`<div class="sheet-head"><div><h2 id="sheetTitle">Fechas y duración</h2><p>Ajusta el total y los tramos del viaje.</p></div><button class="sheet-close" data-close aria-label="Cerrar">${icon('close')}</button></div><form id="tripForm" class="form-grid"><div class="field"><label for="tripName">Nombre del viaje</label><input id="tripName" name="name" value="${escapeHTML(state.trip.name)}" required></div><div class="field-row"><div class="field"><label for="tripStart">Inicio</label><input id="tripStart" type="date" name="start" value="${state.trip.start}" required></div><div class="field"><label for="tripEnd">Final</label><input id="tripEnd" type="date" name="end" value="${state.trip.end}" required></div></div><div class="duration-control"><div><span>Duración total</span><strong id="durationLabel">${totalDays} ${totalDays===1?'día':'días'}</strong></div><div class="stepper"><button type="button" id="daysMinus" aria-label="Reducir un día">−</button><input id="tripDays" type="number" min="1" max="60" value="${totalDays}" aria-label="Duración total en días"><button type="button" id="daysPlus" aria-label="Añadir un día">+</button></div></div><p class="form-note">Al cambiar el total, ajustaremos automáticamente la fecha final.</p><div class="form-divider"><span>Tramos del viaje</span></div><div id="citySegments" class="city-segments"></div><p class="form-note transfer-note">Un día de traslado puede ser el final de una ciudad y el inicio de la siguiente.</p><button type="button" class="button button-secondary add-city-button" id="addCitySegment">${icon('plus')} Agregar ciudad</button><datalist id="citySuggestions"><option value="Londres"><option value="Brujas"></datalist><div class="field"><label for="tripPace">Ritmo</label><select id="tripPace" name="pace"><option value="relaxed" ${state.trip.pace==='relaxed'?'selected':''}>Relajado</option><option value="normal" ${state.trip.pace==='normal'?'selected':''}>Normal</option><option value="intense" ${state.trip.pace==='intense'?'selected':''}>Intenso</option></select></div><div class="form-actions"><button class="button button-primary" type="submit">Guardar recorrido</button></div></form>`,()=>{
    const start=document.querySelector('#tripStart'),end=document.querySelector('#tripEnd'),days=document.querySelector('#tripDays'),label=document.querySelector('#durationLabel');
    const renderSegments=()=>{
      const container=document.querySelector('#citySegments');
      container.innerHTML=draftCities.map((city,index)=>`<article class="city-segment"><div class="city-segment-head"><span><b>${city.flag||'🌍'}</b> Tramo ${index+1}</span>${draftCities.length>1?`<button type="button" data-remove-segment="${index}" aria-label="Quitar ${escapeHTML(city.name||'ciudad')}">${icon('trash')}</button>`:''}</div><div class="field"><label for="segmentName${index}">Ciudad</label><input id="segmentName${index}" list="citySuggestions" data-segment-name="${index}" value="${escapeHTML(city.name)}" placeholder="Ej. Londres" required></div><div class="field-row"><div class="field"><label for="segmentStart${index}">Desde</label><input id="segmentStart${index}" data-segment-start="${index}" type="date" value="${city.start}" required></div><div class="field"><label for="segmentEnd${index}">Hasta</label><input id="segmentEnd${index}" data-segment-end="${index}" type="date" value="${city.end}" required></div></div></article>`).join('');
      container.querySelectorAll('[data-segment-name]').forEach(input=>input.addEventListener('input',()=>{const index=Number(input.dataset.segmentName),identity=cityIdentity(input.value);draftCities[index].name=input.value;draftCities[index].id=identity.id;draftCities[index].flag=identity.flag;container.querySelectorAll('.city-segment-head b')[index].textContent=identity.flag;}));
      container.querySelectorAll('[data-segment-start]').forEach(input=>input.addEventListener('change',()=>draftCities[Number(input.dataset.segmentStart)].start=input.value));
      container.querySelectorAll('[data-segment-end]').forEach(input=>input.addEventListener('change',()=>draftCities[Number(input.dataset.segmentEnd)].end=input.value));
      container.querySelectorAll('[data-remove-segment]').forEach(button=>button.addEventListener('click',()=>{draftCities.splice(Number(button.dataset.removeSegment),1);renderSegments();}));
    };
    renderSegments();
    const updateLabel=()=>{const value=Math.max(1,Math.min(60,Number(days.value)||1));days.value=value;label.textContent=`${value} ${value===1?'día':'días'}`;};
    const setEndFromDays=()=>{updateLabel();const date=new Date(start.value+'T12:00:00');date.setDate(date.getDate()+Number(days.value)-1);end.value=date.toISOString().slice(0,10);};
    const setDaysFromEnd=()=>{if(!start.value||!end.value)return;const count=datesBetween(start.value,end.value).length;if(count>0&&count<=60){days.value=count;updateLabel();}};
    document.querySelector('#daysMinus').addEventListener('click',()=>{days.value=Math.max(1,Number(days.value)-1);setEndFromDays();});
    document.querySelector('#daysPlus').addEventListener('click',()=>{days.value=Math.min(60,Number(days.value)+1);setEndFromDays();});
    days.addEventListener('change',setEndFromDays);start.addEventListener('change',setEndFromDays);end.addEventListener('change',setDaysFromEnd);
    document.querySelector('#addCitySegment').addEventListener('click',()=>{const finalDate=end.value||state.trip.end;draftCities.push({id:'',name:'',flag:'🌍',start:finalDate,end:finalDate,sourceId:null,segmentId:`segment-${Date.now()}`});renderSegments();setTimeout(()=>document.querySelector(`[data-segment-name="${draftCities.length-1}"]`)?.focus(),0);});
    document.querySelector('#tripForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));delete data.tripDays;if(data.end<data.start){toast('La fecha final debe ser posterior');return;}if(draftCities.some(city=>!city.name.trim()||!city.id||city.end<city.start||city.start<data.start||city.end>data.end)){toast('Revisa las ciudades y sus fechas');return;}const ordered=[...draftCities].sort((a,b)=>a.start.localeCompare(b.start));if(ordered.some((city,index)=>index>0&&city.start<ordered[index-1].end)){toast('Los tramos pueden compartir solo el día de traslado');return;}const remainingIds=new Set(ordered.map(city=>city.id));draftCities.forEach(city=>{if(city.sourceId&&city.sourceId!==city.id&&!remainingIds.has(city.sourceId)){state.places.filter(place=>place.city===city.sourceId).forEach(place=>place.city=city.id);}});state.cities=ordered.map(({sourceId,...city})=>city);Object.assign(state.trip,data);const repaired=repairAssignments(state);selectedDay=data.start;saveState(repaired?`Recorrido actualizado · ${repaired} actividades por reubicar`:'Recorrido actualizado');closeSheet();render();});
  });
}

function openMapsImportSheet() {
  const cities=uniqueCities();
  showSheet(`<div class="sheet-head"><div><h2 id="sheetTitle">Importar de Google Maps</h2><p>Trae una lista guardada sin conectar tu cuenta.</p></div><button class="sheet-close" data-close aria-label="Cerrar">${icon('close')}</button></div><div class="import-guide"><div class="import-step"><b>1</b><p>En Google Takeout selecciona <strong>Saved</strong> y crea una exportación.</p></div><div class="import-step"><b>2</b><p>Descomprime el archivo y busca la lista de UK en formato CSV o JSON.</p></div><div class="import-step"><b>3</b><p>Elige a qué ciudad asignarás inicialmente estos lugares.</p></div></div><a class="button button-secondary" href="https://takeout.google.com" target="_blank" rel="noopener">Abrir Google Takeout</a><div class="field" style="margin-top:14px"><label for="mapsCity">Asignar lugares a</label><select id="mapsCity">${cities.map(city=>`<option value="${city.id}">${city.flag} ${escapeHTML(city.name)}</option>`).join('')}</select></div><button class="button button-forest" id="chooseMapsFile" style="width:100%;margin-top:12px">${icon('upload')} Elegir CSV o JSON</button><p class="privacy-note">El archivo se procesa únicamente en este dispositivo y no se envía a ningún servidor.</p>`,()=>{
    document.querySelector('#chooseMapsFile').addEventListener('click',()=>document.querySelector('#mapsImportFile').click());
  });
}

function parseCSV(text) {
  const rows=[];let row=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++){const char=text[i],next=text[i+1];if(char==='"'&&quoted&&next==='"'){cell+='"';i++;}else if(char==='"'){quoted=!quoted;}else if(char===','&&!quoted){row.push(cell);cell='';}else if((char==='\n'||char==='\r')&&!quoted){if(char==='\r'&&next==='\n')i++;row.push(cell);if(row.some(value=>value.trim()))rows.push(row);row=[];cell='';}else cell+=char;}
  if(cell||row.length){row.push(cell);rows.push(row);}return rows;
}
function extractMapPlaces(text,fileName) {
  if(fileName.toLowerCase().endsWith('.csv')){
    const rows=parseCSV(text);if(rows.length<2)return[];const headers=rows[0].map(h=>h.trim().toLowerCase());
    const find=(names)=>headers.findIndex(h=>names.some(name=>h===name||h.includes(name)));
    const nameIndex=find(['title','name','nombre']),addressIndex=find(['address','location','ubicación','ubicacion']),urlIndex=find(['url','link']),noteIndex=find(['note','comment','nota']);
    return rows.slice(1).map(row=>({name:(row[nameIndex]||'').trim(),address:(row[addressIndex]||'').trim(),url:(row[urlIndex]||'').trim(),notes:(row[noteIndex]||'').trim()})).filter(place=>place.name);
  }
  const data=JSON.parse(text),found=[];
  const walk=value=>{if(Array.isArray(value)){value.forEach(walk);return;}if(!value||typeof value!=='object')return;const props=value.properties||value;const name=props.title||props.name||props.nombre;const coords=value.geometry?.coordinates;if(name){found.push({name:String(name),address:props.address||props.location||(Array.isArray(coords)?`${coords[1]},${coords[0]}`:''),url:props.url||props.googleMapsUrl||'',notes:props.note||props.comment||''});return;}Object.values(value).forEach(walk);};
  walk(data);return found;
}

document.querySelector('#mapsImportFile').addEventListener('change',async event=>{const file=event.target.files[0];if(!file)return;try{const imported=extractMapPlaces(await file.text(),file.name),city=document.querySelector('#mapsCity')?.value||uniqueCities()[0]?.id;if(!imported.length)throw new Error('empty');const existing=new Set(state.places.map(place=>`${place.city}|${place.name.trim().toLowerCase()}`));let added=0;imported.forEach(place=>{const key=`${city}|${place.name.trim().toLowerCase()}`;if(existing.has(key))return;state.places.push({id:`p${Date.now()}-${added}`,name:place.name,city,category:'visita',priority:'like',duration:90,address:place.address||`${place.name}, ${cityName(city)}`,day:'',time:'',notes:[place.notes,place.url].filter(Boolean).join('\n')});existing.add(key);added++;});saveState(`${added} ${added===1?'lugar importado':'lugares importados'} de Google Maps`);closeSheet();view='places';render();}catch{toast('No pudimos leer esa lista. Prueba con CSV o JSON.');}event.target.value='';});

function showOptions() {
  showSheet(`<div class="sheet-head"><div><h2 id="sheetTitle">Opciones</h2><p>Acciones rápidas para tu viaje.</p></div><button class="sheet-close" data-close aria-label="Cerrar">${icon('close')}</button></div><div class="option-list"><button class="option-button" id="optionGenerate">${icon('magic')} Sugerir itinerario completo</button><button class="option-button" id="optionExport">${icon('download')} Exportar copia del viaje</button><button class="option-button" id="optionAdd">${icon('plus')} Añadir un lugar</button></div>`,()=>{
    document.querySelector('#optionGenerate').onclick=()=>{closeSheet();generateItinerary(true)};
    document.querySelector('#optionExport').onclick=()=>{closeSheet();exportData()};
    document.querySelector('#optionAdd').onclick=()=>{closeSheet();setTimeout(()=>openPlaceSheet(),80)};
  });
}

function showSheet(html, after) { const sheet=document.querySelector('#sheet'), backdrop=document.querySelector('#modalBackdrop'); sheet.innerHTML=`<div class="sheet-handle"></div>${html}`; sheet.hidden=false;backdrop.hidden=false;document.body.style.overflow='hidden';sheet.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeSheet);backdrop.onclick=closeSheet;after?.(); }
function closeSheet(){document.querySelector('#sheet').hidden=true;document.querySelector('#modalBackdrop').hidden=true;document.body.style.overflow='';}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200);}

function movePlace(id, direction) {
  const dayPlaces=state.places.filter(p=>p.day===selectedDay).sort((a,b)=>(a.time||'99:99').localeCompare(b.time||'99:99'));
  const index=dayPlaces.findIndex(p=>p.id===id), swap=direction==='up'?index-1:index+1;
  if(swap<0||swap>=dayPlaces.length)return;
  const times=dayPlaces.map(p=>p.time||'18:00'); [times[index],times[swap]]=[times[swap],times[index]]; dayPlaces.forEach((p,i)=>p.time=times[i]); saveState('Orden actualizado'); render();
}
function openMap(id) { const p=state.places.find(x=>x.id===id); const destination=encodeURIComponent(p.address||`${p.name}, ${cityName(p.city)}`); window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=transit`,'_blank','noopener'); }

function generateItinerary(all=false) {
  const targets=all?datesBetween(state.trip.start,state.trip.end):[selectedDay];
  let assigned=0;
  targets.forEach(day=>{
    const city=cityForDay(day); const existing=state.places.filter(p=>p.day===day); const limit=state.trip.pace==='relaxed'?3:state.trip.pace==='intense'?6:4; const candidates=state.places.filter(p=>!p.day&&p.city===city.id).sort((a,b)=>(a.priority==='must'?-1:1)-(b.priority==='must'?-1:1));
    const slots=['09:30','11:30','13:30','15:30','18:00','20:00'];
    candidates.slice(0,Math.max(0,limit-existing.length)).forEach((p,i)=>{p.day=day;p.time=slots[Math.min(existing.length+i,slots.length-1)];assigned++;});
  });
  saveState(assigned?`${assigned} ${assigned===1?'lugar añadido':'lugares añadidos'} al plan`:'El plan ya está completo para esta zona'); render();
}

async function exportData() {
  const blob=new Blob([JSON.stringify({...state,exportedAt:new Date().toISOString(),version:1},null,2)],{type:'application/json'}); const file=new File([blob],`mi-ruta-${state.trip.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.json`,{type:'application/json'});
  if(navigator.share&&navigator.canShare?.({files:[file]})){try{await navigator.share({title:state.trip.name,files:[file]});toast('Copia lista para compartir');return;}catch(e){if(e.name==='AbortError')return;}}
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=file.name;a.click();URL.revokeObjectURL(url);toast('Copia descargada');
}
document.querySelector('#importFile').addEventListener('change', async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!data.trip||!Array.isArray(data.cities)||!Array.isArray(data.places))throw new Error();state={trip:data.trip,cities:data.cities,places:data.places};selectedDay=state.trip.start;saveState('Viaje importado');render();}catch{toast('No pudimos leer ese archivo');}e.target.value='';});
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;render();document.querySelector('#app').focus();window.scrollTo({top:0,behavior:'smooth'});}));
document.querySelector('#menuButton').addEventListener('click',showOptions);
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
render();
