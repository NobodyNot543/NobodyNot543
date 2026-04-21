<h1 align="center">David Santiago Arboleda</h1>
<p align="center">
  <b>Full-Stack Developer · AI Automation Engineer</b><br>
  <sub>Construyo plataformas SaaS, agentes con LLMs y sistemas de automatización end-to-end</sub>
</p>

<p align="center">
  <a href="mailto:davidsantiagoarboleda33@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white"></a>
  <a href="https://github.com/NobodyNot543"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white"></a>
  <img src="https://img.shields.io/badge/Open%20to-Remote%20Work-2ea44f?style=for-the-badge">
</p>

---

## Sobre mí

Desarrollador full-stack con **+4 años** construyendo aplicaciones web en producción. Me muevo cómodo en toda la pila — React en el cliente, Node.js/Express o FastAPI en el servidor, Prisma/Qdrant sobre bases relacionales y vectoriales — y tengo especial interés en los productos que combinan **datos, automatización e IA aplicada**.

Lo que más construyo: plataformas multi-tenant con RBAC, pipelines de IA (transcripción → evaluación → dashboard), agentes de voz, automatizadores de WhatsApp y herramientas que eliminan trabajo repetitivo con LLMs.

- Diseño esquemas relacionales, los expongo por REST y los consumo con React sin fricción.
- Integro LLMs (OpenAI, Groq, Kimi) con RAG, function calling y estructuras Pydantic para respuestas fiables.
- Orquesto flujos asincrónicos: colas, workers en background, Socket.io para tiempo real.
- Despliego con Docker Compose + Nginx/Traefik en EasyPanel, VPS propio o servicios gestionados.

---

## Proyectos destacados

### Simpplee Analytics — Plataforma de auditoría de call centers con IA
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
- UI estilo Google Meet con avatar animado, efectos de brillo y Framer Motion; memoria persistente via Google Drive.

`React 18` `TypeScript` `Groq API` `Web Speech API` `Kokoro-JS TTS` `Framer Motion` `MCP Servers` `Playwright`

---

### Nobody-wwebs'workflows — Constructor visual de workflows para WhatsApp
Plataforma de automatización visual (similar a n8n) para orquestar bots de WhatsApp mediante nodos arrastrables. Editor React Flow con backend Node.js, logs en tiempo real via Socket.io y tablas SQLite dinámicas por workflow.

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

---

## Stack principal

**Frontend**
<p>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <img src="https://img.shields.io/badge/Zustand-000000?style=flat-square">
  <img src="https://img.shields.io/badge/React_Flow-FF0072?style=flat-square">
  <img src="https://img.shields.io/badge/Framer_Motion-EF0080?style=flat-square&logo=framer&logoColor=white">
  <img src="https://img.shields.io/badge/Recharts-FF6384?style=flat-square">
</p>

**Backend**
<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white">
  <img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white">
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white">
  <img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white">
  <img src="https://img.shields.io/badge/Socket.io-010101?style=flat-square&logo=socket.io&logoColor=white">
  <img src="https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white">
</p>

**IA & LLMs**
<p>
  <img src="https://img.shields.io/badge/OpenAI_GPT--4-412991?style=flat-square&logo=openai&logoColor=white">
  <img src="https://img.shields.io/badge/Groq-F55036?style=flat-square">
  <img src="https://img.shields.io/badge/Whisper-412991?style=flat-square&logo=openai&logoColor=white">
  <img src="https://img.shields.io/badge/Qdrant-DC244C?style=flat-square">
  <img src="https://img.shields.io/badge/RAG_Pipelines-6B46C1?style=flat-square">
  <img src="https://img.shields.io/badge/MCP_Servers-000000?style=flat-square">
  <img src="https://img.shields.io/badge/Function_Calling-10A37F?style=flat-square">
</p>

**Integraciones**
<p>
  <img src="https://img.shields.io/badge/Google_APIs-4285F4?style=flat-square&logo=google&logoColor=white">
  <img src="https://img.shields.io/badge/WhatsApp_Web.js-25D366?style=flat-square&logo=whatsapp&logoColor=white">
  <img src="https://img.shields.io/badge/Chatwoot-1F93FF?style=flat-square">
  <img src="https://img.shields.io/badge/Playwright-45BA4B?style=flat-square&logo=playwright&logoColor=white">
  <img src="https://img.shields.io/badge/Puppeteer-40B5A4?style=flat-square&logo=puppeteer&logoColor=white">
</p>

**DevOps**
<p>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white">
  <img src="https://img.shields.io/badge/Docker_Compose-2496ED?style=flat-square&logo=docker&logoColor=white">
  <img src="https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white">
  <img src="https://img.shields.io/badge/EasyPanel-0E1117?style=flat-square">
  <img src="https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black">
  <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white">
</p>

---

## Cómo trabajo

- **Producto primero:** antes de codear entiendo el problema real; prefiero un MVP en producción que una arquitectura perfecta en un diagrama.
- **TypeScript estricto** en frontend y backend: contratos compartidos, menos bugs en runtime.
- **Base de datos con intención:** Prisma + migraciones versionadas, índices donde duele, sin `SELECT *` en hot paths.
- **IA validada:** las respuestas de LLMs pasan por esquemas Pydantic o Zod antes de tocar lógica de negocio.
- **Commits atómicos:** cada cambio explica qué hace y por qué, no solo qué cambió.
- **Verifico antes de declarar terminado:** build limpio, tipos sin errores y el happy-path manual antes de marcar done.

---

## Estadísticas

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=NobodyNot543&show_icons=true&hide_border=true&theme=tokyonight" height="165">
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=NobodyNot543&layout=compact&hide_border=true&theme=tokyonight" height="165">
</p>

<p align="center">
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=NobodyNot543&hide_border=true&theme=tokyonight" height="165">
</p>

---

## Contacto

- Email — **davidsantiagoarboleda33@gmail.com**
- GitHub — [@NobodyNot543](https://github.com/NobodyNot543)

<p align="center"><sub>Abierto a colaboraciones remotas en proyectos de analítica, automatización con IA y plataformas SaaS.</sub></p>
