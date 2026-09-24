# Plan Detallado: Módulo Italia (Modo Italia) - Precisión Fiscal 2026

Este documento detalla la hoja de ruta técnica y la normativa fiscal italiana exacta para integrar **Italia** como tercer país oficial en Paynomnet 2026.

## 📊 Información Fiscal y Normativa de Referencia (Italia)

Para garantizar la máxima precisión matemática (siguiendo nuestro manual de trabajo), el motor de cálculo italiano implementará las siguientes reglas oficiales:

1.  **RAL (Retribuzione Annua Lorda):** Es la base imponible bruta anual pactada.
2.  **Mensilità (Pagas):**
    *   **12 pagas:** Sin pagas extra (prorrateadas).
    *   **13 pagas:** Incluye la *Tredicesima* (paga de Navidad).
    *   **14 pagas:** Incluye *Tredicesima* y *Quattordicesima* (habitual en convenios colectivos de comercio/industria).
3.  **INPS (Contributi Previdenziali Obligatorios):**
    *   Tasa general para empleados del sector privado (*RAL maggiore*): ~**9.19%** descontada directamente sobre el bruto.
4.  **IRPEF (Imposta sul Reddito delle Persone Fisiche) - Tramos 2025/2026:**
    *   Hasta 28.000 €: **23%**
    *   De 28.001 € a 50.000 €: **35%**
    *   Más de 50.000 €: **43%**
5.  **Addizionali Regionali e Comunali:**
    *   Retenciones adicionales según la región (ej. Lombardía ~1.23%) y el municipio (ej. Roma/Milán ~0.8%). Se estimará un promedio legal consolidado del **2.5%** total ajustable por el usuario o región.
6.  **Trattamento Integrativo (Bonus Renzi):**
    *   Crédito fiscal para rentas bajas (hasta 15.000 € o hasta 28.000 € bajo condiciones específicas).

---

## 🏗️ Fases de Implementación Estructuradas

### Fase 1: Localización y Diccionario (i18n)
- **Archivo:** `public/js/i18n/i18n.js`
- **Cambio:** Añadir el idioma italiano (`it`) y ampliar las traducciones en `es` y `en` con términos técnicos: *RAL*, *Mensilità*, *INPS*, *IRPEF*, *Addizionali*, *Netto in Busta*.

### Fase 2: Gestión de Estado Global (`state.js`)
- **Archivo:** `public/js/utils/state.js`
- **Cambio:** Añadir `isProItaly` y la estructura `itToggles` (`sector: 'privato'`, `pagas: 13`, `region: 'lombardia'`, etc.).

### Fase 3: Interfaz de Usuario y HTML (`index.html` y `ui-manager.js`)
- **Archivo:** `public/index.html`
- **Cambio:** Añadir el botón de selección de país para **Italia** y los campos de entrada específicos de Italia (RAL, Mensilità, Sector, Región).
- **Archivo:** `public/js/ui/ui-manager.js`
- **Cambio:** Programar `setCountry('italy')`, `setItalyToggle`, y actualizar `updateUITranslations`.

### Fase 4: Motor de Cálculo Fiscal (Italia)
- **Archivo:** `public/js/engines/italy/main-it.js`
- **Cambio:** Crear el motor matemático que ejecute secuencialmente: `RAL -> INPS (9.19%) -> Base Imponible IRPEF -> Tramos IRPEF -> Addizionali -> Netto in Busta (Mensual y Anual)`.
- **Archivo:** `public/app.js`
- **Cambio:** Enrutar el proceso de cálculo general hacia `calculateItaly()` cuando `appState.country === 'italy'`.

## Verification Plan

### Manual Verification
1. Seleccionar Italia en la interfaz.
2. Introducir una RAL de 35.000 € con 13 pagas.
3. Verificar que el desglose muestre correctamente la retención INPS, el cálculo de tramos IRPEF y el neto resultante en nómina (*Netto in Busta*).
