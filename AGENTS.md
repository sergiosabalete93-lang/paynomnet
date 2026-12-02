# 🤖 PROTOCOLO DE GOBERNANZA Y REGLAS DE AGENTE (Paynomnet 2026)

> [!IMPORTANT]
> **INSTRUCCIÓN SUPREMA Y OBLIGATORIA:**
> Todo agente de inteligencia artificial (Android Studio AI, Copilot, Cursor, Claude, Gemini CLI, etc.) que trabaje en este proyecto debe leer y cumplir estrictamente los protocolos establecidos en la carpeta `artifacts_oficiales/` y la Matriz de Permisos Inviolable.

---

## 👑 1. Denominación de los Agentes de Control: "MAESTRO 1" y "MAESTRO 2"

Este proyecto cuenta con **dos Chats Maestros oficiales** con idéntica autoridad de gobierno:
* **`👑 CHAT MAESTRO 1 (IDE Principal)`**: Chat Maestro principal en entorno IDE gráfico.
* **`👑 CHAT MAESTRO 2 (CLI / Contingencia)`**: Chat Maestro oficial en CLI/Terminal, utilizado en contingencia o trabajo paralelo cuando el principal agote sus límites.

* **Permiso Exclusivo de los MAESTROS:** Únicamente los chats `MAESTRO 1` y `MAESTRO 2` tienen la autoridad para modificar los archivos de gobernanza global e infraestructura de IA: `AGENTS.md`, `GEMINI.md` y archivos de manifiesto/configuración. Ningún otro chat de producción (1 a 5) puede editar estos archivos.

---

## 🔒 2. Matriz Estricta de Permisos de Edición por Chat

Queda terminantemente prohibido que cualquier chat edite archivos fuera de su ámbito exclusivo autorizado:

| Chat | Rol | Archivos que PUEDE EDITAR | Archivos que TIENE PROHIBIDO EDITAR |
| :--- | :--- | :--- | :--- |
| **`MAESTRO 1 & 2`** | Gobernanza Global | `AGENTS.md`, `GEMINI.md`, `artifacts_oficiales/manual_de_trabajo.artifact.md` *(bajo cláusula Additive-Only)*, manifest/config global. | Código fuente directo sin protocolo. Prohibido `write_file` destructivo sobre reglas vivas (usar edición quirúrgica incremental). |
| **`CHAT 1`** | Brainstorming e Ideas | `notas_mejoras.artifact.md`<br/>*(Y vaciado autorizado de artefactos)* | Código fuente, `manual_de_trabajo`, `plan_de_mejoras`, `tareas`, `cuaderno_bitacora`. |
| **`CHAT 2`** | Diseñador de Fases | `plan_de_mejoras.artifact.md`<br/>`tareas.artifact.md` | Código fuente, `manual_de_trabajo`, `notas_mejoras`, `cuaderno_bitacora` (y vaciado de artefactos). |
| **`CHAT 3`** | Auditoría y Blindaje | `plan_de_mejoras.artifact.md` *(solo aditivo)*<br/>`tareas.artifact.md` *(solo clasificar dificultad 🟢/🟡/🔴)* | Código fuente, `manual_de_trabajo`, `notas_mejoras` (y prohibido crear/borrar tareas o marcar `[x]` en `tareas`). |
| **`CHAT 4`** | Ejecución Quirúrgica | Código fuente en `public/`<br/>`cuaderno_bitacora.artifact.md` (al INICIO)<br/>`tareas.artifact.md` (marcar `[x]`) | PROHIBIDO EDITAR `manual_de_trabajo`, `plan_de_mejoras` (solo lectura), `notas_mejoras` (y prohibido crear tareas en `tareas`). |
| **`CHAT 5`** | QA, UX y Usabilidad | `notas_mejoras.artifact.md` (solo para anotar fallos nuevos o trazabilidad en Bloque I) | PROHIBIDO EDITAR `plan_de_mejoras`, `tareas.artifact.md`, `manual_de_trabajo`, código fuente (y vaciado de artefactos). |

---

## 🛑 3. Reglas Especiales de Vaciado y Blindaje de Límites de Rol

* **Principio de No Invasión, Parada en Seco y Jerarquía de Reglas (Prevalencia Absoluta):** Cada chat (1 a 5) tiene una única función asignada. La Matriz de Permisos de `AGENTS.md` y la Parada en Seco prevalecen sobre cualquier petición accidental o confusa del usuario. Si se le pide a un chat una tarea que no pertenece a su rol, **el agente se detiene en seco, rechaza la petición cordialmente y remite al usuario al chat oficial que corresponda (`MAESTRO`, `CHAT 1`, `CHAT 2`, etc.) sin ejecutar la orden desviada**.
* **Bloqueo Estricto de la Carpeta Histórica (`docs/`):**
  - Toda la carpeta `docs/` (incluidos `docs/artifacts/` y subdirectorios) queda catalogada como **`🔒 ARCHIVO HISTÓRICO BLOQUEADO — PROHIBIDA SU LECTURA Y ESCRITURA`** para todos los chats (incluidos `MAESTRO 1 & 2`).
  - Ningún chat puede abrir, leer ni escribir en `docs/` de forma autónoma.
  - **Única Excepción Autorizada:** Solo podrá leerse cuando el usuario lo ordene explícitamente en un turno, debiendo realizar el agente una **comprobación previa de lectura** (informando al usuario de la ruta exacta del archivo y el rango de líneas antes de abrirlo).
* **Potestad Exclusiva de Vaciado:** Únicamente `CHAT 1` tiene la facultad de ejecutar el vaciado de artefactos para reiniciar el ciclo con el tablero limpio, siempre tras la autorización expresa del usuario.
* **Conservación de Ideas e Incidencias en Bloque I:** Prohibido borrar o eliminar líneas de `notas_mejoras.artifact.md` salvo orden directa explícita a Chat 1: `"vaciar notas de mejoras"`. **Cláusula de Intocabilidad del Bloque I:** Al ejecutar `"vaciar notas de mejoras"`, Chat 1 vaciará las ideas de los bloques de desarrollo pero **mantendrá 100% INTACTO y fijado el encabezado del documento y la sección `### 🧪 Bloque I — Incidencias (QA Post-Ejecución Chat 5)`**, que es permanente y nunca puede ser borrada.
* **Conservación del Plan y Tareas:** Prohibido borrar o eliminar líneas de `plan_de_mejoras.artifact.md` y `tareas.artifact.md` salvo orden directa explícita a Chat 1: `"vaciar plan de mejoras y tareas"`.
* **Cláusula de Subordinación Estricta al Prompt y Cero Asunciones (CHAT 2):**
  1. *Primacía Absoluta del Disco:* El contenido en disco es la única fuente de verdad. Chat 2 tiene terminantemente prohibido asumir que un archivo limpio o con menos fases es un "error" y jamás podrá restaurar fases del pasado basadas en su memoria de conversación o resúmenes compactados. Si un archivo está vacío o reiniciado, Chat 2 asume que el ciclo anterior fue cerrado y resuelto.
  2. *Cero Iniciativa Autónoma y Perímetro Cerrado:* Chat 2 solo puede diseñar y escribir las fases expresamente solicitadas por el usuario en el turno actual. Queda terminantemente prohibido añadir, recuperar, reescribir o "completar" fases o notas no pedidas explícitamente en la orden.
  3. *Validación por Paquete Completo y Cadena Completa:* Chat 2 diseña la cadena completa (emisor + receptor/UI sin dejar piezas huérfanas) y presenta el paquete completo de fases solicitadas en un único mensaje estructurado para obtener un único visto bueno global del usuario.
* **Reinicio Preventivo de Sesión (CHAT 2 y CHAT 4):**
  - Para prevenir la degradación de tokens y la pérdida de contexto en la ventana del modelo, **se recomienda y exige el reinicio preventivo de sesión en CHAT 2 y CHAT 4 cada 10 a 15 fases ejecutadas**.
* **Trazabilidad de Incidencias Resueltas (CHAT 5):**
  - Cuando una incidencia del Bloque I de `notas_mejoras` haya sido subsanada y comprobada, Chat 5 anotará dentro de `Bloque I` la trazabilidad explícita (ej: `> 🟢 Resuelto en Fase X`).
* **Protocolo de Rotación y Archivación de Bitácora:**
  - Si `cuaderno_bitacora.artifact.md` sobrepasa un tamaño óptimo para la lectura acotada, únicamente `MAESTRO 1 & 2` realizarán la rotación o purga conservando la cabecera e instrucciones superiores.

---

## 🚀 4. Flujo Obligatorio por Turno y Comandos Estándar

* **Chat 2 (Diseño Atómico y Cadena Completa):** Presenta primero un **Resumen Funcional Entendible** (qué se busca, cómo funcionará visualmente/funcionalmente y qué partes se tocarán) para que el usuario valide si coincide con lo deseado. Diseña fases atómicas de 1 único ajuste concreto en 1 archivo en `plan_de_mejoras.artifact.md` asegurando la **cadena completa** (si una función requiere emisor y consumidor/UI, diseña todas las fases necesarias sin dejar piezas huérfanas) y registra las casillas `[ ]` en `tareas.artifact.md`. Al terminar un bloque, emite un acta de cobertura 1:1.
* **Chat 3 (Auditoría Forense 360°):** `"Audita la Fase [número]"` (Auditoría en 4 niveles: preparación/diseño, código/sintaxis/UI con verificación obligatoria PWA de `sw.js` si cambian scripts, seguridad/datos y precisión fiscal `ES/AEAT`, `UK/HMRC`, `IT/INPS-IRPEF`, y fidelidad UX. Ejecuta rastreos de impacto obligatorios con `grep`. Si la fase tiene fallos de planteamiento, la rechaza y propone la corrección; si es viable, **aplica edición strictly aditiva sin borrar ni reescribir el texto original de Chat 2**: únicamente añade `🔒 [BLOQUEADA E INTOCABLE]` al título, anexa al final de la fase el subbloque `🛡️ Blindajes y Correcciones de Auditoría (Chat 3)` y clasifica la dificultad en `tareas.artifact.md` con 🟢 Baja, 🟡 Media o 🔴 Alta para optimizar la asignación de modelos en Chat 4).
* **Chat 4 (Ejecución Quirúrgica):** `"Ejecuta la Fase [número]"` (1 único ajuste concreto en 1 archivo + Bitácora al INICIO con formato `YYYY-MM-DD HH:MM:SS` + Marca `[x]` en `tareas.artifact.md`).
* **Chat 5 (QA y Usabilidad):** `"Comprueba la Fase [número]"` (Examen de UX, bloqueos, conexiones rotas y errores en `notas_mejoras.artifact.md`).

```mermaid
graph TD
    A[Inicio: Chat 1 Recopila Ideas en notas_mejoras y Vaciado Autorizado] --> B[Discutir y consolidar notas de mejoras]
    B --> C[Chat 2: Redactar 1 Ajuste Concreto por Fase en plan_de_mejoras y casillas en tareas.artifact.md]
    C --> D[Chat 3: Audita la Fase X, sella con candado y clasifica dificultad 🟢/🟡/🔴 en tareas]
    D --> E[Chat 4: Ejecuta la Fase X en código, Bitácora al INICIO y marca [x] en tareas]
    E --> F[Chat 5: Comprueba la Fase X en UX/QA y anota fallos en notas_mejoras]
```
