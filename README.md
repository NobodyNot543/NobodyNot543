<div align="center">

<img src=".github/assets/header.svg" alt="NobodyNot543 — Full-Stack Developer · AI Automation Engineer" width="100%" />

<img src=".github/assets/typing.svg" alt="fullstack_developer [online]" width="600" />

<a href="mailto:davidsantiagoarboleda33@gmail.com"><img src=".github/assets/btn-email.svg" alt="Email" height="36" /></a>
<a href="https://github.com/NobodyNot543"><img src=".github/assets/btn-github.svg" alt="GitHub" height="36" /></a>
<img src=".github/assets/btn-remote.svg" alt="Abierto a trabajo remoto" height="36" />

</div>

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-whoami.svg" alt="Sobre mí" width="100%" />

Desarrollador full-stack con **+4 años** construyendo aplicaciones web en producción. Me muevo cómodo en toda la pila — React en el cliente, Node.js/Express o FastAPI en el servidor, Prisma/Qdrant sobre bases relacionales y vectoriales — y tengo especial interés en los productos que combinan **datos, automatización e IA aplicada**.

Lo que más construyo: plataformas multi-tenant con RBAC, pipelines de IA (transcripción → evaluación → dashboard), agentes de voz, automatizadores de WhatsApp y herramientas que eliminan trabajo repetitivo con LLMs.

- Diseño esquemas relacionales, los expongo por REST y los consumo con React sin fricción.
- Integro LLMs (OpenAI, Groq, Kimi) con RAG, function calling y estructuras Pydantic para respuestas fiables.
- Orquesto flujos asincrónicos: colas, workers en background, Socket.io para tiempo real.
- Despliego con Docker Compose + Nginx/Traefik en EasyPanel, VPS propio o servicios gestionados.

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-techstack.svg" alt="Stack" width="100%" />

<img src=".github/assets/stack.svg" alt="TypeScript, React, Next.js, Node.js, Express, Python, FastAPI, Rust, .NET, PostgreSQL, MySQL, Qdrant, OpenAI, Groq, RAG, MCP, Docker, Nginx y más" width="100%" />

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-proyectos.svg" alt="Proyectos" width="100%" />

<a href="https://github.com/NobodyNot543/Norbanner"><img src=".github/assets/project-norbanner.svg" alt="Norbanner — shell de escritorio estilo Caelestia para Windows, en Rust" width="100%" /></a>

<div align="center">

<a href="https://github.com/NobodyNot543/WinRaptor"><img src=".github/assets/project-winraptor.svg" alt="WinRaptor — optimizador de Windows reversible" width="49%" /></a>
<a href="https://github.com/NobodyNot543/Nobody-igris"><img src=".github/assets/project-igris.svg" alt="Nobody-igris — asistente personal de IA local-first" width="49%" /></a>
<a href="https://github.com/NobodyNot543/Nobody-Templates-Emails"><img src=".github/assets/project-emails.svg" alt="Nobody-Templates-Emails — emails con IA" width="49%" /></a>
<img src=".github/assets/project-analytics.svg" alt="Nobody Analytics — auditoría de call centers con IA" width="49%" />
<img src=".github/assets/project-workflows.svg" alt="Nobody-wwebs'workflows — workflows visuales para WhatsApp" width="49%" />
<img src=".github/assets/project-niasql.svg" alt="Nobody-Nia-SQL.v2 — lenguaje natural a SQL con RAG" width="49%" />

</div>

<details>
<summary><b>Ver los proyectos en detalle</b></summary>

<br/>

### Nobody Analytics — Plataforma de auditoría de call centers con IA
SaaS B2B multi-tenant para evaluar el desempeño de agentes en call centers. Importa grabaciones desde Google Drive, las transcribe con Whisper y las evalúye con GPT-4 contra criterios configurables por empresa.

- Arquitectura RBAC de 5 niveles (superadmin → admin → supervisor → analista → asesor) con aislamiento de datos por empresa.
- Worker en background que transcribe y puntúa llamadas continuamente, almacenando feedback detallado, scores y momentos clave.
- LMS integrado con cursos, lecciones, quizzes y seguimiento de progreso para cerrar brechas detectadas por la IA.

`React 19` `TypeScript` `Express` `Prisma` `PostgreSQL` `OpenAI GPT-4 + Whisper` `Google Drive OAuth`

---

### NobodyNot-Igris — Asistente de voz IA tipo JARVIS
Agente de voz conversacional con reconocimiento continuo de voz, TTS y 16 servidores MCP personalizados para automatización del sistema operativo, gestión de archivos, GitHub, terminal, VS Code y más.

- Escucha continua con Web Speech API + streaming de Groq para conversación en tiempo real.
- 16 integraciones MCP: Playwright (automatización web), terminal Windows, filesystem, GitHub API, Git CLI, SQLite, historial de conversación y reproducción de música.
- UI estilo Google Meet con avatar animado, efectos de brillo y Framer Motion; memoria persistente vía Google Drive.

`React 18` `TypeScript` `Groq API` `Web Speech API` `Kokoro-JS TTS` `Framer Motion` `MCP Servers` `Playwright`

---

### Nobody-wwebs'workflows — Constructor visual de workflows para WhatsApp
Plataforma de automatización visual (similar a n8n) para orquestar bots de WhatsApp mediante nodos arrastrables. Editor React Flow con backend Node.js, logs en tiempo real vía Socket.io y tablas SQLite dinámicas por workflow.

- Editor drag-and-drop de nodos con paneles de configuración y ejecución paso a paso con logs en vivo.
- Gestión multi-sesión de WhatsApp Web con autenticación por QR, manejo de eventos de mensajes y control de estado por sesión.
- Tablas SQLite auto-generadas por workflow para persistencia de estado e interpolación de variables `{{$vars.nombre}}`.

`React` `React Flow` `Node.js` `Socket.io` `Prisma` `SQLite` `whatsapp-web.js`

---

### Nobody-Nia-SQL.v2 — Natural language to SQL con RAG
Sistema de generación de queries SQL desde lenguaje natural con RAG (Retrieval-Augmented Generation). Combina contexto de esquema explícito, búsqueda vectorial semántica y validación estructural antes de ejecutar.

- Recuperación de contexto con Qdrant + embeddings para encontrar tablas y relaciones relevantes automáticamente.
- Validación Pydantic de syntax, complejidad y seguridad de la query antes de cualquier ejecución.
- Soporte multi-backend MySQL/PostgreSQL con configuración intercambiable en caliente.

`Python` `FastAPI` `Groq API` `Kimi LLM` `Qdrant` `MySQL` `PostgreSQL` `Pydantic`

---

### Nobody-Templates-Emails — Generador de emails con IA
Editor de plantillas de email HTML que genera diseños desde lenguaje natural o desde un constructor visual por bloques. Exporta a HTML, JSON y MJML con integración a Google Drive.

- Dos modos: chat con IA (describe el email) y editor visual de bloques (arrastrar, editar inline).
- 7 estilos predefinidos con inyección de prompt específico por estilo para coherencia visual garantizada.
- Layout compatible con todos los clientes de email: HTML por tablas, estilos inline, 600 px max-width, sin JavaScript.

`React 19` `Vite` `Express 5` `Groq Llama 3.3 70B` `Tailwind CSS v4` `Google Drive API`

---

### Nobody-ESpectre — Detección de movimiento sin sensores hardware
Sistema de detección de presencia y movimiento usando varianza de señal WiFi y Bluetooth RSSI. Funciona en cualquier Windows 11 con adaptadores integrados — sin cámaras, sin sensores especiales.

- Monitorea simultáneamente BLE y WiFi; la desviación estándar del RSSI indica absorción/reflexión por cuerpos humanos.
- UI de terminal en tiempo real con barras de señal animadas e indicadores de nivel de movimiento (alto / medio / nulo).
- Análisis contextual de anomalías vía Groq para interpretar patrones detectados.

`Python` `Bleak (BLE)` `PyWiFi` `Groq API` `Rich (terminal UI)`

</details>

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-activity.svg" alt="Actividad en GitHub" width="100%" />

<div align="center">

<img src=".github/assets/stats.svg" alt="Estadísticas de GitHub" width="49%" />
<img src=".github/assets/top-langs.svg" alt="Lenguajes más usados" width="49%" />
<img src=".github/assets/streak.svg" alt="Racha de contribuciones" width="60%" />

</div>

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-filosofia.svg" alt="Prefiero un MVP en producción que una arquitectura perfecta en un diagrama" width="100%" />

<details>
<summary><b>Cómo trabajo</b></summary>

<br/>

- **Producto primero:** antes de codear entiendo el problema real; prefiero un MVP en producción que una arquitectura perfecta en un diagrama.
- **TypeScript estricto** en frontend y backend: contratos compartidos, menos bugs en runtime.
- **Base de datos con intención:** Prisma + migraciones versionadas, índices donde duele, sin `SELECT *` en hot paths.
- **IA validada:** las respuestas de LLMs pasan por esquemas Pydantic o Zod antes de tocar lógica de negocio.
- **Commits atómicos:** cada cambio explica qué hace y por qué, no solo qué cambió.
- **Verifico antes de declarar terminado:** build limpio, tipos sin errores y el happy-path manual antes de marcar done.

</details>

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-contribuciones.svg" alt="Contribuciones" width="100%" />

<div align="center">

<img src=".github/assets/snake.svg" alt="Serpiente recorriendo el gráfico de contribuciones" width="100%" />

</div>

<img src=".github/assets/divider.svg" alt="" width="100%" />

<img src=".github/assets/sec-contacto.svg" alt="Contacto" width="100%" />

<div align="center">

Abierto a colaboraciones remotas en proyectos de analítica, automatización con IA y plataformas SaaS.

<a href="mailto:davidsantiagoarboleda33@gmail.com"><img src=".github/assets/btn-email.svg" alt="Email" height="36" /></a>
<a href="https://github.com/NobodyNot543"><img src=".github/assets/btn-github.svg" alt="GitHub" height="36" /></a>

</div>

<img src=".github/assets/footer.svg" alt="" width="100%" />

<div align="center">
  <sub>Full-Stack Developer · AI Automation Engineer | <a href="https://github.com/NobodyNot543">@NobodyNot543</a></sub>
</div>
