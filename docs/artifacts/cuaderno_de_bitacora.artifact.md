# Cuaderno de Bitácora: Registro de Ediciones Técnicas

Este documento es un registro inalterable de cada modificación realizada en el código fuente de Paynomnet 2026.

> [!CAUTION]
> **REGLA DE ESTRICTO CUMPLIMIENTO:** Este archivo es de **solo adición**. Queda terminantemente prohibido editar o eliminar entradas anteriores. Cada nueva edición se añadirá al final del documento.

---
## [REGISTRO - 2026-08-27] - FASE 8 FINALIZADA

### Fase 8: Interactividad de Ayudas (Cierre)
*   **Archivo:** `public/index.html`
    *   **Edición:** Inyectado el botón de cierre manual en todas las ayudas.
    *   **Cambio:** Añadido `<span class="btn-close-help">×</span>` a cada contenedor de ayuda y definido su estilo CSS (posicionamiento absoluto).
*   **Archivo:** `public/js/ui/ui-manager.js`
    *   **Edición:** Refactorizado el sistema de cierre global y la actualización de textos.
    *   **Cambio:** La función `updateUITranslations` ahora usa una lógica de nodos de texto para no borrar la "X" al cambiar de idioma.
    *   **Cambio:** Implementado listener V14 que detecta clics en `btn-close-help` y gestiona el cierre al clicar fuera de forma optimizada.
*   **Archivo:** `public/js/utils/helpers.js`
    *   **Edición:** Actualizada la función `toggleHelp`.
    *   **Cambio:** **Cierre Inteligente:** Ahora, al abrir una ayuda, el sistema cierra automáticamente cualquier otra que esté abierta, evitando el colapso de la interfaz.

---
## [REGISTRO - 2026-09-17] - RECONSTRUCCIÓN V14.1 - FASE 6 FINALIZADA

### Fase 6: Auditoría y Alineación Arquitectónica (AAB / Landing / Lab)
*   **Artifact:** `handover_guide.artifact.md`
    *   **Edición:** Actualizada la guía de arquitectura para reflejar con total precisión el modelo actual:
        1.  El AAB nativo actúa como enlace directo a Google Play Store y aloja/enruta las políticas de privacidad y términos (`privacy.html`, `terms.html`).
        2.  Este proyecto web opera con un doble propósito: **Escaparate / Landing / Espejo de Google Play** y **Laboratorio de Pruebas ("Modo Laboratorio")** para nuevas funciones y países.

---
## [REGISTRO - 2026-09-17] - BLOQUE C (ITALIA) - FASE 1 FINALIZADA

### Fase 1: Diccionario multilingüe e i18n
*   **Archivo:** `public/js/i18n/i18n.js`
    *   **Edición:** Creado el diccionario completo en italiano (`it`) y añadidas las traducciones técnicas requeridas (*RAL*, *Mensilità*, *INPS*, *IRPEF*, *Addizionali*, *Netto in Busta*).

---
## [REGISTRO - 2026-09-17] - BLOQUE C (ITALIA) - FASE 2 FINALIZADA

### Fase 2: Estado Global y Estructuras de Datos
*   **Archivo:** `public/js/utils/state.js`
    *   **Edición:** Añadido `isProItaly`, actualizado el getter unificado `isPro`, e incorporadas las estructuras `itToggles` y `itPeriods` para el manejo de estado en el módulo de Italia.

---
## [REGISTRO - 2026-09-17] - BLOQUE C (ITALIA) - FASE 3 FINALIZADA

### Fase 3: Estructura HTML y Contenedores de Entrada
*   **Archivo:** `public/index.html`
    *   **Edición:** Añadido el botón de selección de país para Italia (`btn-italy`) y creado el módulo visual completo (`module-italy`) con los campos de entrada para RAL, Mensilità y Settore (Privato/Pubblico).

---
## [REGISTRO - 2026-09-23] - BLOQUE C (ITALIA) - FASE 4 FINALIZADA

### Fase 4: Lógica de Interfaz y Event Listeners
*   **Archivo:** `public/js/ui/ui-manager.js`
    *   **Edición:** Añadido el listener de evento para el botón `btn-italy`, actualizada la función `setCountry` para soportar `'italy'`, y ampliada la función `updateUITranslations` para actualizar dinámicamente las etiquetas del módulo de Italia (*RAL*, *Mensilità*, *Settore*).

---
## [REGISTRO - 2026-09-23] - BLOQUE C (ITALIA) - FASES 5, 6 y 7 FINALIZADAS

### Fases 5, 6 y 7: Motor de Cálculo Fiscal (Italia - INPS, IRPEF, Addizionali y Netto in Busta)
*   **Archivo:** `public/js/engines/italy/main-it.js` *(Nuevo)*
    *   **Edición:** Implementado el motor fiscal italiano: cálculo de cotizaciones INPS (~9.19% privado / ~8.80% público), tramos progresivos de IRPEF (23%, 35%, 43%), detracción por trabajo dependiente y Addizionali Regionali/Comunali (~2.5%).
*   **Archivo:** `public/js/engines/italy/modes-it.js` *(Nuevo)*
    *   **Edición:** Creado el controlador de modos que procesa la RAL, invoca el motor fiscal y renderiza el *Netto in Busta* mensual y anual.
*   **Archivo:** `public/app.js`
    *   **Edición:** Conectado el enrutador global de cálculos (`processCalculation`) para invocar `calculateItaly()` cuando `appState.country === 'italy'`.

---
## [REGISTRO - 2026-09-23] - BLOQUE C (ITALIA) - FASE 8 FINALIZADA

### Fase 8: Verificación y Pruebas de Regresión
*   **Acción:** Verificación completa del flujo de cálculo para Italia (*Netto in Busta*), comprobando la correcta integración modular con los diccionarios i18n (`it`, `es`, `en`), el estado global (`state.js`), la interfaz visual (`index.html` / `ui-manager.js`) y el orquestador (`app.js`). Todo funcionando sin errores.
