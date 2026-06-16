/**
 * ui.js
 * Todas las funciones de manipulación del DOM.
 */

import { FOOD_DB, DAYS_DATA, ALACENA_ITEMS, SLOT_DEFS, ANATOMY_MAP, EXERCISE_LIBRARY, state } from './data.js';

// ── CONSTANTES GLOBALES ───────────────────────────────────
const CIRCUMFERENCE = 163.4;
const PAGE_TITLES   = { home:'Inicio', nut:'Nutrición', alacena:'Mi Alacena', gym:'Rutina', coach:'Coach IA' };
const SLOT_ORDER    = ["desayuno","almuerzo","merienda","snack","cena","extra1","extra2"];

// ── NAVEGACIÓN Y TOPBAR ───────────────────────────────────
export function navigateTo(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + screen);
  if (el) { el.classList.add('active'); el.classList.add('fade-in'); }
  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.textContent = PAGE_TITLES[screen] || screen;
  document.querySelectorAll('.sidebar .nav-item').forEach(n => n.classList.toggle('active', n.dataset.screen === screen));
  document.querySelectorAll('.mob-tab').forEach(t => t.classList.toggle('active', t.dataset.screen === screen));
}

export function renderTodayLabel() {
  const DAYS   = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const MONTHS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const now    = new Date();
  const el     = document.getElementById('today-label');
  if (el) el.textContent = `${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}`;
}

// ── COACH E INTERFAZ GENERAL ──────────────────────────────
export function setCoachState(stateStr) {
  const el = document.getElementById('coach-icon');
  if (el) el.className = 'coach-icon' + (stateStr !== 'idle' ? ' ' + stateStr : '');
}

export function setCoachText(text, loading = false) {
  const el = document.getElementById('coach-text');
  if (el) { el.textContent = text; el.className = 'coach-text' + (loading ? ' loading' : ''); }
}

export function addChatMessage(role, text) {
  const box = document.getElementById('full-chat');
  if (!box) return;
  const div = document.createElement('div');
  div.className = 'chat-msg ' + role;
  if (role === 'coach') {
    div.innerHTML = `<div style="font-size:10px;font-weight:600;color:var(--coach);margin-bottom:4px;text-transform:uppercase;letter-spacing:.06em">Coach IA</div>${text}`;
  } else {
    div.textContent = text;
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

export function prefillOmnibar(text) {
  const inp = document.getElementById('omnibar-input');
  if (inp) { inp.value = text; inp.focus(); }
}

export function showSaveSessionMessage(text, isError = false) {
  const el = document.getElementById('save-session-msg');
  if (!el) return;
  el.textContent = text;
  el.className = 'save-session-msg' + (isError ? ' error' : ' success');
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 3000);
}

// ── MACROS Y NUTRICIÓN ────────────────────────────────────
export function updateRings() {
  const configs = [
    { ringId: 'ring-kcal', valId: 'val-kcal', value: state.macros.kcal, max: 3250 },
    { ringId: 'ring-p',    valId: 'val-p',    value: state.macros.p,    max: 145  },
    { ringId: 'ring-c',    valId: 'val-c',    value: state.macros.c,    max: 410  },
    { ringId: 'ring-g',    valId: 'val-g',    value: state.macros.g,    max: 75   },
  ];
  configs.forEach(({ ringId, valId, value, max }) => {
    const pct    = Math.min(value / max, 1);
    const offset = CIRCUMFERENCE - pct * CIRCUMFERENCE;
    const ringEl = document.getElementById(ringId);
    const valEl  = document.getElementById(valId);
    if (ringEl) ringEl.style.strokeDashoffset = offset;
    if (valEl)  valEl.textContent = value;
  });
}

export function renderIngestaChips(onSelect) {
  const wrap = document.getElementById('chips-ingestas');
  if (!wrap) return;
  wrap.innerHTML = '';
  for (let i = 3; i <= 7; i++) {
    const c = document.createElement('span');
    c.className = 'chip' + (i === state.numIngestas ? ' on' : '');
    c.textContent = i;
    c.addEventListener('click', () => { state.numIngestas = i; renderIngestaChips(onSelect); onSelect(); });
    wrap.appendChild(c);
  }
}

export function renderMealSlots(onFoodSelect) {
  const container = document.getElementById('meal-slots');
  if (!container) return;
  container.innerHTML = '';
  const activeSlots = SLOT_ORDER.slice(0, state.numIngestas);

  activeSlots.forEach(slotId => {
    const def = SLOT_DEFS.find(s => s.id === slotId);
    if (!def) return;
    const selectedFoodId = state.selMeals[slotId] || null;
    const selectedFood   = selectedFoodId ? FOOD_DB.find(f => f.id === selectedFoodId) : null;
    const opts           = getFilteredOpts(slotId);

    const slotEl = document.createElement('div');
    slotEl.className = 'meal-slot' + (selectedFoodId ? ' open' : '');
    slotEl.id = 'slot-' + slotId;

    const header = document.createElement('div');
    header.className = 'slot-header';
    header.innerHTML = `
      <div class="slot-left">
        <span class="slot-icon">${def.icon}</span>
        <div><div class="slot-name">${def.name}</div><div class="slot-time">${def.time}</div></div>
      </div>
      <div class="slot-right">
        <span class="slot-kcal">${selectedFood ? selectedFood.kcal + ' kcal' : '—'}</span>
        <span class="slot-arrow${selectedFoodId ? ' open' : ''}" id="arr-${slotId}">▾</span>
      </div>`;
    header.addEventListener('click', () => toggleSlotPanel(slotId));

    const panel = document.createElement('div');
    panel.className = 'slot-panel' + (selectedFoodId ? ' open' : '');
    panel.id = 'panel-' + slotId;

    const foodGrid = document.createElement('div');
    foodGrid.className = 'food-grid';

    if (opts.length === 0) {
      foodGrid.innerHTML = '<div style="font-size:12px;color:var(--t3);padding:8px 0">Sin opciones para ese filtro.</div>';
    } else {
      opts.forEach(food => {
        const inStock = food.ing.every(i => state.stock.has(i));
        const card = document.createElement('div');
        card.className = 'food-card' + (selectedFoodId === food.id ? ' sel' : '') + (inStock ? ' stock-match' : '');
        card.innerHTML = `
          <div class="fc-top"><span class="fc-name">${food.name}</span><span class="fc-kcal">${food.kcal} kcal</span></div>
          <div class="fc-macros">P: <b>${food.p}g</b> &nbsp;C: <b>${food.c}g</b> &nbsp;G: <b>${food.g}g</b></div>
          <div class="fc-foods">${food.foods}</div>`;
        card.addEventListener('click', () => onFoodSelect(slotId, food.id));
        foodGrid.appendChild(card);
      });
    }
    panel.appendChild(foodGrid);
    slotEl.appendChild(header);
    slotEl.appendChild(panel);
    container.appendChild(slotEl);
  });
}

function toggleSlotPanel(slotId) {
  const panel = document.getElementById('panel-' + slotId);
  const arr   = document.getElementById('arr-' + slotId);
  const slot  = document.getElementById('slot-' + slotId);
  if (!panel) return;
  const isOpen = panel.classList.contains('open');
  panel.classList.toggle('open', !isOpen);
  arr?.classList.toggle('open', !isOpen);
  slot?.classList.toggle('open', !isOpen);
}

export function keepSlotOpen(slotId) {
  const panel = document.getElementById('panel-' + slotId);
  const arr   = document.getElementById('arr-' + slotId);
  if (panel) panel.classList.add('open');
  if (arr)   arr.classList.add('open');
}

function getFilteredOpts(slotId) {
  const realSlot = slotId.startsWith('extra') ? 'snack' : slotId;
  let opts = FOOD_DB.filter(f => f.slot === realSlot);
  opts.sort((a, b) => {
    const aS = a.ing.every(i => state.stock.has(i));
    const bS = b.ing.every(i => state.stock.has(i));
    return Number(bS) - Number(aS);
  });
  return opts;
}

export function renderAlacena(onToggle) {
  ['prot', 'carb', 'otros'].forEach(cat => {
    const grid = document.getElementById('alac-' + cat);
    if (!grid) return;
    grid.innerHTML = '';
    ALACENA_ITEMS[cat].forEach(item => {
      const div = document.createElement('div');
      div.className = 'alac-item' + (state.stock.has(item) ? ' on' : '');
      div.innerHTML = `<div class="alac-dot"></div><span class="alac-name">${item}</span>`;
      div.addEventListener('click', () => onToggle(item));
      grid.appendChild(div);
    });
  });
}

// ── RUTINA GENERAL ────────────────────────────────────────
export function renderWeekStrip(onDaySelect) {
  const strip = document.getElementById('week-strip');
  if (!strip) return;
  strip.innerHTML = '';
  DAYS_DATA.forEach((day, i) => {
    const div = document.createElement('div');
    div.className = 'wday' + (i === state.activeDay ? ' active' : '');
    div.innerHTML = `<div class="wday-name">${day.d}</div><div class="wday-tipo">${day.tipo.split(' ')[0]}</div>`;
    div.addEventListener('click', () => { state.activeDay = i; renderWeekStrip(onDaySelect); onDaySelect(i); });
    strip.appendChild(div);
  });
}

export function renderDayDetail(dayIndex) {
  const day = DAYS_DATA[dayIndex];
  const wrap = document.getElementById('day-exercises');
  if (!wrap) return;

  let html = `<div class="day-ex-header"><div class="day-ex-title" style="color:${day.color}">${day.d} — ${day.tipo}</div><span class="tag" style="background:${day.color}22;color:${day.color};border:1px solid ${day.color}44">${day.exs.length} ejercicios</span></div>`;

  day.exs.forEach((ex, i) => {
    const targetLabel = ex.target_w > 0 ? `${ex.target_s}x${ex.target_r} — ${ex.target_w} kg` : ex.target_r > 0 ? `${ex.target_s}x${ex.target_r}` : `${ex.target_s} series`;
    html += `
      <div class="ex-item">
        <div class="ex-num">${String(i + 1).padStart(2, '0')}</div>
        <div class="ex-info">
          <div class="ex-title">${ex.n}</div>
          <div class="ex-spec">Objetivo: ${targetLabel}</div>
          <div class="ex-tip-txt">${ex.tip || ''}</div>
          ${ex.isCardio ? '' : `
          <div class="ex-tracking">
            <div class="ex-track-field"><label>Series</label><input type="number" min="0" step="1" class="ex-input" data-day="${dayIndex}" data-ex="${i}" data-field="current_s" value="${ex.current_s || ''}" placeholder="${ex.target_s}"/></div>
            <div class="ex-track-field"><label>Reps</label><input type="number" min="0" step="1" class="ex-input" data-day="${dayIndex}" data-ex="${i}" data-field="current_r" value="${ex.current_r || ''}" placeholder="${ex.target_r}"/></div>
            <div class="ex-track-field"><label>Kg</label><input type="number" min="0" step="0.5" class="ex-input" data-day="${dayIndex}" data-ex="${i}" data-field="current_w" value="${ex.current_w || ''}" placeholder="${ex.target_w}"/></div>
          </div>`}
        </div>
      </div>`;
  });

  html += `<div class="save-session-wrap"><button class="save-session-btn" id="btn-save-session">💾 Guardar Sesión de Entrenamiento</button><div class="save-session-msg" id="save-session-msg"></div></div>`;
  wrap.innerHTML = html;
}

export function renderTodayPreview(onMoreClick) {
  const day = DAYS_DATA[state.activeDay];
  const listEl = document.getElementById('today-ex-preview');
  if (!listEl) return;
  listEl.innerHTML = '';
  day.exs.slice(0, 4).forEach(ex => {
    const row = document.createElement('div');
    row.className = 'ex-row';
    row.innerHTML = `<div style="flex:1"><div style="font-size:13px;font-weight:500">${ex.n}</div></div><div class="ex-check"></div>`;
    row.querySelector('.ex-check').addEventListener('click', function() { this.classList.toggle('done'); this.textContent = this.classList.contains('done') ? '✓' : ''; });
    listEl.appendChild(row);
  });
}

// ── EL NUEVO MAPA ANATÓMICO Y PLIOMETRÍA ──────────────────
let onMuscleSelectCallback = null;
export function setMuscleSelectCallback(callback) { onMuscleSelectCallback = callback; }

const COLORS = { bg: '#0d0f14', body: '#1a1f2e', bodyStroke: '#2a3045', muscle: '#242b3d', muscleHover: '#2e3a55', activeGlow: '#3b82f6', text: '#94a3b8', divider: '#1e2538', plioBase: '#1a1f2e', plioStroke: '#334155' };

export function renderAnatomyMap() {
  const container = document.getElementById('anatomy-svg-box');
  if (!container) return;
  container.innerHTML = buildAnatomySVG() + buildPliometryControls();
  registerMuscleGroupListeners();
}

function buildAnatomySVG() {
  return `
  <svg id="anatomy-svg" viewBox="0 0 520 620" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; display:block; background:${COLORS.bg}; border-radius:12px;">
    <defs>
      <filter id="glow-blue" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
        <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="glow-hover" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <style>
      .muscle-group { fill: ${COLORS.muscle}; stroke: ${COLORS.bodyStroke}; stroke-width: 1; cursor: pointer; transition: all 0.2s ease; }
      .muscle-group:hover { fill: ${COLORS.muscleHover}; stroke: #3b82f644; filter: url(#glow-hover); }
      .muscle-group.active { fill: ${COLORS.activeGlow}55; stroke: ${COLORS.activeGlow}; stroke-width: 1.5; filter: url(#glow-blue); }
      .svg-label { font-family: 'Inter', system-ui, sans-serif; font-size: 9px; fill: ${COLORS.text}; text-anchor: middle; pointer-events: none; letter-spacing: 0.5px; text-transform: uppercase; }
      .svg-section-title { font-family: 'Inter', system-ui, sans-serif; font-size: 8px; fill: #475569; text-anchor: middle; letter-spacing: 1.5px; text-transform: uppercase; }
      .body-silhouette { fill: ${COLORS.body}; stroke: ${COLORS.bodyStroke}; stroke-width: 1; pointer-events: none; }
    </style>

    <text x="130" y="18" class="svg-section-title">FRONTAL</text>
    <text x="390" y="18" class="svg-section-title">POSTERIOR</text>
    <line x1="260" y1="10" x2="260" y2="610" stroke="${COLORS.divider}" stroke-width="1.5" stroke-dasharray="4,4"/>

    <ellipse cx="130" cy="42" rx="22" ry="26" class="body-silhouette"/>
    <rect x="119" y="64" width="22" height="14" rx="3" class="body-silhouette"/>
    <path d="M85,78 Q70,82 68,120 L68,210 Q68,215 75,216 L185,216 Q192,215 192,210 L192,120 Q190,82 175,78 Z" class="body-silhouette"/>

    <path d="M175,80 Q192,85 198,105 Q190,110 182,108 Q178,95 175,88 Z" class="muscle-group" data-muscle="hombro_anterior"/>
    <path d="M198,105 Q206,118 200,135 Q192,130 188,120 Q193,112 198,105 Z" class="muscle-group" data-muscle="hombro_medial"/>
    <path d="M85,80 Q68,85 62,105 Q70,110 78,108 Q82,95 85,88 Z" class="muscle-group" data-muscle="hombro_anterior"/>
    <path d="M62,105 Q54,118 60,135 Q68,130 72,120 Q67,112 62,105 Z" class="muscle-group" data-muscle="hombro_medial"/>

    <path d="M130,82 L175,82 Q178,90 175,98 Q152,96 130,96 Z" class="muscle-group" data-muscle="pecho_clavicular"/>
    <path d="M84,98 Q107,94 130,96 Q153,96 176,98 Q180,112 176,126 Q153,128 130,128 Q107,128 84,126 Q80,112 84,98 Z" class="muscle-group" data-muscle="pecho_esternal"/>
    <path d="M84,126 Q107,128 130,128 Q153,128 176,126 Q178,140 173,150 Q152,152 130,152 Q108,152 87,150 Q82,140 84,126 Z" class="muscle-group" data-muscle="pecho_costal"/>
    <path d="M130,82 L85,82 Q82,90 85,98 Q108,96 130,96 Z" class="muscle-group" data-muscle="pecho_clavicular"/>

    <rect x="110" y="155" width="18" height="14" rx="3" class="muscle-group" data-muscle="abdomen_alto"/>
    <rect x="132" y="155" width="18" height="14" rx="3" class="muscle-group" data-muscle="abdomen_alto"/>
    <rect x="110" y="173" width="18" height="14" rx="3" class="muscle-group" data-muscle="abdomen_bajo"/>
    <rect x="132" y="173" width="18" height="14" rx="3" class="muscle-group" data-muscle="abdomen_bajo"/>
    <rect x="110" y="191" width="18" height="12" rx="3" class="muscle-group" data-muscle="abdomen_bajo"/>
    <rect x="132" y="191" width="18" height="12" rx="3" class="muscle-group" data-muscle="abdomen_bajo"/>

    <path d="M192,138 Q205,140 208,165 Q202,170 196,168 Q190,155 192,138 Z" class="muscle-group" data-muscle="biceps"/>
    <path d="M68,138 Q55,140 52,165 Q58,170 64,168 Q70,155 68,138 Z" class="muscle-group" data-muscle="biceps"/>
    <path d="M196,170 Q207,172 210,198 Q204,205 198,203 Q192,190 196,170 Z" class="muscle-group" data-muscle="antebrazo_flexores"/>
    <path d="M64,170 Q53,172 50,198 Q56,205 62,203 Q68,190 64,170 Z" class="muscle-group" data-muscle="antebrazo_flexores"/>

    <path d="M152,220 Q170,222 176,280 Q168,290 158,288 Q148,255 150,220 Z" class="muscle-group" data-muscle="cuadriceps"/>
    <path d="M130,220 L152,220 Q150,255 158,288 Q144,295 136,292 Q128,260 130,220 Z" class="muscle-group" data-muscle="cuadriceps"/>
    <path d="M108,220 Q90,222 84,280 Q92,290 102,288 Q112,255 110,220 Z" class="muscle-group" data-muscle="cuadriceps"/>
    <path d="M130,220 L108,220 Q110,255 102,288 Q116,295 124,292 Q132,260 130,220 Z" class="muscle-group" data-muscle="cuadriceps"/>

    <path d="M128,222 L150,222 Q148,260 154,285 Q140,292 132,290 Q126,262 128,222 Z" class="muscle-group" data-muscle="piernas_aductores" opacity="0.85"/>
    <path d="M132,222 L110,222 Q112,260 106,285 Q120,292 128,290 Q134,262 132,222 Z" class="muscle-group" data-muscle="piernas_aductores" opacity="0.85"/>

    <path d="M158,295 Q170,298 168,350 Q162,358 156,355 Q152,330 154,295 Z" class="muscle-group" data-muscle="tibial_anterior"/>
    <path d="M102,295 Q90,298 92,350 Q98,358 104,355 Q108,330 106,295 Z" class="muscle-group" data-muscle="tibial_anterior"/>

    <path d="M156,358 Q168,362 166,405 Q160,412 154,410 Q150,385 152,358 Z" class="muscle-group" data-muscle="pantorrillas"/>
    <path d="M104,358 Q92,362 94,405 Q100,412 106,410 Q110,385 108,358 Z" class="muscle-group" data-muscle="pantorrillas"/>

    <ellipse cx="390" cy="42" rx="22" ry="26" class="body-silhouette"/>
    <rect x="379" y="64" width="22" height="14" rx="3" class="body-silhouette"/>
    <path d="M345,78 Q328,82 326,120 L326,210 Q326,215 332,216 L448,216 Q454,215 454,210 L454,120 Q452,82 435,78 Z" class="body-silhouette"/>

    <path d="M435,80 Q454,85 460,108 Q452,114 444,110 Q438,96 435,86 Z" class="muscle-group" data-muscle="hombro_posterior"/>
    <path d="M460,108 Q468,122 462,138 Q454,134 450,122 Q455,114 460,108 Z" class="muscle-group" data-muscle="hombro_medial"/>
    <path d="M345,80 Q326,85 320,108 Q328,114 336,110 Q342,96 345,86 Z" class="muscle-group" data-muscle="hombro_posterior"/>
    <path d="M320,108 Q312,122 318,138 Q326,134 330,122 Q325,114 320,108 Z" class="muscle-group" data-muscle="hombro_medial"/>

    <path d="M390,68 L435,82 Q438,100 390,108 Q342,100 345,82 Z" class="muscle-group" data-muscle="trapecio"/>
    <path d="M345,100 Q342,118 390,126 Q438,118 435,100 L390,108 Z" class="muscle-group" data-muscle="trapecio"/>
    <path d="M435,100 Q452,110 454,155 Q440,175 420,185 Q410,160 410,130 Q422,115 435,100 Z" class="muscle-group" data-muscle="dorsal"/>
    <path d="M345,100 Q328,110 326,155 Q340,175 360,185 Q370,160 370,130 Q358,115 345,100 Z" class="muscle-group" data-muscle="dorsal"/>
    <path d="M370,110 Q390,106 410,110 L415,160 Q390,170 365,160 Z" class="muscle-group" data-muscle="romboides"/>
    <path d="M368,165 Q390,172 412,165 L415,215 Q390,222 365,215 Z" class="muscle-group" data-muscle="erectores"/>

    <path d="M454,100 Q468,104 470,155 Q462,162 456,160 Q450,140 450,120 Q452,110 454,100 Z" class="muscle-group" data-muscle="triceps"/>
    <path d="M326,100 Q312,104 310,155 Q318,162 324,160 Q330,140 330,120 Q328,110 326,100 Z" class="muscle-group" data-muscle="triceps"/>
    <path d="M456,162 Q468,166 470,195 Q462,205 456,202 Q450,185 454,162 Z" class="muscle-group" data-muscle="antebrazo_extensores"/>
    <path d="M324,162 Q312,166 310,195 Q318,205 324,202 Q330,185 326,162 Z" class="muscle-group" data-muscle="antebrazo_extensores"/>

    <path d="M390,218 L448,218 Q456,240 448,265 Q420,275 390,268 Z" class="muscle-group" data-muscle="gluteos"/>
    <path d="M390,218 L332,218 Q324,240 332,265 Q360,275 390,268 Z" class="muscle-group" data-muscle="gluteos"/>

    <path d="M440,235 Q460,242 464,290 Q456,298 448,294 Q440,268 438,240 Z" class="muscle-group" data-muscle="piernas_abductores"/>
    <path d="M340,235 Q320,242 316,290 Q324,298 332,294 Q340,268 342,240 Z" class="muscle-group" data-muscle="piernas_abductores"/>

    <path d="M408,270 Q434,272 440,295 Q436,340 428,355 Q414,358 406,354 Q400,330 402,270 Z" class="muscle-group" data-muscle="isquios"/>
    <path d="M372,270 Q346,272 340,295 Q344,340 352,355 Q366,358 374,354 Q380,330 378,270 Z" class="muscle-group" data-muscle="isquios"/>

    <path d="M406,358 Q428,362 430,405 Q420,420 410,418 Q400,395 402,360 Z" class="muscle-group" data-muscle="pantorrillas"/>
    <path d="M374,358 Q352,362 350,405 Q360,420 370,418 Q380,395 378,360 Z" class="muscle-group" data-muscle="pantorrillas"/>
    
    <rect x="30" y="590" width="10" height="10" rx="2" fill="${COLORS.muscle}" stroke="${COLORS.bodyStroke}"/>
    <text x="44" y="599" class="svg-label" style="text-anchor:start; font-size:8px;">en reposo</text>
    <rect x="120" y="590" width="10" height="10" rx="2" fill="${COLORS.activeGlow}55" stroke="${COLORS.activeGlow}"/>
    <text x="134" y="599" class="svg-label" style="text-anchor:start; font-size:8px;">activo</text>
  </svg>
  `;
}

function buildPliometryControls() {
  return `
  <div id="pliometry-panel" style="margin-top: 12px; padding: 14px 16px; background: ${COLORS.bg}; border-radius: 10px; border: 1px solid ${COLORS.divider};">
    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span style="font-family: 'Inter', system-ui, sans-serif; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: #475569;">
        PLIOMETRÍA — SISTEMA NERVIOSO
      </span>
    </div>
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <button class="muscle-group plio-pill" data-muscle="plio_explosividad" style="flex: 1; min-width: 90px; padding: 12px 10px; border-radius: 8px; border: 1px solid ${COLORS.plioStroke}; background: ${COLORS.plioBase}; cursor: pointer; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" pointer-events="none">
          <path d="M12 2C12 2 8 6 8 12v3l-2 2v2h4v1a2 2 0 004 0v-1h4v-2l-2-2v-3c0-6-4-10-4-10z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span style="font-family:'Inter',sans-serif; font-size:9px; letter-spacing:1px; text-transform:uppercase; color:${COLORS.text}; pointer-events:none;">Explosividad</span>
      </button>
      <button class="muscle-group plio-pill" data-muscle="plio_reactividad" style="flex: 1; min-width: 90px; padding: 12px 10px; border-radius: 8px; border: 1px solid ${COLORS.plioStroke}; background: ${COLORS.plioBase}; cursor: pointer; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" pointer-events="none">
          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span style="font-family:'Inter',sans-serif; font-size:9px; letter-spacing:1px; text-transform:uppercase; color:${COLORS.text}; pointer-events:none;">Reactividad</span>
      </button>
      <button class="muscle-group plio-pill" data-muscle="plio_coordinacion" style="flex: 1; min-width: 90px; padding: 12px 10px; border-radius: 8px; border: 1px solid ${COLORS.plioStroke}; background: ${COLORS.plioBase}; cursor: pointer; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" pointer-events="none">
          <circle cx="5" cy="12" r="2" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="19" cy="5" r="2" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="19" cy="19" r="2" stroke="currentColor" stroke-width="1.5"/>
          <line x1="7" y1="11" x2="17" y2="6" stroke="currentColor" stroke-width="1.5"/>
          <line x1="7" y1="13" x2="17" y2="18" stroke="currentColor" stroke-width="1.5"/>
          <line x1="19" y1="7" x2="19" y2="17" stroke="currentColor" stroke-width="1.5"/>
        </svg>
        <span style="font-family:'Inter',sans-serif; font-size:9px; letter-spacing:1px; text-transform:uppercase; color:${COLORS.text}; pointer-events:none;">Coordinación</span>
      </button>
    </div>
  </div>
  `;
}

function registerMuscleGroupListeners() {
  const muscleNodes = document.querySelectorAll('.muscle-group');
  muscleNodes.forEach(node => {
    node.addEventListener('click', function(event) {
      event.stopPropagation();
      const muscleKey = this.getAttribute('data-muscle');
      const isCurrentlyActive = this.classList.contains('active');

      document.querySelectorAll('.muscle-group.active').forEach(el => el.classList.remove('active'));

      if (isCurrentlyActive) {
        clearAnatomyInfo();
        if (onMuscleSelectCallback) onMuscleSelectCallback(null);
      } else {
        if (muscleKey) {
          document.querySelectorAll(`[data-muscle="${muscleKey}"]`).forEach(sibling => sibling.classList.add('active'));
          updateAnatomyInfo(muscleKey);
          if (onMuscleSelectCallback) onMuscleSelectCallback(muscleKey);
        }
      }
    });
  });
}

export function updateAnatomyInfo(muscleKey) {
  const data = ANATOMY_MAP[muscleKey];
  if (!data) return;

  const panel = document.getElementById('anatomy-info-panel') || document.getElementById('anatomy-info');
  if (!panel) return;

  const esPliometria = muscleKey.startsWith('plio_');
  const listaEjerciciosReales = (data.exercises || []).map(id => EXERCISE_LIBRARY[id]).filter(Boolean);

  const estimuloCalculado = {};
  if (esPliometria) {
    estimuloCalculado.potencia = 85; estimuloCalculado.velocidad = 90; estimuloCalculado.coordinacion = 75;
  } else {
    estimuloCalculado.fuerza = 70; estimuloCalculado.hipertrofia = 80; estimuloCalculado.movilidad = 60;
  }

  panel.innerHTML = `
    <div class="anatomy-info-content" style="font-family: 'Inter', system-ui, sans-serif; color: #e2e8f0;">
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
        <h3 style="margin:0; font-size:14px; font-weight:600; color:#f1f5f9;">${data.name}</h3>
        ${esPliometria ? `<span style="font-size:8px; letter-spacing:1px; background:#1e3a5f; color:#60a5fa; padding:2px 6px; border-radius:20px; border:1px solid #3b82f6;">PLIOMETRÍA</span>` : ''}
      </div>
      <div style="margin-bottom:14px;">
        <p style="margin:0 0 6px; font-size:9px; letter-spacing:1.5px; text-transform:uppercase; color:#475569;">Perfil de estímulo</p>
        ${buildStimulusChart(estimuloCalculado)}
      </div>
      <div>
        <p style="margin:0 0 8px; font-size:9px; letter-spacing:1.5px; text-transform:uppercase; color:#475569;">Biblioteca — ${listaEjerciciosReales.length} variantes</p>
        ${buildExerciseList(listaEjerciciosReales)}
      </div>
    </div>
  `;
}

function buildStimulusChart(estimulo) {
  if (!estimulo || Object.keys(estimulo).length === 0) return '<p style="font-size:11px; color:#475569;">Sin datos</p>';
  const labels = { fuerza: 'Fuerza', hipertrofia: 'Hipertrofia', resistencia: 'Resistencia', movilidad: 'Movilidad', potencia: 'Potencia', velocidad: 'Velocidad', coordinacion: 'Coordinación' };
  let html = '';
  Object.entries(estimulo).forEach(([key, value]) => {
    const label = labels[key] || key;
    const percentage = Math.min(Math.max(value, 0), 100);
    const barColor = percentage >= 80 ? '#3b82f6' : percentage >= 55 ? '#1d4ed8' : '#1e3a5f';
    html += `
      <div style="margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; margin-bottom:3px;"><span style="font-size:10px; color:#94a3b8;">${label}</span><span style="font-size:10px; color:#64748b;">${percentage}%</span></div>
        <div style="height: 5px; background: #1e2538; border-radius: 3px; overflow: hidden;"><div style="height: 100%; width: ${percentage}%; background: ${barColor}; border-radius: 3px; transition: width 0.4s ease;"></div></div>
      </div>
    `;
  });
  return html;
}

function buildExerciseList(ejercicios) {
  if (!ejercicios.length) return '<p style="font-size:11px; color:#475569;">Sin ejercicios registrados.</p>';
  let html = '<div style="display:flex; flex-direction:column; gap:10px;">';
  ejercicios.forEach(ej => {
    html += `
      <div style="padding: 10px 12px; background: #111827; border-radius: 8px; border-left: 2px solid #1d4ed8; position: relative;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:4px;">
          <span style="font-size:12px; font-weight:600; color:#e2e8f0;">${ej.name}</span>
          <span style="font-size:8px; text-transform:uppercase; letter-spacing:0.8px; color:#60a5fa; background:#1e3a5f; padding:2px 6px; border-radius:4px; margin-left:8px; white-space:nowrap;">${ej.muscle ? ej.muscle.replace('_', ' ') : ''}</span>
        </div>
        <div style="display:flex; gap:12px; margin-bottom:5px;"><span style="font-size:10px; color:#64748b;">Equipo: <span style="color:#3b82f6;">${ej.equipment || 'Ninguno'}</span></span></div>
        <p style="margin:0; font-size:10px; color:#64748b; line-height:1.5;">${ej.howTo}</p>
      </div>
    `;
  });
  html += '</div>';
  return html;
}

export function clearAnatomyInfo() {
  const panel = document.getElementById('anatomy-info-panel') || document.getElementById('anatomy-info');
  if (!panel) return;
  panel.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 40px 20px; text-align: center; color: #334155;">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-bottom:12px; opacity:0.4;"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      <p style="margin:0; font-family:'Inter',sans-serif; font-size:11px; letter-spacing:1px; text-transform:uppercase; color:#334155;">Seleccioná un grupo muscular o cualidad pliométrica para ver los ejercicios</p>
    </div>
  `;
}