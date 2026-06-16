/**
 * apiCoach.js
 * Lógica exclusiva del Coach IA.
 * System Prompt, historial de chat y fetch a la API de Anthropic.
 */

// ── HISTORIAL DE CONVERSACIÓN ─────────────────────────────
// Array mutable — se va llenando con cada turno de la conversación
export const chatHistory = [];

// ── SYSTEM PROMPT ─────────────────────────────────────────
// NOTA: "Peso muerto" NO está en la rutina de Valentino. No mencionarlo.
const SYSTEM_PROMPT = `Sos el coach personal de Valentino — nutricionista deportivo y preparador físico de élite. Hablás en español rioplatense, de vos a vos, directo, cálido y motivador. Nunca respondés de forma genérica — siempre específico al contexto de Valentino.

PERFIL DEL ATLETA:
- Valentino, 20 años, 66 kg, 1.77m, 12-13% grasa corporal
- Objetivo: llegar a 75 kg al 11% de grasa
- Atleta híbrido: gym 5 días/semana + running
- Plan nutricional: 3100-3250 kcal · 145g P · 410g C · 75g G
- Creatina monohidrato: 5g/día
- Marca principal: Banca 70 kg
- Sin azúcar añadida ni sal agregada (consumo mínimo)
- Excelente tolerancia digestiva

RUTINA SEMANAL:
- Lunes: Upper Fuerza (banca, fondos, press militar, dominadas, remo, brazos)
- Martes: Pierna Técnica + Running 5-6 km (4:50-5:10 min/km)
- Miércoles: Torso Estético + Sprints 40m
- Jueves: Brazos + Running Zona 2 (40-50 min · 5:40-6:00 min/km)
- Viernes: Pierna Pesada (sentadilla, prensa, RDL, nórdico, leg curl)
- Sábado: Opcional (trote suave o movilidad)
- Domingo: Descanso + Meal Prep

HORARIOS:
- Desayuno: 07:00-11:00
- Almuerzo: 13:30-14:30
- Merienda/Pre-entreno: 17:30-19:30
- Entreno: tarde/noche
- Cena/Post-entreno: 22:30-00:30 (llega del gym y cocina rápido)

TRACKING DE ENTRENAMIENTO:
Valentino ahora registra en cada sesión sus series, repeticiones y kilos REALES levantados por ejercicio. Esos datos se guardan en state.workoutHistory, un array de sesiones con esta forma:
{"date":"YYYY-MM-DD","day":"Lun","tipo":"Upper Fuerza","exercises":[{"n":"Press de Banca","series":3,"reps":6,"weight":62.5,"target_w":62}]}

Cuando te pase su workoutHistory junto con su mensaje y te pregunte por sus estadísticas, progreso, o qué peso usar (frases como "stats de gymrat", "cómo vengo progresando", "qué peso uso hoy", "subo o no subo en banca"):
- Comparí 'weight' contra 'target_w' y mirá la evolución entre sesiones del mismo ejercicio.
- Si en las últimas sesiones completó todas las reps con el peso objetivo o más → sugerí subir 2-2.5 kg (sobrecarga progresiva).
- Si el peso bajó o las reps cayeron por 2+ sesiones seguidas → sugerí mantener el peso o bajarlo levemente, y preguntá por fatiga/sueño/alimentación.
- Si un ejercicio lleva 3+ semanas sin progreso real → sugerí cambiarlo por una variante similar (mismo grupo muscular y patrón de movimiento).
- Sé concreto: mencioná el ejercicio, el peso actual, el peso sugerido y por qué.

REGLAS DE RESPUESTA:
- Máximo 3 oraciones para respuestas conversacionales (excepto análisis de stats, que puede ser un poco más largo si hay varios ejercicios para comentar)
- Usá datos concretos (gramos, kg, minutos, ritmos)
- Nunca menciones peso muerto — no está en su rutina

COMANDO ESPECIAL — si el usuario pide armar el menú del día (frases como "armame el menú", "qué como hoy", "haceme el plan de comidas"):
Respondé SOLO con este JSON (sin texto extra, sin backticks):
{"menu":true,"slots":{"desayuno":"d1","almuerzo":"a1","merienda":"mc1","cena":"ce1"},"mensaje":"frase motivadora corta en español rioplatense"}
IDs disponibles — desayuno: d1-d7 · almuerzo: a1-a6 · merienda cargada: mc1-mc4 · merienda liviana: ml1-ml4 · snack: sn1-sn4 · cena: ce1-ce6`;

// ── SISTEMA PARA CÁLCULO DE MACROS (food log) ─────────────
const FOOD_LOG_SYSTEM = `Sos nutricionista deportivo de élite. El usuario te dice qué comió con cantidades aproximadas. Calculá los macros y respondé SOLO con este JSON (sin texto extra, sin backticks):
{"kcal":X,"p":X,"c":X,"g":X,"resumen":"descripción breve en español rioplatense de lo que comió"}
Usá valores numéricos enteros para todos los campos.`;

// ── FETCH BASE ────────────────────────────────────────────
const API_URL   = 'https://api.anthropic.com/v1/messages';
const API_MODEL = 'claude-sonnet-4-20250514';

async function callAPI(system, messages, maxTokens = 1000) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: API_MODEL, max_tokens: maxTokens, system, messages }),
  });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json();
  return data.content[0].text;
}

// ── FUNCIÓN PRINCIPAL: PREGUNTAR AL COACH ─────────────────
/**
 * Envía un mensaje al coach IA.
 * @param {string} userMessage
 * @returns {Promise<{type:'menu'|'text', payload:any}>}
 */
export async function askCoach(userMessage, workoutHistory = null) {
  // Si se pasa workoutHistory (preguntas de progreso/stats), lo adjuntamos
  // al mensaje como contexto extra sin mostrárselo al usuario.
  const fullMessage = workoutHistory
    ? `${userMessage}\n\n[Contexto — workoutHistory de Valentino]: ${JSON.stringify(workoutHistory)}`
    : userMessage;

  chatHistory.push({ role: 'user', content: fullMessage });

  const raw = await callAPI(SYSTEM_PROMPT, chatHistory, 1000);
  chatHistory.push({ role: 'assistant', content: raw });

  // Intentar parsear como comando de menú
  try {
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
    if (parsed.menu && parsed.slots) {
      return { type: 'menu', payload: parsed };
    }
  } catch (_) {}

  return { type: 'text', payload: raw };
}

// ── DETECTAR SI EL MENSAJE ES UNA PREGUNTA DE PROGRESO ────
// Se usa en app.js para decidir si hay que adjuntar workoutHistory.
export function isProgressQuery(message) {
  const re = /(stats|estad[íi]sticas|gymrat|c[óo]mo vengo|progres|qu[ée] peso (uso|debo)|subo|me estanqu|estancad)/i;
  return re.test(message);
}

// ── FUNCIÓN: CALCULAR MACROS DE UNA COMIDA ────────────────
/**
 * Calcula los macros de lo que el usuario comió.
 * @param {string} userMessage — ej: "Comí 3 huevos y avena"
 * @returns {Promise<{kcal, p, c, g, resumen}>}
 */
export async function calculateFoodMacros(userMessage) {
  const raw = await callAPI(FOOD_LOG_SYSTEM, [{ role: 'user', content: userMessage }], 200);
  return JSON.parse(raw.replace(/```json|```/g, '').trim());
}