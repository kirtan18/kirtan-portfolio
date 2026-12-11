// Generated cover illustrations for project cards.
// Each cover is an inline SVG (400×225) drawn in the site palette. A real screenshot in
// assets/img/projects/<key>.jpg replaces it automatically (see main.js image slots).

const C = { cyan: '#3cf0ff', violet: '#8b5cff', pink: '#ff4fd8', lime: '#b6ff5c', amber: '#ffb84d', text: '#e8ecf8', dim: '#5b6380', line: 'rgba(140,160,255,.18)' };
let uid = 0;

// Shared frame: background glow, dotted grid, and an id prefix so gradients never collide.
function frame(inner, glowA = C.violet, glowB = C.cyan) {
  const id = `c${uid++}`;
  const svg = `
  <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="${id}ga" cx="20%" cy="10%" r="70%"><stop offset="0" stop-color="${glowA}" stop-opacity=".45"/><stop offset="1" stop-color="${glowA}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}gb" cx="95%" cy="100%" r="65%"><stop offset="0" stop-color="${glowB}" stop-opacity=".35"/><stop offset="1" stop-color="${glowB}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cyan}"/><stop offset=".55" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.pink}"/></linearGradient>
      <pattern id="${id}dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(140,160,255,.16)"/></pattern>
      <filter id="${id}blur"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <rect class="bg" width="400" height="225" fill="#080a13"/>
    <rect class="bg" width="400" height="225" fill="url(#${id}dots)"/>
    <rect class="bg" width="400" height="225" fill="url(#${id}ga)"/>
    <rect class="bg" width="400" height="225" fill="url(#${id}gb)"/>
    ${inner(id)}
  </svg>`;
  return svg;
}
const mono = (x, y, t, fill = C.dim, size = 9, anchor = 'start', extra = '') => `<text x="${x}" y="${y}" fill="${fill}" font-family="JetBrains Mono, monospace" font-size="${size}" text-anchor="${anchor}" ${extra}>${t}</text>`;
const panel = (x, y, w, h, r = 10, fill = 'rgba(16,19,31,.92)') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${C.line}"/>`;

const COVERS = {
  // CCT: knowledge graph of regulations around a central AI core, plus a chat answer card
  cct: () => frame((id) => {
    const nodes = [[70, 60], [120, 170], [40, 130], [175, 45], [210, 185], [95, 105], [250, 70], [160, 120]];
    const core = [190, 112];
    const links = nodes.map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${core[0]}" y2="${core[1]}" stroke="url(#${id}g)" stroke-opacity=".45" stroke-width="1"/>`).join('');
    const dots = nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 3.5 : 5}" fill="${[C.cyan, C.violet, C.pink][i % 3]}"><animate attributeName="opacity" values="1;.35;1" dur="${2 + (i % 4) * .6}s" repeatCount="indefinite"/></circle>`).join('');
    return `${links}${dots}
      <circle cx="${core[0]}" cy="${core[1]}" r="26" fill="url(#${id}g)" opacity=".35" filter="url(#${id}blur)"/>
      <circle cx="${core[0]}" cy="${core[1]}" r="16" fill="#0b0d18" stroke="url(#${id}g)" stroke-width="2"/>
      ${mono(core[0], core[1] + 4, 'AI', C.text, 11, 'middle', 'font-weight="700"')}
      ${panel(255, 100, 128, 98)}
      ${mono(266, 118, '› fire rating, Auckland?', C.text, 7.5)}
      <rect x="266" y="128" width="104" height="5" rx="2.5" fill="rgba(232,236,248,.25)"/>
      <rect x="266" y="138" width="88" height="5" rx="2.5" fill="rgba(232,236,248,.18)"/>
      <rect x="266" y="150" width="40" height="11" rx="5.5" fill="rgba(60,240,255,.14)"/>${mono(286, 158, 'EXC #11', C.cyan, 6.5, 'middle')}
      <rect x="310" y="150" width="40" height="11" rx="5.5" fill="rgba(139,92,255,.18)"/>${mono(330, 158, 'SUM #7', '#b59bff', 6.5, 'middle')}
      ${mono(266, 184, '$0.0012 · SSE', C.lime, 7)}
      ${mono(16, 212, 'RAG · MCP · 14 SEARCH COLLECTIONS', C.dim, 8)}`;
  }),

  // Technical memo: document with AI review checklist
  'tech-memo': () => frame((id) => {
    const checks = ['Accuracy', 'Grammar', 'Formatting', 'Standards', 'OCR'];
    const rows = checks.map((c, i) => `
      <circle cx="252" cy="${62 + i * 26}" r="8" fill="rgba(182,255,92,.14)" stroke="${C.lime}" stroke-width="1"/>
      <path d="M248 ${62 + i * 26} l3 3 l5 -6" stroke="${C.lime}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      ${mono(268, 65 + i * 26, c, C.text, 9)}`).join('');
    return `
      <g transform="rotate(-6 130 112)">
        ${panel(70, 30, 120, 160, 8, 'rgba(232,236,248,.06)')}
      </g>
      ${panel(85, 28, 120, 165, 8, '#10131f')}
      <rect x="99" y="44" width="60" height="7" rx="3" fill="url(#${id}g)"/>
      ${[62, 74, 86, 98, 110, 128, 140, 152].map((y, i) => `<rect x="99" y="${y}" width="${[90, 80, 86, 60, 88, 84, 70, 50][i]}" height="4" rx="2" fill="rgba(232,236,248,${i === 5 ? .35 : .16})"/>`).join('')}
      <rect x="99" y="166" width="46" height="14" rx="7" fill="rgba(60,240,255,.14)"/>${mono(122, 176, 'ADR-0019', C.cyan, 7, 'middle')}
      <path d="M212 110 h22" stroke="url(#${id}g)" stroke-width="2" stroke-dasharray="3 3"><animate attributeName="stroke-dashoffset" values="12;0" dur="1s" repeatCount="indefinite"/></path>
      ${rows}
      <path d="M352 40 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4z" fill="${C.pink}"><animateTransform attributeName="transform" type="rotate" from="0 352 53" to="360 352 53" dur="8s" repeatCount="indefinite"/></path>
      ${mono(16, 212, 'AI-REVIEW GATED PUBLISHING', C.dim, 8)}`;
  }, C.pink, C.lime),

  // RAG evaluation lab: retrieval metrics bar chart
  'rag-lab': () => frame((id) => {
    const bars = [['R@5', .79], ['R@10', .90], ['MRR', .76], ['Faith', .86], ['Num', .81]];
    const g = bars.map(([l, v], i) => {
      const h = v * 130, x = 70 + i * 58;
      return `<rect x="${x}" y="${178 - h}" width="34" height="${h}" rx="5" fill="url(#${id}g)" opacity="${i < 3 ? 1 : .55}">
        <animate attributeName="height" from="0" to="${h}" dur="1.2s" fill="freeze"/><animate attributeName="y" from="178" to="${178 - h}" dur="1.2s" fill="freeze"/></rect>
        ${mono(x + 17, 170 - h, v.toFixed(2), C.text, 9, 'middle')}${mono(x + 17, 192, l, C.dim, 8, 'middle')}`;
    }).join('');
    return `<line x1="58" y1="178" x2="360" y2="178" stroke="${C.line}"/>
      ${[0.25, .5, .75, 1].map((t) => `<line x1="58" y1="${178 - t * 130}" x2="360" y2="${178 - t * 130}" stroke="rgba(140,160,255,.07)"/>`).join('')}
      ${g}
      ${mono(16, 24, 'eval · 71 gold questions · LLM judge', C.cyan, 8)}
      ${mono(16, 212, 'pgvector · bge-m3 · hybrid RRF', C.dim, 8)}`;
  }, C.cyan, C.violet),

  // Document QA: PDFs → chunks/vectors → cited answer
  'doc-qa': () => frame((id) => {
    const pdfs = [0, 1, 2].map((i) => `${panel(30 + i * 8, 50 + i * 10, 62, 82, 6, i === 2 ? '#141829' : 'rgba(20,24,41,.8)')}`).join('');
    let vec = '';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) {
      const on = (r * 7 + c * 3) % 5 === 0;
      vec += `<rect x="${150 + c * 13}" y="${58 + r * 13}" width="9" height="9" rx="2" fill="${on ? C.violet : 'rgba(140,160,255,.14)'}">${on ? `<animate attributeName="opacity" values="1;.3;1" dur="${1.5 + (c % 3) * .5}s" repeatCount="indefinite"/>` : ''}</rect>`;
    }
    return `${pdfs}${mono(77, 160, 'PDF', C.pink, 10, 'middle', 'font-weight="700"')}
      ${[0, 1, 2, 3].map((i) => `<rect x="52" y="${92 + i * 9}" width="${36 - i * 4}" height="3" rx="1.5" fill="rgba(232,236,248,.25)"/>`).join('')}
      <path d="M112 100 C 130 100, 132 100, 146 100" stroke="url(#${id}g)" stroke-width="2" fill="none"/>
      ${vec}
      <path d="M258 100 C 272 100, 274 100, 286 100" stroke="url(#${id}g)" stroke-width="2" fill="none"/>
      ${panel(290, 62, 96, 78)}
      <rect x="300" y="76" width="74" height="5" rx="2.5" fill="rgba(232,236,248,.28)"/>
      <rect x="300" y="88" width="60" height="5" rx="2.5" fill="rgba(232,236,248,.18)"/>
      <rect x="300" y="104" width="22" height="12" rx="6" fill="rgba(60,240,255,.15)"/>${mono(311, 113, '[1]', C.cyan, 7, 'middle')}
      <rect x="326" y="104" width="22" height="12" rx="6" fill="rgba(60,240,255,.15)"/>${mono(337, 113, '[3]', C.cyan, 7, 'middle')}
      ${mono(300, 132, 'verified ✓', C.lime, 7)}
      ${mono(16, 212, 'INGEST → EMBED → RETRIEVE → CITE', C.dim, 8)}`;
  }, C.violet, C.pink),

  // MR skill: terminal with Claude Code
  'mr-skill': () => frame(() => {
    const lines = [
      [C.pink, '❯ claude', ' /mr-description'],
      [C.dim, '  ⎿ gitlab mcp ·', ' fetch MR !1284'],
      [C.dim, '  ⎿ read diff ·', ' 14 files'],
      [C.lime, '  ✓ ', 'DB changes: equation.unit → varchar'],
      [C.lime, '  ✓ ', 'Release order: deps → reindex'],
      [C.lime, '  ✓ ', 'Swagger links: 6 endpoints'],
      [C.cyan, '  ● ', 'description ready'],
    ];
    return `${panel(40, 26, 320, 170, 12, '#0c0e18')}
      <circle cx="58" cy="42" r="4" fill="#ff5f57"/><circle cx="72" cy="42" r="4" fill="#febc2e"/><circle cx="86" cy="42" r="4" fill="#28c840"/>
      ${mono(200, 45, 'claude code', C.dim, 8, 'middle')}
      <line x1="40" y1="56" x2="360" y2="56" stroke="${C.line}"/>
      ${lines.map(([c, a, b], i) => `<text x="56" y="${76 + i * 17}" font-family="JetBrains Mono, monospace" font-size="9.5"><tspan fill="${c}">${a}</tspan><tspan fill="${C.text}">${b}</tspan></text>`).join('')}
      <rect x="160" y="175" width="7" height="11" fill="${C.cyan}"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect>`;
  }, C.pink, C.violet),

  // Equation engine: formula + response curve
  equation: () => frame((id) => {
    let pts = '';
    for (let x = 0; x <= 150; x += 5) pts += `${220 + x},${170 - (Math.log(1 + x / 12) * 38)} `;
    return `
      <text x="30" y="80" fill="${C.text}" font-family="Space Grotesk, sans-serif" font-size="26" font-weight="600">C<tspan font-size="14" dy="6">s</tspan><tspan dy="-6"> = </tspan></text>
      <text x="96" y="68" fill="url(#${id}g)" font-family="Space Grotesk, sans-serif" font-size="20" font-weight="600">S<tspan font-size="11" dy="5">DS</tspan></text>
      <line x1="92" y1="76" x2="160" y2="76" stroke="${C.text}" stroke-width="1.5"/>
      <text x="96" y="98" fill="${C.text}" font-family="Space Grotesk, sans-serif" font-size="18">R / I<tspan font-size="10" dy="5">e</tspan></text>
      ${[['DC', C.cyan], ['GIS', C.lime], ['OUT', C.pink]].map(([t, c], i) => `<rect x="${30 + i * 52}" y="122" width="44" height="18" rx="9" fill="none" stroke="${c}" stroke-opacity=".6"/>${mono(52 + i * 52, 134, t, c, 8, 'middle')}`).join('')}
      ${mono(30, 162, 'kN → lbf · m → ft', C.dim, 8)}
      <line x1="220" y1="170" x2="375" y2="170" stroke="${C.line}"/><line x1="220" y1="40" x2="220" y2="170" stroke="${C.line}"/>
      <polyline points="${pts}" fill="none" stroke="url(#${id}g)" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="300" cy="${170 - Math.log(1 + 80 / 12) * 38}" r="5" fill="${C.pink}"><animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite"/></circle>
      ${mono(16, 212, 'mathjs · seismic & wind hazard inputs', C.dim, 8)}`;
  }, C.amber, C.violet),

  // Real-time chat
  chat: () => frame((id) => `
      ${panel(40, 34, 180, 42, 14)}<rect x="54" y="48" width="120" height="5" rx="2.5" fill="rgba(232,236,248,.3)"/><rect x="54" y="59" width="80" height="5" rx="2.5" fill="rgba(232,236,248,.18)"/>
      <rect x="180" y="88" width="180" height="42" rx="14" fill="url(#${id}g)" opacity=".85"/><rect x="194" y="102" width="120" height="5" rx="2.5" fill="rgba(5,6,10,.5)"/><rect x="194" y="113" width="90" height="5" rx="2.5" fill="rgba(5,6,10,.35)"/>
      ${panel(40, 142, 120, 44, 14)}
      <rect x="52" y="152" width="48" height="24" rx="5" fill="rgba(182,255,92,.15)" stroke="${C.lime}" stroke-opacity=".5"/>${mono(76, 167, '📍 map', C.lime, 7, 'middle')}
      ${[0, 1, 2].map((i) => `<circle cx="${120 + i * 10}" cy="164" r="3" fill="${C.dim}"><animate attributeName="cy" values="164;159;164" dur="1.2s" begin="${i * .15}s" repeatCount="indefinite"/></circle>`).join('')}
      <circle cx="350" cy="44" r="10" fill="${C.pink}"/>${mono(350, 48, '3', '#05060a', 9, 'middle', 'font-weight="700"')}
      ${mono(16, 212, 'SOCKET.IO · RABBITMQ · S3 / CLOUDFRONT', C.dim, 8)}`, C.cyan, C.pink),

  // RBAC: shield + roles
  rbac: () => frame((id) => {
    const roles = ['CCT_ADMIN', 'GIS_MANAGER', 'COMPLIANCE', 'PRODUCT_DEV', 'SRE_MANAGER'];
    return `
      <path d="M110 34 L160 52 V104 C160 140 138 162 110 176 C82 162 60 140 60 104 V52 Z" fill="rgba(139,92,255,.12)" stroke="url(#${id}g)" stroke-width="2.5"/>
      <circle cx="110" cy="96" r="13" fill="none" stroke="${C.cyan}" stroke-width="2.5"/>
      <rect x="107" y="106" width="6" height="26" rx="2" fill="${C.cyan}"/><rect x="113" y="118" width="8" height="4" fill="${C.cyan}"/><rect x="113" y="126" width="6" height="4" fill="${C.cyan}"/>
      ${roles.map((r, i) => `<rect x="200" y="${40 + i * 28}" width="${150 - (i % 2) * 18}" height="20" rx="10" fill="rgba(16,19,31,.9)" stroke="${[C.cyan, C.lime, C.violet, C.pink, C.amber][i]}" stroke-opacity=".55"/>
        <circle cx="213" cy="${50 + i * 28}" r="3.5" fill="${[C.cyan, C.lime, C.violet, C.pink, C.amber][i]}"/>${mono(224, 53 + i * 28, r, C.text, 8)}`).join('')}
      ${mono(16, 212, '4,000+ USERS · ROLE + PERMISSION MODEL', C.dim, 8)}`;
  }, C.violet, C.cyan),

  // Seismic: contour map + 4 grid corners
  seismic: () => frame((id) => {
    const contours = [70, 54, 40, 27, 15].map((r, i) => `<ellipse cx="150" cy="112" rx="${r * 1.9}" ry="${r * 1.2}" fill="none" stroke="${[C.violet, C.violet, C.pink, C.amber, C.amber][i]}" stroke-opacity="${.25 + i * .12}" transform="rotate(${-12 + i * 5} 150 112)"/>`).join('');
    return `${contours}
      ${[[230, 70], [290, 70], [230, 130], [290, 130]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${C.cyan}"/>`).join('')}
      <rect x="230" y="70" width="60" height="60" fill="none" stroke="${C.cyan}" stroke-dasharray="3 3" stroke-opacity=".6"/>
      <circle cx="262" cy="96" r="5" fill="${C.pink}"><animate attributeName="r" values="4;8;4" dur="1.8s" repeatCount="indefinite"/></circle>
      ${mono(300, 70, '0.84g', C.text, 8)}${mono(300, 134, '0.79g', C.text, 8)}
      ${panel(310, 160, 76, 30, 8)}${mono(348, 179, '≈ 300 B read', C.lime, 7.5, 'middle')}
      ${mono(16, 212, 'ASCE 7-22 · 490 MB RASTER · FLOAT32', C.dim, 8)}`;
  }, C.amber, C.pink),

  // Migration: GCP → AWS, Cockroach → Postgres
  migration: () => frame((id) => {
    const cloud = (x, y, label, c) => `<path d="M${x} ${y} a18 18 0 0 1 30 -14 a22 22 0 0 1 40 6 a15 15 0 0 1 0 30 h-62 a14 14 0 0 1 -8 -22z" fill="rgba(16,19,31,.9)" stroke="${c}" stroke-width="1.5"/>${mono(x + 30, y + 14, label, c, 10, 'middle', 'font-weight="700"')}`;
    const db = (x, y, label, c) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="8" fill="rgba(16,19,31,.95)" stroke="${c}"/><path d="M${x - 26} ${y} v30 a26 8 0 0 0 52 0 v-30" fill="rgba(16,19,31,.9)" stroke="${c}"/>${mono(x, y + 25, label, c, 7, 'middle')}`;
    return `${cloud(52, 62, 'GCP', C.dim)}${cloud(262, 62, 'AWS', C.amber)}
      <path d="M150 62 H250" stroke="url(#${id}g)" stroke-width="2.5" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" values="22;0" dur="1s" repeatCount="indefinite"/></path>
      <path d="M244 56 l8 6 l-8 6" stroke="${C.pink}" stroke-width="2" fill="none"/>
      ${mono(200, 52, 'zero downtime', C.lime, 8, 'middle')}
      ${db(90, 140, 'Cockroach', C.dim)}${db(300, 140, 'Postgres', C.cyan)}
      <path d="M130 152 H258" stroke="url(#${id}g)" stroke-width="2.5" stroke-dasharray="6 5"><animate attributeName="stroke-dashoffset" values="22;0" dur="1s" repeatCount="indefinite"/></path>
      ${mono(194, 145, '−30% cost', C.amber, 8, 'middle')}
      ${mono(16, 212, 'S3 · POSTGIS · 622-LINE MIGRATION', C.dim, 8)}`;
  }, C.amber, C.cyan),

  // Activity log timeline
  activity: () => frame((id) => {
    const ev = [['equation.updated', C.cyan], ['memo.attached', C.pink], ['variable.created', C.lime], ['testplan.finalised', C.violet], ['comment.added', C.amber]];
    return `<line x1="70" y1="30" x2="70" y2="195" stroke="url(#${id}g)" stroke-width="2"/>
      ${ev.map(([t, c], i) => `<circle cx="70" cy="${42 + i * 34}" r="6" fill="#080a13" stroke="${c}" stroke-width="2"/>
        ${panel(88, 30 + i * 34, 200, 24, 7)}${mono(98, 46 + i * 34, t, C.text, 8.5)}${mono(278, 46 + i * 34, `${10 + i}:0${i}`, C.dim, 7.5, 'end')}`).join('')}
      ${mono(310, 120, 'AUDIT', C.dim, 9, 'start', 'transform="rotate(90 310 120)"')}`;
  }, C.lime, C.violet),

  // Typesense WSL shim: chip
  'typesense-shim': () => frame((id) => {
    let pins = '';
    for (let i = 0; i < 7; i++) {
      pins += `<rect x="${140 + i * 18}" y="40" width="6" height="16" fill="${C.dim}"/><rect x="${140 + i * 18}" y="170" width="6" height="16" fill="${C.dim}"/>`;
      if (i < 5) pins += `<rect x="112" y="${72 + i * 18}" width="16" height="6" fill="${C.dim}"/><rect x="272" y="${72 + i * 18}" width="16" height="6" fill="${C.dim}"/>`;
    }
    return `${pins}
      <rect x="128" y="56" width="144" height="114" rx="10" fill="#10131f" stroke="url(#${id}g)" stroke-width="2"/>
      ${mono(200, 100, 'LD_PRELOAD', C.cyan, 11, 'middle', 'font-weight="700"')}
      ${mono(200, 118, '/proc/self/…', C.text, 9, 'middle')}
      ${mono(200, 136, 'typesense 27.1 ✓', C.lime, 8.5, 'middle')}
      ${mono(16, 212, 'C · DOCKER MULTI-STAGE · WSL', C.dim, 8)}`;
  }, C.cyan, C.lime),

  // CRONT: wireframe globe with trade routes
  cront: () => frame((id) => {
    const cx = 200, cy = 108, r = 72;
    const meridians = [20, 45, 70].map((rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${r}" fill="none" stroke="rgba(60,240,255,.25)"/>`).join('');
    const parallels = [-40, 0, 40].map((dy) => `<ellipse cx="${cx}" cy="${cy + dy}" rx="${Math.sqrt(r * r - dy * dy)}" ry="${10}" fill="none" stroke="rgba(60,240,255,.2)"/>`).join('');
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(60,240,255,.05)" stroke="rgba(60,240,255,.45)"/>${meridians}${parallels}
      <path d="M215 120 Q 260 40 320 70" stroke="${C.amber}" stroke-width="2" fill="none" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" values="16;0" dur="1.2s" repeatCount="indefinite"/></path>
      <path d="M215 120 Q 140 60 80 90" stroke="${C.pink}" stroke-width="2" fill="none" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" values="16;0" dur="1.2s" repeatCount="indefinite"/></path>
      <circle cx="215" cy="120" r="5" fill="${C.amber}"/><circle cx="320" cy="70" r="4" fill="${C.text}"/><circle cx="80" cy="90" r="4" fill="${C.text}"/>
      ${mono(222, 136, 'Gujarat', C.amber, 8)}
      ${mono(16, 212, 'THREE.JS GLOBE · LIVE ON VERCEL', C.dim, 8)}`;
  }, C.amber, C.cyan),

  // Platform services: module grid
  platform: () => frame((id) => {
    const mods = [['buildsvc', 60, 40], ['blogsvc', 170, 40], ['promosvc', 280, 40], ['verdaccio', 60, 130], ['trend', 170, 130], ['home-auto', 280, 130]];
    return `<line x1="110" y1="74" x2="110" y2="130" stroke="${C.line}"/><line x1="220" y1="74" x2="220" y2="130" stroke="${C.line}"/><line x1="330" y1="74" x2="330" y2="130" stroke="${C.line}"/>
      <line x1="60" y1="102" x2="380" y2="102" stroke="url(#${id}g)" stroke-opacity=".6"/>
      ${mods.map(([n, x, y], i) => `${panel(x, y, 100, 34, 8)}<circle cx="${x + 14}" cy="${y + 17}" r="4" fill="${[C.cyan, C.violet, C.pink, C.lime, C.amber, C.cyan][i]}"/>${mono(x + 24, y + 21, n, C.text, 8.5)}`).join('')}
      ${mono(16, 212, 'EXPRESS · STRAPI · REDIS · S3', C.dim, 8)}`;
  }, C.cyan, C.violet),
};

export function paintCovers() {
  document.querySelectorAll('.proj .art').forEach((el) => {
    const key = (el.dataset.label || '').split('/').pop().replace(/\.\w+$/, '');
    if (!COVERS[key]) return;
    el.innerHTML = COVERS[key]();
    el.classList.add('painted');
    // the featured card's cover is taller than 16:9 — fit it whole instead of cropping
    if (el.closest('.proj.featured')) el.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid meet');
  });
}
