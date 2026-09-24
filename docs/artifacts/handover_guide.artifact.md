# 📦 Guía Arquitectónica y de Despliegue: Paynomnet 2026

Este documento define el propósito real y la relación arquitectónica entre este proyecto web y la aplicación nativa Android (AAB).

## 🎯 Doble Propósito del Proyecto Web

Este repositorio web opera bajo dos pilares fundamentales:

1.  **Escaparate / Landing / Espejo de Google Play:**
    *   Sirve como página pública de presentación de la calculadora de nóminas.
    *   Proporciona enlaces directos hacia Google Play Store para que los usuarios descarguen la aplicación nativa.
    *   Aloja las páginas oficiales de términos, condiciones y políticas de privacidad (`privacy.html`, `terms.html`), que son consultadas directamente desde la app nativa.

2.  **Laboratorio de Pruebas ("Modo Laboratorio"):**
    *   Actúa tras bambalinas como el entorno de desarrollo y pruebas.
    *   Permite implementar y testear de forma ágil nuevas funcionalidades, cálculos fiscales avanzados (como bajas médicas/IT, SSP) y la expansión a nuevos países (como Italia).

---

## 📱 Relación con la Aplicación Android (AAB)

-   **Integración Minimalista:** La aplicación nativa (AAB) no empaqueta la lógica completa de la calculadora como assets locales (`assets/www/`), sino que actúa como un contenedor nativo optimizado.
-   **Políticas y Enlaces:** La app redirige o carga las páginas de políticas de privacidad y términos desde los endpoints web configurados en este proyecto.
-   **Canal de Descarga:** Toda la estrategia de captación y distribución se centraliza en dirigir al usuario final hacia Google Play Store.
