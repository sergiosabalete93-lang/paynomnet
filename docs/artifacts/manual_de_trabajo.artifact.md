# Manual de Trabajo: Paynomnet 2026

Este documento define el estilo de trabajo, las preferencias del usuario y los protocolos de actuación que el agente debe seguir rigurosamente.

## 👥 Historial de Peticiones y Preferencias del Usuario

1.  **Precisión Matemática:** El usuario prioriza la exactitud fiscal (UK HMRC, España AEAT e Italia INPS/IRPEF). No se permiten aproximaciones si existen fórmulas oficiales.
2.  **Interfaz Multilingüe:** Todos los cambios deben estar traducidos en `i18n.js` (ES, EN, IT).
3.  **Arquitectura Híbrida (Web <-> AAB):**
    *   La Web funciona como Landing / Escaparate y Laboratorio de Pruebas.
    *   La App (AAB) enlaza a políticas web y dirige a Google Play Store.
4.  **Gestión de Ayudas:** Cada campo técnico debe llevar su icono `?` con una explicación clara y profesional.
5.  **Monetización Ética:**
    *   Diferenciar niveles de suscripción por país.
    *   Habilitar Google Play Billing en Android.
