# Walkthrough Final: Reconstrucción V14.1 y Módulo Italia

Este documento resume los logros y la alineación final completada en Paynomnet 2026.

## 🛠️ Resumen de Cambios y Alineación

### 1. Motores de Cálculo de Bajas Médicas (Fases 4 y 5 de V14.1)
- **España (Incapacidad Temporal - IT):** Descuentos salariales legales por días de baja (días 1-3 al 100%, días 4-20 al 40%, días 21+ al 25%) con soporte para mejora de convenio al 100%.
- **UK (Statutory Sick Pay - SSP):** Cálculo de subsidio por enfermedad a £116.75/semana con aplicación de 3 días de carencia (`waiting days`) y exención por baja vinculada (`sickLinked`).

### 2. Módulo de Italia (Bloque C)
- Implementación completa del Modo Italia (diccionario en italiano, estado global `itToggles`, interfaz HTML con RAL y Mensilità, y motor fiscal con INPS, IRPEF y Addizionali).

### 3. Alineación Arquitectónica (AAB / Landing / Lab)
- El **AAB nativo** actúa como enlace/escaparate hacia Google Play Store y aloja las políticas de privacidad y términos.
- El **Proyecto Web** funciona como **Landing / Escaparate** de la app y como **Laboratorio de Pruebas ("Modo Lab")** para experimentación e I+D.

## ✅ Verificación
- Todos los componentes cumplen con los estándares modulares, de traducción i18n, seguridad y arquitectura definidos en los manuales.
