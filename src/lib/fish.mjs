// Generator ilustrasi SVG ikan cupang (dibuat sendiri, tanpa gambar berhak cipta).
// Semua bentuk dihitung secara prosedural dari parameter.

const CX = 258, CY = 120; // pangkal ekor

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f1 = n => Math.round(n * 10) / 10;
const pts = arr => arr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' L ');

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// ---------- Ekor ----------
const TAILS = {
  wild:       { spread: 110, R: 52, r: t => 0.82 + 0.18 * Math.cos(t * Math.PI / 2) },
  plakat:     { spread: 120, R: 56, r: t => 0.8 + 0.2 * Math.cos(t * Math.PI / 2) },
  hmpk:       { spread: 178, R: 60, r: () => 1 },
  ctpk:       { spread: 160, R: 62, edge: 'crown', rays: 9 },
  dtpk:       { spread: 176, R: 60, r: t => 0.5 + 0.5 * Math.pow(Math.abs(Math.sin(t * Math.PI)), 0.55), split: true },
  halfmoon:   { spread: 180, R: 88, r: () => 1 },
  ohm:        { spread: 205, R: 90, r: () => 1, edge: 'ruffle', amp: 2 },
  superdelta: { spread: 150, R: 88, r: t => 0.94 + 0.06 * Math.cos(t * Math.PI / 2) },
  delta:      { spread: 112, R: 88, r: t => 0.92 + 0.1 * Math.abs(t) },
  round:      { spread: 150, R: 80, r: t => 0.72 + 0.28 * Math.cos(t * Math.PI / 2) },
  crowntail:  { spread: 175, R: 94, edge: 'crown', rays: 13 },
  doubletail: { spread: 182, R: 86, r: t => 0.5 + 0.5 * Math.pow(Math.abs(Math.sin(t * Math.PI)), 0.55), split: true },
  rosetail:   { spread: 210, R: 92, r: () => 1, edge: 'ruffle', amp: 5 },
  spade:      { spread: 120, R: 98, r: t => 0.45 + 0.55 * Math.pow(1 - Math.abs(t), 1.6) },
  comb:       { spread: 135, R: 90, edge: 'comb', rays: 13 },
  halfsun:    { spread: 180, R: 90, edge: 'comb', rays: 15 },
  veiltail:   { veil: true, R: 100 },
};

function tailPath(type, rays) {
  const T = TAILS[type] || TAILS.plakat;
  const out = [];
  if (T.veil) {
    // ekor menjuntai: sudut dari -45° sampai 118°
    const N = 48;
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = (-45 + 163 * u) * Math.PI / 180;
      const r = T.R * (0.5 + 0.75 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.62 + 0.05)), 1.5)) * (1 - 0.55 * Math.pow(u, 5));
      out.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
    }
    return { d: `M 262,113 L ${pts(out)} L 262,127 Z`, R: T.R };
  }
  const half = T.spread / 2;
  if (T.edge === 'crown' || T.edge === 'comb') {
    const n = T.rays, depth = T.edge === 'crown' ? 0.68 : 0.9;
    for (let i = 0; i <= n * 2; i++) {
      const t = -1 + i / n, a = t * half * Math.PI / 180;
      const r = T.R * (i % 2 === 0 ? 1 : depth) * (0.9 + 0.1 * Math.cos(t * Math.PI / 2));
      out.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
      if (i % 2 === 0) rays.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
    }
  } else {
    const N = 64;
    for (let i = 0; i <= N; i++) {
      const t = -1 + 2 * i / N, a = t * half * Math.PI / 180;
      let r = T.R * T.r(t);
      if (T.edge === 'ruffle') r += T.amp * Math.sin(i * 1.7);
      out.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
      if (i % 8 === 0) rays.push([CX + r * 0.96 * Math.cos(a), CY + r * 0.96 * Math.sin(a)]);
    }
  }
  return { d: `M 262,113 L ${pts(out)} L 262,127 Z`, R: T.R };
}

// ---------- Sirip punggung & anal ----------
function finAlong(A, B, H, nrm, shapeFn, edge, rays, sweep = 0) {
  const out = [], N = edge === 'crown' ? 18 : 30;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    let h = H * shapeFn(t);
    if (edge === 'crown' && i % 2 === 1) h *= 0.7;
    const x = A[0] + (B[0] - A[0]) * t + nrm[0] * h + sweep * shapeFn(t) * t;
    const y = A[1] + (B[1] - A[1]) * t + nrm[1] * h;
    out.push([x, y]);
    if (i % (edge === 'crown' ? 2 : 5) === 0 && i > 0 && i < N) rays.push([[A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], [x, y]]);
  }
  return `M ${f1(A[0])},${f1(A[1])} L ${pts(out)} L ${f1(B[0])},${f1(B[1])} Z`;
}

function dorsalPath(kind, rays) {
  const shapeLong = t => Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.7) * (0.7 + 0.5 * t);
  const shapeShort = t => Math.pow(Math.sin(Math.PI * t), 0.9);
  switch (kind) {
    case 'long': return finAlong([172, 92], [246, 101], 62, [0, -1], shapeLong, null, rays, 18);
    case 'crown': return finAlong([172, 92], [246, 101], 66, [0, -1], shapeLong, 'crown', rays, 18);
    case 'crownshort': return finAlong([180, 92], [240, 99], 32, [0, -1], shapeShort, 'crown', rays, 8);
    case 'wide': return finAlong([140, 93], [248, 102], 60, [0, -1], t => Math.pow(Math.sin(Math.PI * t), 0.6), null, rays, 14);
    case 'wideshort': return finAlong([145, 93], [246, 101], 30, [0, -1], t => Math.pow(Math.sin(Math.PI * t), 0.6), null, rays, 6);
    default: return finAlong([182, 92], [240, 99], 26, [0, -1], shapeShort, null, rays, 8);
  }
}

function analPath(kind, rays) {
  const deep = t => (t < 0.12 ? Math.pow(t / 0.12, 0.8) : 1) * (0.55 + 0.55 * t);
  const shortS = t => (t < 0.15 ? t / 0.15 : 1) * (0.85 + 0.15 * t);
  switch (kind) {
    case 'long': return finAlong([146, 147], [257, 128], 74, [0, 1], deep, null, rays, 34);
    case 'crown': return finAlong([146, 147], [257, 128], 78, [0, 1], deep, 'crown', rays, 34);
    case 'crownshort': return finAlong([150, 147], [257, 128], 32, [0, 1], shortS, 'crown', rays, 10);
    default: return finAlong([150, 147], [257, 128], 26, [0, 1], shortS, null, rays, 10);
  }
}

const BODY = 'M 82,119 C 86,100 118,89 170,90 C 214,91 244,101 262,110 L 262,130 C 244,139 214,149 170,150 C 118,151 86,140 82,121 Z';

/**
 * Buat SVG ikan.
 * @param {object} o parameter: tail, dorsal, anal, pect, body, fin, pattern, c2, c3, sheen, mask,
 *   finOpacity, edge, stars, scale, shape ('normal'|'slender'|'robust'), accents [] (ikan liar)
 * @param {string} uid id unik (untuk defs)
 * @param {string} title teks alternatif
 */
export function fishSVG(o, uid, title = '') {
  const id = 'f' + (hash(uid) % 1e8).toString(36);
  const R = rng(hash(uid + 'seed'));
  const body = o.body || '#c8102e', fin = o.fin || body;
  const tailRays = [], finRays = [];
  const tail = tailPath(o.tail || 'plakat', tailRays);
  const dorsal = dorsalPath(o.dorsal || 'short', finRays);
  const anal = analPath(o.anal || 'short', finRays);
  const longVentral = ['long', 'crown'].includes(o.anal);
  const ventral = longVentral ? 'M 124,146 C 120,165 112,185 106,200 C 116,186 126,168 134,148 Z' : 'M 124,146 C 121,158 116,170 112,178 C 120,170 128,160 134,148 Z';
  const pect = o.pect === 'dumbo'
    ? 'M 132,120 C 158,114 186,140 182,178 C 172,198 140,192 128,170 C 120,152 122,130 132,120 Z'
    : 'M 130,120 C 140,118 150,126 150,136 C 144,140 134,136 130,120 Z';
  const finOp = o.finOpacity ?? 0.92;
  const pattern = o.pattern || 'solid';
  const c2 = o.c2 || '#f7f3ee', c3 = o.c3;

  const defs = [];
  // Gradien sirip: gelap di pangkal, terang di tepi; atau pita (butterfly)
  const finFill = (name, cx, cy, r) => {
    if (pattern === 'butterfly') {
      const stops = c3
        ? `<stop offset="0" stop-color="${fin}"/><stop offset=".5" stop-color="${fin}"/><stop offset=".53" stop-color="${c2}"/><stop offset=".72" stop-color="${c2}"/><stop offset=".75" stop-color="${c3}"/><stop offset="1" stop-color="${c3}"/>`
        : `<stop offset="0" stop-color="${fin}"/><stop offset=".58" stop-color="${fin}"/><stop offset=".62" stop-color="${c2}"/><stop offset="1" stop-color="${c2}"/>`;
      defs.push(`<radialGradient id="${id}${name}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${stops}</radialGradient>`);
    } else {
      const edge = o.edge ? `<stop offset=".18" stop-color="${o.edge}"/><stop offset=".3" stop-color="${fin}"/>` : '';
      defs.push(`<radialGradient id="${id}${name}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${shade(fin, -0.25)}"/>${edge}<stop offset=".55" stop-color="${fin}"/><stop offset="1" stop-color="${shade(fin, 0.18)}"/></radialGradient>`);
    }
    return `url(#${id}${name})`;
  };
  const tailFill = finFill('t', CX, CY, tail.R * 1.02);
  const dorsFill = finFill('d', 205, 112, 105);
  const analFill = finFill('a', 205, 128, 105);
  defs.push(`<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(body, -0.18)}"/><stop offset=".55" stop-color="${body}"/><stop offset="1" stop-color="${shade(body, 0.12)}"/></linearGradient>`);
  defs.push(`<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".45" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity=".0"/></linearGradient>`);
  defs.push(`<clipPath id="${id}cb"><path d="${BODY}"/></clipPath>`);
  defs.push(`<clipPath id="${id}ca"><path d="${BODY}"/><path d="${tail.d}"/><path d="${dorsal}"/><path d="${anal}"/></clipPath>`);
  defs.push(`<clipPath id="${id}cf"><path d="${tail.d}"/><path d="${dorsal}"/><path d="${anal}"/></clipPath>`);

  const rayLines = (o.rays !== false)
    ? tailRays.map(([x, y]) => `<line x1="262" y1="120" x2="${f1(x)}" y2="${f1(y)}"/>`).join('') + finRays.map(([[a, b], [x, y]]) => `<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(x)}" y2="${f1(y)}"/>`).join('')
    : '';

  // Pola tambahan
  const overlay = [];
  if (['marble', 'koi', 'multicolor'].includes(pattern)) {
    const n = pattern === 'marble' ? 16 : 11, cols = [c2, c3 || c2];
    for (let i = 0; i < n; i++) {
      const x = 90 + R() * 280, y = 30 + R() * 190, rx = 10 + R() * (pattern === 'koi' ? 30 : 22), ry = 6 + R() * 18;
      overlay.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(${Math.round(R() * 180)} ${f1(x)} ${f1(y)})" fill="${cols[i % 2]}" opacity="${pattern === 'marble' ? 0.85 : 0.95}"/>`);
    }
  }
  if (o.stars) for (let i = 0; i < 40; i++) overlay.push(`<circle cx="${f1(90 + R() * 170)}" cy="${f1(95 + R() * 50)}" r="${f1(0.8 + R() * 1.6)}" fill="#cfe8ff" opacity=".95"/>`);
  if (pattern === 'dalmatian') for (let i = 0; i < 70; i++) overlay.push(`<circle cx="${f1(150 + R() * 210)}" cy="${f1(25 + R() * 200)}" r="${f1(1.2 + R() * 2.4)}" fill="${c2}"/>`);
  const finOverlay = [];
  if (pattern === 'grizzle') for (let i = 0; i < 260; i++) finOverlay.push(`<circle cx="${f1(140 + R() * 230)}" cy="${f1(20 + R() * 210)}" r="${f1(0.6 + R() * 1.3)}" fill="${c2}" opacity=".8"/>`);

  let bodyExtra = '';
  if (pattern === 'dragon' || pattern === 'samurai') {
    const stroke = pattern === 'dragon' ? shade(body, -0.1) : '#0c0b0f';
    defs.push(`<pattern id="${id}p" width="11" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)"><rect width="11" height="9" fill="${c2}"/><path d="M0,9 A5.5,5.5 0 0 1 11,9 M-5.5,4.5 A5.5,5.5 0 0 1 5.5,4.5 M5.5,4.5 A5.5,5.5 0 0 1 16.5,4.5" fill="none" stroke="${stroke}" stroke-width="${pattern === 'dragon' ? 1 : 1.8}"/></pattern>`);
    bodyExtra += `<path d="${BODY}" fill="url(#${id}p)" opacity="${pattern === 'dragon' ? 0.9 : 0.75}" clip-path="url(#${id}cb)" transform="translate(0,0)"/>`;
    bodyExtra += `<rect x="70" y="80" width="62" height="80" fill="${body}" opacity=".55" clip-path="url(#${id}cb)"/>`;
  }
  if (pattern === 'piebald') bodyExtra += `<rect x="70" y="80" width="58" height="80" fill="${c2}" clip-path="url(#${id}cb)"/>`;

  // Aksen ikan liar
  const acc = [];
  for (const a of o.accents || []) {
    if (a === 'spot') acc.push(`<ellipse cx="178" cy="118" rx="12" ry="8" fill="#38e0b0" opacity=".85"/>`);
    if (a === 'scales') for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) acc.push(`<circle cx="${140 + i * 18 + (j % 2) * 9}" cy="${104 + j * 10}" r="2.2" fill="#5fd6e8" opacity=".85"/>`);
    if (a === 'stripes') acc.push(`<path d="M 95,112 L 258,116 M 100,126 L 258,124" stroke="${shade(body, -0.55)}" stroke-width="5" opacity=".75" fill="none"/>`);
    if (a === 'bands') for (let i = 0; i < 6; i++) acc.push(`<rect x="${135 + i * 21}" y="85" width="8" height="70" fill="${shade(body, -0.6)}" opacity=".6"/>`);
    if (a === 'opbars') acc.push(`<path d="M 120,104 Q 126,112 122,124 M 130,102 Q 137,114 132,130" stroke="#f2b233" stroke-width="3.5" fill="none"/>`);
    if (a === 'ocellus') acc.push(`<circle cx="212" cy="80" r="7" fill="#111" stroke="#f4f1ea" stroke-width="2.5"/>`);
    if (a === 'throat') acc.push(`<path d="M 92,128 Q 104,146 124,140" stroke="${shade(body, -0.6)}" stroke-width="4" fill="none"/>`);
    if (a === 'cheek') acc.push(`<path d="M 104,120 Q 114,128 126,124" stroke="#5fd6e8" stroke-width="3" fill="none"/>`);
  }

  const headShade = o.mask ? '' : `<ellipse cx="96" cy="120" rx="34" ry="30" fill="#000" opacity=".22" clip-path="url(#${id}cb)"/>`;
  const sheen = o.sheen ? `<path d="${BODY}" fill="url(#${id}s)"/>` : '';
  const edgeWhite = (o.accents || []).includes('whiteedge') ? `<g fill="none" stroke="#f4f1ea" stroke-width="3"><path d="${tail.d}"/><path d="${anal}"/><path d="${dorsal}"/></g>` : '';

  const scale = o.scale || 1;
  const sy = o.shape === 'slender' ? 0.84 : o.shape === 'robust' ? 1.1 : 1;
  const tf = `translate(200 120) scale(${scale} ${scale}) translate(-200 -120)`;
  const bodyTf = sy !== 1 ? ` transform="translate(0 ${f1(120 * (1 - sy))}) scale(1 ${sy})"` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" role="img" aria-label="${title.replace(/"/g, '')}" class="fish">
<title>${title}</title><defs>${defs.join('')}</defs>
<g transform="${tf}"><g${bodyTf}>
<g opacity="${finOp}">
<path d="${tail.d}" fill="${tailFill}"/>
<path d="${dorsal}" fill="${dorsFill}"/>
<path d="${anal}" fill="${analFill}"/>
<path d="${ventral}" fill="${shade(fin, -0.05)}"/>
</g>
<g clip-path="url(#${id}cf)">${finOverlay.join('')}</g>
<g stroke="${shade(fin, -0.35)}" stroke-width=".6" opacity=".45">${rayLines}</g>
${edgeWhite}
<path d="${BODY}" fill="url(#${id}b)"/>
${bodyExtra}
${headShade}${sheen}
<g clip-path="url(#${id}ca)">${overlay.join('')}</g>
${acc.join('')}
<path d="M 124,100 Q 134,120 124,141" stroke="${shade(body, -0.4)}" stroke-width="1.4" fill="none" opacity=".6"/>
<path d="${pect}" fill="${o.pect === 'dumbo' ? shade(fin, 0.55) : shade(fin, 0.35)}" opacity="${o.pect === 'dumbo' ? 0.92 : 0.45}"/>
<circle cx="102" cy="112" r="6.5" fill="#f5f2e8"/><circle cx="101" cy="112" r="4" fill="#111"/><circle cx="99.5" cy="110.5" r="1.2" fill="#fff"/>
<path d="M 83,121 Q 88,124 93,122" stroke="${shade(body, -0.5)}" stroke-width="1.2" fill="none"/>
</g></g></svg>`;
}

// ---------- Ikan liar berdasarkan kelompok ----------
const WILD = {
  splendens: { body: '#3b4a3f', fin: '#a3252b', accents: ['scales'], tail: 'wild' },
  coccina: { body: '#6e1420', fin: '#7d1826', accents: ['spot'], shape: 'slender', tail: 'wild' },
  bellica: { body: '#5a5a3c', fin: '#6b6544', accents: ['scales'], shape: 'slender', tail: 'spade' },
  pugnax: { body: '#7a6a4a', fin: '#8a7650', accents: ['scales', 'cheek'], tail: 'spade' },
  picta: { body: '#8a6d4b', fin: '#9b7b55', accents: ['stripes'], tail: 'round' },
  akarensis: { body: '#6f6250', fin: '#7c6b55', accents: ['cheek'], shape: 'slender', tail: 'spade' },
  albimarginata: { body: '#d0552a', fin: '#2a1410', accents: ['whiteedge'], tail: 'round' },
  anabatoides: { body: '#5e5d58', fin: '#6a6861', accents: [], shape: 'robust', tail: 'spade' },
  dimidiata: { body: '#6d5440', fin: '#7d6049', accents: ['stripes'], tail: 'round' },
  edithae: { body: '#7a5843', fin: '#874f3c', accents: ['cheek', 'scales'], tail: 'spade' },
  foerschi: { body: '#3a2a2c', fin: '#47302f', accents: ['opbars'], tail: 'round' },
  unimaculata: { body: '#8a7556', fin: '#957f5f', accents: ['cheek'], shape: 'robust', tail: 'spade' },
  waseri: { body: '#59604c', fin: '#646b55', accents: ['throat', 'scales'], shape: 'robust', tail: 'spade' },
};
const WILD_OVERRIDE = {
  persephone: { body: '#16141a', fin: '#1d1a20', accents: [] },
  rubra: { body: '#b8322b', fin: '#a62b25', accents: ['stripes'] },
  dennisyongi: { body: '#b8402b', fin: '#9e3325', accents: ['stripes'] },
  macrostoma: { body: '#c4632f', fin: '#b8572a', accents: ['ocellus'] },
  smaragdina: { body: '#1f5b4b', fin: '#2a6a5a', accents: ['scales'] },
  imbellis: { body: '#1d3b5a', fin: '#24456b', accents: ['scales'], edge: '#c8102e' },
  mahachaiensis: { body: '#2b4a52', fin: '#2e5560', accents: ['scales'], mask: true },
  splendens: { body: '#3a4b3c', fin: '#8f2a2c', accents: ['scales'] },
  channoides: { body: '#d0552a', fin: '#2a1410', accents: ['whiteedge'] },
  hipposideros: { accents: ['throat', 'scales'] },
  pi: { accents: ['throat', 'scales'] },
  mulyadii: { body: '#b3262d', fin: '#b3262d', accents: [], edge: '#4aa8e8' },
  iaspis: { body: '#241a1c', fin: '#a11c24', accents: [] },
  coccina: { body: '#6e1420', fin: '#7d1826', accents: ['spot'] },
  brownorum: { body: '#8a1a26', fin: '#8a1a26', accents: ['spot'] },
  albimarginata: { body: '#d0552a', fin: '#2a1410', accents: ['whiteedge'] },
};

export function wildParams(sp) {
  const base = { ...(WILD[sp.g] || WILD.pugnax) };
  const ov = WILD_OVERRIDE[sp.n] || {};
  return { dorsal: 'short', anal: 'short', rays: true, ...base, ...ov, accents: ov.accents ?? base.accents };
}
