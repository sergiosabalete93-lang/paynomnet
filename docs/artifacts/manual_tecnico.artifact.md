# Manual Técnico: Arquitectura Modular Paynomnet 2026

Este documento describe la nueva estructura de la aplicación y sirve como guía para futuros desarrollos y mantenimiento seguro.

## 📁 Mapa de Directorios

La aplicación se ha dividido en módulos lógicos dentro de la carpeta `public/js/`:

*   **`/js/i18n/i18n.js`**: Diccionario maestro de traducciones (ES/EN/IT). Es un objeto estático.
*   **`/js/ui/ui-manager.js`**: Gestiona la interfaz, eventos de botones, menús y modo oscuro.
*   **`/js/ui/results-renderer.js`**: Función especializada para imprimir resultados en las tablas.
*   **`/js/utils/state.js`**: El estado global (`appState`). Es el "cerebro" que recuerda qué ha seleccionado el usuario.
*   **`/js/utils/helpers.js`**: Funciones de utilidad (`getEl`, `parseSafe`) y validaciones de formularios.
*   **`/js/engines/spain/`**: Motor de cálculo español (Anual, Mensual, Horas, Inverso, Despido, IT).
*   **`/js/engines/uk/`**: Motor de cálculo británico (Anual, Mensual, Horas, IR35, Redundancy, SSP).
*   **`/js/engines/italy/`**: Motor de cálculo italiano (RAL, INPS, IRPEF, Netto in Busta).

## 🧠 El Director de Orquesta: `app.js`

El archivo `app.js` en la raíz es el punto de entrada. Su única misión es:
1. Importar los módulos necesarios.
2. Vincular funciones críticas al objeto `window` para que el HTML pueda verlas.
3. Inicializar la app cuando el DOM está listo.

## 🛡️ Protocolos de Seguridad (Cómo tocar el código)

### ¿Cómo añadir un nuevo campo?
1. Añade el HTML en `index.html`.
2. Registra la nueva variable en `js/utils/state.js` dentro de los toggles correspondientes.
3. Si necesita traducción, añádela a `js/i18n/i18n.js`.
4. Si es un botón, añade el listener en `js/ui/ui-manager.js`.
5. Actualiza el motor de cálculo correspondiente en `js/engines/`.

### ¿Dónde corregir un error de cálculo?
*   Si el error es en **España**, ve a `js/engines/spain/main-sp.js`.
*   Si el error es en **UK**, ve a `js/engines/uk/main-uk.js`.
*   Si el error es en **Italia**, ve a `js/engines/italy/main-it.js`.

### 🚫 Prohibiciones Estrictas
*   **NO** mezcles lógica de cálculo con lógica visual.
*   **NO** dejes `console.log` en producción; el código debe ser totalmente silencioso.
