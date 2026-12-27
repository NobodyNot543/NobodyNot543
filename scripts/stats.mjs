// Genera stats.svg, top-langs.svg y streak.svg con datos públicos de GitHub.
// Lo ejecuta .github/workflows/profile.yml. Necesita GITHUB_TOKEN.
import { pathToFileURL } from 'node:url';
import { USER, C, PALETTE, esc, text, prompt, card, save } from './theme.mjs';

const DAY = 86400000;

async function graphql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': 'profile-readme' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`GitHub GraphQL ${res.status}: ${JSON.stringify(json.errors ?? json)}`);
  return json.data.user;
}

async function load() {
  const u = await graphql(`query($login:String!){user(login:$login){createdAt followers{totalCount} pullRequests{totalCount} issues{totalCount}
    repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){totalCount nodes{stargazerCount languages(first:20){edges{size node{name}}}}}}}`, { login: USER });
  const languages = {};
  let stars = 0;
  for (const repo of u.repositories.nodes) {
    stars += repo.stargazerCount;
    for (const { size, node } of repo.languages.edges) languages[node.name] = (languages[node.name] ?? 0) + size;
  }
  // contributionsCollection admite como máximo un año por consulta.
  const days = new Map();
  let commits = 0;
  const now = Date.now();
  for (let from = Date.parse(u.createdAt); from < now; from += 365 * DAY) {
    const to = Math.min(from + 365 * DAY - 1000, now);
    const { contributionsCollection: c } = await graphql(`query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){
      totalCommitContributions contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`,
      { login: USER, from: new Date(from).toISOString(), to: new Date(to).toISOString() });
    commits += c.totalCommitContributions;
    for (const w of c.contributionCalendar.weeks) for (const d of w.contributionDays) days.set(d.date, Math.max(days.get(d.date) ?? 0, d.contributionCount));
  }
  return {
    stats: { stars, commits, pull_requests: u.pullRequests.totalCount, issues: u.issues.totalCount, repos: u.repositories.totalCount, followers: u.followers.totalCount },
    languages, streak: streaks([...days].sort(([a], [b]) => a.localeCompare(b)).map(([, n]) => n)),
  };
}

/** Rachas a partir de contribuciones diarias ordenadas; el día de hoy aún en cero no rompe la racha. */
export function streaks(counts) {
  let run = 0, longest = 0;
  for (const n of counts) { run = n ? run + 1 : 0; longest = Math.max(longest, run); }
  let i = counts.length - 1, current = 0;
  if (i >= 0 && !counts[i]) i--;
  while (i >= 0 && counts[i]) { current++; i--; }
  return { total: counts.reduce((a, b) => a + b, 0), current, longest };
}

function statsCard(stats) {
  const rows = Object.entries(stats).map(([k, v], i) => {
    const y = 86 + i * 24;
    return `<rect x="25" y="${y - 9}" width="9" height="9" rx="2" fill="${PALETTE[i]}"/>${text(44, y, k, { size: 13, fill: C.gray })}`
      + `<path d="M${54 + k.length * 8} ${y - 4}H238" stroke="${C.dark}" stroke-dasharray="3 3"/>${text(285, y, v, { size: 13, weight: 700, anchor: 'end' })}`;
  }).join('');
  const ring = `<circle cx="390" cy="136" r="62" fill="none" stroke="${C.dark}" stroke-width="6"/><circle cx="390" cy="136" r="62" fill="none" stroke="${C.green}" stroke-width="6" stroke-linecap="round" stroke-dasharray="110 280" class="spin"/>`;
  return card(495, 230, `Estadísticas de GitHub: ${Object.entries(stats).map(e => e.join(' ')).join(', ')}`,
    text(25, 34, prompt('stats'), { size: 17, weight: 700 }) + text(470, 34, `[ ${USER} ]`, { size: 11, fill: C.gray, anchor: 'end' })
    + `<path d="M25 50H470" stroke="${C.dark}"/>${rows}<circle cx="390" cy="136" r="80" fill="url(#glow)"/>${ring}`
    + text(390, 142, stats.commits, { size: 28, weight: 700, anchor: 'middle' }) + text(390, 162, 'commits', { size: 12, fill: C.green, anchor: 'middle' }),
    { css: '.spin{transform-origin:390px 136px;animation:spin 9s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}' });
}

function langsCard(languages) {
  const all = Object.values(languages).reduce((a, b) => a + b, 0) || 1;
  const top = Object.entries(languages).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const sum = top.reduce((a, [, n]) => a + n, 0) || 1;
  let x = 25, bar = '', rows = '';
  top.forEach(([name, bytes], i) => {
    const w = bytes / sum * 445, pct = bytes / all * 100, y = 90 + i * 24;
    bar += `<rect x="${x.toFixed(1)}" y="50" width="${w.toFixed(1)}" height="8" fill="${PALETTE[i]}"/>`;
    x += w;
    rows += `<rect x="25" y="${y - 9}" width="9" height="9" rx="2" fill="${PALETTE[i]}"/>${text(44, y, esc(name), { size: 13 })}`
      + `<rect x="200" y="${y - 7}" width="200" height="4" rx="2" fill="${C.dark}"/><rect x="200" y="${y - 7}" width="${Math.max(2, pct * 2).toFixed(1)}" height="4" rx="2" fill="${PALETTE[i]}"/>`
      + text(470, y, `${pct.toFixed(1)}%`, { size: 12, fill: C.green, anchor: 'end' });
  });
  return card(495, 230, `Lenguajes más usados: ${top.map(t => t[0]).join(', ')}`,
    text(25, 34, prompt('top_languages'), { size: 17, weight: 700 }) + text(470, 34, `[ ${Object.keys(languages).length} langs ]`, { size: 11, fill: C.gray, anchor: 'end' })
    + `<g clip-path="url(#bar)">${bar}</g>${rows}`, { defs: '<clipPath id="bar"><rect x="25" y="50" width="445" height="8" rx="4"/></clipPath>' });
}

function streakCard({ total, current, longest }) {
  const col = (x, n, label, main) => (main ? `<circle cx="${x}" cy="76" r="62" fill="url(#glow)"/><circle cx="${x}" cy="76" r="44" fill="none" stroke="${C.green}" stroke-width="4"/>` : '')
    + text(x, 86, n, { size: 28, weight: 700, anchor: 'middle', fill: main ? C.green : C.white }) + text(x, 144, label, { size: 12, anchor: 'middle', fill: main ? C.green : C.gray });
  return card(600, 170, `Contribuciones ${total}, racha actual ${current} días, racha más larga ${longest} días`,
    col(100, total, 'contribuciones') + col(300, current, 'racha_actual', true) + col(500, longest, 'racha_máxima') + `<path d="M200 36V134M400 36V134" stroke="${C.dark}"/>`);
}

export function render({ stats, languages, streak }) {
  save('stats.svg', statsCard(stats));
  save('top-langs.svg', langsCard(languages));
  save('streak.svg', streakCard(streak));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) render(await load());
