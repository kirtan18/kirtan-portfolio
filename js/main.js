// Kirtan Prajapati — portfolio interactions.
// 1) Three.js "knowledge graph" particle field that morphs between shapes as you scroll.
// 2) UI: boot loader, typing role, reveal-on-scroll, nav, counters, tilt cards.
// 3) AI demos: RAG pipeline walkthrough + simulated SSE chat (scripted, clearly labelled).
import * as THREE from 'three';
import { paintCovers } from './covers.js?v=4';

// project covers: generated illustrations + a category label on each card
paintCovers();
const CAT_LABEL = { ai: '✦ AI / LLM', backend: 'Backend', data: 'Data & Search', infra: 'Infra & Tooling', web: 'Web' };
document.querySelectorAll('.proj').forEach((p) => {
  const first = (p.dataset.cat || '').split(' ')[0];
  p.querySelector('.shot')?.insertAdjacentHTML('beforeend', `<span class="cat ${first}">${CAT_LABEL[first] || ''}</span>`);
});

/* ==========================================================================
   1. THREE.JS SCENE
   ========================================================================== */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x05060a, 0.045);
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 14);

const COUNT = window.innerWidth < 760 ? 1600 : 3200;

// --- target shapes (one Float32Array per section mood) ---
function sphere(n, r) {
  const a = new Float32Array(n * 3);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const t = g * i;
    const jitter = r * (0.92 + Math.random() * 0.16);
    a.set([Math.cos(t) * rad * jitter, y * jitter, Math.sin(t) * rad * jitter], i * 3);
  }
  return a;
}
function torusKnot(n, R = 3.4, r = 1.15, p = 2, q = 3) {
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 * 1;
    const u = t * p, v = t * q;
    const cx = (R + Math.cos(v)) * Math.cos(u);
    const cy = (R + Math.cos(v)) * Math.sin(u);
    const cz = -Math.sin(v);
    const ang = Math.random() * Math.PI * 2, rr = r * Math.sqrt(Math.random()) * 0.6;
    a.set([cx * 1.05 + Math.cos(ang) * rr, cy * 1.05 + Math.sin(ang) * rr, cz * 1.6 + (Math.random() - .5) * rr], i * 3);
  }
  return a;
}
function galaxy(n) {
  const a = new Float32Array(n * 3);
  const arms = 4;
  for (let i = 0; i < n; i++) {
    const rad = Math.pow(Math.random(), 0.7) * 9;
    const arm = (i % arms) / arms * Math.PI * 2;
    const spin = rad * 0.55;
    const rnd = () => Math.pow(Math.random(), 3) * (Math.random() < .5 ? 1 : -1) * 0.9;
    a.set([Math.cos(arm + spin) * rad + rnd(), rnd() * 0.8, Math.sin(arm + spin) * rad + rnd()], i * 3);
  }
  return a;
}
function wave(n) {
  const a = new Float32Array(n * 3);
  const side = Math.ceil(Math.sqrt(n));
  for (let i = 0; i < n; i++) {
    const x = (i % side) / side - .5, z = Math.floor(i / side) / side - .5;
    a.set([x * 22, 0, z * 22], i * 3);
  }
  return a;
}
function helix(n) {
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const strand = i % 2 ? Math.PI : 0;
    const ang = t * Math.PI * 12 + strand;
    const jitter = () => (Math.random() - .5) * .35;
    a.set([Math.cos(ang) * 2.6 + jitter(), (t - .5) * 16 + jitter(), Math.sin(ang) * 2.6 + jitter()], i * 3);
  }
  return a;
}

const shapes = {
  hero: sphere(COUNT, 4.2),
  ai: torusKnot(COUNT),
  experience: helix(COUNT),
  projects: galaxy(COUNT),
  skills: wave(COUNT),
};

const geo = new THREE.BufferGeometry();
const positions = new Float32Array(shapes.hero);
const colors = new Float32Array(COUNT * 3);
const sizes = new Float32Array(COUNT);
const palette = [new THREE.Color('#3cf0ff'), new THREE.Color('#8b5cff'), new THREE.Color('#ff4fd8'), new THREE.Color('#e8ecf8')];
for (let i = 0; i < COUNT; i++) {
  const c = palette[Math.random() < .45 ? 0 : Math.random() < .7 ? 1 : Math.random() < .5 ? 2 : 3];
  colors.set([c.r, c.g, c.b], i * 3);
  sizes[i] = Math.random() * 1.6 + .5;
}
geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const mat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uPixel: { value: renderer.getPixelRatio() } },
  vertexShader: `
    attribute float size; attribute vec3 color; varying vec3 vColor; varying float vFade;
    uniform float uTime; uniform float uPixel;
    void main() {
      vColor = color;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      float tw = 0.75 + 0.25 * sin(uTime * 2.0 + position.x * 3.0 + position.y * 2.0);
      gl_PointSize = size * tw * uPixel * (34.0 / -mv.z);
      vFade = smoothstep(32.0, 6.0, -mv.z);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    varying vec3 vColor; varying float vFade;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(vColor, a * vFade);
    }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
});
const points = new THREE.Points(geo, mat);
scene.add(points);

// neural links: a few hundred line segments between near neighbours of the sphere
const LINKS = 420;
const lineGeo = new THREE.BufferGeometry();
const linePos = new Float32Array(LINKS * 6);
const linkPairs = [];
for (let i = 0; i < LINKS; i++) {
  const a = Math.floor(Math.random() * COUNT);
  let best = -1, bestD = Infinity;
  for (let k = 0; k < 40; k++) {
    const b = Math.floor(Math.random() * COUNT);
    if (b === a) continue;
    const dx = shapes.hero[a * 3] - shapes.hero[b * 3], dy = shapes.hero[a * 3 + 1] - shapes.hero[b * 3 + 1], dz = shapes.hero[a * 3 + 2] - shapes.hero[b * 3 + 2];
    const d = dx * dx + dy * dy + dz * dz;
    if (d < bestD) { bestD = d; best = b; }
  }
  linkPairs.push([a, best]);
}
lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
const lineMat = new THREE.LineBasicMaterial({ color: 0x6f7cff, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false });
const lines = new THREE.LineSegments(lineGeo, lineMat);
scene.add(lines);

// orbit rings
const rings = new THREE.Group();
[5.6, 6.6, 7.8].forEach((r, i) => {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(r, 0.008, 8, 220),
    new THREE.MeshBasicMaterial({ color: i === 1 ? 0xff4fd8 : 0x3cf0ff, transparent: true, opacity: .22 }),
  );
  ring.rotation.x = Math.PI / 2 + (i - 1) * .45;
  ring.rotation.y = i * .6;
  rings.add(ring);
});
scene.add(rings);

// state
let target = shapes.hero;
let morph = 1; // 0..1 progress toward target
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
let scrollY = 0;

function setShape(name) {
  if (!shapes[name] || shapes[name] === target) return;
  target = shapes[name];
  morph = 0;
  rings.visible = name === 'hero';
  lines.visible = name === 'hero' || name === 'ai';
}

window.addEventListener('mousemove', (e) => {
  mouse.tx = (e.clientX / window.innerWidth - .5) * 2;
  mouse.ty = (e.clientY / window.innerHeight - .5) * 2;
  const glow = document.querySelector('.cursor-glow');
  if (glow) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }
});
window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick() {
  const t = clock.getElapsedTime();
  mat.uniforms.uTime.value = t;
  mouse.x += (mouse.tx - mouse.x) * .05;
  mouse.y += (mouse.ty - mouse.y) * .05;

  // morph positions toward target
  const pos = geo.attributes.position.array;
  const speed = morph < 1 ? .045 : .02;
  morph = Math.min(1, morph + .006);
  const isWave = target === shapes.skills;
  for (let i = 0; i < COUNT * 3; i += 3) {
    let tx = target[i], ty = target[i + 1], tz = target[i + 2];
    if (isWave) ty = Math.sin(tx * .45 + t) * .9 + Math.cos(tz * .4 + t * .8) * .9 - 3;
    pos[i] += (tx - pos[i]) * speed;
    pos[i + 1] += (ty - pos[i + 1]) * speed;
    pos[i + 2] += (tz - pos[i + 2]) * speed;
  }
  geo.attributes.position.needsUpdate = true;

  if (lines.visible) {
    for (let k = 0; k < linkPairs.length; k++) {
      const [a, b] = linkPairs[k];
      linePos.set([pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]], k * 6);
    }
    lineGeo.attributes.position.needsUpdate = true;
  }

  const spin = reduce ? 0 : t * .06;
  points.rotation.y = spin + mouse.x * .5;
  points.rotation.x = mouse.y * .3 + (target === shapes.projects ? .55 : 0);
  lines.rotation.copy(points.rotation);
  rings.rotation.z = t * .05;
  rings.rotation.x = mouse.y * .2;

  // hero sits right of centre on wide screens; drifts with scroll
  const offsetX = window.innerWidth > 860 && target === shapes.hero ? 3.2 : 0;
  points.position.x += (offsetX - points.position.x) * .04;
  lines.position.x = points.position.x;
  rings.position.x = points.position.x;
  camera.position.y = -scrollY * .0012;
  camera.lookAt(0, camera.position.y, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();

// switch shapes based on which section is in view
const shapeFor = { home: 'hero', about: 'hero', ai: 'ai', experience: 'experience', projects: 'projects', skills: 'skills', education: 'skills', contact: 'hero' };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const id = e.target.id;
    setShape(shapeFor[id] || 'hero');
    document.querySelectorAll('.nav ul a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  });
}, { threshold: 0.25 });
document.querySelectorAll('main > section[id]').forEach((s) => sectionObserver.observe(s));

/* ==========================================================================
   2. UI
   ========================================================================== */
// boot loader
const bootLines = [
  '<span>$</span> boot kirtan.prajapati --profile',
  'loading <span>experience</span> ......... <b class="ok">ok</b>',
  'loading <span>rag.pipeline</span> ....... <b class="ok">ok</b>',
  'connecting <span>mcp://cct</span> ......... <b class="ok">ok</b>',
  'rendering <span>neural.field</span> ...... <b class="ok">ok</b>',
];
const boot = document.querySelector('.boot');
bootLines.forEach((l, i) => {
  const p = document.createElement('p');
  p.innerHTML = l;
  p.style.animationDelay = `${i * 0.18}s`;
  boot.appendChild(p);
});
// hide the boot screen once its lines have played; don't wait for every font/CDN file
setTimeout(() => document.getElementById('loader').classList.add('done'), 1300);

// typing role
const roles = ['AI / LLM Engineer', 'RAG & MCP Builder', 'Full Stack Software Engineer', 'Node.js · TypeScript · React · AWS', 'Distributed Systems Engineer'];
const typedEl = document.querySelector('.typed');
let ri = 0, ci = 0, deleting = false;
function typeLoop() {
  const word = roles[ri];
  typedEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) ci++;
  else if (deleting && ci > 0) ci--;
  else if (!deleting) { deleting = true; return setTimeout(typeLoop, 1600); }
  else { deleting = false; ri = (ri + 1) % roles.length; }
  setTimeout(typeLoop, deleting ? 35 : 70);
}
typeLoop();

// reveal on scroll
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .check, .bars').forEach((el) => revealObs.observe(el));

// counters
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '', prefix = el.dataset.prefix || '';
    const dur = 1600, start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = end % 1 ? (end * eased).toFixed(1) : Math.round(end * eased).toLocaleString();
      el.textContent = prefix + val + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countObs.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach((el) => countObs.observe(el));

// mobile nav
document.querySelector('.menu-btn').addEventListener('click', () => document.querySelector('.nav ul').classList.toggle('open'));
document.querySelectorAll('.nav ul a').forEach((a) => a.addEventListener('click', () => document.querySelector('.nav ul').classList.remove('open')));

// 3D tilt
function tilt(el, strength = 10) {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(900px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg) translateY(-4px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
}
document.querySelectorAll('.ai-card, .portrait').forEach((el) => tilt(el, el.classList.contains('portrait') ? 8 : 12));

// image slots: show the real image once it loads, otherwise keep the placeholder art
// (an image may finish loading before this module runs, so check `complete` as well as listening)
document.querySelectorAll('img[data-slot]').forEach((img) => {
  const show = () => { img.style.display = 'block'; img.parentElement.querySelector('.ph, .art')?.remove(); };
  if (img.complete) { if (img.naturalWidth) show(); else img.remove(); return; }
  img.addEventListener('load', show);
  img.addEventListener('error', () => { img.remove(); });
});

// project filters
document.querySelectorAll('.filters button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach((x) => x.classList.remove('on'));
  b.classList.add('on');
  const f = b.dataset.f;
  document.querySelectorAll('.proj').forEach((p) => p.classList.toggle('hide', f !== 'all' && !p.dataset.cat.includes(f)));
}));

// year
document.getElementById('year').textContent = new Date().getFullYear();

/* ==========================================================================
   3. AI DEMOS
   ========================================================================== */
// --- RAG pipeline walkthrough ---
const STEPS = [
  { n: '00', t: 'Intent Classification', k: 'llm', what: 'A tiny LLM call decides whether the question is about compliance at all. Greetings and off-topic questions short-circuit here — no retrieval, no wasted tokens.', io: 'in : "fire rating for garage doors in Auckland?"\nout: { intent: "compliance" }' },
  { n: '01', t: 'Synonym Expansion', k: 'det', what: 'A trie over the domain synonym index expands the query so keyword search catches the industry\'s many names for the same thing.', io: 'in : "...balcony drain..."\nout: "...balcony drain drainage..."\n     synonymMatches: ["drainage"]' },
  { n: '02', t: 'Geography NER + Query Type', k: 'llm', what: 'Two LLM calls in parallel: one extracts and canonicalises locations ("NZ" → "New Zealand" + aliases), the other classifies the query as code / gis / general to steer ranking.', io: 'locations: [{ name:"California", aliases:["CA"] }]\nqueryType: "code"' },
  { n: '03', t: 'Geography Resolution', k: 'sql', what: 'PostgreSQL resolves the place to boundary IDs, walks the boundary hierarchy with a recursive CTE (state → every county), then maps those to the regulation versions in force there.', io: 'California → 60 boundary IDs\n          → 28 regulation versions' },
  { n: '04', t: 'Parallel Search', k: 'ts', what: 'Typesense BM25 runs in parallel over excerpts (geo pre-filtered by regulation version), 3 summary collections and research requests — each under 50 ms, with a minimum-score quality gate.', io: 'excerpts        top-20  (score ≥ 50)\ngr/overview/attr top-8\nresearch_requests top-8' },
  { n: '05', t: 'Detail Fetch', k: 'sql', what: 'Full records come from PostgreSQL: interpretations, verbatim code text, variables, boundary-scoped computed values (labelled per place) and each excerpt\'s parent product summary.', io: 'MinDrainSlope [Alameda County]: ≥ 0.0208\nProduct: Balcony Drains · Plumbing' },
  { n: '06', t: 'Context Build', k: 'det', what: 'Retrieved evidence is assembled into numbered, geography-labelled context blocks so the model can cite exactly what it used — and knows which values are unscoped.', io: '--- EXCERPT #11 ---\nRegulation: Title 24 2022, CPC Part 5\nGeography: Alameda, Los Angeles…' },
  { n: '07', t: 'LLM Synthesis (SSE)', k: 'llm', what: 'The chosen model (switchable per request across providers through the LLM gateway) streams the answer token-by-token over Server-Sent Events with [Excerpt #N] citations and per-query USD cost.', io: 'event: content  "According to [Excerpt #11]…"\nevent: done     tokenUsage{…, totalCostUSD}' },
  { n: '08', t: 'Research-Request Notice', k: 'det', what: 'If the answer cites nothing, deterministic scoring checks whether matching research is already queued and appends its status and link — built from DB fields, never generated by the model.', io: 'Related research request: "Waffle-slab shuttering"\nstatus: research in progress ↗' },
];
const track = document.querySelector('.pipe-track');
const kindLabel = { llm: 'LLM', sql: 'SQL', ts: 'Typesense', det: 'Deterministic' };
STEPS.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'pipe-step';
  el.innerHTML = `<div class="n">STEP ${s.n}</div><h4>${s.t}</h4><span class="kind ${s.k}">${kindLabel[s.k]}</span>`;
  el.addEventListener('click', () => { stopAuto(); showStep(i); });
  track.appendChild(el);
});
const whatEl = document.getElementById('pipe-what'), ioEl = document.getElementById('pipe-io'), progEl = document.querySelector('.pipe-progress i');
let cur = 0, autoTimer = null;
function showStep(i) {
  cur = i;
  track.querySelectorAll('.pipe-step').forEach((el, k) => { el.classList.toggle('active', k === i); el.classList.toggle('done', k < i); });
  whatEl.textContent = STEPS[i].what;
  ioEl.textContent = STEPS[i].io;
  progEl.style.width = ((i + 1) / STEPS.length) * 100 + '%';
}
function startAuto() { stopAuto(); autoTimer = setInterval(() => showStep((cur + 1) % STEPS.length), 2600); document.getElementById('pipe-play').textContent = '❚❚ pause'; }
function stopAuto() { clearInterval(autoTimer); autoTimer = null; document.getElementById('pipe-play').textContent = '▶ play'; }
document.getElementById('pipe-play').addEventListener('click', () => (autoTimer ? stopAuto() : startAuto()));
document.getElementById('pipe-prev').addEventListener('click', () => { stopAuto(); showStep((cur - 1 + STEPS.length) % STEPS.length); });
document.getElementById('pipe-next').addEventListener('click', () => { stopAuto(); showStep((cur + 1) % STEPS.length); });
showStep(0);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { startAuto(); o.disconnect(); } }, { threshold: .4 }).observe(track);

// --- simulated chat (scripted demo of the SSE protocol) ---
const DEMOS = {
  drain: {
    q: 'What are the requirements for horizontal piping connected to a balcony drain in California?',
    geo: ['California → 60 boundaries'], syn: ['drain → drainage'],
    a: 'Under the California Plumbing Code **[Excerpt #11]**, horizontal drainage piping from a balcony drain must be installed with a **uniform minimum slope** toward the point of disposal. The computed minimum slope for this jurisdiction is **≥ 0.0208 (¼ in/ft)** **[Excerpt #11]**. Requirement language uses "shall", so this is **MANDATORY**. For the product context see the Balcony Drains research **[Summary #7]**.',
    sources: [['#11', 'CA Plumbing Code (Title 24, Part 5) — Alameda, Los Angeles +58'], ['S#7', 'Balcony Drains · Plumbing — Reg. Overview']],
    cost: '$0.0012 · 4.2k in / 380 out',
  },
  voltage: {
    q: 'What is the nominal supply voltage in NZ?',
    geo: ['NZ → New Zealand'], syn: [],
    a: 'In **New Zealand**, the nominal low-voltage supply is **230 V a.c.** (single-phase) and **400 V a.c.** (three-phase) **[Excerpt #17]**. Note the abbreviation "NZ" was canonicalised by the geography step before the boundary lookup, so regional regulation versions were included automatically.',
    sources: [['#17', 'NZ Electricity (Safety) Regulations — New Zealand']],
    cost: '$0.0009 · 3.1k in / 210 out',
  },
  hello: {
    q: 'Hey! How are you?',
    geo: [], syn: [],
    a: 'Hi! I answer **building-code compliance** questions using CCT data — try asking about a product requirement in a specific country or state. *(Intent step classified this as non-compliance, so no retrieval ran and no context tokens were spent.)*',
    sources: [], cost: '$0.0001 · intent only',
  },
};
const body = document.querySelector('.chat-body');
const logEl = document.querySelector('.sse-log .lines');
let busy = false;
function log(ev, cls, text) {
  const d = document.createElement('div');
  d.className = 'ln';
  d.innerHTML = `<span class="ev ${cls}">event: ${ev}</span> ${text}`;
  logEl.appendChild(d);
  logEl.scrollTop = logEl.scrollHeight;
}
const md = (s) => s.replace(/\*\*\[(Excerpt|Summary) #(\d+)\]\*\*/g, '<span class="cite">[$1 #$2]</span>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
async function runDemo(key) {
  if (busy) return; busy = true;
  const d = DEMOS[key];
  logEl.innerHTML = '';
  const u = document.createElement('div'); u.className = 'msg user'; u.textContent = d.q; body.appendChild(u);
  const b = document.createElement('div'); b.className = 'msg bot';
  b.innerHTML = '<div class="typing"><i></i><i></i><i></i></div>';
  body.appendChild(b); body.scrollTop = body.scrollHeight;
  log('POST', '', '/v1/chatbot/query {stream:true}');
  await wait(650);
  log('metadata', 'm', JSON.stringify({ geography: d.geo, synonymMatches: d.syn }));
  const chips = [...d.geo.map((g) => `<span class="chip geo">📍 ${g}</span>`), ...d.syn.map((s) => `<span class="chip syn">≈ ${s}</span>`)].join('');
  await wait(450);
  const tokens = d.a.split(/(\s+)/);
  let acc = '';
  b.innerHTML = (chips ? `<div class="chips">${chips}</div>` : '') + '<div class="ans"></div>';
  const ans = b.querySelector('.ans');
  for (let i = 0; i < tokens.length; i++) {
    acc += tokens[i];
    ans.innerHTML = md(acc);
    if (tokens[i].trim()) log('content', '', JSON.stringify(tokens[i]));
    body.scrollTop = body.scrollHeight;
    await wait(28 + Math.random() * 40);
  }
  log('done', 'd', `cited:${d.sources.length} cost:${d.cost.split(' ')[0]}`);
  const srcs = d.sources.map(([id, t]) => `<div class="source"><b class="${id.startsWith('S') ? 's' : ''}">${id}</b>${t}<span style="margin-left:auto;color:var(--dim)">↗</span></div>`).join('');
  b.insertAdjacentHTML('beforeend', `${srcs ? `<div class="sources">${srcs}</div>` : ''}<div class="chips" style="margin:12px 0 0"><span class="chip cost">💰 ${d.cost}</span></div>`);
  body.scrollTop = body.scrollHeight;
  busy = false;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
document.querySelectorAll('.chat-input button').forEach((btn) => btn.addEventListener('click', () => runDemo(btn.dataset.demo)));
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { runDemo('drain'); o.disconnect(); } }, { threshold: .4 }).observe(document.querySelector('.chat-window'));
