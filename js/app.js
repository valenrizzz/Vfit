/**
 * app.js — Entry point / Orquestador
 * Importa módulos, inicializa la app y maneja los event listeners principales.
 */

import { state, FOOD_DB, ALACENA_ITEMS, DAYS_DATA, ANATOMY_MAP, EXERCISE_LIBRARY } from './data.js';
import { askCoach, calculateFoodMacros, isProgressQuery } from './apiCoach.js';
import {
  navigateTo, renderTodayLabel, renderIngestaChips,
  renderMealSlots, keepSlotOpen, renderAlacena,
  renderWeekStrip, renderDayDetail, renderTodayPreview,
  addChatMessage, prefillOmnibar,
  setCoachState, setCoachText, updateRings,
  showSaveSessionMessage,
  renderAnatomyMap, updateAnatomyInfo, setMuscleSelectCallback
} from './ui.js';

// ══════════════════════════════════════════════════════════
// INIT — se ejecuta cuando el DOM está listo
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  loadWorkoutHistory();
  renderTodayLabel();
  renderIngestaChips(refreshNutrition);
  renderAlacena(handleStockToggle);
  renderWeekStrip(handleDaySelect);
  renderDayDetail(state.activeDay);
  renderTodayPreview(() => navigateTo('gym'));
  renderAnatomyMap();
  setMuscleSelectCallback(handleMuscleSelect);
  refreshNutrition();
  bindEventListeners();
  showWelcomeMessage();
});

// ══════════════════════════════════════════════════════════
// EVENT LISTENERS
// ══════════════════════════════════════════════════════════
function bindEventListeners() {
  document.getElementById('omnibar-send')?.addEventListener('click', handleOmnibar);
  document.getElementById('omnibar-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleOmnibar(); });

  document.querySelectorAll('.sidebar .nav-item[data-screen]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.screen));
  });

  document.querySelectorAll('.mob-tab[data-screen]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.screen));
  });

  document.querySelectorAll('.quick-btn[data-screen]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.screen));
  });

  document.querySelectorAll('.quick-btn[data-omni]').forEach(el => {
    el.addEventListener('click', () => prefillOmnibar(el.dataset.omni));
  });

  document.querySelectorAll('[data-cfg]').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.dataset.cfg;
      state.cfg[key] = !state.cfg[key];
      el.classList.toggle('on', state.cfg[key]);
      refreshNutrition();
    });
  });

  document.getElementById('btn-stock-all')?.addEventListener('click', () => stockAll(true));
  document.getElementById('btn-stock-none')?.addEventListener('click', () => stockAll(false));

  document.getElementById('day-exercises')?.addEventListener('input', handleExerciseInputChange);
  document.getElementById('day-exercises')?.addEventListener('click', handleDayExercisesClick);
}

// ══════════════════════════════════════════════════════════
// HANDLERS
// ══════════════════════════════════════════════════════════
async function handleOmnibar() {
  const inp = document.getElementById('omnibar-input');
  const msg = inp?.value.trim();
  if (!msg) return;
  inp.value = '';

  const isFoodLog = /^(com[ií]|desayu[né]|almorcé|merend[eé])\s/i.test(msg);
  if (isFoodLog) {
    await handleFoodLog(msg);
  } else {
    await handleCoachMessage(msg);
  }
}

async function handleFoodLog(msg) {
  setCoachState('thinking');
  setCoachText('Calculando macros...', true);
  try {
    const result = await calculateFoodMacros(msg);
    state.macros.kcal += result.kcal || 0;
    state.macros.p    += result.p    || 0;
    state.macros.c    += result.c    || 0;
    state.macros.g    += result.g    || 0;
    updateRings();
    const reply = `Sumado: ${result.resumen} — +${result.kcal} kcal · +${result.p}g P · +${result.c}g C · +${result.g}g G`;
    setCoachState('idle');
    setCoachText(reply);
    addChatMessage('user', msg);
    addChatMessage('coach', reply);
  } catch (err) {
    setCoachState('idle');
    setCoachText('No pude calcular los macros. Intentá con más detalle.');
    console.error('Food log error:', err);
  }
}

async function handleCoachMessage(msg) {
  setCoachState('thinking');
  setCoachText('Pensando...', true);
  addChatMessage('user', msg);
  navigateTo('coach');
  try {
    const history = isProgressQuery(msg) ? state.workoutHistory : null;
    const result = await askCoach(msg, history);
    if (result.type === 'menu') {
      applyMenuFromCoach(result.payload);
      const reply = result.payload.mensaje || 'Menú armado. Revisalo en Nutrición.';
      setCoachState('idle');
      setCoachText(reply);
      addChatMessage('coach', reply + ' (Aplicado automáticamente en Nutrición ✓)');
    } else {
      setCoachState('idle');
      setCoachText(result.payload);
      addChatMessage('coach', result.payload);
    }
  } catch (err) {
    setCoachState('idle');
    setCoachText('Error de conexión. Intentá de nuevo.');
    console.error('Coach error:', err);
  }
}

function applyMenuFromCoach(payload) {
  state.selMeals = {};
  Object.entries(payload.slots).forEach(([slot, foodId]) => {
    state.selMeals[slot] = foodId;
  });
  recalcMacros();
  refreshNutrition();
  navigateTo('nut');
}

function handleFoodSelect(slotId, foodId) {
  if (state.selMeals[slotId] === foodId) {
    delete state.selMeals[slotId];
  } else {
    state.selMeals[slotId] = foodId;
  }
  recalcMacros();
  refreshNutrition();
  setTimeout(() => keepSlotOpen(slotId), 10);
}

function handleStockToggle(item) {
  state.stock.has(item) ? state.stock.delete(item) : state.stock.add(item);
  renderAlacena(handleStockToggle);
  refreshNutrition();
}

function stockAll(on) {
  if (on) Object.values(ALACENA_ITEMS).flat().forEach(i => state.stock.add(i));
  else    state.stock.clear();
  renderAlacena(handleStockToggle);
  refreshNutrition();
}

function handleDaySelect(dayIndex) {
  state.activeDay = dayIndex;
  renderDayDetail(dayIndex);
  renderTodayPreview(() => navigateTo('gym'));
}

// ── Directorio anatómico: FILTRADO EN TIEMPO REAL ────────────
function handleMuscleSelect(muscleKey) {
  const dayIdx = state.activeDay;
  
  if (!muscleKey) {
    renderDayDetail(dayIdx);
    return;
  }

  const targetMuscleData = ANATOMY_MAP[muscleKey];
  if (!targetMuscleData) return;

  const wrapper = document.getElementById('day-exercises');
  if (!wrapper) return;

  renderDayDetail(dayIdx); 
  
  const exItems = wrapper.querySelectorAll('.ex-item');
  exItems.forEach((item, idx) => {
    const exName = DAYS_DATA[dayIdx].exs[idx].n;
    
    const matches = targetMuscleData.exercises.some(exId => {
      return EXERCISE_LIBRARY[exId]?.name.toLowerCase() === exName.toLowerCase();
    });

    if (!matches) {
      item.style.display = 'none';
    }
  });

  const headerTitle = wrapper.querySelector('.day-ex-title');
  if (headerTitle) {
    headerTitle.innerHTML += ` <span style="font-size:11px; color:var(--coach); font-family:var(--fb); font-weight:400;">(Filtrado por ${targetMuscleData.name})</span>`;
  }
}

function handleExerciseInputChange(e) {
  const target = e.target;
  if (!target.classList.contains('ex-input')) return;

  const dayIdx  = Number(target.dataset.day);
  const exIdx   = Number(target.dataset.ex);
  const field   = target.dataset.field;
  const value   = target.value === '' ? 0 : Number(target.value);

  const exercise = DAYS_DATA[dayIdx]?.exs?.[exIdx];
  if (!exercise) return;

  exercise[field] = value;
}

function handleDayExercisesClick(e) {
  if (e.target.id !== 'btn-save-session') return;
  saveWorkoutSession();
}

function saveWorkoutSession() {
  const dayIdx = state.activeDay;
  const day    = DAYS_DATA[dayIdx];

  const exercises = day.exs
    .filter(ex => !ex.isCardio)
    .filter(ex => ex.current_r > 0 || ex.current_w > 0)
    .map(ex => ({
      n:        ex.n,
      series:   ex.current_s || ex.target_s,
      reps:     ex.current_r,
      weight:   ex.current_w,
      target_w: ex.target_w,
    }));

  if (exercises.length === 0) {
    showSaveSessionMessage('Registrá al menos un ejercicio antes de guardar.', true);
    return;
  }

  const today = new Date();
  const isoDate = today.toISOString().slice(0, 10);

  state.workoutHistory.push({
    date: isoDate,
    day:  day.d,
    tipo: day.tipo,
    exercises,
  });

  saveWorkoutHistoryToStorage();

  day.exs.forEach(ex => {
    if (!ex.isCardio) {
      ex.current_r = 0;
      ex.current_w = 0;
    }
  });

  renderDayDetail(dayIdx);
  showSaveSessionMessage(`Sesión guardada ✓ — ${exercises.length} ejercicios registrados`, false);
}

// ══════════════════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════════════════
const HISTORY_KEY = 'vfit_history';

function saveWorkoutHistoryToStorage() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(state.workoutHistory));
  } catch (err) {
    console.error('No se pudo guardar el historial en localStorage:', err);
  }
}

function loadWorkoutHistory() {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) state.workoutHistory = JSON.parse(saved);
  } catch (err) {
    console.error('Historial guardado corrupto, se ignora:', err);
    state.workoutHistory = [];
  }
}

function recalcMacros() {
  state.macros = { kcal: 0, p: 0, c: 0, g: 0 };
  Object.values(state.selMeals).forEach(foodId => {
    const food = FOOD_DB.find(f => f.id === foodId);
    if (food) {
      state.macros.kcal += food.kcal;
      state.macros.p    += food.p;
      state.macros.c    += food.c;
      state.macros.g    += food.g;
    }
  });
  updateRings();
}

function refreshNutrition() {
  renderMealSlots(handleFoodSelect);
}

function showWelcomeMessage() {
  import('./data.js').then(({ DAYS_DATA }) => {
    const hours    = new Date().getHours();
    const greeting = hours < 12 ? 'Buenos días' : hours < 20 ? 'Buenas tardes' : 'Buenas noches';
    const day      = DAYS_DATA[state.activeDay];
    setCoachText(`${greeting} Valentino. Hoy toca ${day.tipo} — ${day.exs.length} ejercicios. Usá el Omnibar para registrar lo que comiste o pedirme el menú del día.`);
  });
}