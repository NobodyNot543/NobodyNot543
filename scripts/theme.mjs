// Estilo compartido por todas las tarjetas SVG del perfil.
import { mkdirSync, writeFileSync } from 'node:fs';

export const USER = 'NobodyNot543';
export const C = { green: '#00e5a0', cyan: '#00d4ff', pink: '#ff2b6a', white: '#e8e8e8', gray: '#8b949e', dark: '#0f2a22', deep: '#00a372' };
export const PALETTE = [C.green, C.cyan, C.pink, C.white, C.deep, C.gray];
const FONT = 'ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",Menlo,monospace';

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function text(x, y, content, { size = 14, fill = C.white, weight = 400, anchor = 'start', cls = '', style = '' } = {}) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>${content}</text>`;
}

/** Título "> nombre_" con prompt verde y cursor parpadeante. */
export const prompt = name => `<tspan fill="${C.green}">&gt;</tspan> ${esc(name)}<tspan class="cur">_</tspan>`;

/** Átomo decorativo con electrones en órbita. */
export function atom(x, y, r = 34) {
  const orbit = `M${-r} 0a${r} ${r * .38} 0 1 0 ${2 * r} 0a${r} ${r * .38} 0 1 0 ${-2 * r} 0`;
  const rings = [0, 60, 120].map((deg, i) => `<g transform="rotate(${deg})"><path d="${orbit}" fill="none" stroke="${C.green}" stroke-opacity=".5" stroke-dasharray=".1 4" stroke-linecap="round" stroke-width="1.3"/><circle r="2.6" fill="${i === 1 ? '#fff' : C.green}"><animateMotion dur="${3.2 + i * 1.1}s" repeatCount="indefinite" path="${orbit}"/></circle></g>`).join('');
  return `<g transform="translate(${x} ${y})"><circle r="${r * 1.3}" fill="url(#glow)"/>${rings}<circle r="3.4" fill="${C.green}"/></g>`;
}

/** Marco negro con trama de puntos, línea de escaneo y borde. */
export function card(w, h, label, body, { css = '', defs = '', radius = 12, scan = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
<defs><clipPath id="frame"><rect width="${w}" height="${h}" rx="${radius}"/></clipPath>
<pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="${C.green}" fill-opacity=".14"/></pattern>
<radialGradient id="glow"><stop offset="0" stop-color="${C.green}" stop-opacity=".25"/><stop offset="1" stop-color="${C.green}" stop-opacity="0"/></radialGradient>
<linearGradient id="scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.green}" stop-opacity="0"/><stop offset="1" stop-color="${C.green}" stop-opacity=".13"/></linearGradient>${defs}</defs>
<style>text{font-family:${FONT};white-space:pre}.cur{animation:blink 1s steps(1) infinite}@keyframes blink{50%{fill-opacity:0}}.scan{animation:scan 6s linear infinite}@keyframes scan{from{transform:translateY(-40px)}to{transform:translateY(${h}px)}}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}.scan{display:none}}</style>
<g clip-path="url(#frame)"><rect width="${w}" height="${h}" fill="#000"/><rect width="${w}" height="${h}" fill="url(#dots)"/>${scan ? `<rect class="scan" width="${w}" height="40" fill="url(#scan)"/>` : ''}
${body}</g><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${radius}" fill="none" stroke="${C.dark}"/></svg>
`;
}

export function save(name, svg) {
  const dir = new URL('../.github/assets/', import.meta.url);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL(name, dir), svg);
}
