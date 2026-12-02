# 📘 Manual de Operaciones y Protocolo de Desarrollo (Paynomnet 2026)

## 🛑 Protocolos de Control y Decisiones
1. **Lectura Previa Obligatoria:** Antes de ejecutar cualquier tarea o fase, el agente debe leer obligatoriamente este manual y los artefactos activos.
2. **Protocolo ante Problemas Graves en Auditoría:** Si se detecta un fallo estructural o bloqueo crítico, el agente se detendrá de inmediato, explicará detalladamente el problema, sus consecuencias técnicas y la solución propuesta, esperando órdenes estrictas sin aplicar cambios por iniciativa propia.
3. **Ejecución Interactiva Test a Test:** Las comprobaciones se realizarán de forma guiada: el usuario indicará el paso o prueba exacta, y el agente ejecutará y reportará exclusivamente ese punto.
4. **Registro de Fallos en Auditoría:** Cada error detectado se registrará como una tarea nueva e independiente (sin mezclar incidencias). No se crearán artefactos alternos.
5. **Derecho de Pausa del Usuario:** El usuario puede detener la ejecución en cualquier momento para corregir desviaciones.
6. **Política Anti-Bucle:** Queda prohibido intentar parches repetitivos a ciegas. Tras dos intentos fallidos con el mismo error, el agente debe parar, explicar la causa raíz y proponer una ruta arquitectónica alternativa.
7. **Protocolo ante Órdenes Contradictorias, Ambiguas o Fuera de Rol (Parada en Seco):** Si una instrucción contradice directrices previas, resulta confusa o solicita una tarea ajena a ese chat, el agente se detendrá en seco y remitirá cortésmente al chat oficial que corresponda (`MAESTRO`, `CHAT 1`, `CHAT 2`, etc.).
8. **Carga de Trabajo Quirúrgica y Granularidad Absoluta:** Cada fase debe actuar estrictamente en **1 pequeña área concentrada dentro de 1 solo archivo**. Prohibido mezclar varias correcciones inconexas.
9. **Flujo de Decisión Obligatorio:** Hallazgo/Propuesta -> Aprobación explícita del usuario -> Definición de fases cortas -> Ejecución secuencial.
10. **Lectura Quirúrgica y Ahorro de Tokens:** Prohibido realizar lecturas masivas completas de archivos de más de 300 líneas. Usar `grep` o `find_declaration` y `read_file` por rangos (máximo 100-150 líneas). Bitácora acotada a las primeras 30-50 líneas.

---

## 🛠️ Estándares de Programación (HTML5, CSS3, JavaScript ES Modules, PWA, Firebase)
- **Integridad Total:** Prohibido dejar código incompleto, marcadores tipo `TODO`, funciones a medias o bloques comentados.
- **Conexiones Seguras:** Antes de modificar cualquier función o evento, verificar que no rompe llamadas o referencias en otros módulos.
- **Cero Código Muerto:** No dejar variables huérfanas, dependencias no utilizadas ni líneas residuales.
- **Higiene de Producción:** Eliminar logs o prints de depuración temporal antes de cerrar una fase.
- **Modularidad y Reglas del Stack:**
  * **Precisión Fiscal Matemática (Cero Aproximaciones):**
    - **España (AEAT):** Tramos IRPF, bases SS, deducciones por discapacidad/hijos/movilidad y reducción por rendimientos del trabajo.
    - **Reino Unido (HMRC):** National Insurance, Income Tax (Personal Allowance, Tapering, Escocia), Student Loans (Plans 1, 2, 4, 5, Postgrad) e IR35 (Inside Umbrella vs Outside PSC).
    - **Italia (INPS / IRPEF):** Cotizaciones INPS (~9.19% privado / ~8.80% público), tramos de IRPEF (23%, 35%, 43%), Detrazione Lavoro Dipendente y Addizionali Regionali/Comunali (~2.5%).
  * **Interfaz Multilingüe (i18n - Prohibición de Textos Fijos):** Queda terminantemente prohibido incluir textos estáticos (*hardcoded*) en el código visual o HTML. Todos los textos deben cargarse dinámicamente mediante las claves de `public/js/i18n/i18n.js`. Chats 2, 3 y 5 deben verificar obligatoriamente la paridad de claves en los tres idiomas del proyecto (`es`, `en`, `it`).
  * **Arquitectura Híbrida Web <-> App (AAB):** Web (`public/`) como Landing/Laboratorio y AAB nativo para Google Play Store y enrutado de políticas (`privacy.html`, `terms.html`).
  * **Sistema de Ayudas Inteligente:** Iconos `?` (`toggleHelp`) con cierre dinámico entre ayudas y persistencia del botón `.btn-close-help` ante cambio de idioma.
  * **Monetización Ética & Anuncios:** Separación de niveles de suscripción por país, Google Play Billing y motor de anuncios (`ads/ads-engine.js`).
  * **Service Worker PWA:** Compatibilidad con `sw.js` para caché y funcionamiento offline sin romper la entrega de assets estáticos.
- **Registro Obligatorio de Ediciones:** Cada modificación realizada en código debe registrarse automáticamente al inicio de `cuaderno_bitacora.artifact.md`.

---

## 📂 Gestión Oficial de Artefactos y Matriz de Permisos por Chat (Gobernador: MAESTRO)

> [!CAUTION]
> **`🔒 ARCHIVO HISTÓRICO BLOQUEADO — PROHIBIDA SU LECTURA Y ESCRITURA`:**
> Toda la carpeta `docs/` (incluidos `docs/artifacts/` y subdirectorios) está estrictamente congelada y bloqueada para todos los chats (incluidos `MAESTRO 1 & 2`). Única excepción: orden explícita del usuario en el turno tras **comprobación previa de lectura** (informando al usuario de la ruta y rango antes de abrirlo). La única fuente de verdad activa es `artifacts_oficiales/`.

| Chat | Rol | Archivos que PUEDE EDITAR | Archivos que TIENE PROHIBIDO EDITAR |
| :--- | :--- | :--- | :--- |
| **`MAESTRO 1 & 2`** | Gobernanza Global | `AGENTS.md`, `GEMINI.md`, `artifacts_oficiales/manual_de_trabajo.artifact.md` *(bajo cláusula Additive-Only)*, manifest/config global. | Código fuente directo sin protocolo. Prohibido `write_file` destructivo sobre reglas vivas (usar edición quirúrgica incremental). |
| **`CHAT 1`** | Brainstorming e Ideas | `notas_mejoras.artifact.md`<br/>*(Y vaciado autorizado de artefactos)* | Código fuente, `manual_de_trabajo`, `plan_de_mejoras`, `tareas`, `cuaderno_bitacora`. |
| **`CHAT 2`** | Diseñador de Fases | `plan_de_mejoras.artifact.md`<br/>`tareas.artifact.md` | Código fuente, `manual_de_trabajo`, `notas_mejoras`, `cuaderno_bitacora` (y vaciado de artefactos). |
| **`CHAT 3`** | Auditoría y Blindaje | `plan_de_mejoras.artifact.md` *(solo aditivo)*<br/>`tareas.artifact.md` *(solo clasificar dificultad 🟢/🟡/🔴)* | Código fuente, `manual_de_trabajo`, `notas_mejoras` (y prohibido crear/borrar tareas o marcar `[x]` en `tareas`). |
| **`CHAT 4`** | Ejecución Quirúrgica | Código fuente en `public/`<br/>`cuaderno_bitacora.artifact.md` (al INICIO)<br/>`tareas.artifact.md` (marcar `[x]`) | PROHIBIDO EDITAR `manual_de_trabajo`, `plan_de_mejoras` (solo lectura), `notas_mejoras` (y prohibido crear tareas en `tareas`). |
| **`CHAT 5`** | QA, UX y Usabilidad | `notas_mejoras.artifact.md` (solo para anotar fallos nuevos o trazabilidad en Bloque I) | PROHIBIDO EDITAR `plan_de_mejoras`, `tareas.artifact.md`, `manual_de_trabajo`, código fuente (y vaciado de artefactos). |

---

## 🚦 Pasos Obligatorios y Comandos Estándar por Fase
1. **Auditoría Defensiva Total y Forense de 1 Sola Vez (Chat 3 - `"Audita la Fase [número]"`):**
   - Simula `Fases 1..N-1` ejecutadas y revisa 4 niveles:
     * **Nivel 1 (Preparación/Viabilidad):** Comprobación de firmas reales y viabilidad técnica.
     * **Nivel 2 (Código/Sintaxis/UI & PWA):** Verificación de sintaxis, no dispersión de estilos y **comprobación obligatoria de actualización de versión/caché en `sw.js` cuando se modifiquen recursos JS/estáticos**.
     * **Nivel 3 (Seguridad/Datos & Precisión Fiscal):** Exactitud matemática y fiscal (`ES/AEAT`, `UK/HMRC`, `IT/INPS-IRPEF`), redondeos sin regresiones y protección de `firestore.rules`.
     * **Nivel 4 (Fidelidad UX con `notas_mejoras`):** Cumplimiento exacto de lo acordado con el usuario.
   - **Rastreos de Impacto Obligatorios:** Ejecuta búsquedas por `grep` o `find_usages` en archivos conectados.
   - **Edición Estrictamente Aditiva:** Prohibido borrar o reescribir el texto de Chat 2. Solo añade `🔒 [BLOQUEADA E INTOCABLE]` al título, anexa `- **🛡️ Blindajes y Correcciones de Auditoría (Chat 3):**` al final y añade 🟢/🟡/🔴 en `tareas.artifact.md`.
2. **Ejecución Quirúrgica (Chat 4 - `"Ejecuta la Fase [número]"`):**
   - Exige candado `🔒 [BLOQUEADA E INTOCABLE]`, aplica el cambio único en el archivo indicado, registra al INICIO de `cuaderno_bitacora.artifact.md` (`YYYY-MM-DD HH:MM:SS`) y marca `[x]` en `tareas.artifact.md`. Exige reinicio preventivo de sesión cada 10–15 fases.
3. **Verificación y QA (Chat 5 - `"Comprueba la Fase [número]"`):**
   - Verifica previa en solo lectura (código, bitácora y `[x]`), entrega pauta test a test, anota trazabilidad de incidencias resueltas (`> 🟢 Resuelto en Fase X`) y registra nuevos hallazgos en `Bloque I` de `notas_mejoras.artifact.md`.

---

## 📌 Normas Adicionales Permanentes
1. **Obligación de Lectura, Comprensión y Obediencia Continua.**
2. **Prohibición Estricta de Nuevos Artefactos:** Queda terminantemente prohibido crear nuevos `.artifact.md` de planificación alternos.
3. **Política Additive-Only para el Manual:** Todo lo que se añada a este manual será estrictamente aditivo.

---

## 🛡️ Blindajes Anti-Error y Cláusulas de Intocabilidad
1. **Intocabilidad de Fases Aprobadas y Fijadas** en `plan_de_mejoras` y `tareas`.
2. **Prohibición de Retirar Blindajes Defensivos** (`try/catch`, validaciones de nulidad, reglas de seguridad).
3. **Prohibición Absoluta de Improvisación y Cambios No Solicitados.**
4. **Inserción Defensiva Inviolable** (preservar el 100% de funciones y variables preexistentes).
5. **Lectura Completa del Rango Previo (Cero Edición a Ciegas).**
6. **Cero Suposición de Funciones Auxiliares** no definidas ni importadas.
7. **Protección de Infraestructura** (configuraciones críticas solo con autorización explícita).
8. **Indivisibilidad de la Bitácora** (código + bitácora al inicio son una sola acción).
9. **Prohibición de Preguntas de Cierre Redundantes.**
10. **Primacía Absoluta del Disco y Prohibición de Asunciones Históricas (Blindaje de CHAT 2):** El disco es la única verdad; prohibido restaurar fases antiguas por memoria o salirse del perímetro pedido en el turno.
11. **Reinicio Preventivo de Sesión (CHAT 2 y CHAT 4):** Exigir y recomendar el reinicio de sesión cada 10-15 fases para evitar la degradación del contexto.
12. **Protocolo de Rotación de Bitácora:** Exclusivo de Maestro 1 & 2 cuando la bitácora supere un tamaño óptimo.
