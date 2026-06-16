/**
 * ui.js
 * Todas las funciones de manipulación del DOM.
 * No contiene lógica de negocio ni llamadas a la API.
 */

import { FOOD_DB, DAYS_DATA, ALACENA_ITEMS, SLOT_DEFS, ANATOMY_MAP, EXERCISE_LIBRARY, state } from './data.js';

// ── CONSTANTES ────────────────────────────────────────────
const CIRCUMFERENCE = 163.4; // 2π * r (r=26)
const PAGE_TITLES   = { home:'Inicio', nut:'Nutrición', alacena:'Mi Alacena', gym:'Rutina', coach:'Coach IA' };
const SLOT_ORDER    = ["desayuno","almuerzo","merienda","snack","cena","extra1","extra2"];

// ── NAVEGACIÓN ────────────────────────────────────────────
export function navigateTo(screen) {
  // Ocultar todas las pantallas
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  // Mostrar la pantalla destino
  const el = document.getElementById('screen-' + screen);
  if (el) { el.classList.add('active'); el.classList.add('fade-in'); }
  // Título
  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.textContent = PAGE_TITLES[screen] || screen;
  // Sync sidebar
  document.querySelectorAll('.sidebar .nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.screen === screen);
  });
  // Sync mobile nav
  document.querySelectorAll('.mob-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.screen === screen);
  });
}

// ── TOPBAR FECHA ──────────────────────────────────────────
export function renderTodayLabel() {
  const DAYS   = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const MONTHS = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const now    = new Date();
  const el     = document.getElementById('today-label');
  if (el) el.textContent = `${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}`;
}

// ── COACH ICON STATE ──────────────────────────────────────
export function setCoachState(stateStr) {
  const el = document.getElementById('coach-icon');
  if (!el) return;
  el.className = 'coach-icon' + (stateStr !== 'idle' ? ' ' + stateStr : '');
}

export function setCoachText(text, loading = false) {
  const el = document.getElementById('coach-text');
  if (!el) return;
  el.textContent = text;
  el.className   = 'coach-text' + (loading ? ' loading' : '');
}

// ── MACROS: ANILLOS SVG ───────────────────────────────────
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

// ── NUTRICIÓN: CHIPS DE INGESTAS ──────────────────────────
export function renderIngestaChips(onSelect) {
  const wrap = document.getElementById('chips-ingestas');
  if (!wrap) return;
  wrap.innerHTML = '';
  for (let i = 3; i <= 7; i++) {
    const c      = document.createElement('span');
    c.className  = 'chip' + (i === state.numIngestas ? ' on' : '');
    c.textContent = i;
    c.addEventListener('click', () => {
      state.numIngestas = i;
      renderIngestaChips(onSelect);
      onSelect();
    });
    wrap.appendChild(c);
  }
}

// ── NUTRICIÓN: MEAL SLOTS ─────────────────────────────────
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

    // Slot container
    const slotEl   = document.createElement('div');
    slotEl.className = 'meal-slot' + (selectedFoodId ? ' open' : '');
    slotEl.id      = 'slot-' + slotId;

    // Header
    const header   = document.createElement('div');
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

    // Panel
    const panel    = document.createElement('div');
    panel.className = 'slot-panel' + (selectedFoodId ? ' open' : '');
    panel.id       = 'panel-' + slotId;

    // Food cards
    const foodGrid = document.createElement('div');
    foodGrid.className = 'food-grid';

    if (opts.length === 0) {
      foodGrid.innerHTML = '<div style="font-size:12px;color:var(--t3);padding:8px 0">Sin opciones para ese filtro. Probá combinaciones distintas.</div>';
    } else {
      opts.forEach(food => {
        const inStock = food.ing.every(i => state.stock.has(i));
        const card    = document.createElement('div');
        card.className = 'food-card' +
          (selectedFoodId === food.id ? ' sel' : '') +
          (inStock ? ' stock-match' : '');
        card.innerHTML = `
          <div class="fc-top">
            <span class="fc-name">${food.name}</span>
            <span class="fc-kcal">${food.kcal} kcal</span>
          </div>
          <div class="fc-macros">P: <b>${food.p}g</b> &nbsp;C: <b>${food.c}g</b> &nbsp;G: <b>${food.g}g</b></div>
          <div class="fc-foods">${food.foods}</div>
          <div class="fc-tags">
            ${inStock                        ? '<span class="fc-tag tag-stock">En alacena</span>'  : ''}
            ${food.tags.includes('dulce')    ? '<span class="fc-tag tag-sweet">Dulce</span>'       : ''}
            ${food.tags.includes('salado')   ? '<span class="fc-tag tag-salty">Salado</span>'      : ''}
            ${food.tags.includes('liviana')  ? '<span class="fc-tag tag-light">Liviana</span>'     : ''}
            ${food.tags.includes('cargada')  ? '<span class="fc-tag tag-heavy">Cargada</span>'     : ''}
            ${food.tags.includes('carb')     ? '<span class="fc-tag tag-carb">Carbos</span>'       : ''}
            ${food.tags.includes('prot')     ? '<span class="fc-tag tag-prot">Proteína</span>'     : ''}
            ${food.tags.includes('veg')      ? '<span class="fc-tag tag-veg">Vegetal</span>'       : ''}
          </div>`;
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

// Filtra opciones según config activa y ordena por stock
function getFilteredOpts(slotId) {
  const realSlot = slotId.startsWith('extra') ? 'snack' : slotId;
  let opts = FOOD_DB.filter(f => f.slot === realSlot);

  // Ordenar: stock primero
  opts.sort((a, b) => {
    const aS = a.ing.every(i => state.stock.has(i));
    const bS = b.ing.every(i => state.stock.has(i));
    return Number(bS) - Number(aS);
  });

  const { dulce, salado, agridulce, carb, prot, veg, eq, liviana, cargada } = state.cfg;

  if (dulce || salado || agridulce) {
    opts = opts.filter(f =>
      (dulce     && f.tags.includes('dulce'))    ||
      (salado    && f.tags.includes('salado'))   ||
      (agridulce && f.tags.includes('agridulce'))
    );
  }
  if (carb || prot || veg || eq) {
    opts = opts.filter(f =>
      (carb && f.tags.includes('carb')) ||
      (prot && f.tags.includes('prot')) ||
      (veg  && f.tags.includes('veg'))  ||
      eq
    );
  }
  if (liviana || cargada) {
    opts = opts.filter(f =>
      (liviana && f.tags.includes('liviana')) ||
      (cargada && f.tags.includes('cargada'))
    );
  }
  return opts;
}

// ── ALACENA ───────────────────────────────────────────────
export function renderAlacena(onToggle) {
  ['prot', 'carb', 'otros'].forEach(cat => {
    const grid = document.getElementById('alac-' + cat);
    if (!grid) return;
    grid.innerHTML = '';
    ALACENA_ITEMS[cat].forEach(item => {
      const div    = document.createElement('div');
      div.className = 'alac-item' + (state.stock.has(item) ? ' on' : '');
      div.innerHTML = `<div class="alac-dot"></div><span class="alac-name">${item}</span>`;
      div.addEventListener('click', () => onToggle(item));
      grid.appendChild(div);
    });
  });
}

// ── RUTINA: SEMANA ────────────────────────────────────────
export function renderWeekStrip(onDaySelect) {
  const strip = document.getElementById('week-strip');
  if (!strip) return;
  strip.innerHTML = '';
  DAYS_DATA.forEach((day, i) => {
    const div    = document.createElement('div');
    div.className = 'wday' + (i === state.activeDay ? ' active' : '');
    div.innerHTML = `<div class="wday-name">${day.d}</div><div class="wday-tipo">${day.tipo.split(' ')[0]}</div>`;
    div.addEventListener('click', () => {
      state.activeDay = i;
      renderWeekStrip(onDaySelect);
      onDaySelect(i);
    });
    strip.appendChild(div);
  });
}

// Renderiza el detalle del día como formulario interactivo de tracking.
// Cada ejercicio muestra el objetivo planificado (target) y dos inputs
// editables para registrar lo que el usuario hizo realmente (current).
// Los ejercicios de cardio (isCardio:true) no muestran inputs de peso/reps.
export function renderDayDetail(dayIndex) {
  const day  = DAYS_DATA[dayIndex];
  const wrap = document.getElementById('day-exercises');
  if (!wrap) return;

  let html = `
    <div class="day-ex-header">
      <div class="day-ex-title" style="color:${day.color}">${day.d} — ${day.tipo}</div>
      <span class="tag" style="background:${day.color}22;color:${day.color};border:1px solid ${day.color}44">${day.exs.length} ejercicios</span>
    </div>`;

  day.exs.forEach((ex, i) => {
    const targetLabel = ex.target_w > 0
      ? `${ex.target_s}x${ex.target_r} — ${ex.target_w} kg${ex.rpe ? ' — RPE ' + ex.rpe : ''}`
      : ex.target_r > 0
        ? `${ex.target_s}x${ex.target_r}${ex.rpe ? ' — RPE ' + ex.rpe : ''}`
        : `${ex.target_s} ${ex.target_s === 1 ? 'serie' : 'series'}`;

    html += `
      <div class="ex-item">
        <div class="ex-num">${String(i + 1).padStart(2, '0')}</div>
        <div class="ex-info">
          <div class="ex-title">${ex.n}</div>
          <div class="ex-spec">Objetivo: ${targetLabel}</div>
          <div class="ex-tip-txt">${ex.tip}</div>
          ${ex.isCardio ? '' : `
          <div class="ex-tracking">
            <div class="ex-track-field">
              <label>Series</label>
              <input type="number" min="0" step="1"
                class="ex-input ex-input-series"
                data-day="${dayIndex}" data-ex="${i}" data-field="current_s"
                value="${ex.current_s || ''}" placeholder="${ex.target_s}"/>
            </div>
            <div class="ex-track-field">
              <label>Reps</label>
              <input type="number" min="0" step="1"
                class="ex-input ex-input-reps"
                data-day="${dayIndex}" data-ex="${i}" data-field="current_r"
                value="${ex.current_r || ''}" placeholder="${ex.target_r}"/>
            </div>
            <div class="ex-track-field">
              <label>Kg</label>
              <input type="number" min="0" step="0.5"
                class="ex-input ex-input-weight"
                data-day="${dayIndex}" data-ex="${i}" data-field="current_w"
                value="${ex.current_w || ''}" placeholder="${ex.target_w}"/>
            </div>
          </div>`}
        </div>
      </div>`;
  });

  // Botón de guardar sesión
  html += `
    <div class="save-session-wrap">
      <button class="save-session-btn" id="btn-save-session">💾 Guardar Sesión de Entrenamiento</button>
      <div class="save-session-msg" id="save-session-msg"></div>
    </div>`;

  wrap.innerHTML = html;
}

// ── HOME: PREVIEW DE ENTRENAMIENTO DEL DÍA ───────────────
export function renderTodayPreview(onMoreClick) {
  const day = DAYS_DATA[state.activeDay];
  const titleEl = document.getElementById('today-workout-title');
  const tagEl   = document.getElementById('today-workout-tag');
  const subEl   = document.getElementById('qsub-gym');
  const listEl  = document.getElementById('today-ex-preview');

  if (titleEl) titleEl.textContent = `${day.d} — ${day.tipo}`;
  if (tagEl)   tagEl.textContent   = day.tipo;
  if (subEl)   subEl.textContent   = day.tipo;
  if (!listEl) return;

  listEl.innerHTML = '';
  day.exs.slice(0, 4).forEach(ex => {
    const row    = document.createElement('div');
    row.className = 'ex-row';
    row.innerHTML = `
      <div style="flex:1">
        <div style="font-size:13px;font-weight:500">${ex.n}</div>
        <div style="font-size:11px;color:var(--t2)">${ex.s}</div>
      </div>
      <div class="ex-check"></div>`;
    row.querySelector('.ex-check').addEventListener('click', function () {
      this.classList.toggle('done');
      this.textContent = this.classList.contains('done') ? '✓' : '';
    });
    listEl.appendChild(row);
  });

  if (day.exs.length > 4) {
    const more    = document.createElement('div');
    more.style.cssText = 'font-size:11px;color:var(--t3);padding:8px 12px;text-align:center;cursor:pointer';
    more.textContent   = `+ ${day.exs.length - 4} ejercicios más`;
    more.addEventListener('click', onMoreClick);
    listEl.appendChild(more);
  }
}

// ── COACH CHAT: MENSAJES ──────────────────────────────────
export function addChatMessage(role, text) {
  const box = document.getElementById('full-chat');
  if (!box) return;
  const div    = document.createElement('div');
  div.className = 'chat-msg ' + role;
  if (role === 'coach') {
    div.innerHTML = `<div style="font-size:10px;font-weight:600;color:var(--coach);margin-bottom:4px;text-transform:uppercase;letter-spacing:.06em">Coach IA</div>${text}`;
  } else {
    div.textContent = text;
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

// ── GYM: MENSAJE DE SESIÓN GUARDADA ───────────────────────
// Muestra un mensaje de éxito temporal debajo del botón de guardar.
export function showSaveSessionMessage(text, isError = false) {
  const el = document.getElementById('save-session-msg');
  if (!el) return;
  el.textContent = text;
  el.className = 'save-session-msg' + (isError ? ' error' : ' success');
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 3000);
}

// ── DIRECTORIO ANATÓMICO: MAPA SVG ────────────────────────
// Dibuja una silueta humana simplificada (vista frontal) con
// regiones clickeables. Cada <path>/<ellipse> tiene class="muscle-group"
// y data-muscle="<clave de ANATOMY_MAP>". onMuscleClick(key) recibe la clave
// del músculo tocado, o null si se vuelve a tocar el mismo (toggle off).
export function renderAnatomyMap(onMuscleClick) {
  const box = document.getElementById('anatomy-svg-box');
  if (!box) return;

  box.innerHTML = `
    <svg viewBox="0 0 200 380" xmlns="http://www.w3.org/2000/svg" class="anatomy-svg">
      <!-- Cabeza -->
      <circle cx="100" cy="28" r="22" class="body-outline"/>
      <!-- Cuello -->
      <rect x="92" y="48" width="16" height="12" class="body-outline"/>

      <!-- Hombros -->
      <ellipse data-muscle="hombros" cx="62"  cy="72" rx="20" ry="14" class="muscle-group" />
      <ellipse data-muscle="hombros" cx="138" cy="72" rx="20" ry="14" class="muscle-group" />

      <!-- Pecho -->
      <rect data-muscle="pecho" x="70" y="64" width="60" height="46" rx="10" class="muscle-group" />

      <!-- Core / abdomen -->
      <rect data-muscle="core" x="78" y="112" width="44" height="60" rx="8" class="muscle-group" />

      <!-- Brazos (bíceps/tríceps) -->
      <rect data-muscle="brazos" x="36" y="80"  width="20" height="70" rx="9" class="muscle-group" />
      <rect data-muscle="brazos" x="144" y="80" width="20" height="70" rx="9" class="muscle-group" />

      <!-- Antebrazos (decorativos, parte de brazos) -->
      <rect data-muscle="brazos" x="34" y="152" width="17" height="55" rx="8" class="muscle-group" />
      <rect data-muscle="brazos" x="149" y="152" width="17" height="55" rx="8" class="muscle-group" />

      <!-- Cuádriceps -->
      <rect data-muscle="cuadriceps" x="74" y="178" width="24" height="80" rx="10" class="muscle-group" />
      <rect data-muscle="cuadriceps" x="102" y="178" width="24" height="80" rx="10" class="muscle-group" />

      <!-- Isquios / pantorrillas -->
      <rect data-muscle="isquios" x="74" y="262" width="22" height="78" rx="10" class="muscle-group" />
      <rect data-muscle="isquios" x="104" y="262" width="22" height="78" rx="10" class="muscle-group" />

      <!-- Espalda (representada a un costado, simbólica) -->
      <rect data-muscle="espalda" x="6" y="64" width="22" height="110" rx="8" class="muscle-group muscle-back-label" />
      <text x="17" y="124" class="muscle-back-text" text-anchor="middle" transform="rotate(-90 17 124)">ESPALDA</text>
    </svg>
  `;

  // Click handler con toggle: si tocás el mismo músculo activo, se desactiva
  let activeMuscle = null;
  box.querySelectorAll('.muscle-group').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.dataset.muscle;
      const isSame = activeMuscle === key;

      // Limpiar estado visual previo
      box.querySelectorAll('.muscle-group.active').forEach(n => n.classList.remove('active'));

      if (isSame) {
        activeMuscle = null;
        updateAnatomyInfo(null);
        onMuscleClick(null);
      } else {
        activeMuscle = key;
        // Activar todas las piezas del SVG que correspondan a ese músculo
        box.querySelectorAll(`.muscle-group[data-muscle="${key}"]`).forEach(n => n.classList.add('active'));
        updateAnatomyInfo(key);
        onMuscleClick(key);
      }
    });
  });
}

// ── DIRECTORIO ANATÓMICO: PANEL DE INFO ───────────────────
// Muestra la lista de ejercicios de la biblioteca para el músculo
// seleccionado. onExerciseClick(exerciseId) se dispara al tocar uno.
export function updateAnatomyInfo(muscleKey, onExerciseClick = null) {
  const info = document.getElementById('anatomy-info');
  if (!info) return;

  if (!muscleKey) {
    info.innerHTML = '<div class="anatomy-info-placeholder">Tocá un grupo muscular para ver ejercicios de la biblioteca.</div>';
    return;
  }

  const muscle = ANATOMY_MAP[muscleKey];
  if (!muscle) {
    info.innerHTML = '<div class="anatomy-info-placeholder">Sin datos para este grupo muscular.</div>';
    return;
  }

  let html = `<div class="anatomy-info-title">${muscle.name}</div><div class="anatomy-ex-list">`;
  muscle.exercises.forEach(exId => {
    const ex = EXERCISE_LIBRARY[exId];
    if (!ex) return;
    html += `
      <div class="anatomy-ex-card" data-exid="${exId}">
        <div class="anatomy-ex-name">${ex.name}</div>
        <div class="anatomy-ex-equip">${ex.equipment}</div>
      </div>`;
  });
  html += '</div><div class="anatomy-ex-detail" id="anatomy-ex-detail"></div>';

  info.innerHTML = html;

  // Click en cada ejercicio: muestra el detalle (cómo se hace + músculos trabajados)
  info.querySelectorAll('.anatomy-ex-card').forEach(card => {
    card.addEventListener('click', () => {
      const exId = card.dataset.exid;
      info.querySelectorAll('.anatomy-ex-card.sel').forEach(c => c.classList.remove('sel'));
      card.classList.add('sel');
      renderExerciseDetail(exId);
      if (onExerciseClick) onExerciseClick(exId);
    });
  });
}

// ── DIRECTORIO ANATÓMICO: DETALLE DE EJERCICIO ────────────
// Muestra cómo se ejecuta el ejercicio y un mini gráfico de barras
// con los músculos trabajados (worked: {nombre: porcentaje}).
function renderExerciseDetail(exId) {
  const detail = document.getElementById('anatomy-ex-detail');
  if (!detail) return;

  const ex = EXERCISE_LIBRARY[exId];
  if (!ex) { detail.innerHTML = ''; return; }

  let barsHtml = '';
  Object.entries(ex.worked).forEach(([muscleName, pct]) => {
    barsHtml += `
      <div class="worked-bar-row">
        <span class="worked-bar-label">${muscleName}</span>
        <div class="worked-bar-track"><div class="worked-bar-fill" style="width:${pct}%"></div></div>
        <span class="worked-bar-pct">${pct}%</span>
      </div>`;
  });

  detail.innerHTML = `
    <div class="anatomy-detail-howto"><b>Ejecución:</b> ${ex.howTo}</div>
    <div class="anatomy-detail-worked-title">Músculos trabajados</div>
    <div class="worked-bars">${barsHtml}</div>
  `;
}

// ── OMNIBAR: PREFILL ──────────────────────────────────────
export function prefillOmnibar(text) {
  const inp = document.getElementById('omnibar-input');
  if (!inp) return;
  inp.value = text;
  inp.focus();
}