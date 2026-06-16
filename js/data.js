/**
 * data.js
 * Base de datos estática y estado global de la app.
 * Importar con: import { FOOD_DB, DAYS_DATA, ... } from './data.js'
 */

// ── ALACENA (categorías de ingredientes) ──────────────────
export const ALACENA_ITEMS = {
  prot:  ["Huevos","Pollo","Carne roja","Atún","Merluza","Sardinas","Lentejas","Ricota","Yogur griego","Whey protein"],
  carb:  ["Avena","Arroz","Fideos","Papa","Batata","Pan blanco","Pan integral","Banana","Fruta fresca"],
  otros: ["Aceite oliva","Palta","Maní","Leche","Creatina"]
};

// ── SLOTS DE COMIDA ───────────────────────────────────────
export const SLOT_DEFS = [
  { id: "desayuno", name: "Desayuno",      icon: "☀️",  time: "07:00-11:00"  },
  { id: "almuerzo", name: "Almuerzo",      icon: "🍱",  time: "13:30-14:30"  },
  { id: "merienda", name: "Merienda/Pre",  icon: "🍌",  time: "17:30-19:30"  },
  { id: "snack",    name: "Snack extra",   icon: "🥜",  time: "Flexible"     },
  { id: "cena",     name: "Cena/Post",     icon: "🌙",  time: "22:30-00:30"  },
  { id: "extra1",   name: "Ingesta extra", icon: "➕",  time: "A definir"    },
  { id: "extra2",   name: "Ingesta extra", icon: "➕",  time: "A definir"    },
];

// ── BASE DE DATOS DE COMIDAS ───────────────────────────────
export const FOOD_DB = [
  // DESAYUNO
  { id:"d1", slot:"desayuno", name:"Avena + huevos + leche + banana",       kcal:750, p:36, c:85, g:30, tags:["dulce","cargada","carb"],           ing:["Avena","Huevos","Leche","Banana"],              foods:"80g avena · 3 huevos enteros · 250ml leche entera · 100g banana" },
  { id:"d2", slot:"desayuno", name:"Tostadas + ricota + huevos revueltos",  kcal:680, p:38, c:72, g:24, tags:["salado","cargada","prot"],           ing:["Huevos","Ricota"],                              foods:"60g tostadas de arroz · 150g ricota · 3 huevos revueltos · 10ml aceite oliva" },
  { id:"d3", slot:"desayuno", name:"Porridge + whey + frutas",              kcal:710, p:42, c:88, g:16, tags:["dulce","cargada","carb","prot"],     ing:["Avena","Leche","Whey protein"],                 foods:"80g avena · 1 scoop whey · 150g frutillas/durazno · 200ml leche · 10g maní" },
  { id:"d4", slot:"desayuno", name:"Huevos + pan integral + banana",        kcal:700, p:34, c:80, g:26, tags:["dulce","cargada","carb"],            ing:["Huevos","Pan integral","Banana"],               foods:"4 huevos enteros · 80g pan integral · 100g banana · 10ml aceite oliva" },
  { id:"d5", slot:"desayuno", name:"Yogur griego + avena tostada + frutas", kcal:660, p:32, c:80, g:20, tags:["dulce","liviana","veg"],             ing:["Yogur griego","Avena"],                         foods:"200g yogur griego · 60g avena tostada sin azúcar · 150g fruta fresca · 15g maní" },
  { id:"d6", slot:"desayuno", name:"Licuado proteico completo",             kcal:720, p:40, c:82, g:22, tags:["dulce","cargada","prot","carb"],     ing:["Leche","Whey protein","Banana","Avena"],        foods:"300ml leche · 1 scoop whey · 100g banana · 80g avena · 20g maní molido" },
  { id:"d7", slot:"desayuno", name:"Tostadas + maní + banana (liviano)",    kcal:420, p:14, c:60, g:16, tags:["dulce","liviana","carb"],            ing:["Pan integral","Maní","Banana"],                 foods:"60g pan integral · 20g maní sin sal · 150g banana" },

  // ALMUERZO
  { id:"a1", slot:"almuerzo", name:"Arroz + pollo + aceite oliva",          kcal:760, p:44, c:95, g:18, tags:["salado","cargada","carb","prot"],   ing:["Arroz","Pollo","Aceite oliva"],                 foods:"120g arroz crudo · 150g pechuga pollo · 10g aceite oliva · verdura libre" },
  { id:"a2", slot:"almuerzo", name:"Fideos + carne magra + palta",          kcal:790, p:42, c:92, g:24, tags:["salado","cargada","prot"],          ing:["Fideos","Carne roja","Palta"],                  foods:"100g fideos secos · 130g bife magro · 50g palta · limón" },
  { id:"a3", slot:"almuerzo", name:"Papa + merluza + aceite",               kcal:700, p:40, c:88, g:16, tags:["salado","cargada","carb","prot"],   ing:["Papa","Merluza","Aceite oliva"],                foods:"350g papa hervida · 200g merluza al horno · 10g aceite oliva · ajo + limón" },
  { id:"a4", slot:"almuerzo", name:"Lentejas + arroz + huevo duro",         kcal:740, p:38, c:100,g:14, tags:["salado","cargada","carb","veg"],    ing:["Lentejas","Arroz","Huevos"],                    foods:"100g lentejas cocidas · 80g arroz · 2 huevos duros · 5g aceite · tomate" },
  { id:"a5", slot:"almuerzo", name:"Batata + pollo + aceite",               kcal:730, p:42, c:90, g:16, tags:["salado","cargada","carb","prot"],   ing:["Batata","Pollo","Aceite oliva"],                foods:"300g batata hervida · 150g pollo plancha · 10g aceite oliva · verdura libre" },
  { id:"a6", slot:"almuerzo", name:"Arroz + atún + palta",                  kcal:720, p:44, c:88, g:18, tags:["salado","cargada","prot","carb"],   ing:["Arroz","Atún","Palta"],                         foods:"120g arroz crudo · 2 latas atún (240g) · 50g palta · limón" },

  // MERIENDA CARGADA
  { id:"mc1",slot:"merienda", name:"Pan + mermelada + banana + leche",      kcal:480, p:18, c:85, g:10, tags:["dulce","cargada","carb"],           ing:["Pan blanco","Banana","Leche"],                  foods:"60g pan blanco · 30g mermelada sin azúcar · 100g banana · 200ml leche" },
  { id:"mc2",slot:"merienda", name:"Avena + banana + leche + maní",         kcal:500, p:16, c:90, g:10, tags:["dulce","cargada","carb"],           ing:["Avena","Banana","Leche","Maní"],                foods:"60g avena · 100g banana · 200ml leche · 10g maní molido" },
  { id:"mc3",slot:"merienda", name:"Tostadas + atún + tomate",              kcal:460, p:30, c:70, g:8,  tags:["salado","cargada","prot"],          ing:["Atún"],                                         foods:"60g tostadas arroz · 120g atún · tomate libre · 5g aceite" },
  { id:"mc4",slot:"merienda", name:"Batido avena + banana + leche",         kcal:490, p:20, c:82, g:10, tags:["dulce","cargada","carb"],           ing:["Avena","Leche","Banana"],                       foods:"80g avena · 150g banana · 300ml leche · extracto vainilla" },

  // MERIENDA LIVIANA
  { id:"ml1",slot:"merienda", name:"Yogur griego + fruta fresca",           kcal:280, p:18, c:38, g:6,  tags:["dulce","liviana","veg"],            ing:["Yogur griego"],                                 foods:"200g yogur griego sin azúcar · 100g fruta fresca" },
  { id:"ml2",slot:"merienda", name:"Banana + maní",                         kcal:260, p:8,  c:42, g:10, tags:["dulce","liviana","carb"],           ing:["Banana","Maní"],                                foods:"150g banana · 20g maní sin sal" },
  { id:"ml3",slot:"merienda", name:"Tostadas + ricota + tomate",            kcal:250, p:14, c:30, g:8,  tags:["salado","liviana","prot"],          ing:["Ricota"],                                       foods:"2 tostadas arroz (30g) · 100g ricota · tomate libre" },
  { id:"ml4",slot:"merienda", name:"Whey + leche (liviano)",                kcal:240, p:26, c:22, g:4,  tags:["dulce","liviana","prot"],           ing:["Whey protein","Leche"],                         foods:"1 scoop whey · 300ml leche descremada · hielo" },

  // SNACK
  { id:"sn1",slot:"snack",    name:"Fruta + maní",                          kcal:220, p:6,  c:32, g:10, tags:["dulce","liviana","veg"],            ing:["Maní"],                                         foods:"150g fruta fresca · 15g maní sin sal" },
  { id:"sn2",slot:"snack",    name:"Yogur griego solo",                     kcal:180, p:18, c:12, g:4,  tags:["dulce","liviana","prot"],           ing:["Yogur griego"],                                 foods:"200g yogur griego natural sin azúcar" },
  { id:"sn3",slot:"snack",    name:"Tostada + ricota",                      kcal:200, p:12, c:22, g:6,  tags:["salado","liviana","prot"],          ing:["Ricota"],                                       foods:"2 tostadas arroz (30g) · 80g ricota · tomate" },
  { id:"sn4",slot:"snack",    name:"Banana + whey",                         kcal:260, p:26, c:30, g:3,  tags:["dulce","liviana","prot","carb"],    ing:["Banana","Whey protein"],                        foods:"100g banana · 1 scoop whey + agua" },

  // CENA / POST-ENTRENO
  { id:"ce1",slot:"cena",     name:"Papa + carne roja — clásico post",      kcal:610, p:40, c:55, g:18, tags:["salado","cargada","prot","carb"],   ing:["Papa","Carne roja","Aceite oliva"],             foods:"300g papa hervida · 150g bife/cuadril · 10g aceite oliva — ⏱ 15 min" },
  { id:"ce2",slot:"cena",     name:"Fideos + atún + palta",                 kcal:580, p:38, c:72, g:16, tags:["salado","cargada","prot","carb"],   ing:["Fideos","Atún","Palta"],                        foods:"100g fideos · 1 lata atún · 50g palta · limón — ⏱ 12 min" },
  { id:"ce3",slot:"cena",     name:"Arroz prep + pollo + tomate",           kcal:570, p:42, c:62, g:14, tags:["salado","cargada","prot","carb"],   ing:["Arroz","Pollo","Aceite oliva"],                 foods:"120g arroz cocido · 150g pollo prep calentado · tomate · 5g aceite — ⏱ 5 min micro" },
  { id:"ce4",slot:"cena",     name:"Huevos revueltos + arroz",              kcal:550, p:32, c:60, g:20, tags:["salado","cargada","prot"],          ing:["Huevos","Arroz","Aceite oliva"],                foods:"4 huevos · 100g arroz cocido · zapallito · 10g aceite — ⏱ 8 min" },
  { id:"ce5",slot:"cena",     name:"Sardinas + papa + oliva",               kcal:540, p:36, c:54, g:18, tags:["salado","cargada","prot","carb"],   ing:["Papa","Aceite oliva"],                          foods:"2 latas sardinas en aceite · 250g papa hervida · tomate — ⏱ 5 min" },
  { id:"ce6",slot:"cena",     name:"Batata + merluza + aceite",             kcal:560, p:38, c:64, g:14, tags:["salado","cargada","prot","carb"],   ing:["Batata","Merluza","Aceite oliva"],              foods:"280g batata hervida · 180g merluza al horno · 10g aceite · ajo — ⏱ 15 min" },
];

// ── RUTINA SEMANAL ────────────────────────────────────────
// Cada ejercicio ahora tiene campos numéricos separados:
//   target_s / target_r / target_w → lo planificado (objetivo del coach)
//   current_s / current_r / current_w → lo que el usuario registra en la sesión actual
//   rpe → percepción de esfuerzo objetivo (null si no aplica, ej. ejercicios de tiempo/cardio)
//   tip → consejo técnico breve
//   isCardio → true para bloques de running/cardio (no llevan tracking de peso/reps)
export const DAYS_DATA = [
  { d:"Lun", tipo:"Upper Fuerza",    color:"#3B82F6", exs:[
    { n:"Box Jumps",                  target_s:3, target_r:4,  target_w:0,  current_s:3, current_r:0, current_w:0, rpe:null, tip:"Explosivo, caída suave, rodillas alineadas" },
    { n:"Press de Banca",             target_s:3, target_r:6,  target_w:62, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Escápulas abajo, baja 3 seg, empuja explosivo" },
    { n:"Fondos Lastrados",           target_s:3, target_r:7,  target_w:15, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Codos adentro, inclinación leve al frente" },
    { n:"Press Militar Barra",        target_s:3, target_r:8,  target_w:47, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Core apretado, no arquear lumbar" },
    { n:"Vuelos Laterales",           target_s:3, target_r:13, target_w:8,  current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Sube hasta hombro, baja controlado" },
    { n:"Dominadas",                  target_s:3, target_r:8,  target_w:0,  current_s:3, current_r:0, current_w:0, rpe:9,    tip:"Rango completo. Si llegás a 10+ agregá lastre" },
    { n:"Remo Agarre V",              target_s:3, target_r:10, target_w:40, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Codos pegados al cuerpo en el tiro" },
    { n:"Curl Martillo + Katana",     target_s:3, target_r:12, target_w:12, current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Cero momentum en ambos" },
  ]},
  { d:"Mar", tipo:"Pierna Técnica",  color:"#10B981", exs:[
    { n:"Pogo Jumps",                 target_s:3, target_r:12, target_w:0,  current_s:3, current_r:0, current_w:0, rpe:null, tip:"Tobillo rígido, impulso solo con gemelos" },
    { n:"Tibial Raises + Step-up",    target_s:3, target_r:15, target_w:0,  current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Rodilla adelante en el step-up" },
    { n:"Sentadilla Búlgara",         target_s:3, target_r:9,  target_w:50, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Caída vertical, 3 seg bajando, 1 pausa, 1 subiendo (tempo 3-1-1)" },
    { n:"Prensa 45° pie alto",        target_s:3, target_r:12, target_w:140,current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Pie arriba = más posterior y glúteo" },
    { n:"Copenhagen Plank",           target_s:3, target_r:0,  target_w:0,  current_s:3, current_r:0, current_w:0, rpe:null, tip:"3x30s por lado. No bajar la cadera" },
    { n:"Gemelos de pie",             target_s:3, target_r:15, target_w:35, current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Pausa arriba 1 seg, rango completo" },
    { n:"Running medio",              target_s:1, target_r:0,  target_w:0,  current_s:1, current_r:0, current_w:0, rpe:null, tip:"5-6 km · ritmo 4:50-5:10 min/km · Zona 3 baja", isCardio:true },
  ]},
  { d:"Mie", tipo:"Torso Estético",  color:"#A78BFA", exs:[
    { n:"Sprints",                    target_s:7, target_r:0,  target_w:0,  current_s:7, current_r:0, current_w:0, rpe:null, tip:"6-8 x 40m — desc 2 min caminando. Primeros 10m aceleración, resto velocidad máxima", isCardio:true },
    { n:"Press Inclinado Mancuernas", target_s:3, target_r:10, target_w:24, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Codos a 45° del cuerpo, no abiertos" },
    { n:"Remo Libre (Pendlay)",       target_s:3, target_r:7,  target_w:67, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Barra al suelo entre reps, espalda paralela al suelo" },
    { n:"Remo Gironda Abierto",       target_s:3, target_r:12, target_w:45, current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Codos muy abiertos, tira al pecho alto" },
    { n:"Face Pulls",                 target_s:3, target_r:15, target_w:20, current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Cuerda al nivel de ojos, salud del hombro" },
    { n:"Landmine Rotations",         target_s:3, target_r:12, target_w:10, current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Gira desde cadera, no desde hombros" },
    { n:"Ab Wheel",                   target_s:3, target_r:10, target_w:0,  current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Lumbar neutra siempre" },
  ]},
  { d:"Jue", tipo:"Brazos + Zona 2", color:"#F59E0B", exs:[
    { n:"Press Militar Mancuernas",      target_s:3, target_r:10, target_w:20, current_s:3, current_r:0, current_w:0, rpe:8, tip:"Mayor rango de movimiento que barra" },
    { n:"Vuelos + Curl Scott Unilateral",target_s:3, target_r:13, target_w:8,  current_s:3, current_r:0, current_w:0, rpe:7, tip:"Codo fijo en el Scott, baja lento 3 seg" },
    { n:"Curl Inclinado Mancuernas",     target_s:3, target_r:10, target_w:12, current_s:3, current_r:0, current_w:0, rpe:8, tip:"Máximo estiramiento del bícep" },
    { n:"Extensión Tríceps Polea",       target_s:3, target_r:13, target_w:25, current_s:3, current_r:0, current_w:0, rpe:7, tip:"Codo fijo al costado del cuerpo" },
    { n:"Curl Martillo Concentrado",     target_s:3, target_r:12, target_w:14, current_s:3, current_r:0, current_w:0, rpe:7, tip:"Aprieta arriba 1 seg" },
    { n:"Plancha lateral + Bicicleta",   target_s:3, target_r:20, target_w:0,  current_s:3, current_r:0, current_w:0, rpe:null, tip:"3x30s + 3x20. Sin compensar con la cadera" },
    { n:"Running Zona 2",                target_s:1, target_r:0,  target_w:0,  current_s:1, current_r:0, current_w:0, rpe:null, tip:"40-50 min · ritmo 5:40-6:00 min/km · Conversacional", isCardio:true },
  ]},
  { d:"Vie", tipo:"Pierna Pesada",   color:"#EF4444", exs:[
    { n:"Sentadilla Libre/Smith",     target_s:3, target_r:7,  target_w:72, current_s:3, current_r:0, current_w:0, rpe:9,    tip:"Profundidad completa, pecho arriba" },
    { n:"Prensa 45°",                 target_s:3, target_r:11, target_w:200,current_s:3, current_r:0, current_w:0, rpe:8,    tip:"No bloquear rodillas arriba" },
    { n:"RDL Rumano",                 target_s:3, target_r:9,  target_w:80, current_s:3, current_r:0, current_w:0, rpe:8,    tip:"Bisagra de cadera pura, barra pegada al cuerpo" },
    { n:"Curl Nórdico",               target_s:2, target_r:0,  target_w:0,  current_s:2, current_r:0, current_w:0, rpe:9,    tip:"Fallo excéntrico, bajar 4-5 seg. INNEGOCIABLE para el running. Previene rotura femoral" },
    { n:"Leg Curl Acostado",          target_s:3, target_r:12, target_w:30, current_s:3, current_r:0, current_w:0, rpe:7,    tip:"Femoral en contracción" },
    { n:"Gemelos + Aductores",        target_s:4, target_r:15, target_w:35, current_s:4, current_r:0, current_w:0, rpe:7,    tip:"Gemelos: pausa arriba 1 seg" },
  ]},
  { d:"Sab", tipo:"Opcional",        color:"#6B7280", exs:[
    { n:"Trote suave",                target_s:1, target_r:0, target_w:0, current_s:1, current_r:0, current_w:0, rpe:null, tip:"3-4 km · ritmo 6:00-6:30 min/km · Solo si las piernas responden bien", isCardio:true },
    { n:"Movilidad completa",         target_s:1, target_r:0, target_w:0, current_s:1, current_r:0, current_w:0, rpe:null, tip:"20-25 min · Cadera, hombros, columna" },
    { n:"Core preventivo",            target_s:3, target_r:0, target_w:0, current_s:3, current_r:0, current_w:0, rpe:null, tip:"Plancha + Dead bug + Pallof press. Sin carga, calidad total" },
  ]},
  { d:"Dom", tipo:"Descanso",        color:"#374151", exs:[
    { n:"Descanso activo",            target_s:1, target_r:0, target_w:0, current_s:1, current_r:0, current_w:0, rpe:null, tip:"Caminata 20-30 min o nada. El cuerpo construye músculo en reposo" },
    { n:"Meal Prep",                  target_s:1, target_r:0, target_w:0, current_s:1, current_r:0, current_w:0, rpe:null, tip:"90 min — tupper para la semana: pollo · papa · arroz · huevos · avena" },
    { n:"Repaso de cargas",           target_s:1, target_r:0, target_w:0, current_s:1, current_r:0, current_w:0, rpe:null, tip:"Revisar pesos de la semana pasada. Si todas las reps fueron fáciles, sube 2.5 kg" },
  ]},
];

// ════════════════════════════════════════════════════════════════
// DIRECTORIO ANATÓMICO — Versión 2 (segmentación biológica completa)
// ════════════════════════════════════════════════════════════════
//
// CAMINO DEL DATO (cómo se conecta todo esto con el resto de la app):
//
// 1) ANATOMY_MAP es el "índice" del directorio. Cada clave (ej: "deltoides_anterior")
//    representa una PORCIÓN MUSCULAR específica, no un grupo grande como antes.
//    Cada porción tiene un "name" (lo que se va a mostrar en pantalla) y un array
//    "exercises" con los IDs de los ejercicios que la trabajan.
//
// 2) En js/ui.js (próxima sesión), la función renderAnatomyMap() va a dibujar
//    un SVG donde cada región del cuerpo tiene un atributo data-muscle="<clave>".
//    Cuando el usuario toca una región (ej: el deltoides anterior del dibujo),
//    el código busca ANATOMY_MAP["deltoides_anterior"] para saber qué mostrar.
//
// 3) Con esa clave, ui.js recorre el array "exercises" y por cada ID busca el
//    ejercicio completo en EXERCISE_LIBRARY (definida más abajo). De ahí saca
//    el nombre, el equipo necesario, cómo se ejecuta (howTo) y el gráfico de
//    barras de músculos trabajados (worked).
//
// 4) EXERCISE_LIBRARY es la "base de datos" real de ejercicios. Es un objeto
//    donde cada clave es el ID único del ejercicio (ej: "press_banca") y el
//    valor es un objeto con toda su info. Un mismo ejercicio puede aparecer
//    en varias porciones de ANATOMY_MAP (ej: el press de banca trabaja pecho
//    Y tríceps, así que su ID puede estar listado en ambos lugares), pero
//    su definición vive UNA SOLA VEZ en EXERCISE_LIBRARY (evitamos duplicar datos).
//
// RESUMEN DEL FLUJO: Usuario toca el SVG → SVG tiene data-muscle="X" → se busca
// ANATOMY_MAP[X] → se obtiene la lista de IDs de ejercicios → cada ID se busca
// en EXERCISE_LIBRARY → se muestra nombre + equipo + cómo se hace + gráfico.

// ── MAPA ANATÓMICO (versión segmentada) ───────────────────
// Cada clave es una "porción muscular" real (lo que un kinesiólogo
// llamaría un grupo o subdivisión). El "name" es el texto que ve
// Valentino en la app, ya en español y legible.
export const ANATOMY_MAP = {

  // ── CUELLO ──
  // El cuello casi nunca se entrena directo en rutinas de hipertrofia,
  // pero para un atleta híbrido (gym + running/contacto) tiene sentido
  // tenerlo como categoría propia, separando flexores (parte de adelante,
  // los que llevan el mentón al pecho) de extensores (parte de atrás,
  // los que llevan la cabeza hacia atrás).
  cuello_flexores: {
    name: "Cuello — Flexores (anterior)",
    exercises: ["flexion_cuello_disco", "flexion_cuello_manual", "barra_cuello_neck_curl"],
  },
  cuello_extensores: {
    name: "Cuello — Extensores (posterior)",
    exercises: ["extension_cuello_disco", "extension_cuello_manual", "puente_cuello_lucha"],
  },

  // ── HOMBROS (DELTOIDES) ──
  // El deltoides es UN músculo pero tiene 3 "cabezas" o porciones que
  // trabajan en direcciones distintas. Por eso separamos en 3 claves:
  // anterior (empuja hacia adelante/arriba), medio (separa el brazo del
  // cuerpo hacia el costado) y posterior (lleva el brazo hacia atrás).
  deltoides_anterior: {
    name: "Hombro — Deltoides Anterior",
    exercises: ["press_militar_barra", "press_militar_mancuernas", "elevacion_frontal_mancuerna", "press_inclinado_mancuernas"],
  },
  deltoides_medio: {
    name: "Hombro — Deltoides Medio",
    exercises: ["vuelos_laterales", "vuelos_laterales_polea", "press_arnold", "remo_al_cuello"],
  },
  deltoides_posterior: {
    name: "Hombro — Deltoides Posterior",
    exercises: ["face_pulls", "vuelos_posteriores_mancuerna", "remo_gironda_abierto", "pajaro_invertido_maquina"],
  },

  // ── PECHO ──
  // El pectoral mayor tiene fibras que corren en distintos ángulos según
  // la zona: las fibras superiores (clavicular) suben hacia la clavícula,
  // las medias (esternal) son las más grandes y van horizontales desde
  // el esternón, y las inferiores (costal) bajan en diagonal. El ángulo
  // del banco (inclinado/plano/declinado) determina qué fibras trabajan más.
  pecho_superior: {
    name: "Pecho — Fibras Superiores (Clavicular)",
    exercises: ["press_inclinado_mancuernas", "press_inclinado_barra", "aperturas_polea_baja_alta"],
  },
  pecho_medio: {
    name: "Pecho — Fibras Medias (Esternal)",
    exercises: ["press_banca", "aperturas_mancuernas_plano", "press_maquina_pecho"],
  },
  pecho_inferior: {
    name: "Pecho — Fibras Inferiores (Costal)",
    exercises: ["fondos_lastrados", "press_declinado_barra", "aperturas_polea_alta_baja"],
  },

  // ── ESPALDA ──
  // La espalda es la zona más compleja: el dorsal ancho es el músculo
  // grande en forma de "V" que da ancho a la espalda. El trapecio cubre
  // desde el cuello hasta media espalda (parte superior/media). Los
  // romboides están entre las escápulas y las acercan a la columna.
  // Los erectores espinales son los músculos largos de la espalda baja
  // que mantienen la columna erguida — clave para sentadilla/RDL.
  dorsal_ancho: {
    name: "Espalda — Dorsal Ancho",
    exercises: ["dominadas", "jalon_polea_agarre_ancho", "remo_libre_pendlay", "pullover_polea"],
  },
  trapecio: {
    name: "Espalda — Trapecio (Superior/Medio)",
    exercises: ["encogimiento_hombros_barra", "remo_al_cuello", "remo_agarre_v", "face_pulls"],
  },
  romboides: {
    name: "Espalda — Romboides",
    exercises: ["remo_gironda_abierto", "remo_agarre_v", "pullover_polea"],
  },
  erectores_espinales: {
    name: "Espalda Baja — Erectores Espinales",
    exercises: ["rdl_rumano", "hiperextension_banco_45", "buenos_dias_barra"],
  },

  // ── BRAZOS ──
  // El bíceps tiene 2 cabezas: la larga (la que más se ve cuando "marcás
  // bíceps", se estira más con el brazo detrás del cuerpo) y la corta
  // (más interna). El tríceps tiene 3 cabezas pero las agrupamos en 2
  // categorías prácticas: cabeza larga (la que cruza el hombro, se
  // estira con el brazo arriba) y cabezas lateral+medial (las que dan
  // "grosor" visible desde afuera). Los antebrazos se dividen en
  // flexores (cierran el puño, palma hacia arriba) y extensores
  // (abren la muñeca, palma hacia abajo).
  biceps_cabeza_larga: {
    name: "Bíceps — Cabeza Larga",
    exercises: ["curl_inclinado_mancuernas", "curl_predicador_barra_z", "curl_polea_baja"],
  },
  biceps_cabeza_corta: {
    name: "Bíceps — Cabeza Corta",
    exercises: ["curl_martillo_katana", "curl_concentrado_mancuerna", "curl_barra_recta"],
  },
  triceps_cabeza_larga: {
    name: "Tríceps — Cabeza Larga",
    exercises: ["extension_triceps_polea_overhead", "press_frances_barra_z", "fondos_banco"],
  },
  triceps_lateral_medial: {
    name: "Tríceps — Cabezas Lateral y Medial",
    exercises: ["extension_triceps_polea", "fondos_lastrados", "press_cerrado_banca"],
  },
  antebrazos: {
    name: "Antebrazos — Flexores y Extensores de muñeca",
    exercises: ["curl_muneca_barra", "curl_muneca_inverso_barra", "curl_martillo_concentrado"],
  },

  // ── CORE ──
  // El "six pack" es el recto abdominal, pero biomecánicamente se activa
  // distinto arriba (abdomen alto, ej: crunches) que abajo (abdomen bajo,
  // ej: elevación de piernas). Los oblicuos son los músculos de los
  // costados (rotación y flexión lateral). El transverso es el músculo
  // más profundo, como un "cinturón" interno — se activa con ejercicios
  // de estabilización (planchas) más que de movimiento visible.
  abdomen_alto: {
    name: "Core — Recto Abdominal (Abdomen Alto)",
    exercises: ["crunch_polea_alta", "ab_wheel", "crunch_abdominal_suelo"],
  },
  abdomen_bajo: {
    name: "Core — Recto Abdominal (Abdomen Bajo)",
    exercises: ["elevacion_piernas_colgado", "elevacion_rodillas_paralelas", "mountain_climbers"],
  },
  oblicuos: {
    name: "Core — Oblicuos",
    exercises: ["plancha_lateral_bicicleta", "landmine_rotations", "leñador_polea"],
  },
  transverso_estabilizadores: {
    name: "Core — Transverso (Estabilizadores)",
    exercises: ["plancha_frontal", "copenhagen_plank", "dead_bug"],
  },

  // ── PIERNAS ──
  // El cuádriceps tiene 4 músculos en la parte frontal del muslo; el
  // recto femoral cruza la cadera (por eso también flexiona cadera) y
  // los "vastos" rodean el fémur dando el volumen lateral/medial. Los
  // isquiotibiales están en la parte de atrás del muslo. Los glúteos
  // se dividen en mayor (el más grande, extensión de cadera) y medio
  // (estabiliza la cadera al caminar/correr — clave para vos por el
  // running). Las pantorrillas tienen 2 músculos: gastrocnemio (el que
  // se ve, activo con la rodilla extendida) y sóleo (debajo, activo
  // con la rodilla flexionada). El tibial anterior es el músculo de
  // adelante de la pierna, debajo de la rodilla — fundamental para
  // la salud del tobillo en corredores.
  cuadriceps: {
    name: "Piernas — Cuádriceps (Recto femoral y vastos)",
    exercises: ["sentadilla_libre_smith", "prensa_45", "extension_cuadriceps_maquina", "sentadilla_bulgara"],
  },
  isquiotibiales: {
    name: "Piernas — Isquiotibiales",
    exercises: ["rdl_rumano", "curl_nordico", "leg_curl_acostado"],
  },
  gluteos: {
    name: "Piernas — Glúteos (Mayor y Medio)",
    exercises: ["hip_thrust_barra", "sentadilla_bulgara", "patada_gluteo_polea", "abduccion_cadera_maquina"],
  },
  pantorrillas: {
    name: "Piernas — Pantorrillas (Gastrocnemio/Sóleo)",
    exercises: ["gemelos_de_pie", "gemelos_sentado", "pogo_jumps"],
  },
  tibial_anterior: {
    name: "Piernas — Tibial Anterior",
    exercises: ["tibial_raises_pared", "caminata_talones", "step_up_poliquin"],
  },
  piernas_aductores:   { 
    name: "Aductores (Cara Interna)", 
    exercises: ["copenhague_plank", "aduccion_polea", "sumo_sentadilla", "side_lunge", "maquina_aductora"] 
  },
  piernas_abductores:  { 
    name: "Abductores (Estabilidad)",  
    exercises: ["monster_walk", "abduccion_polea", "hip_thrust_band", "clamshell_band", "maquina_abductora"] 
  },
  plio_explosividad:   { 
    name: "Pliometría — Explosividad", 
    exercises: ["depth_jump", "cmj_jump", "broad_jump", "box_jump_plio"] 
  },
  plio_reactividad:    { 
    name: "Pliometría — Reactividad",  
    exercises: ["skater_jumps", "ankling_askip", "escalera_agilidad", "drop_step_sprint"] 
  },
  plio_coordinacion:   { 
    name: "Pliometría — Coordinación", 
    exercises: ["hurdle_hops", "lateral_bound_balance", "triple_salto", "saltos_rotacion"] 
  }
};


// ── BIBLIOTECA DE EJERCICIOS (versión expandida) ───────────
//
// Cada entrada es un ejercicio único, identificado por su "id" (la misma
// clave del objeto). Estructura de cada ejercicio:
//
//   id        → clave única, usada por ANATOMY_MAP para "linkear" hacia aquí
//   name      → nombre visible en la app
//   muscle    → porción muscular PRIMARIA (clave de ANATOMY_MAP) — sirve como
//               referencia rápida, aunque el ejercicio puede estar listado
//               en más de una porción dentro de ANATOMY_MAP (ej: un press
//               de banca trabaja pecho Y tríceps)
//   equipment → qué necesitás para hacerlo (así sabés si tu gym lo tiene)
//   howTo     → instrucciones de ejecución, paso a paso, en lenguaje simple
//   worked    → objeto {nombre del músculo: porcentaje} que alimenta el
//               gráfico de barras en pantalla. La suma no tiene que ser
//               exactamente 100, es una distribución aproximada de "cuánto
//               curra cada músculo" en ese movimiento.
//
// NOTA IMPORTANTE: esta biblioteca es la "fuente de verdad" de ejercicios.
// Tu rutina semanal (DAYS_DATA, definida más abajo en este archivo) sigue
// siendo independiente — ahí están los ejercicios que REALMENTE hacés cada
// día, con tus pesos y series. EXERCISE_LIBRARY es más bien un "catálogo"
// para explorar y aprender técnica/variantes nuevas desde el mapa anatómico.
export const EXERCISE_LIBRARY = {

  // ════════ CUELLO ════════
  flexion_cuello_disco: {
    id: "flexion_cuello_disco", name: "Flexión de Cuello con Disco", muscle: "cuello_flexores",
    equipment: "Disco de pesa + banco",
    howTo: "Acostado boca arriba en el banco con la cabeza colgando fuera del borde, sostené un disco contra la frente con ambas manos. Flexioná el cuello llevando el mentón al pecho, subiendo el disco, y volvé controlado sin dejar caer la cabeza de golpe.",
    worked: { "Flexores del cuello": 80, "Esternocleidomastoideo": 20 },
  },
  flexion_cuello_manual: {
    id: "flexion_cuello_manual", name: "Flexión de Cuello Manual (autorresistencia)", muscle: "cuello_flexores",
    equipment: "Ninguno",
    howTo: "Sentado o de pie, apoyá la palma de la mano en la frente. Empujá la cabeza hacia adelante mientras resistís con la mano, manteniendo el cuello casi estático (isométrico). Mantené 5-8 segundos por repetición.",
    worked: { "Flexores del cuello": 90, "Esternocleidomastoideo": 10 },
  },
  barra_cuello_neck_curl: {
    id: "barra_cuello_neck_curl", name: "Neck Curl con Banda Elástica", muscle: "cuello_flexores",
    equipment: "Banda elástica",
    howTo: "Sentado, pasá la banda elástica por detrás de la nuca y sostené los extremos con las manos a la altura del pecho, generando tensión hacia atrás. Flexioná el cuello llevando el mentón al pecho contra la resistencia de la banda.",
    worked: { "Flexores del cuello": 85, "Antebrazo (sostén)": 15 },
  },

  extension_cuello_disco: {
    id: "extension_cuello_disco", name: "Extensión de Cuello con Disco", muscle: "cuello_extensores",
    equipment: "Disco de pesa + banco",
    howTo: "Acostado boca abajo en el banco con la cabeza colgando fuera del borde, sostené un disco liviano en la base del cráneo con ambas manos. Extendé el cuello llevando la cabeza hacia atrás (mirando hacia arriba), y volvé controlado.",
    worked: { "Extensores del cuello": 85, "Trapecio superior": 15 },
  },
  extension_cuello_manual: {
    id: "extension_cuello_manual", name: "Extensión de Cuello Manual (autorresistencia)", muscle: "cuello_extensores",
    equipment: "Ninguno",
    howTo: "Sentado o de pie, entrelazá las manos detrás de la cabeza. Empujá la cabeza hacia atrás contra la resistencia de las manos, manteniendo el cuello casi estático. Mantené 5-8 segundos por repetición.",
    worked: { "Extensores del cuello": 90, "Trapecio superior": 10 },
  },
  puente_cuello_lucha: {
    id: "puente_cuello_lucha", name: "Puente de Cuello (estilo lucha, asistido)", muscle: "cuello_extensores",
    equipment: "Colchoneta",
    howTo: "Acostado boca arriba sobre una colchoneta, apoyá la parte superior de la cabeza en el suelo y elevá ligeramente la cadera, sosteniendo parte del peso del cuerpo con el cuello. Hacé pequeños balanceos controlados de adelante hacia atrás. Movimiento avanzado — empezá con muy poco rango y peso corporal parcial.",
    worked: { "Extensores del cuello": 70, "Trapecio": 30 },
  },

  // ════════ HOMBROS — DELTOIDES ════════
  press_militar_barra: {
    id: "press_militar_barra", name: "Press Militar Barra", muscle: "deltoides_anterior",
    equipment: "Barra",
    howTo: "De pie, barra a la altura de la clavícula con agarre prono. Apretá el core y los glúteos, y empujá la barra hacia arriba en línea recta sin arquear la zona lumbar, hasta extender los brazos por completo sobre la cabeza.",
    worked: { "Deltoides anterior": 50, "Deltoides medio": 25, "Tríceps": 25 },
  },
  press_militar_mancuernas: {
    id: "press_militar_mancuernas", name: "Press Militar Mancuernas", muscle: "deltoides_anterior",
    equipment: "Mancuernas",
    howTo: "Sentado o de pie, mancuernas a la altura de los hombros con las palmas hacia adelante. Empujá ambas mancuernas hacia arriba con mayor rango de movimiento que la barra, controlando la bajada hasta la altura de las orejas.",
    worked: { "Deltoides anterior": 45, "Deltoides medio": 30, "Tríceps": 25 },
  },
  elevacion_frontal_mancuerna: {
    id: "elevacion_frontal_mancuerna", name: "Elevación Frontal con Mancuerna", muscle: "deltoides_anterior",
    equipment: "Mancuerna",
    howTo: "De pie, mancuerna sostenida con ambas manos o una en cada mano frente a los muslos. Elevá el o los brazos hacia adelante hasta la altura de los hombros, manteniendo un leve quiebre en el codo, y bajá controlado sin usar impulso de espalda.",
    worked: { "Deltoides anterior": 75, "Pecho superior": 25 },
  },

  vuelos_laterales: {
    id: "vuelos_laterales", name: "Vuelos Laterales con Mancuernas", muscle: "deltoides_medio",
    equipment: "Mancuernas",
    howTo: "De pie, mancuernas a los costados del cuerpo con codo ligeramente flexionado. Elevá los brazos hacia los costados liderando el movimiento con los codos, hasta llegar aproximadamente a la altura del hombro, y bajá controlado.",
    worked: { "Deltoides medio": 80, "Trapecio superior": 20 },
  },
  vuelos_laterales_polea: {
    id: "vuelos_laterales_polea", name: "Vuelos Laterales en Polea Baja", muscle: "deltoides_medio",
    equipment: "Polea baja",
    howTo: "De costado a la polea, agarre con la mano más lejana al aparato. Elevá el brazo hacia el costado contra la resistencia de la polea, manteniendo tensión constante durante todo el recorrido — a diferencia de la mancuerna, la polea mantiene la resistencia incluso al inicio del movimiento.",
    worked: { "Deltoides medio": 85, "Trapecio superior": 15 },
  },
  press_arnold: {
    id: "press_arnold", name: "Press Arnold", muscle: "deltoides_medio",
    equipment: "Mancuernas",
    howTo: "Sentado, comenzá con las mancuernas frente al pecho y las palmas mirando hacia vos. A medida que empujás hacia arriba, rotá las muñecas hasta que las palmas terminen mirando hacia adelante arriba del todo. Bajá invirtiendo la rotación.",
    worked: { "Deltoides medio": 40, "Deltoides anterior": 35, "Tríceps": 25 },
  },
  remo_al_cuello: {
    id: "remo_al_cuello", name: "Remo al Cuello (Upright Row)", muscle: "deltoides_medio",
    equipment: "Barra o mancuernas",
    howTo: "De pie, agarre prono cerrado en la barra frente a los muslos. Tirá la barra hacia arriba pegada al cuerpo hasta la altura del pecho/clavícula, liderando con los codos hacia afuera y arriba. Cuidado con la movilidad de hombro — si molesta, usar mancuernas con agarre más ancho.",
    worked: { "Deltoides medio": 40, "Trapecio superior": 40, "Bíceps": 20 },
  },

  face_pulls: {
    id: "face_pulls", name: "Face Pulls", muscle: "deltoides_posterior",
    equipment: "Polea con cuerda",
    howTo: "Cuerda a la altura de los ojos en la polea. Tirá hacia la cara separando las manos al final del recorrido, llevando los codos hacia atrás y arriba. Fundamental para la salud del hombro y para balancear el trabajo de press.",
    worked: { "Deltoides posterior": 45, "Trapecio medio": 35, "Romboides": 20 },
  },
  vuelos_posteriores_mancuerna: {
    id: "vuelos_posteriores_mancuerna", name: "Vuelos Posteriores con Mancuernas", muscle: "deltoides_posterior",
    equipment: "Mancuernas + banco",
    howTo: "Inclinado hacia adelante (sentado en el borde del banco o de pie con torso flexionado), mancuernas colgando. Elevá los brazos hacia los costados liderando con los codos, apretando entre las escápulas en la parte alta.",
    worked: { "Deltoides posterior": 70, "Romboides": 20, "Trapecio medio": 10 },
  },
  pajaro_invertido_maquina: {
    id: "pajaro_invertido_maquina", name: "Pájaro Invertido en Máquina (Reverse Fly)", muscle: "deltoides_posterior",
    equipment: "Máquina de aperturas (uso inverso)",
    howTo: "Sentado de frente a la máquina de aperturas (al revés de cómo se usa para pecho), agarrá las manijas y abrí los brazos hacia atrás y afuera, apretando entre las escápulas. Movimiento controlado, sin tirones.",
    worked: { "Deltoides posterior": 75, "Romboides": 25 },
  },

  // ════════ PECHO ════════
  press_inclinado_mancuernas: {
    id: "press_inclinado_mancuernas", name: "Press Inclinado Mancuernas", muscle: "pecho_superior",
    equipment: "Mancuernas + banco inclinado",
    howTo: "Banco a 30-45°. Mancuernas a la altura del pecho, codos a 45° del cuerpo. Empujá hacia arriba y levemente hacia adentro sin que las mancuernas choquen entre sí en la parte alta del movimiento.",
    worked: { "Pecho superior": 50, "Deltoides anterior": 30, "Tríceps": 20 },
  },
  press_inclinado_barra: {
    id: "press_inclinado_barra", name: "Press Inclinado con Barra", muscle: "pecho_superior",
    equipment: "Barra + banco inclinado",
    howTo: "Banco a 30-45°, agarre un poco más ancho que los hombros. Bajá la barra controlada hasta la parte alta del pecho (cerca de la clavícula) y empujá hacia arriba sin despegar los glúteos del banco.",
    worked: { "Pecho superior": 55, "Deltoides anterior": 25, "Tríceps": 20 },
  },
  aperturas_polea_baja_alta: {
    id: "aperturas_polea_baja_alta", name: "Aperturas en Polea Baja hacia Arriba", muscle: "pecho_superior",
    equipment: "Polea baja (doble)",
    howTo: "De pie entre dos poleas bajas, un cable en cada mano. Con leve flexión de codo, llevá ambas manos desde abajo hacia adelante y arriba, en diagonal, simulando el recorrido de las fibras superiores del pecho. Apretá al final del movimiento.",
    worked: { "Pecho superior": 70, "Deltoides anterior": 30 },
  },

  press_banca: {
    id: "press_banca", name: "Press de Banca", muscle: "pecho_medio",
    equipment: "Barra + banco plano",
    howTo: "Acostado en el banco plano, agarre un poco más ancho que los hombros. Bajá la barra controlada hasta tocar el centro del pecho, pausa breve, y empujá explosivo sin despegar los glúteos del banco.",
    worked: { "Pecho medio": 55, "Deltoides anterior": 25, "Tríceps": 20 },
  },
  aperturas_mancuernas_plano: {
    id: "aperturas_mancuernas_plano", name: "Aperturas con Mancuernas (banco plano)", muscle: "pecho_medio",
    equipment: "Mancuernas + banco plano",
    howTo: "Acostado en banco plano, mancuernas arriba con leve flexión de codo (codo \"bloqueado\" en un ángulo fijo). Abrí los brazos hacia los costados en arco hasta sentir el estiramiento en el pecho, y volvé apretando las mancuernas hacia el centro arriba.",
    worked: { "Pecho medio": 80, "Deltoides anterior": 20 },
  },
  press_maquina_pecho: {
    id: "press_maquina_pecho", name: "Press en Máquina de Pecho (Chest Press)", muscle: "pecho_medio",
    equipment: "Máquina de press de pecho",
    howTo: "Sentado en la máquina, espalda apoyada, agarres a la altura del pecho. Empujá hacia adelante extendiendo los brazos sin bloquear los codos del todo, y volvé controlado. Buena opción para volumen sin estrés extra de estabilización.",
    worked: { "Pecho medio": 60, "Deltoides anterior": 20, "Tríceps": 20 },
  },

  fondos_lastrados: {
    id: "fondos_lastrados", name: "Fondos Lastrados", muscle: "pecho_inferior",
    equipment: "Paralelas + lastre",
    howTo: "En paralelas, con una inclinación leve hacia adelante para enfatizar el pecho (si te inclinás menos, trabaja más tríceps). Bajá controlado hasta 90° en el codo y empujá manteniendo los codos cerca del cuerpo.",
    worked: { "Pecho inferior": 45, "Tríceps cabeza lateral y medial": 35, "Deltoides anterior": 20 },
  },
  press_declinado_barra: {
    id: "press_declinado_barra", name: "Press Declinado con Barra", muscle: "pecho_inferior",
    equipment: "Barra + banco declinado",
    howTo: "Banco con declive de 15-30°, pies asegurados. Bajá la barra hasta la parte baja del pecho y empujá hacia arriba en línea recta. El ángulo declinado enfatiza las fibras inferiores del pectoral.",
    worked: { "Pecho inferior": 60, "Tríceps": 25, "Deltoides anterior": 15 },
  },
  aperturas_polea_alta_baja: {
    id: "aperturas_polea_alta_baja", name: "Aperturas en Polea Alta hacia Abajo", muscle: "pecho_inferior",
    equipment: "Polea alta (doble)",
    howTo: "De pie entre dos poleas altas, un cable en cada mano. Con leve flexión de codo, llevá ambas manos desde arriba hacia adelante y abajo, en diagonal, simulando el recorrido de las fibras inferiores del pectoral. Apretá al final cerca de la cadera.",
    worked: { "Pecho inferior": 75, "Core (estabilización)": 25 },
  },

  // ════════ ESPALDA ════════
  dominadas: {
    id: "dominadas", name: "Dominadas", muscle: "dorsal_ancho",
    equipment: "Barra de dominadas",
    howTo: "Agarre prono un poco más ancho que los hombros. Subí hasta que el mentón pase la barra, controlando el descenso en rango completo sin dejarte caer de golpe.",
    worked: { "Dorsal ancho": 50, "Bíceps cabeza larga": 25, "Romboides": 25 },
  },
  jalon_polea_agarre_ancho: {
    id: "jalon_polea_agarre_ancho", name: "Jalón al Pecho Agarre Ancho (Polea)", muscle: "dorsal_ancho",
    equipment: "Polea alta + barra ancha",
    howTo: "Sentado, agarre ancho prono en la barra de polea alta. Tirá hacia el pecho llevando los codos hacia abajo y atrás, apretando el dorsal en la parte baja del movimiento. Buena alternativa o complemento a dominadas para acumular volumen.",
    worked: { "Dorsal ancho": 60, "Bíceps": 20, "Romboides": 20 },
  },
  remo_libre_pendlay: {
    id: "remo_libre_pendlay", name: "Remo Libre (Pendlay)", muscle: "dorsal_ancho",
    equipment: "Barra",
    howTo: "Torso paralelo al suelo, barra parte desde el piso en cada repetición. Tirón explosivo hacia el abdomen apretando el dorsal, baja controlada hasta el piso para resetear la posición cada vez.",
    worked: { "Dorsal ancho": 40, "Trapecio": 30, "Romboides": 30 },
  },
  pullover_polea: {
    id: "pullover_polea", name: "Pullover en Polea Alta", muscle: "dorsal_ancho",
    equipment: "Polea alta + barra recta o cuerda",
    howTo: "De pie, brazos extendidos sosteniendo la barra arriba con leve flexión de codo (codo fijo). Bajá los brazos en arco hacia los muslos sintiendo el estiramiento y luego la contracción del dorsal, sin doblar los codos durante el recorrido.",
    worked: { "Dorsal ancho": 65, "Romboides": 20, "Tríceps cabeza larga": 15 },
  },

  encogimiento_hombros_barra: {
    id: "encogimiento_hombros_barra", name: "Encogimiento de Hombros con Barra (Shrugs)", muscle: "trapecio",
    equipment: "Barra",
    howTo: "De pie, barra sostenida frente a los muslos con agarre prono. Elevá los hombros directamente hacia arriba (hacia las orejas) sin rotar, mantené 1 segundo arriba y bajá controlado.",
    worked: { "Trapecio superior": 85, "Antebrazo (sostén)": 15 },
  },
  remo_agarre_v: {
    id: "remo_agarre_v", name: "Remo Agarre V", muscle: "trapecio",
    equipment: "Polea baja + agarre V",
    howTo: "Sentado, agarre V cerrado. Tirá hacia el abdomen llevando los codos atrás y juntando las escápulas, controlando la vuelta sin que la espalda baja haga todo el trabajo.",
    worked: { "Trapecio medio": 30, "Dorsal ancho": 45, "Bíceps": 25 },
  },

  remo_gironda_abierto: {
    id: "remo_gironda_abierto", name: "Remo Gironda Abierto", muscle: "romboides",
    equipment: "Polea + barra ancha",
    howTo: "Agarre ancho en la barra de polea, codos muy abiertos durante todo el tirón. Llevá la barra al pecho alto, separando bien los codos hacia los costados para enfatizar la zona media de la espalda.",
    worked: { "Romboides": 35, "Deltoides posterior": 35, "Trapecio medio": 30 },
  },

  rdl_rumano: {
    id: "rdl_rumano", name: "RDL Rumano", muscle: "erectores_espinales",
    equipment: "Barra",
    howTo: "Bisagra de cadera pura, rodillas casi extendidas. Barra pegada al cuerpo, bajá hasta sentir el estiramiento en isquios manteniendo la espalda recta (sin redondear), subí apretando glúteo.",
    worked: { "Erectores espinales": 30, "Isquiotibiales": 50, "Glúteo mayor": 20 },
  },
  hiperextension_banco_45: {
    id: "hiperextension_banco_45", name: "Hiperextensión en Banco a 45°", muscle: "erectores_espinales",
    equipment: "Banco de hiperextensiones",
    howTo: "Caderas apoyadas en el banco, cuerpo formando una línea recta desde la cabeza hasta los talones en la posición inicial flexionada. Extendé el torso hacia arriba apretando glúteo y espalda baja, sin hiperextender más allá de la línea recta del cuerpo.",
    worked: { "Erectores espinales": 60, "Glúteo mayor": 30, "Isquiotibiales": 10 },
  },
  buenos_dias_barra: {
    id: "buenos_dias_barra", name: "Buenos Días (Good Mornings) con Barra", muscle: "erectores_espinales",
    equipment: "Barra",
    howTo: "Barra apoyada en la espalda alta como en sentadilla, rodillas con leve flexión fija. Inclinate hacia adelante desde la cadera manteniendo la espalda recta, hasta sentir el estiramiento en isquios, y volvé a la posición vertical apretando glúteo y espalda baja.",
    worked: { "Erectores espinales": 50, "Isquiotibiales": 35, "Glúteo mayor": 15 },
  },

  // ════════ BRAZOS — BÍCEPS ════════
  curl_inclinado_mancuernas: {
    id: "curl_inclinado_mancuernas", name: "Curl Inclinado Mancuernas", muscle: "biceps_cabeza_larga",
    equipment: "Mancuernas + banco inclinado",
    howTo: "Banco a 45-60°, brazos colgando hacia atrás del cuerpo (detrás de la línea del torso). El estiramiento inicial de la cabeza larga del bíceps es máximo en esta posición — subí controlado sin balancear los hombros.",
    worked: { "Bíceps cabeza larga": 70, "Antebrazo": 30 },
  },
  curl_predicador_barra_z: {
    id: "curl_predicador_barra_z", name: "Curl Predicador con Barra Z", muscle: "biceps_cabeza_larga",
    equipment: "Banco predicador + barra Z",
    howTo: "Brazos apoyados sobre el banco predicador, agarre en la barra Z (curva, más cómoda para la muñeca). Subí controlado sin despegar los brazos del banco, apretando arriba sin bloquear el codo del todo.",
    worked: { "Bíceps cabeza larga": 65, "Bíceps cabeza corta": 25, "Antebrazo": 10 },
  },
  curl_polea_baja: {
    id: "curl_polea_baja", name: "Curl en Polea Baja (barra recta)", muscle: "biceps_cabeza_larga",
    equipment: "Polea baja + barra recta",
    howTo: "De pie frente a la polea baja, agarre prono en la barra recta. Curl manteniendo los codos pegados al cuerpo — la polea da tensión constante incluso al final del recorrido, a diferencia de las mancuernas.",
    worked: { "Bíceps cabeza larga": 55, "Bíceps cabeza corta": 30, "Antebrazo": 15 },
  },

  curl_martillo_katana: {
    id: "curl_martillo_katana", name: "Curl Martillo + Katana", muscle: "biceps_cabeza_corta",
    equipment: "Mancuernas",
    howTo: "Martillo: agarre neutro (palmas enfrentadas), subí sin rotar la muñeca. Katana: rotación parcial de muñeca durante el movimiento, enfatizando el braquiorradial. Cero momentum en ambos — el impulso de la espalda le saca trabajo al brazo.",
    worked: { "Bíceps cabeza corta": 35, "Braquiorradial": 45, "Antebrazo": 20 },
  },
  curl_concentrado_mancuerna: {
    id: "curl_concentrado_mancuerna", name: "Curl Concentrado con Mancuerna", muscle: "biceps_cabeza_corta",
    equipment: "Mancuerna + banco",
    howTo: "Sentado, codo apoyado en la cara interna del muslo, brazo colgando. Curl completo apretando fuerte arriba 1 segundo y bajando lento — el aislamiento es total porque no hay forma de hacer trampa con el cuerpo.",
    worked: { "Bíceps cabeza corta": 65, "Bíceps cabeza larga": 25, "Antebrazo": 10 },
  },
  curl_barra_recta: {
    id: "curl_barra_recta", name: "Curl con Barra Recta", muscle: "biceps_cabeza_corta",
    equipment: "Barra recta",
    howTo: "De pie, agarre prono a la altura de los hombros, codos pegados al cuerpo. Subí la barra controlada sin balancear la espalda ni adelantar los codos, apretando arriba.",
    worked: { "Bíceps cabeza corta": 50, "Bíceps cabeza larga": 35, "Antebrazo": 15 },
  },

  // ════════ BRAZOS — TRÍCEPS ════════
  extension_triceps_polea_overhead: {
    id: "extension_triceps_polea_overhead", name: "Extensión de Tríceps Overhead en Polea", muscle: "triceps_cabeza_larga",
    equipment: "Polea baja + cuerda",
    howTo: "De espaldas a la polea baja, cuerda sostenida por detrás de la cabeza con ambas manos, codos apuntando hacia arriba. Extendé los brazos hacia adelante y arriba — la posición overhead estira la cabeza larga del tríceps, que cruza el hombro.",
    worked: { "Tríceps cabeza larga": 70, "Tríceps lateral/medial": 30 },
  },
  press_frances_barra_z: {
    id: "press_frances_barra_z", name: "Press Francés con Barra Z (Skull Crusher)", muscle: "triceps_cabeza_larga",
    equipment: "Barra Z + banco",
    howTo: "Acostado en banco plano, barra Z sostenida con los brazos extendidos hacia arriba. Flexioná solo los codos bajando la barra hacia la frente (con cuidado), y extendé de nuevo apretando el tríceps.",
    worked: { "Tríceps cabeza larga": 60, "Tríceps lateral/medial": 40 },
  },
  fondos_banco: {
    id: "fondos_banco", name: "Fondos en Banco (Bench Dips)", muscle: "triceps_cabeza_larga",
    equipment: "Banco",
    howTo: "Manos apoyadas en el borde del banco detrás del cuerpo, piernas extendidas o flexionadas (más fácil). Bajá flexionando los codos hacia atrás y empujá para subir, manteniendo los codos cerca del cuerpo.",
    worked: { "Tríceps cabeza larga": 50, "Tríceps lateral/medial": 30, "Deltoides anterior": 20 },
  },

  extension_triceps_polea: {
    id: "extension_triceps_polea", name: "Extensión Tríceps Polea Alta", muscle: "triceps_lateral_medial",
    equipment: "Polea alta + cuerda o barra",
    howTo: "Codos fijos pegados al cuerpo, extendé el antebrazo hacia abajo apretando el tríceps al final del recorrido, volvé controlado sin que los codos se separen del torso.",
    worked: { "Tríceps lateral y medial": 90, "Antebrazo": 10 },
  },
  press_cerrado_banca: {
    id: "press_cerrado_banca", name: "Press de Banca Agarre Cerrado", muscle: "triceps_lateral_medial",
    equipment: "Barra + banco plano",
    howTo: "Igual que el press de banca tradicional pero con agarre a la altura de los hombros (más cerrado). Codos más pegados al cuerpo durante el descenso, lo que traslada más trabajo al tríceps y menos al pecho.",
    worked: { "Tríceps lateral y medial": 50, "Pecho medio": 30, "Deltoides anterior": 20 },
  },

  // ════════ ANTEBRAZOS ════════
  curl_muneca_barra: {
    id: "curl_muneca_barra", name: "Curl de Muñeca con Barra (Wrist Curl)", muscle: "antebrazos",
    equipment: "Barra + banco",
    howTo: "Sentado, antebrazos apoyados en los muslos o en un banco con las muñecas en el borde, palmas hacia arriba sosteniendo la barra. Flexioná solo la muñeca curvando los dedos hacia arriba, y bajá controlado dejando que la barra estire los dedos.",
    worked: { "Flexores de muñeca": 85, "Antebrazo (general)": 15 },
  },
  curl_muneca_inverso_barra: {
    id: "curl_muneca_inverso_barra", name: "Curl de Muñeca Inverso (Reverse Wrist Curl)", muscle: "antebrazos",
    equipment: "Barra + banco",
    howTo: "Misma posición que el curl de muñeca, pero con las palmas hacia abajo (agarre prono). Extendé la muñeca levantando los nudillos hacia arriba, y bajá controlado. Trabaja el lado opuesto del antebrazo — clave para equilibrio y prevención de molestias de codo.",
    worked: { "Extensores de muñeca": 85, "Antebrazo (general)": 15 },
  },
  curl_martillo_concentrado: {
    id: "curl_martillo_concentrado", name: "Curl Martillo Concentrado", muscle: "antebrazos",
    equipment: "Mancuerna + banco",
    howTo: "Codo apoyado en la rodilla o banco, agarre neutro (palma hacia el cuerpo). Subí completo y apretá arriba 1 segundo antes de bajar lento — el agarre neutro pone foco extra en braquiorradial y antebrazo.",
    worked: { "Braquiorradial": 45, "Antebrazo (flexores)": 35, "Bíceps cabeza corta": 20 },
  },

  // ════════ CORE ════════
  crunch_polea_alta: {
    id: "crunch_polea_alta", name: "Crunch en Polea Alta (de rodillas)", muscle: "abdomen_alto",
    equipment: "Polea alta + cuerda",
    howTo: "De rodillas frente a la polea alta, cuerda sostenida detrás de la cabeza/cuello. Flexioná el torso hacia abajo redondeando la espalda (no es una bisagra de cadera), llevando los codos hacia las rodillas, contrayendo el abdomen alto. La polea permite sobrecargar progresivamente este movimiento.",
    worked: { "Recto abdominal (abdomen alto)": 80, "Oblicuos": 20 },
  },
  ab_wheel: {
    id: "ab_wheel", name: "Ab Wheel (Rueda Abdominal)", muscle: "abdomen_alto",
    equipment: "Rueda abdominal",
    howTo: "De rodillas, rodá la rueda hacia adelante manteniendo la lumbar neutra y el core apretado todo el recorrido, volvé controlado sin que la cadera caiga ni la espalda se arquee.",
    worked: { "Recto abdominal (abdomen alto)": 45, "Transverso (estabilizadores)": 30, "Oblicuos": 25 },
  },
  crunch_abdominal_suelo: {
    id: "crunch_abdominal_suelo", name: "Crunch Abdominal en el Suelo", muscle: "abdomen_alto",
    equipment: "Colchoneta",
    howTo: "Acostado boca arriba, rodillas flexionadas y pies apoyados. Elevá los hombros del suelo unos centímetros, contrayendo el abdomen, sin tirar del cuello con las manos. Bajá controlado sin relajar del todo entre repeticiones.",
    worked: { "Recto abdominal (abdomen alto)": 85, "Oblicuos": 15 },
  },

  elevacion_piernas_colgado: {
    id: "elevacion_piernas_colgado", name: "Elevación de Piernas Colgado de la Barra", muscle: "abdomen_bajo",
    equipment: "Barra de dominadas",
    howTo: "Colgado de la barra con los brazos extendidos, elevá las piernas (rectas o flexionadas según nivel) hasta que la cadera se 'enrolle' hacia arriba — el énfasis está en la inclinación de la pelvis, no solo en levantar las piernas. Bajá controlado sin balancear el cuerpo.",
    worked: { "Recto abdominal (abdomen bajo)": 70, "Flexores de cadera": 20, "Antebrazo (sostén)": 10 },
  },
  elevacion_rodillas_paralelas: {
    id: "elevacion_rodillas_paralelas", name: "Elevación de Rodillas en Paralelas/Soporte", muscle: "abdomen_bajo",
    equipment: "Soporte para abdominales (paralelas con apoyo)",
    howTo: "Apoyado en los soportes del aparato (antebrazos y espalda fija), elevá las rodillas hacia el pecho contrayendo el abdomen bajo, evitando balancearte. Versión más accesible que colgarse de una barra.",
    worked: { "Recto abdominal (abdomen bajo)": 75, "Flexores de cadera": 25 },
  },
  mountain_climbers: {
    id: "mountain_climbers", name: "Mountain Climbers", muscle: "abdomen_bajo",
    equipment: "Ninguno",
    howTo: "En posición de plancha alta (brazos extendidos), lleva una rodilla hacia el pecho y luego la otra, alternando rápido como si \"corrieras\" en el lugar, manteniendo la cadera estable y sin elevarse.",
    worked: { "Recto abdominal (abdomen bajo)": 50, "Transverso (estabilizadores)": 30, "Flexores de cadera": 20 },
  },

  plancha_lateral_bicicleta: {
    id: "plancha_lateral_bicicleta", name: "Plancha Lateral + Bicicleta", muscle: "oblicuos",
    equipment: "Ninguno",
    howTo: "Plancha lateral: apoyado de costado en el antebrazo, cadera alineada y elevada, sin caer. Bicicleta: acostado boca arriba, llevá el codo hacia la rodilla contraria alternando, sin tirar del cuello con las manos.",
    worked: { "Oblicuos": 50, "Recto abdominal": 35, "Transverso (estabilizadores)": 15 },
  },
  landmine_rotations: {
    id: "landmine_rotations", name: "Landmine Rotations", muscle: "oblicuos",
    equipment: "Barra + landmine (soporte de esquina)",
    howTo: "De pie, brazos extendidos sosteniendo el extremo libre de la barra (el otro extremo fijo en el landmine). Girá el torso de lado a lado pivotando desde la cadera, manteniendo los brazos relativamente fijos respecto al torso.",
    worked: { "Oblicuos": 60, "Transverso (estabilizadores)": 25, "Deltoides (sostén)": 15 },
  },
  leñador_polea: {
    id: "leñador_polea", name: "Leñador en Polea (Woodchopper)", muscle: "oblicuos",
    equipment: "Polea alta o baja",
    howTo: "De costado a la polea, agarrá la cuerda/manija con ambas manos. Tirá en diagonal cruzando el cuerpo (de arriba-afuera hacia abajo-adentro, o viceversa según la altura de la polea), rotando desde el torso con las caderas relativamente fijas.",
    worked: { "Oblicuos": 70, "Recto abdominal": 20, "Transverso": 10 },
  },

  plancha_frontal: {
    id: "plancha_frontal", name: "Plancha Frontal (Plank)", muscle: "transverso_estabilizadores",
    equipment: "Ninguno",
    howTo: "Apoyado en antebrazos y puntas de pies, cuerpo formando una línea recta desde la cabeza hasta los talones. Apretá el abdomen y los glúteos para evitar que la cadera caiga o suba en exceso. Mantené la posición respirando normal.",
    worked: { "Transverso (estabilizadores)": 60, "Recto abdominal": 25, "Glúteos (sostén)": 15 },
  },
  copenhagen_plank: {
    id: "copenhagen_plank", name: "Copenhagen Plank", muscle: "transverso_estabilizadores",
    equipment: "Banco",
    howTo: "De costado, pierna de arriba apoyada en el banco, la de abajo flotando sin tocar el suelo. Mantené la cadera elevada y alineada con el resto del cuerpo sin que caiga — gran ejercicio preventivo para aductores y core lateral, muy usado en corredores.",
    worked: { "Transverso (estabilizadores)": 35, "Aductores": 45, "Oblicuos": 20 },
  },
  dead_bug: {
    id: "dead_bug", name: "Dead Bug", muscle: "transverso_estabilizadores",
    equipment: "Colchoneta",
    howTo: "Acostado boca arriba, brazos hacia el techo y rodillas flexionadas a 90° (caderas también a 90°). Extendé lentamente un brazo y la pierna contraria hacia el suelo sin que la espalda baja se separe del piso, y volvé a la posición inicial alternando lados.",
    worked: { "Transverso (estabilizadores)": 70, "Recto abdominal": 30 },
  },

  // ════════ PIERNAS ════════
  sentadilla_libre_smith: {
    id: "sentadilla_libre_smith", name: "Sentadilla Libre/Smith", muscle: "cuadriceps",
    equipment: "Barra/Smith",
    howTo: "Pies a la altura de hombros, bajá con las rodillas siguiendo la dirección de la punta del pie hasta profundidad completa, pecho arriba, y empujá con los talones para subir.",
    worked: { "Cuádriceps (recto femoral y vastos)": 50, "Glúteo mayor": 30, "Transverso (estabilizadores)": 20 },
  },
  prensa_45: {
    id: "prensa_45", name: "Prensa 45°", muscle: "cuadriceps",
    equipment: "Máquina de prensa",
    howTo: "Pies a la altura de hombros en la plataforma. Bajá controlado sin bloquear las rodillas arriba al extender, usando el rango completo que permita tu movilidad sin que la zona lumbar se despegue del respaldo.",
    worked: { "Cuádriceps (recto femoral y vastos)": 55, "Glúteo mayor": 30, "Isquiotibiales": 15 },
  },
  extension_cuadriceps_maquina: {
    id: "extension_cuadriceps_maquina", name: "Extensión de Cuádriceps en Máquina (Leg Extension)", muscle: "cuadriceps",
    equipment: "Máquina de extensión de cuádriceps",
    howTo: "Sentado, espalda apoyada, almohadilla sobre la parte baja de la tibia. Extendé las piernas apretando el cuádriceps arriba, y bajá controlado sin soltar el peso de golpe. Es el ejercicio de aislamiento más directo para el cuádriceps.",
    worked: { "Cuádriceps (vastos)": 90, "Cuádriceps (recto femoral)": 10 },
  },
  sentadilla_bulgara: {
    id: "sentadilla_bulgara", name: "Sentadilla Búlgara", muscle: "cuadriceps",
    equipment: "Mancuernas + banco",
    howTo: "Pie trasero apoyado en el banco, caída vertical con el pie delantero. Tempo controlado: 3 segundos bajando, pausa breve, 1 segundo subiendo — el pie delantero hace casi todo el trabajo.",
    worked: { "Cuádriceps (recto femoral y vastos)": 45, "Glúteo mayor": 40, "Transverso (estabilizadores)": 15 },
  },

  curl_nordico: {
    id: "curl_nordico", name: "Curl Nórdico", muscle: "isquiotibiales",
    equipment: "Soporte para tobillos (o compañero)",
    howTo: "De rodillas con los tobillos sujetos, bajá el torso lo más lento posible (4-5 segundos) resistiendo con los isquiotibiales, ayudándote con las manos al final del recorrido si hace falta. Ejercicio excéntrico clave para prevenir lesiones de isquios en corredores.",
    worked: { "Isquiotibiales": 80, "Glúteo mayor": 20 },
  },
  leg_curl_acostado: {
    id: "leg_curl_acostado", name: "Leg Curl Acostado", muscle: "isquiotibiales",
    equipment: "Máquina de leg curl acostado",
    howTo: "Acostado boca abajo en la máquina, flexioná las rodillas llevando los talones hacia los glúteos, apretando arriba y controlando la vuelta sin soltar el peso de golpe.",
    worked: { "Isquiotibiales": 85, "Pantorrillas (gastrocnemio)": 15 },
  },

  hip_thrust_barra: {
    id: "hip_thrust_barra", name: "Hip Thrust con Barra", muscle: "gluteos",
    equipment: "Barra + banco",
    howTo: "Espalda alta apoyada en el banco, barra sobre la cadera (usar almohadilla), rodillas a 90°. Empujá la cadera hacia arriba apretando fuerte el glúteo en la parte alta, evitando hiperextender la espalda baja.",
    worked: { "Glúteo mayor": 75, "Isquiotibiales": 15, "Transverso (estabilizadores)": 10 },
  },
  patada_gluteo_polea: {
    id: "patada_gluteo_polea", name: "Patada de Glúteo en Polea (Glute Kickback)", muscle: "gluteos",
    equipment: "Polea baja + manija de tobillo",
    howTo: "De pie frente a la polea baja con la manija en el tobillo, torso ligeramente inclinado hacia adelante con apoyo en el aparato. Extendé la cadera llevando la pierna hacia atrás y arriba, apretando el glúteo, y volvé controlado sin balancear el torso.",
    worked: { "Glúteo mayor": 80, "Isquiotibiales": 20 },
  },
  abduccion_cadera_maquina: {
    id: "abduccion_cadera_maquina", name: "Abducción de Cadera en Máquina", muscle: "gluteos",
    equipment: "Máquina de abducción de cadera",
    howTo: "Sentado en la máquina, almohadillas en la cara externa de los muslos. Separá las piernas hacia afuera contra la resistencia, apretando el glúteo medio, y volvé controlado. Clave para estabilidad de cadera en corredores — previene el \"colapso\" de rodilla hacia adentro al correr.",
    worked: { "Glúteo medio": 85, "Glúteo mayor": 15 },
  },

  gemelos_de_pie: {
    id: "gemelos_de_pie", name: "Elevación de Talones de Pie (Gemelos)", muscle: "pantorrillas",
    equipment: "Máquina de gemelos de pie o step",
    howTo: "De pie, con las puntas de los pies en un step y los talones colgando. Elevate sobre las puntas de los pies contrayendo la pantorrilla, pausa 1 segundo arriba, y bajá controlado dejando que el talón baje más allá del nivel del step para un estiramiento completo.",
    worked: { "Gastrocnemio": 70, "Sóleo": 30 },
  },
  gemelos_sentado: {
    id: "gemelos_sentado", name: "Elevación de Talones Sentado (Gemelos)", muscle: "pantorrillas",
    equipment: "Máquina de gemelos sentado",
    howTo: "Sentado, rodillas a 90° con la almohadilla sobre los muslos cerca de la rodilla. Elevá los talones contrayendo la pantorrilla. Con la rodilla flexionada, el énfasis pasa más al sóleo (el músculo debajo del gastrocnemio) que en la versión de pie.",
    worked: { "Sóleo": 65, "Gastrocnemio": 35 },
  },
  pogo_jumps: {
    id: "pogo_jumps", name: "Pogo Jumps", muscle: "pantorrillas",
    equipment: "Ninguno",
    howTo: "Saltos cortos y rápidos con el tobillo rígido, mínimo contacto con el suelo, cuerpo vertical, impulso generado desde las pantorrillas (no desde las rodillas). Trabaja la elasticidad del tendón de Aquiles, clave para la economía de carrera.",
    worked: { "Gastrocnemio": 50, "Sóleo": 30, "Tendón de Aquiles": 20 },
  },

  tibial_raises_pared: {
    id: "tibial_raises_pared", name: "Tibial Raises contra la Pared", muscle: "tibial_anterior",
    equipment: "Pared",
    howTo: "Espalda apoyada contra la pared, talones unos centímetros adelante del cuerpo. Levantá las puntas de los pies hacia la espinilla manteniendo los talones en el suelo, apretando el tibial anterior, y bajá controlado.",
    worked: { "Tibial anterior": 90, "Pantorrillas (estiramiento)": 10 },
  },
  caminata_talones: {
    id: "caminata_talones", name: "Caminata en Talones", muscle: "tibial_anterior",
    equipment: "Ninguno",
    howTo: "Caminá apoyando solo los talones, manteniendo las puntas de los pies levantadas del suelo todo el recorrido. Hacé tramos cortos (15-20 metros) — es un ejercicio simple pero muy efectivo para fortalecer el tibial anterior y prevenir periostitis en corredores.",
    worked: { "Tibial anterior": 95, "Pantorrillas (estiramiento)": 5 },
  },
  step_up_poliquin: {
    id: "step_up_poliquin", name: "Step-up Poliquin", muscle: "tibial_anterior",
    equipment: "Banco o cajón",
    howTo: "Subí al banco/cajón liderando con una pierna, sin impulso de la pierna trasera (que solo acompaña), controlando la bajada. El control del tobillo durante el descenso activa fuerte el tibial anterior además de cuádriceps y glúteo.",
    worked: { "Tibial anterior": 30, "Cuádriceps": 35, "Glúteo mayor": 35 },
  },
  // ── PIERNAS: ADUCTORES & ABDUCTORES ──
  copenhague_plank: {
    id: "copenhague_plank", name: "Copenhague Plank", muscle: "piernas_aductores", equipment: "Banco plano",
    howTo: "Apoyá el pie interno sobre un banco en posición lateral y sostené la cadera elevada. Trabajo isométrico profundo del aductor largo.",
    worked: { "Aductores": 75, "Core / Oblicuos": 25 }
  },
  aduccion_polea: {
    id: "aduccion_polea", name: "Aducción con polea baja", muscle: "piernas_aductores", equipment: "Polea baja + tobillera",
    howTo: "De pie, llevá la pierna hacia la línea media del cuerpo cruzando por delante de la otra pierna. Controlá la vuelta.",
    worked: { "Aductores": 90, "Estabilizadores cadera": 10 }
  },
  sumo_sentadilla: {
    id: "sumo_sentadilla", name: "Sumo Sentadilla", muscle: "piernas_aductores", equipment: "Mancuerna o Barra",
    howTo: "Stance amplio con puntas de pies hacia afuera. Bajá vertical forzando la apertura de rodillas. Carga directa sobre aductores.",
    worked: { "Aductores": 45, "Cuádriceps": 35, "Glúteo": 20 }
  },
  side_lunge: {
    id: "side_lunge", name: "Side Lunge (Estocada lateral)", muscle: "piernas_aductores", equipment: "Mancuerna opcional",
    howTo: "Desplazá una pierna lateralmente flexionando la rodilla y bajando la cadera. Estiramiento activo y carga del aductor en la subida.",
    worked: { "Aductores": 50, "Glúteo mayor": 30, "Cuádriceps": 20 }
  },
  maquina_aductora: {
    id: "maquina_aductora", name: "Máquina Aductora", muscle: "piernas_aductores", equipment: "Máquina aductora",
    howTo: "Sentado en la máquina, realizá un cierre controlado de piernas venciendo la resistencia. Ideal para el pump de cierre de sesión.",
    worked: { "Aductores": 100 }
  },
  monster_walk: {
    id: "monster_walk", name: "Caminata de Monstruo (Monster Walk)", muscle: "piernas_abductores", equipment: "Mini-banda",
    howTo: "Colocá la banda en los pies, semiflexioná cadera y caminá lateralmente manteniendo tensión constante hacia afuera.",
    worked: { "Glúteo medio / Abductores": 80, "Cuádriceps": 20 }
  },
  abduccion_polea: {
    id: "abduccion_polea", name: "Abducción con polea baja", muscle: "piernas_abductores", equipment: "Polea baja + tobillera",
    howTo: "De pie de costado a la polea, llevá la pierna externa hacia afuera manteniendo el torso completamente estable.",
    worked: { "Glúteo medio": 85, "Core": 15 }
  },
  hip_thrust_band: {
    id: "hip_thrust_band", name: "Hip Thrust con banda", muscle: "piernas_abductores", equipment: "Barra + Mini-banda",
    howTo: "Clásico hip thrust pero con una mini-banda sobre las rodillas. Forzá el empuje lateral isométrico durante toda la extensión de cadera.",
    worked: { "Glúteo mayor": 50, "Glúteo medio / Abductores": 35, "Isquios": 15 }
  },
  clamshell_band: {
    id: "clamshell_band", name: "Clamshell con banda", muscle: "piernas_abductores", equipment: "Mini-banda",
    howTo: "Acostado de costado con rodillas flexionadas y banda colocada. Abrí la rodilla superior como una almeja sin rotar la pelvis.",
    worked: { "Glúteo menor / medio": 90, "Estabilizadores": 10 }
  },
  maquina_abductora: {
    id: "maquina_abductora", name: "Máquina Abductora", muscle: "piernas_abductores", equipment: "Máquina abductora",
    howTo: "Sentado, empujá las almohadillas hacia afuera venciendo la carga. Trabajo en rango completo de la cadena lateral.",
    worked: { "Glúteo medio": 100 }
  },

  // ── PLIOMETRÍA EXP / REA / COO ──
  depth_jump: {
    id: "depth_jump", name: "Depth Jump", muscle: "plio_explosividad", equipment: "Cajón pliométrico",
    howTo: "Dejate caer desde la caja. Al tocar el piso, ejecutá un salto vertical inmediato con el mínimo tiempo de contacto. Máximo CEA.",
    worked: { "Sistema Nervioso (Reactividad)": 40, "Tendón de Aquiles (Elasticidad)": 35, "Cuádriceps": 25 }
  },
  cmj_jump: {
    id: "cmj_jump", name: "Salto con contramovimiento (CMJ)", muscle: "plio_explosividad", equipment: "Ninguno",
    howTo: "De pie, realizá una flexión rápida de cadera y rodillas (fase excéntrica) e inmediatamente saltá lo más alto posible.",
    worked: { "Potencia Extensores Cadera": 50, "Cuádriceps": 30, "Gemelos": 20 }
  },
  broad_jump: {
    id: "broad_jump", name: "Broad Jump (Salto horizontal)", muscle: "plio_explosividad", equipment: "Ninguno",
    howTo: "Desde posición de parado, balanceá los brazos y saltá hacia adelante buscando la máxima distancia horizontal. Aterrizá estable.",
    worked: { "Cadena Posterior (Glúteo/Isquios)": 60, "Cuádriceps": 20, "Freno excéntrico": 20 }
  },
  box_jump_plio: {
    id: "box_jump_plio", name: "Box Jump Pliométrico", muscle: "plio_explosividad", equipment: "Cajón pliométrico",
    howTo: "Salto explosivo al cajón con énfasis en la velocidad de despegue. Aterrizaje suave. Bajá caminando para proteger las articulaciones.",
    worked: { "Cuádriceps": 45, "Glúteo": 35, "Pantorrillas": 20 }
  },
  skater_jumps: {
    id: "skater_jumps", name: "Skater Jumps", muscle: "plio_reactividad", equipment: "Ninguno",
    howTo: "Saltos laterales alternados saltando de un pie al otro. Buscá amortiguar y salir explosivo con el mínimo tiempo de apoyo lateral.",
    worked: { "Glúteo medio (Estabilidad)": 40, "Tobillo (Reactividad)": 40, "Coordinación": 20 }
  },
  ankling_askip: {
    id: "ankling_askip", name: "Ankling / A-Skip", muscle: "plio_reactividad", equipment: "Ninguno",
    howTo: "Drills de carrera con foco estricto en la dorsiflexión del tobillo y el contacto rápido del metatarso bajo el centro de masa.",
    worked: { "Tendón de Aquiles / Sóleo": 60, "SNC (Cadencia)": 40 }
  },
  escalera_agilidad: {
    id: "escalera_agilidad", name: "Saltos en escalera de agilidad", muscle: "plio_reactividad", equipment: "Escalera de agilidad",
    howTo: "Patrones rápidos de pies (adentro/afuera, skipping) con la máxima frecuencia de pisada y mínima deformación del tobillo.",
    worked: { "Reactividad del Tobillo": 50, "SNC / Coordinación": 50 }
  },
  drop_step_sprint: {
    id: "drop_step_sprint", name: "Drop Step + Sprint", muscle: "plio_reactividad", equipment: "Ninguno",
    howTo: "De pie en puntillas, dejate caer hacia adelante perdiendo el equilibrio e iniciá una aceleración explosiva lineal de 10 metros.",
    worked: { "Reflejo de aceleración": 50, "Cadena posterior": 30, "Sóleo": 20 }
  },
  hurdle_hops: {
    id: "hurdle_hops", name: "Hurdle Hops (Saltos sobre vallas)", muscle: "plio_coordinacion", equipment: "Mini-vallas",
    howTo: "Saltos consecutivos sobre mini-vallas manteniendo un ritmo y rebote constante. Entrena la cadencia y el *timing* del aterrizaje.",
    worked: { "Timing / Cadencia": 50, "Rigidez de tobillo (Stiffness)": 30, "Core": 20 }
  },
  lateral_bound_balance: {
    id: "lateral_bound_balance", name: "Lateral Bound + Balance", muscle: "plio_coordinacion", equipment: "Ninguno",
    howTo: "Salto lateral potente y aterrizaje clavado en un solo pie, sosteniendo la posición de equilibrio por 2 segundos sin tambalear.",
    worked: { "Control Postural / Estabilidad": 50, "Glúteo medio": 30, "Core": 20 }
  },
  triple_salto: {
    id: "triple_salto", name: "Triple Salto en el lugar", muscle: "plio_coordinacion", equipment: "Ninguno",
    howTo: "Secuencia continua sin pausa: salto vertical + salto lateral derecho + salto lateral izquierdo. Alta demanda coordinativa.",
    worked: { "Coordinación intermuscular": 60, "Estabilizadores tobillo/rodilla": 40 }
  },
  saltos_rotacion: {
    id: "saltos_rotacion", name: "Saltos alternados con rotación", muscle: "plio_coordinacion", equipment: "Ninguno",
    howTo: "Desde un salto vertical potente, realizá una rotación de 90° en el aire y aterrizá controlando la inercia rotacional con el core.",
    worked: { "Sistema vestibular (Orientación)": 40, "Core / Oblicuos": 30, "Piernas": 30 }
  }
};
// ── ESTADO GLOBAL (mutable) ───────────────────────────────
export const state = {
  stock:       new Set(["Avena","Arroz","Huevos","Leche","Atún","Pollo","Papa","Aceite oliva","Banana","Creatina","Whey protein","Maní"]),
  macros:      { kcal: 0, p: 0, c: 0, g: 0 },
  selMeals:    {},       // slotId -> foodId
  numIngestas: 4,
  cfg: {
    dulce: false, salado: false, agridulce: false,
    carb:  false, prot:   false, veg:       false, eq: false,
    liviana: false, cargada: false,
  },
  activeDay: (new Date().getDay() + 6) % 7,

  // ── HISTORIAL DE ENTRENAMIENTOS ──────────────────────────
  // Cada sesión guardada tiene la forma:
  // {
  //   date: "2026-06-13",
  //   day: "Lun",
  //   tipo: "Upper Fuerza",
  //   exercises: [
  //     { n: "Press de Banca", series: 3, reps: 6, weight: 62.5, target_w: 62 }
  //   ]
  // }
  workoutHistory: [],
};