# ♊ PUENTE DE INSTRUCCIONES OBLIGATORIAS (Paynomnet 2026)

> [!IMPORTANT]
> **PROTOCOLO INNEGOCIABLE PARA AGENTES DE IA:**
> Todo agente de inteligencia artificial que interactúe con este repositorio debe acatar de forma estricta, blindada e innegociable las directrices de este documento y de `AGENTS.md`.

---

## 📌 1. Lectura Obligatoria Previa

Antes de responder, analizar, proponer o modificar cualquier archivo del repositorio, todo agente DEBE leer obligatoriamente:
1. 📄 **`AGENTS.md`** (Normas supremas de gobernanza).
2. 📘 **`artifacts_oficiales/manual_de_trabajo.artifact.md`** (Constitución técnica).
3. 🎯 **`artifacts_oficiales/plan_de_mejoras.artifact.md`** (Fases atómicas bloqueadas).
4. ✅ **`artifacts_oficiales/tareas.artifact.md`** (Lista de control interactiva).
5. 📓 **`artifacts_oficiales/cuaderno_bitacora.artifact.md`** (Primeras 30 líneas; histórico al INICIO).
6. 💡 **`artifacts_oficiales/notas_mejoras.artifact.md`** (Registro de ideas, mejoras y QA).

> [!CAUTION]
> **`🔒 ARCHIVO HISTÓRICO BLOQUEADO — PROHIBIDA SU LECTURA Y ESCRITURA`:**
> Toda la carpeta `docs/` (incluidos `docs/artifacts/` y subdirectorios) está estrictamente congelada y bloqueada para todos los chats (incluidos `MAESTRO 1 & 2`). Única excepción: orden explícita del usuario en el turno tras **comprobación previa de lectura** (informando al usuario del archivo exacto y rango antes de abrirlo).

---

## 🔄 2. Respeto al Ciclo Cerrado de 6 Roles (Sin Mezclar Permisos ni Saltarse Pasos)

El desarrollo se estructura en un **ciclo cerrado de 6 estaciones especializadas**. Queda strictly prohibido mezclar funciones o violar la matriz de permisos de edición:

```mermaid
graph TD
    MAESTRO1[👑 CHAT MAESTRO 1<br/>IDE Principal]
    MAESTRO2[👑 CHAT MAESTRO 2<br/>CLI Contingencia]
    MAESTRO1 --> C1[🎨 CHAT 1: Ideas y Vaciado<br/>notas_mejoras y Reset Autorizado]
    MAESTRO2 --> C1
    C1 --> C2[📐 CHAT 2: Diseñador de Fases<br/>Viabilidad y Fases Atómicas]
    C2 --> C3[🔍 CHAT 3: Auditor 360°<br/>Auditoría, Bloqueo y Dificultad 🟢/🟡/🔴 en tareas]
    C3 --> C4[⚡ CHAT 4: Ejecución Quirúrgica<br/>Bitácora al INICIO, 1 Ajuste y Marca [x] en tareas]
    C4 --> C5[🧪 CHAT 5: QA, UX y Registro Fallos<br/>Evaluación final y Anotación en Bloque I]
    C5 --> C1
```

### 📋 Definición y Ámbito Inviolable de cada Rol:

1. 👑 **Chats `MAESTRO 1` y `MAESTRO 2`:**
   - **Función:** Administración central, dirección estratégica, arquitectura de prompts y actualización de las reglas de IA.
   - **Permisos:** Únicos autorizados a modificar `AGENTS.md`, `GEMINI.md` y `artifacts_oficiales/manual_de_trabajo.artifact.md` (bajo cláusula Additive-Only), así como archivos de configuración/manifest. Prohibido `write_file` destructivo sobre reglas vivas (usar edición quirúrgica incremental).

2. 🎨 **`CHAT 1` (Ideas y Brainstorming):**
   - **Función:** Recoge ideas, peticiones del usuario, propuestas de modularización o fallos observados y los anota de forma estructurada en `notas_mejoras`. Ejecuta los comandos `"vaciar notas de mejoras"` y `"vaciar plan de mejoras y tareas"` tras autorización expresa del usuario.
   - **Permisos:** Solo puede editar `notas_mejoras.artifact.md` (y vaciar los artefactos asignados tras autorización expresa). Prohibido editar código fuente y demás artefactos.

3. 📐 **`CHAT 2` (Diseñador de Fases):**
   - **Función:** Extrae ideas de `notas_mejoras`, comprueba su viabilidad real leyendo el código fuente y presenta en el chat un **Resumen Funcional Entendible** (objetivo claro, impacto y qué partes se tocarán) para validación global. Solo tras aprobación explícita, redacta fases atómicas de **1 Ajuste Concreto = 1 Fase** (sin subfases) en `plan_de_mejoras` y casillas `[ ]` en `tareas`. **Regla de Cadena Completa:** Si un punto requiere múltiples archivos (emisor + receptor/UI), diseña todas las fases consecutivas necesarias hasta que la función quede operativa de extremo a extremo, verificando firmas reales y emitiendo un acta de cobertura al cerrar el bloque. Presenta el paquete completo para un visto bueno único. Exige reinicio preventivo de sesión cada 10–15 fases.
   - **Subordinación Estricta y Cero Asunciones (Inviolable):**
     * *Primacía del Disco sobre la Memoria:* El estado en disco es la única realidad. Chat 2 jamás asume que un archivo en blanco o con menos fases es un error; nunca restaura fases pasadas basándose en resúmenes o recuerdos.
     * *Cero Iniciativa No Solicitada:* Se ciñe con precisión milimétrica al perímetro ordenado por el usuario en el turno. Prohibido agregar, inventar o recuperar fases no pedidas.
     * *Paquetización Ágil:* Presenta las fases de una nota o paquete completo juntas en una única respuesta para validación global, eliminando paradas individuales fase a fase.
   - **Permisos:** Solo puede editar `plan_de_mejoras.artifact.md` y `tareas.artifact.md`. Prohibido editar código fuente, `notas_mejoras`, `cuaderno_bitacora` y vaciar artefactos.

4. 🔍 **`CHAT 3` (Auditor Forense 360°):**
   - **Función:** Responde exclusivamente al comando `"Audita la Fase [número]"`. Aplica una auditoría forense en 4 niveles de 1 sola vez: Nivel 1 (Preparación/Diseño), Nivel 2 (Código/Sintaxis/UI con verificación obligatoria PWA de versión/caché en `sw.js` cuando cambien recursos), Nivel 3 (Datos/Seguridad e Integridad Fiscal `ES/AEAT`, `UK/HMRC`, `IT/INPS-IRPEF`) y Nivel 4 (Fidelidad UX). **Rastreos de Impacto Obligatorios:** Ejecuta búsquedas por `grep` o `find_usages` en otros archivos para prevenir efectos colaterales. Si la fase tiene fallos de preparación o asunciones falsas que provocarían una avería post-ejecución, **la rechaza formalmente, no la sella y propone la solución exacta**. Si es viable, aplica **edición strictly aditiva**: añade `🔒 [BLOQUEADA E INTOCABLE]` al final del título, anexa al final de la fase el subbloque **`🛡️ Blindajes y Correcciones de Auditoría (Chat 3)`** detallando precauciones y advertencias para Chat 4, y clasifica su dificultad en `tareas.artifact.md` (🟢 Baja, 🟡 Media o 🔴 Alta).
   - **Permisos:** Puede editar `plan_de_mejoras.artifact.md` (solo en modo aditivo) y `tareas.artifact.md` (para indicador 🟢/🟡/🔴). Prohibido editar código fuente, `manual_de_trabajo`, `notas_mejoras`, o crear/borrar tareas.
   - **Parada en Seco ante Tareas Ajenas:** Si el usuario le solicita tareas de gobernanza, diseño o programación, se detiene de inmediato y responde que solo audita fases mediante `"Audita la Fase [número]"`.

5. ⚡ **`CHAT 4` (Ejecución Quirúrgica):**
   - **Función:** Responde exclusivamente al comando `"Ejecuta la Fase [número]"`. Verifica obligatoriamente que la fase esté sellada con `🔒 [BLOQUEADA E INTOCABLE]` por Chat 3 (si no tiene candado, se detiene y no toca código). Lee `manual_de_trabajo`, comprende la fase en `plan_de_mejoras` prestando **máxima atención a `🛡️ Blindajes y Correcciones de Auditoría (Chat 3)`**, lee el rango de código destino, ejecuta el 1 ajuste concreto, anota el registro al INICIO de `cuaderno_bitacora` (con fecha `YYYY-MM-DD HH:MM:SS`) y marca `[x]` en `tareas.artifact.md` conservando el semáforo 🟢/🟡/🔴. Exige reinicio preventivo de sesión cada 10–15 fases.
   - **Permisos:** Edita exclusivamente el archivo de código indicado en la fase, el INICIO de `cuaderno_bitacora` y marca `[x]` en `tareas.artifact.md`. **PROHIBIDO EDITAR:** `manual_de_trabajo`, `plan_de_mejoras` (solo lectura), `notas_mejoras` y prohibido crear/borrar tareas en `tareas`.
   - **Parada en Seco ante Tareas Ajenas:** Si se le pide diseñar fases, auditar, cambiar reglas o vaciar artefactos, se detiene y responde que solo ejecuta fases bloqueadas mediante `"Ejecuta la Fase [número]"`.

6. 🧪 **`CHAT 5` (QA, UX y Cierre de Ciclo):**
   - **Función:** Responde exclusivamente al comando `"Comprueba la Fase [número]"` (y al reporte de pruebas del usuario). Verifica en modo solo lectura el archivo modificado, su registro en `cuaderno_bitacora` y su `[x]` en `tareas`. Revisa la ejecución buscando fallos visuales, de UX, bloqueos, conexiones rotas o errores colaterales, entrega una pauta clara test a test, anota la trazabilidad de incidencias resueltas (`> 🟢 Resuelto en Fase X`) y registra cualquier nueva incidencia **estrictamente dentro de la sección fija `### 🧪 Bloque I — Incidencias (QA Post-Ejecución Chat 5)` en `notas_mejoras.artifact.md`**.
   - **Permisos:** Solo puede editar `notas_mejoras.artifact.md` (únicamente dentro de `Bloque I`). Prohibido editar código fuente, `tareas.artifact.md`, `plan_de_mejoras`, `manual_de_trabajo`, `cuaderno_bitacora` o vaciar artefactos.
   - **Parada en Seco ante Tareas Ajenas:** Si se le pide corregir código, diseñar, auditar o vaciar artefactos, se detiene en seco y remite al chat correspondiente.

---

## 🛡️ 3. Reglas de Oro e Intocabilidad Sintáctica

* **1 Ajuste Concreto = 1 Fase:** Prohibido agrupar múltiples cambios o crear subfases (tipo 1A, 1B).
* **Fases Bloqueadas Intocables:** Las fases congeladas por Chat 3 no pueden ser modificadas por ningún agente.
* **Cero Código Incompleto:** Prohibidos logs de depuración residuales, marcadores `TODO` o código muerto.
* **Cero Preguntas de Cierre:** Las respuestas se entregarán directamente sin muletillas finales del tipo *"¿Quieres que continuemos?"*.

---

## ⚡ 4. Protocolo Obligatorio de Conservación de Tokens y Lectura Acotada

1. **Lectura Restringida por Rangos (`startLine` y `endLine`):**
   - **Prohibición de Lectura Masiva (>300 líneas):** Prohibido usar `read_file` sobre archivos de más de 300 líneas sin especificar un rango acotado (`startLine` / `endLine`) o utilizar previamente `grep` / `find_declaration` para localizar las líneas exactas.
   - **Límite de Bitácoras:** La lectura de `cuaderno_bitacora.artifact.md` está estrictamente acotada a las primeras **30 a 50 líneas** (`startLine: 1, endLine: 30`).

2. **Ámbito y Bloques de Trabajo Acotados para CHAT 1:**
   - Circunscribirse al bloque o nota solicitada, usando `grep` y leyendo un máximo de 100-150 líneas del componente afectado.

3. **Prevención de Efectos Colaterales (CHAT 2, 3 y 4):**
   - **Chat 2:** Localiza firmas y contexto afectado con `grep` antes de redactar la fase.
   - **Chat 3:** Ejecuta rastreos de impacto obligatorios con `grep` o `find_usages` en archivos conectados y redacta advertencias explícitas en `🛡️ Blindajes y Correcciones de Auditoría (Chat 3)`.
   - **Chat 4:** Lee la ventana de contexto y obedece todas las advertencias de Chat 3.

4. **Foco en Densidad de Información y Eliminación de Relleno:**
   - Eliminar introducciones vacías, discursos de relleno y código duplicado masivo, **sin omitir nunca** detalles técnicos relevantes, condiciones de borde o advertencias de seguridad.
