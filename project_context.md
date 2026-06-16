# VFIT — Project Master Context & Architecture

## 1. Visión del Proyecto
VFIT es una Single Page Application (SPA) personal diseñada para centralizar la gestión de rendimiento físico y deportivo de un atleta híbrido. La plataforma unifica nutrición, entrenamiento de fuerza de alta intensidad, running de fondo, calistenia avanzada/pliometría y monitoreo de recuperación, asistido por un Coach de Inteligencia Artificial integrado.

*   **Enfoque:** Minimalista, moderno, oscuro (Dark Mode nativo) y libre de ruido visual.
*   **Filosofía deportiva:** Periodización dinámica híbrida (hipertrofia, running y fuerza) combinada con autorregulación basada en biofeedback.
*   **Meta de desarrollo:** Una herramienta ligera, ultra-rápida y local, escalable a largo plazo sin dependencias de frameworks pesados.

---

## 2. Arquitectura del Sistema (Vanilla JS Modular)
El proyecto rechaza frameworks (React, Redux, Tailwind) para maximizar la velocidad y el control del DOM. Se estructura bajo el principio de separación estricta de responsabilidades (SoC):

*   `index.html`: Contenedor base de la SPA con los wrappers de las pantallas virtuales.
*   `styles.css`: Estilos globales personalizados en modo oscuro y layouts limpios.
*   `js/data.js`: Base de datos estática inicial (ejercicios, alimentos) y el objeto de estado global (`state`). Centraliza la persistencia local.
*   `js/ui.js`: Capa de renderizado pura. Controla la inyección del DOM, componentes y layouts. No maneja lógica de negocio ni persistencia directa.
*   `js/app.js`: El cerebro y orquestador. Captura eventos globales (`DOMContentLoaded`, delegación de clicks) y coordina el flujo de datos entre `ui.js`, `data.js` y las APIs.
*   `js/apiCoach.js`: Capa de abstracción para la conexión con el LLM backend. Maneja el formateo de prompts, resúmenes de contexto y llamadas a la API.

---

## 3. Módulos y Funciones Actuales

### 🏋️ Módulo de Gimnasio & Biblioteca Anatómica
*   **Rutina Diaria:** Registro en tiempo real de series, repeticiones, peso ($kg$) y distancias/tiempos de running/sprints.
*   **Directorio Anatómico Independiente:** Módulo de consulta enciclopédica que renderiza un mapa interactivo doble en SVG (vista frontal y posterior). Al tocar un músculo, despliega la lista global de ejercicios mostrando su anatomía funcional mediante porcentajes mecánicos reales de involucración (ej: Fondos Lastrados = 40% Pecho, 25% Tríceps).
*   **Inyección de Ejercicios:** Botón estético en la enciclopedia para "Agregar a Rutina" (para estructurar entrenamientos dinámicamente).

### 🍎 Módulo de Nutrición y Alacena
*   **Seguimiento de Macros:** División configurable de 3 a 7 ingestas diarias con cálculo automatizado de calorías y macronutrientes.
*   **Mi Alacena:** Sistema de inventario donde se marcan los ingredientes disponibles para generar sugerencias automáticas de comidas.

### 🤖 Coach IA Integrado
*   **Procesamiento de Lenguaje Natural (NLP):** Chat interactivo que interpreta entradas de voz o texto del usuario (ej: *"almorcé 200g de pollo"*) para descomponer y cargar automáticamente los macros en el módulo de nutrición.
*   **Generación de Menús:** Capacidad de estructurar e inyectar planes alimenticios directamente en el estado de la app.

---

## 4. Próximos Pasos & Roadmap Técnico

1.  **Migración de Persistencia:** Transicionar el almacenamiento del historial de entrenamiento y consumos desde `localStorage` (actual, limitado a 5MB y strings) hacia **IndexedDB** para soportar consultas complejas y grandes volúmenes de datos locales estructurados.
2.  **Dashboard de Recuperación Avanzada:** Implementación de variables críticas de rendimiento para el biofeedback del Coach IA:
    *   *Sueño:* Registro de horas y calidad.
    *   *Fatiga Percibida (RPE):* Escala analógica 1-10.
    *   *Dolor Muscular Localizado:* Mapeo por zonas en escala 1-10 para que la IA sugiera ajustes de volumen o intensidad (autorregulación).
3.  **Optimización de Contexto (Context Snapshotting):** Desarrollar un sistema de resúmenes semanales compactos en `js/apiCoach.js` para enviarle a la IA una foto rápida del progreso (peso promedio, calorías promedio, volumen de entrenamiento, fatiga) en lugar de todo el historial crudo, ahorrando tokens y reduciendo latencia.

---

## 5. Convenciones de Código y Reglas de Oro (Leyes del Repositorio)

Al modificar o expandir este proyecto, se deben respetar a rajatabla las siguientes leyes arquitectónicas:

*   **Los datos son sagrados:** Los datos pertenecen única y exclusivamente a `data.js`. La UI (`ui.js`) jamás guarda, altera o mantiene estados locales de forma independiente; solo refleja el estado global.
*   **El flujo es unidireccional:** Un evento ocurre en el DOM $\rightarrow$ `app.js` lo captura $\rightarrow$ `data.js` actualiza el estado $\rightarrow$ `ui.js` vuelve a renderizar la vista con los nuevos datos.
*   **APIs aisladas:** El archivo `apiCoach.js` no sabe qué es el DOM. Recibe datos puros de JavaScript y devuelve datos puros. No toca elementos visuales.
*   **UI limpia de arranque:** `ui.js` no contiene listeners de `DOMContentLoaded`. El ciclo de vida de la aplicación y la inicialización de módulos (como el arranque del mapa SVG) se coordinan desde `app.js`.
*   **Estética estricta:** Código limpio, indentado, CSS modular y diseño minimalista oscuro sin ruido visual que entorpezca la experiencia de entrenamiento.