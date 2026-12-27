// Genera las piezas fijas del perfil (cabecera, secciones, proyectos, stack, botones).
// Uso: npm i --no-save simple-icons@13 playwright && node scripts/assets.mjs
import { createRequire } from 'node:module';
import { C, esc, text, prompt, atom, card, save } from './theme.mjs';

const require = createRequire(import.meta.url);
const icons = require('simple-icons');
const { chromium } = require('playwright');

// ── Cabecera: el nombre dibujado con partículas ──────────────────────────────
async function particles() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const pts = await page.evaluate(() => {
    const cv = Object.assign(document.createElement('canvas'), { width: 1000, height: 200 });
    const g = cv.getContext('2d');
    g.font = '700 168px "DejaVu Sans","Liberation Sans",sans-serif';
    const k = Math.min(1, 940 / g.measureText('nobodynot').width);
    g.setTransform(k, 0, 0, k, (1000 - g.measureText('nobodynot').width * k) / 2, 150);
    g.fillText('nobodynot', 0, 0);
    const split = (1000 - g.measureText('nobodynot').width * k) / 2 + g.measureText('nobody').width * k;
    const data = g.getImageData(0, 0, 1000, 200).data;
    let seed = 543;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const out = [];
    while (out.length < 3600) {
      const x = rnd() * 1000, y = rnd() * 200;
      if (data[((y | 0) * 1000 + (x | 0)) * 4 + 3] > 128) out.push([+x.toFixed(1), +y.toFixed(1), x > split]);
    }
    return out;
  });
  await browser.close();
  return pts;
}

async function header() {
  const groups = Array.from({ length: 12 }, () => '');
  (await particles()).forEach(([x, y, right], i) => { groups[(i % 6) + (right ? 6 : 0)] += `M${x} ${+(y + 72).toFixed(1)}h0`; });
  const name = groups.map((d, i) => `<path d="${d}" class="p p${i % 6}" stroke="${i < 6 ? C.white : C.green}" stroke-width="${[1.5, 2, 2.5][i % 3]}"/>`).join('');
  const code = [[60, 60, '{ }'], [150, 40, '=&gt;'], [880, 52, '//'], [780, 84, '[ ]'], [70, 270, 'async'], [140, 302, 'git'], [905, 262, 'await'], [840, 300, 'rust'], [470, 44, '0x543'], [330, 74, '&amp;&amp;'], [660, 48, '!==']]
    .map(([x, y, s], i) => text(x, y, s, { size: 12, fill: i % 2 ? C.gray : C.green, cls: 'code', style: `animation-delay:${i * .6}s` })).join('');
  const orbits = [[500, 160, 440, 100, 9], [500, 160, 400, 128, 13]].map(([cx, cy, rx, ry, dur], i) => {
    const d = `M${cx - rx} ${cy}a${rx} ${ry} 0 1 ${i} ${2 * rx} 0a${rx} ${ry} 0 1 ${i} ${-2 * rx} 0`;
    return `<path d="${d}" fill="none" stroke="${C.green}" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round" stroke-dasharray=".1 7"/><g><circle r="9" fill="url(#glow)"/><circle r="3" fill="${C.green}"/><animateMotion dur="${dur}s" repeatCount="indefinite" path="${d}"/></g>`;
  }).join('');
  const dev = `<tspan fill="${C.green}">const</tspan> dev = { stack: <tspan fill="#fff">"fullstack"</tspan>, focus: <tspan fill="#fff">"IA + automatización"</tspan> };`;
  const drift = Array.from({ length: 6 }, (_, i) => `.p${i}{animation-duration:${5 + i}s;animation-delay:-${i * 1.3}s}`).join('');
  save('header.svg', card(1000, 380, 'NobodyNot543 — Full-Stack Developer y AI Automation Engineer',
    `<ellipse cx="500" cy="160" rx="470" ry="190" fill="url(#glow)"/>${orbits}${code}${name}`
    + text(500, 276, '[ 543 ]', { size: 20, weight: 700, fill: C.green, anchor: 'middle' })
    + text(500, 312, dev, { size: 14, fill: C.gray, anchor: 'middle' })
    + `<path d="M0 336H1000" stroke="${C.dark}"/>`
    + text(500, 362, `<tspan fill="${C.green}">$</tspan> full-stack developer · ai automation engineer <tspan class="cur">_</tspan>`, { size: 14, weight: 700, anchor: 'middle' }),
    { css: `.p{fill:none;stroke-linecap:round;animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{transform:translate(-1.5px,1px)}to{transform:translate(1.5px,-1.5px)}}${drift}.code{animation:fade 7s ease-in-out infinite}@keyframes fade{0%,100%{opacity:.15}50%{opacity:.7}}` }));
}

// ── Texto que se escribe solo ────────────────────────────────────────────────
function typing() {
  const lines = ['> inicializando nobody.exe...', '> fullstack_developer [online]', '> agentes, datos y automatización', '> abierto a trabajo remoto'];
  const total = lines.length * 3.5;
  const body = lines.map((l, i) => text(300, 26, esc(l), { size: 16, weight: 500, fill: C.green, anchor: 'middle', cls: 'ln', style: `animation-delay:${i * 3.5}s` })).join('');
  save('typing.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 40" width="600" height="40" role="img" aria-label="${esc(lines.join(' '))}"><style>text{font-family:ui-monospace,Consolas,"Liberation Mono",Menlo,monospace}.ln{opacity:0;clip-path:inset(-5px 100% -5px 0);animation:type ${total}s steps(30) infinite}@keyframes type{0%{opacity:1;clip-path:inset(-5px 100% -5px 0)}10%,23%{opacity:1;clip-path:inset(-5px 0 -5px 0)}24%,100%{opacity:0;clip-path:inset(-5px 0 -5px 0)}}@media (prefers-reduced-motion:reduce){.ln{animation:none}.ln:first-of-type{opacity:1;clip-path:none}}</style>${body}</svg>\n`);
}

// ── Secciones ────────────────────────────────────────────────────────────────
const line = (w, y) => `<path d="M0 ${y}H${w}" stroke="url(#fade)"/>`;
const fade = `<linearGradient id="fade"><stop offset="0" stop-color="${C.green}" stop-opacity="0"/><stop offset=".5" stop-color="${C.green}"/><stop offset="1" stop-color="${C.green}" stop-opacity="0"/></linearGradient>`;

function section(n, file, name, comment) {
  save(`sec-${file}.svg`, card(1000, 120, name,
    text(60, 30, '~/nobody $', { size: 12, fill: C.gray }) + text(940, 30, `[ 0x0${n} ]`, { size: 12, fill: C.deep, anchor: 'end' })
    + text(60, 76, prompt(name), { size: 46, weight: 700 }) + text(60, 103, `// ${comment}`, { size: 13, fill: C.gray }) + atom(850, 64) + line(1000, 112), { defs: fade }));
}

function divider() {
  save('divider.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 24" width="1000" height="24" role="presentation"><defs>${fade}</defs><style>.r{animation:run 5s linear infinite}@keyframes run{from{transform:translateX(-160px)}to{transform:translateX(1000px)}}@media (prefers-reduced-motion:reduce){.r{animation:none}}</style><rect y="11" width="1000" height="1.4" fill="url(#fade)" opacity=".5"/><rect class="r" y="10.5" width="160" height="2.4" fill="url(#fade)"/></svg>\n`);
}

function philosophy() {
  save('sec-filosofia.svg', card(1000, 150, 'Filosofía: prefiero un MVP en producción que una arquitectura perfecta en un diagrama',
    text(60, 32, `<tspan fill="${C.green}">&gt;</tspan> filosofia`, { size: 12, fill: C.gray }) + text(940, 32, '[ 0x05 ]', { size: 12, fill: C.deep, anchor: 'end' })
    + text(500, 74, `<tspan fill="${C.green}">“</tspan>Prefiero un MVP en producción`, { size: 23, weight: 700, anchor: 'middle' })
    + text(500, 104, `que una arquitectura perfecta en un diagrama.<tspan fill="${C.green}">”</tspan>`, { size: 23, weight: 700, anchor: 'middle' })
    + text(500, 130, '// producto primero', { size: 12, fill: C.gray, anchor: 'middle' }) + atom(100, 88, 26) + atom(900, 88, 26) + line(1000, 142), { defs: fade }));
}

// ── Proyectos ────────────────────────────────────────────────────────────────
function featured() {
  // Miniatura abstracta del escritorio: marco, barra y widgets.
  const desk = `<g transform="translate(590 42)"><rect width="350" height="196" rx="14" fill="#04110d" stroke="${C.green}" stroke-opacity=".6"/><rect x="34" y="8" width="308" height="180" rx="12" fill="#000" stroke="${C.dark}"/>`
    + [22, 44, 60, 76].map((y, i) => `<circle cx="17" cy="${y}" r="5" fill="${i ? C.dark : C.green}"/>`).join('') + `<rect x="13" y="150" width="8" height="28" rx="4" fill="${C.deep}"/>`
    + `<path d="M110 8q10 0 10 10v42q0 12 12 12h112q12 0 12-12V18q0-10 10-10z" fill="#04110d" stroke="${C.green}" stroke-opacity=".4"/>` + text(188, 50, '05:43', { size: 26, weight: 700, anchor: 'middle' })
    + Array.from({ length: 16 }, (_, i) => `<rect class="eq" x="${70 + i * 15}" y="110" width="8" height="54" rx="4" fill="${i % 4 === 3 ? C.cyan : C.green}" style="animation-delay:-${(i * .37 % 1.6).toFixed(2)}s"/>`).join('') + '</g>';
  save('project-norbanner.svg', card(1000, 280, 'Norbanner: un shell de escritorio estilo Caelestia para Windows, hecho en Rust',
    text(50, 48, `<tspan fill="${C.green}">~/proyectos</tspan> $ open norbanner`, { size: 13, fill: C.gray }) + text(50, 108, 'Norbanner', { size: 48, weight: 700 })
    + text(50, 144, 'Shell de escritorio estilo Caelestia para Windows.', { size: 15 })
    + text(50, 170, 'Barra, paneles, lanzador y widgets con los', { size: 13, fill: C.gray }) + text(50, 189, 'colores de tu fondo de pantalla.', { size: 13, fill: C.gray })
    + chips(50, 212, ['Rust', 'Direct3D', 'Direct2D', 'Material You']) + desk + line(1000, 272),
    { defs: fade, css: '.eq{transform-box:fill-box;transform-origin:bottom;animation:eq 1.6s ease-in-out infinite alternate}@keyframes eq{from{transform:scaleY(.15)}to{transform:scaleY(1)}}' }));
}

function chips(x, y, list) {
  return list.map(s => { const w = s.length * 7.3 + 18, out = `<rect x="${x}" y="${y}" width="${w}" height="24" rx="5" fill="#04110d" stroke="${C.dark}"/>${text(x + w / 2, y + 16, esc(s), { size: 12, fill: C.green, anchor: 'middle' })}`; x += w + 8; return out; }).join('');
}

function project(n, file, name, desc, tech, open) {
  save(`project-${file}.svg`, card(495, 180, `${name}: ${desc.join(' ')}`,
    text(25, 32, `[ PROJECT_0${n} ]`, { size: 11, fill: C.green }) + text(470, 32, open ? 'ver código →' : 'código privado', { size: 11, fill: open ? C.green : C.gray, anchor: 'end' })
    + text(25, 66, esc(name), { size: 22, weight: 700 }) + desc.map((d, i) => text(25, 92 + i * 19, esc(d), { size: 12.5, fill: C.gray })).join('') + chips(25, 136, tech)));
}

// ── Stack ────────────────────────────────────────────────────────────────────
const STACK = [
  ['frontend', [['TypeScript', 'Typescript'], ['React', 'React'], ['Next.js', 'Nextdotjs'], ['Vite', 'Vite'], ['Tailwind', 'Tailwindcss'], ['Framer', 'Framer'], ['React Flow'], ['Zustand']]],
  ['backend', [['Node.js', 'Nodedotjs'], ['Express', 'Express'], ['Python', 'Python'], ['FastAPI', 'Fastapi'], ['Socket.io', 'Socketdotio'], ['JWT', 'Jsonwebtokens'], ['.NET', 'Dotnet'], ['Rust', 'Rust']]],
  ['datos', [['PostgreSQL', 'Postgresql'], ['MySQL', 'Mysql'], ['SQLite', 'Sqlite'], ['Prisma', 'Prisma'], ['Qdrant'], ['Recharts']]],
  ['ia', [['OpenAI', 'Openai'], ['Whisper', 'Openai'], ['Groq'], ['RAG'], ['MCP'], ['Functions']]],
  ['integra', [['Google', 'Google'], ['WhatsApp', 'Whatsapp'], ['Chatwoot', 'Chatwoot'], ['Puppeteer', 'Puppeteer'], ['Playwright']]],
  ['devops', [['Docker', 'Docker'], ['Nginx', 'Nginx'], ['Linux', 'Linux'], ['Git', 'Git'], ['EasyPanel']]],
];
function stack() {
  const body = STACK.map(([group, items], r) => {
    const y = 28 + r * 92;
    return text(40, y + 42, `<tspan fill="${C.green}">./</tspan>${group}`, { size: 15, weight: 700 }) + items.map(([label, key], i) => {
      const x = 170 + i * 99, mark = key ? `<path transform="translate(${x + 30} ${y + 12}) scale(1.15)" d="${icons[`si${key}`].path}" fill="${C.green}"/>` : text(x + 44, y + 34, esc(label.replace(/[a-z ]/g, '') || label[0]).slice(0, 3), { size: 20, weight: 700, fill: C.green, anchor: 'middle' });
      return `<rect x="${x}" y="${y}" width="88" height="76" rx="10" fill="#04110d" stroke="${C.dark}"/><rect class="hl" x="${x}" y="${y}" width="88" height="76" rx="10" fill="none" stroke="${C.green}" style="animation-delay:${((r * 3 + i) * .35).toFixed(2)}s"/>${mark}${text(x + 44, y + 62, esc(label), { size: 11, anchor: 'middle' })}`;
    }).join('');
  }).join('');
  save('stack.svg', card(1000, 588, `Stack: ${STACK.flatMap(([, i]) => i.map(t => t[0])).join(', ')}`, body, { css: '.hl{opacity:0;animation:hl 8s linear infinite}@keyframes hl{0%,12%,100%{opacity:0}5%{opacity:.9}}' }));
}

// ── Botones y pie ────────────────────────────────────────────────────────────
function button(file, label, icon) {
  const w = label.length * 9.2 + 58;
  save(`btn-${file}.svg`, card(Math.round(w), 36, label, `<path transform="translate(14 10) scale(.68)" d="${icon}" fill="${C.green}"/>${text(42, 23, esc(label), { size: 13, weight: 700, style: 'letter-spacing:1.2px' })}`, { radius: 6, scan: false }));
}

function footer() {
  const wave = (o, y) => `<path fill="${C.green}" fill-opacity="${o}" d="M-500 ${y}q125 -34 250 0t250 0t250 0t250 0t250 0t250 0t250 0V90H-500z"/>`;
  save('footer.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 90" width="1000" height="90" role="presentation"><style>.w{animation:w 12s linear infinite}.v{animation-duration:19s;animation-direction:reverse}@keyframes w{to{transform:translateX(500px)}}@media (prefers-reduced-motion:reduce){.w{animation:none}}</style><g class="w v">${wave(.18, 42)}</g><g class="w">${wave(.4, 60)}</g></svg>\n`);
}

/** Cuadrícula vacía hasta que el workflow genere la serpiente real. */
function snakePlaceholder() {
  let cells = '';
  for (let x = 0; x < 53; x++) for (let y = 0; y < 7; y++) cells += `M${10 + x * 16} ${10 + y * 16}h12v12h-12z`;
  save('snake.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 864 128" width="864" height="128" role="img" aria-label="Contribuciones: pendiente de generar"><path d="${cells}" fill="#0b1512"/><path d="M10 58h60v12h-60z" fill="${C.green}"/></svg>\n`);
}

await header();
typing(); divider(); philosophy(); featured(); stack(); footer();
section(1, 'whoami', 'whoami', 'sobre mí · full-stack + IA');
section(2, 'techstack', 'tech_stack', 'herramientas con las que construyo');
section(3, 'proyectos', 'proyectos', 'cosas que he construido');
section(4, 'activity', 'github_activity', 'commits, lenguajes y rachas');
section(6, 'contribuciones', 'contribuciones', 'el snake se come mis commits');
section(7, 'contacto', 'contacto', 'abierto a colaboraciones remotas');
project(2, 'winraptor', 'WinRaptor', ['Optimizador de Windows que explica lo que hace', 'y lo deshace con un clic.'], ['C#', '.NET 9', 'WPF'], true);
project(3, 'igris', 'Nobody-igris', ['Asistente personal de IA local-first para', 'Windows, multi-proveedor y multicanal.'], ['TypeScript', 'SQLite', 'Playwright'], true);
project(4, 'emails', 'Nobody-Templates-Emails', ['Plantillas de email con IA o editor visual,', 'más campañas y envíos programados.'], ['React 19', 'Express 5', 'Groq', 'MySQL'], true);
project(5, 'analytics', 'Nobody Analytics', ['Auditoría de call centers: transcribe con', 'Whisper y evalúa cada llamada con GPT-4.'], ['React 19', 'Prisma', 'PostgreSQL', 'OpenAI'], false);
project(6, 'workflows', "Nobody-wwebs'workflows", ['Constructor visual de workflows para', 'bots de WhatsApp, con logs en vivo.'], ['React Flow', 'Node.js', 'Socket.io'], false);
project(7, 'niasql', 'Nobody-Nia-SQL.v2', ['De lenguaje natural a SQL con RAG y', 'validación antes de ejecutar.'], ['FastAPI', 'Qdrant', 'Pydantic', 'Groq'], false);
button('email', 'EMAIL', icons.siGmail.path);
button('github', 'GITHUB', icons.siGithub.path);
button('remote', 'OPEN TO REMOTE WORK', 'M13 0 3 14h7l-1 10L20 9h-8z');
if (process.argv.includes('--snake-placeholder')) snakePlaceholder();
