// Pembangun situs statis Ensiklopedia Cupang. Tanpa dependensi: `node src/build.mjs`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sources } from '../content/sources.mjs';
import { groups } from '../content/groups.mjs';
import { species, undescribed, IUCN } from '../content/species.mjs';
import { fins } from '../content/fins.mjs';
import { colors, patterns } from '../content/colors.mjs';
import { genetics, loci } from '../content/genetics.mjs';
import { topics } from '../content/topics.mjs';
import { diseases, foods } from '../content/health.mjs';
import { fishSVG, wildParams } from './lib/fish.mjs';
import { extras } from '../content/extras.mjs';
import { diagrams } from './lib/diagrams.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = path.join(ROOT, 'dist');
const SITE = 'Ensiklopedia Cupang';

// ---------- util ----------
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(s) {
  let t = esc(s);
  t = t.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, p, txt) => `<a href="/${p.replace(/^\//, '')}/">${txt}</a>`);
  t = t.replace(/\{\?(.+?)\?\}/g, '<span class="unsure" title="Klaim belum pasti">$1</span>');
  t = t.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>');
  return t;
}

export function md(src) {
  const lines = String(src).trim().split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (/^#{2,4} /.test(l)) { const n = l.match(/^#+/)[0].length; out.push(`<h${n}>${inline(l.replace(/^#+ /, ''))}</h${n}>`); i++; continue; }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i++; }
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(`<div class="tablewrap"><table><thead><tr>${head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^- /.test(l)) {
      const items = [];
      while (i < lines.length && /^- /.test(lines[i])) { items.push(lines[i].slice(2)); i++; }
      out.push(`<ul>${items.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^\d+\. /.test(l)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) { items.push(lines[i].replace(/^\d+\. /, '')); i++; }
      out.push(`<ol>${items.map(x => `<li>${inline(x)}</li>`).join('')}</ol>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(- |\d+\. |\||#{2,4} )/.test(lines[i])) { para.push(lines[i]); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}

// ---------- normalisasi entri ----------
const CATS = {
  spesies: { label: 'Spesies', plural: 'Spesies Betta', desc: 'Semua spesies genus Betta yang sudah dideskripsikan, lengkap dengan kelompok, sebaran, ukuran, dan status konservasi.' },
  kelompok: { label: 'Kelompok', plural: 'Kelompok spesies', desc: '13 kompleks spesies Betta, dari pembuat sarang busa sampai pengeram mulut.' },
  sirip: { label: 'Tipe sirip', plural: 'Tipe & bentuk sirip', desc: 'Bentuk sirip dan ekor cupang hias: Plakat, Halfmoon, Crowntail, Double Tail, Giant, dan lainnya.' },
  warna: { label: 'Warna', plural: 'Warna', desc: 'Warna solid cupang hias dan dasar biologinya.' },
  pola: { label: 'Pola', plural: 'Pola & varietas', desc: 'Pola warna: butterfly, marble, koi, dragon, mask, dan lainnya.' },
  genetika: { label: 'Genetika', plural: 'Genetika', desc: 'Gen, lokus, genotipe dan fenotipe, tabel persilangan, dan temuan genom terbaru.' },
  topik: { label: 'Topik', plural: 'Biologi, perawatan & breeding', desc: 'Habitat, siklus hidup, perilaku, perawatan, breeding, sejarah, dan konservasi.' },
  penyakit: { label: 'Penyakit', plural: 'Penyakit', desc: 'Gejala, penyebab, penanganan, dan pencegahan penyakit cupang.' },
  pakan: { label: 'Pakan', plural: 'Pakan & nutrisi', desc: 'Jenis pakan untuk burayak sampai dewasa.' },
};

const groupById = Object.fromEntries(groups.map(g => [g.id, g]));
const modeLabel = m => (m === 'bubble' ? 'Pembuat sarang busa' : 'Pengeram mulut');
const iuLabel = code => {
  if (!code) return 'Belum ditemukan';
  const star = code.endsWith('*');
  const c = code.replace('*', '');
  return (IUCN[c] || c) + (star ? ' — usulan penulis, belum resmi' : '');
};
const iuSrc = s => ({ wiki: 'wikiBetta' }[s] || s);
const regionOf = d => {
  const r = [];
  const t = d.toLowerCase();
  if (/kalimantan|sarawak|sabah|brunei|borneo/.test(t)) r.push('Kalimantan/Borneo');
  if (/sumatra|aceh|jambi|riau|bangka|belitung|bintan|singkep|natuna|palembang/.test(t)) r.push('Sumatra & pulau sekitarnya');
  if (/jawa/.test(t)) r.push('Jawa');
  if (/semenanjung|malaysia|johor|selangor|pahang|terengganu|kelantan|singapura/.test(t) && !/^sabah/.test(t)) r.push('Semenanjung Malaysia & Singapura');
  if (/thailand|kamboja|laos|vietnam|myanmar|mekong/.test(t)) r.push('Indochina (Thailand, Kamboja, Laos, Vietnam)');
  return r.length ? r : ['Lainnya'];
};

const entries = [];
const add = e => { entries.push(e); return e; };

for (const sp of [...species, ...undescribed]) {
  const g = groupById[sp.g];
  const name = `Betta ${sp.n}`;
  const slug = slugify(name);
  const params = wildParams(sp);
  const regions = regionOf(sp.d);
  const facts = [
    ['Nama ilmiah', `<em>${esc(name)}</em> ${esc(sp.a)}`],
    sp.cn ? ['Nama umum', esc(sp.cn)] : null,
    ['Kelompok', `<a href="/kelompok/${g.id}/">${esc(g.name)}</a>`],
    ['Reproduksi', modeLabel(g.mode)],
    ['Sebaran', esc(sp.d)],
    ['Panjang standar maks.', sp.sl ? `${(sp.sl / 10).toLocaleString('id-ID')} cm SL` : 'Belum ditemukan di sumber yang diperiksa'],
    sp.tl ? ['Panjang total maks. (FishBase)', `${(sp.tl / 10).toLocaleString('id-ID')} cm TL`] : null,
    ['Status IUCN', `${esc(iuLabel(sp.iu))}${sp.iuY ? `, dinilai ${sp.iuY}` : ''}${sp.iu && sp.iuS ? ` <span class="src-tag">(${esc(sources[iuSrc(sp.iuS)]?.type === 'sekunder' ? 'sumber sekunder' : sp.iuS === 'fishbase' ? 'via FishBase' : 'sumber ilmiah')})</span>` : ''}`],
  ].filter(Boolean);
  const body = [
    `## Ringkasan\n\n*${name}* adalah anggota ${g.name.replace('Kompleks', 'kompleks')} yang tersebar di ${sp.d}. Cara berkembang biak: ${g.repro.charAt(0).toLowerCase() + g.repro.slice(1)}`,
    sp.x ? `## Catatan khusus\n\n${sp.x}` : '',
    `## Habitat\n\n${sp.h || g.habitat}${sp.h ? '' : ' (Gambaran umum kelompok; rincian habitat spesies ini belum ditemukan di sumber yang diperiksa.)'}`,
    `## Ciri kelompok\n\n${g.look}`,
    sp.sl ? `## Ukuran\n\nPanjang standar maksimum yang tercatat sekitar ${(sp.sl / 10).toLocaleString('id-ID')} cm (diukur dari moncong sampai pangkal ekor, tanpa sirip ekor)${sp.tl ? `, dan FishBase mencatat panjang total sampai ${(sp.tl / 10).toLocaleString('id-ID')} cm` : ''}. Sebagai pembanding, panjang standar spesies Betta berkisar dari sekitar 2,5 cm sampai lebih dari 11 cm, dan *B. splendens* sekitar 7 cm. Dengan ukuran ini, *${name}* termasuk ${sp.sl < 40 ? 'Betta kecil' : sp.sl < 70 ? 'Betta berukuran sedang' : 'Betta besar'}.` : '',
    sp.iu && IUCN[sp.iu.replace('*', '')] ? `## Status konservasi\n\n${{ CR: 'Kritis: risiko kepunahan di alam sangat tinggi.', EN: 'Genting: risiko kepunahan di alam sangat tinggi dalam waktu dekat bila ancaman berlanjut.', VU: 'Rentan: menghadapi risiko kepunahan tinggi di alam.', NT: 'Hampir Terancam: mendekati kategori terancam.', LC: 'Risiko Rendah: belum dianggap terancam secara global.', DD: 'Kurang Data: informasi belum cukup untuk menilai risiko kepunahannya. Ini bukan berarti aman.', NE: 'Belum Dievaluasi oleh IUCN.' }[sp.iu.replace('*', '')]}${sp.iuY ? ` Penilaian terakhir yang tercatat: ${sp.iuY}.` : ''} Ancaman umum bagi Betta liar adalah hilangnya rawa gambut dan hutan dataran rendah. Lihat [[topik/konservasi|Konservasi]].` : '',
    `## Pemeliharaan\n\n${g.care}${sp.iu && /CR|EN|VU/.test(sp.iu) ? ' Karena statusnya terancam, utamakan ikan hasil penangkaran dan jangan menyilangkannya dengan spesies lain.' : ''}`,
  ].filter(Boolean).join('\n\n');
  add({
    cat: 'spesies', slug, title: name, italic: true, subtitle: sp.cn || g.name,
    summary: `${g.name.replace('Kompleks ', 'Kompleks ')} · ${sp.d}`,
    tags: [sp.g, g.mode === 'bubble' ? 'sarang busa' : 'pengeram mulut', ...(sp.cn ? [sp.cn] : [])],
    facets: { kelompok: g.name.replace('Kompleks ', ''), reproduksi: modeLabel(g.mode), iucn: sp.iu ? (IUCN[sp.iu.replace('*', '')] || sp.iu).split(' (')[0] + (sp.iu.endsWith('*') ? ' (usulan)' : '') : 'Belum ditemukan', wilayah: regions },
    facts, html: md(body), sources: ['wikiBetta', ...(sp.s || []), ...(sp.iuS ? [iuSrc(sp.iuS)] : [])],
    uncertain: sp.u, fig: fishSVG(params, slug, `Ilustrasi ${name}`), figNote: 'Ilustrasi skematis berdasarkan ciri umum kelompok, bukan gambar spesimen.',
    sl: sp.sl, sortKey: sp.n,
  });
}

for (const g of groups) {
  const members = species.filter(s => s.g === g.id);
  const list = members.map(s => `- [[spesies/${slugify('Betta ' + s.n)}|Betta ${s.n}]] — ${s.d}`).join('\n');
  const body = `## Ciri\n\n${g.look}\n\n## Sebaran\n\n${g.region}\n\n## Habitat\n\n${g.habitat}\n\n## Reproduksi\n\n${g.repro}\n\n## Pemeliharaan\n\n${g.care}\n\n${g.note ? `## Catatan taksonomi\n\n${g.note}\n\n` : ''}## Anggota (${members.length} spesies)\n\n${list}`;
  add({ cat: 'kelompok', slug: g.id, title: g.name, subtitle: modeLabel(g.mode), summary: `${members.length} spesies · ${modeLabel(g.mode)} · ${g.region}`,
    tags: [g.id, modeLabel(g.mode)], facets: { reproduksi: modeLabel(g.mode) },
    facts: [['Jumlah spesies', String(members.length)], ['Reproduksi', modeLabel(g.mode)], ['Wilayah', esc(g.region)]],
    html: md(body), sources: g.sources, fig: fishSVG(wildParams({ n: '', g: g.id }), 'grp-' + g.id, g.name), figNote: 'Ilustrasi skematis.' });
}

for (const f of fins) {
  add({ cat: 'sirip', slug: f.id, title: f.name, subtitle: (f.aka || []).join(', '), summary: f.summary, tags: [...(f.tags || []), ...(f.aka || [])],
    facets: { panjang: f.finLength }, facts: [['Panjang sirip', f.finLength], f.aka?.length ? ['Nama lain', esc(f.aka.join(', '))] : null].filter(Boolean),
    html: md(f.body), sources: f.sources, uncertain: f.uncertain,
    fig: fishSVG({ ...f.fig, body: '#1d3fbf', fin: '#2546c7', sheen: true }, 'fin-' + f.id, f.name) });
}

for (const c of [...colors, ...patterns]) {
  add({ cat: c.kind, slug: c.id, title: c.name, summary: c.summary, tags: c.tags, facets: { jenis: c.kind === 'warna' ? 'Warna' : 'Pola' },
    html: md(c.body), sources: c.sources, uncertain: c.uncertain,
    fig: fishSVG({ tail: 'halfmoon', dorsal: 'long', anal: 'long', ...c.fig }, 'col-' + c.id, c.name),
    fig2: fishSVG({ tail: 'hmpk', dorsal: 'short', anal: 'short', ...c.fig }, 'col2-' + c.id, c.name + ' (plakat)') });
}

const EVI = { ilmiah: 'Didukung studi genom', klasik: 'Studi Mendel klasik', hobi: 'Model hobi (belum dipetakan)' };
for (const g of genetics) {
  let fig = '';
  if (g.figure) fig = diagrams[g.figure]();
  else if (g.figureFish) fig = fishSVG({ dorsal: 'long', anal: 'long', ...g.figureFish }, 'gen-' + g.id, g.name);
  const locus = g.locus ? loci.find(l => l.id === g.locus) : null;
  let html = md(g.body);
  if (locus) html += `<h3>Genotipe & fenotipe</h3><div class="tablewrap"><table><thead><tr><th>Genotipe</th><th>Fenotipe</th></tr></thead><tbody>${Object.entries(locus.pheno).map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div><p class="muted">${esc(locus.note)}</p>`;
  if (g.interactive === 'punnett') html += `<div id="punnett-app" class="punnett-app" data-loci='${esc(JSON.stringify(loci))}'><noscript>Kalkulator membutuhkan JavaScript.</noscript></div>`;
  add({ cat: 'genetika', slug: g.id, title: g.name, summary: g.summary, tags: g.tags, facets: { bukti: g.evidence ? EVI[g.evidence] : 'Ringkasan' },
    facts: g.evidence ? [['Tingkat bukti', EVI[g.evidence]]] : [], html, sources: g.sources, uncertain: g.uncertain, fig });
}

for (const t of topics) {
  add({ cat: 'topik', slug: t.id, title: t.name, summary: t.summary, tags: t.tags, html: md(t.body), sources: t.sources, uncertain: t.uncertain,
    fig: t.figure ? diagrams[t.figure]() : '' });
}

for (const d of diseases) {
  const list = (h, a) => `<h3>${h}</h3><ul>${a.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`;
  const html = `<p>${inline(d.summary)}</p>${list('Gejala', d.symptoms)}${list('Penyebab', d.causes)}${list('Penanganan', d.treatment)}${list('Pencegahan', d.prevention)}<p class="callout warn">${esc(d.safety)}</p>`;
  add({ cat: 'penyakit', slug: d.id, title: d.name, subtitle: d.agent, summary: d.summary, tags: d.tags, facets: { penyebab: d.agent.split(' ')[0] },
    facts: [['Penyebab utama', esc(d.agent)]], html, sources: d.sources, uncertain: d.uncertain });
}

for (const f of foods) {
  add({ cat: 'pakan', slug: f.id, title: f.name, summary: f.summary, tags: f.tags, facets: { tahap: f.stage, bentuk: f.kind },
    facts: [['Cocok untuk', esc(f.stage)], ['Bentuk', esc(f.kind)]], html: md(f.body), sources: f.sources, uncertain: f.uncertain });
}

// Tambahan hasil iterasi audit
for (const e of entries) {
  const x = extras[`${e.cat}/${e.slug}`];
  if (!x) continue;
  e.html += '\n' + md(x);
  const add = [];
  if (/Kwon/.test(x)) add.push('kwon2022');
  if (/Zhang/.test(x)) add.push('zhang2022');
  if (/FishBase|IUCN/.test(x)) add.push('fishbase');
  e.sources = [...new Set([...(e.sources || []), ...add])];
}

// ---------- layout ----------
const NAV = [['spesies', 'Spesies'], ['kelompok', 'Kelompok'], ['sirip', 'Sirip'], ['warna', 'Warna'], ['pola', 'Pola'], ['genetika', 'Genetika'], ['topik', 'Perawatan & biologi'], ['penyakit', 'Penyakit'], ['pakan', 'Pakan'], ['galeri', 'Galeri']];

function layout({ title, desc = '', body, active = '', canonical = '/' }) {
  return `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}${title === SITE ? '' : ' — ' + SITE}</title>
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canonical}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/style.css">
</head><body>
<a class="skip" href="#main">Lompat ke isi</a>
<header class="top"><div class="wrap topin">
<a class="brand" href="/"><img src="/assets/favicon.svg" alt="" width="28" height="28"><span>Ensiklopedia <b>Cupang</b></span></a>
<form class="topsearch" action="/cari/" role="search"><input type="search" name="q" placeholder="Cari spesies, warna, gen…" aria-label="Cari"></form>
<button class="navtoggle" aria-expanded="false" aria-controls="nav">Menu</button>
</div><nav id="nav" class="wrap nav">${NAV.map(([k, v]) => `<a href="/${k}/"${active === k ? ' aria-current="page"' : ''}>${v}</a>`).join('')}</nav></header>
<main id="main" class="wrap">${body}</main>
<footer class="foot"><div class="wrap"><p><b>${SITE}</b> — ensiklopedia ikan cupang (genus <em>Betta</em>) berbahasa Indonesia. Semua ilustrasi dibuat secara prosedural untuk situs ini.</p>
<p><a href="/sumber/">Sumber & referensi</a> · <a href="/tentang/">Tentang & metode</a> · <a href="/cari/">Pencarian</a></p>
<p class="muted">Klaim bertanda <span class="unsure">belum pasti</span> atau di kotak kuning belum terverifikasi dari sumber primer. Informasi kesehatan ikan bukan pengganti dokter hewan.</p></div></footer>
<script src="/assets/app.js" defer></script></body></html>`;
}

const url = e => `/${e.cat}/${e.slug}/`;
const card = e => `<a class="card" href="${url(e)}" data-cat="${e.cat}" data-facets='${esc(JSON.stringify(e.facets || {}))}' data-text="${esc([e.title, e.subtitle, e.summary, ...(e.tags || [])].join(' ').toLowerCase())}">
${e.fig && e.cat !== 'topik' && e.cat !== 'genetika' ? `<div class="thumb">${e.fig}</div>` : `<div class="thumb icon">${catIcon(e.cat)}</div>`}
<div class="cbody"><span class="chip">${CATS[e.cat].label}</span><h3>${e.italic ? `<em>${esc(e.title)}</em>` : esc(e.title)}</h3>${e.subtitle ? `<p class="sub">${esc(e.subtitle)}</p>` : ''}<p>${esc(e.summary)}</p></div></a>`;

function catIcon(cat) {
  const sym = { genetika: '🧬', topik: '📘', penyakit: '🩺', pakan: '🦐', kelompok: '🗂️' }[cat] || '🐟';
  return `<span aria-hidden="true">${sym}</span>`;
}

function sourcesBlock(ids) {
  const uniq = [...new Set(ids || [])].filter(id => sources[id]);
  if (!uniq.length) return '';
  return `<section class="refs"><h2>Sumber</h2><ol>${uniq.map(id => { const s = sources[id]; return `<li><span class="stype ${s.type}">${s.type}</span> ${esc(s.cite)}${s.doi ? ` DOI: ${esc(s.doi)}.` : ''} <a href="${esc(s.url)}" rel="noopener" target="_blank">Tautan</a>${s.note ? `<br><small class="muted">${esc(s.note)}</small>` : ''}</li>`; }).join('')}</ol></section>`;
}

function related(e) {
  const pool = entries.filter(x => x !== e && x.cat === e.cat);
  let rel = pool;
  if (e.cat === 'spesies') rel = pool.filter(x => x.facets.kelompok === e.facets.kelompok);
  return rel.slice(0, 6);
}

function entryPage(e) {
  const facts = e.facts?.length ? `<dl class="facts">${e.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '';
  const figure = e.fig ? `<figure class="hero-fig${e.fig2 ? ' two' : ''}">${e.fig}${e.fig2 ? e.fig2 : ''}${e.figNote ? `<figcaption>${esc(e.figNote)}</figcaption>` : ''}</figure>` : '';
  const unsure = e.uncertain ? `<p class="callout unsure-box"><b>Belum pasti:</b> ${inline(e.uncertain)}</p>` : '';
  const rel = related(e);
  const body = `<nav class="crumbs"><a href="/">Beranda</a> › <a href="/${e.cat}/">${CATS[e.cat].plural}</a></nav>
<article class="entry"><header><span class="chip">${CATS[e.cat].label}</span><h1>${e.italic ? `<em>${esc(e.title)}</em>` : esc(e.title)}</h1>${e.subtitle ? `<p class="sub">${esc(e.subtitle)}</p>` : ''}<p class="lead">${esc(e.summary)}</p></header>
<div class="entry-grid"><div class="entry-main">${figure}${unsure}<div class="prose">${e.html}</div>${sourcesBlock(e.sources)}</div>
<aside class="entry-side">${facts}${rel.length ? `<div class="related"><h2>Terkait</h2><ul>${rel.map(r => `<li><a href="${url(r)}">${r.italic ? `<em>${esc(r.title)}</em>` : esc(r.title)}</a></li>`).join('')}</ul></div>` : ''}</aside></div></article>`;
  return layout({ title: e.title, desc: e.summary, body, active: e.cat, canonical: url(e) });
}

function facetUI(list, cat) {
  const keys = {};
  for (const e of list) for (const [k, v] of Object.entries(e.facets || {})) for (const x of [].concat(v)) { keys[k] ??= new Map(); keys[k].set(x, (keys[k].get(x) || 0) + 1); }
  const LABEL = { kelompok: 'Kelompok', reproduksi: 'Reproduksi', iucn: 'Status IUCN', wilayah: 'Wilayah', panjang: 'Panjang sirip', jenis: 'Jenis', bukti: 'Tingkat bukti', penyebab: 'Penyebab', tahap: 'Tahap', bentuk: 'Bentuk' };
  return `<div class="filters" data-filter-for="${cat}"><input class="fsearch" type="search" placeholder="Saring di halaman ini…" aria-label="Saring">${Object.entries(keys).map(([k, m]) => `<label>${LABEL[k] || k}<select data-facet="${k}"><option value="">Semua</option>${[...m.entries()].sort((a, b) => String(a[0]).localeCompare(String(b[0]))).map(([v, n]) => `<option value="${esc(v)}">${esc(v)} (${n})</option>`).join('')}</select></label>`).join('')}<span class="count" aria-live="polite"></span></div>`;
}

function categoryPage(cat) {
  const list = entries.filter(e => e.cat === cat).sort((a, b) => (a.sortKey || a.title).localeCompare(b.sortKey || b.title));
  let intro = `<h1>${CATS[cat].plural}</h1><p class="lead">${CATS[cat].desc}</p>`;
  if (cat === 'spesies') {
    const bub = species.filter(s => groupById[s.g].mode === 'bubble').length;
    intro += `<p>${species.length} spesies valid (${bub} pembuat sarang busa, ${species.length - bub} pengeram mulut) ditambah ${undescribed.length} spesies yang belum dideskripsikan. Gunakan penyaring untuk memilih kelompok, wilayah, cara berkembang biak, atau status IUCN.</p>`;
    intro += speciesTable();
  }
  const body = `<nav class="crumbs"><a href="/">Beranda</a></nav>${intro}${facetUI(list, cat)}<div class="grid">${list.map(card).join('')}</div>`;
  return layout({ title: CATS[cat].plural, desc: CATS[cat].desc, body, active: cat, canonical: `/${cat}/` });
}

function speciesTable() {
  const rows = [...species, ...undescribed].map(s => `<tr><td><a href="/spesies/${slugify('Betta ' + s.n)}/"><em>B. ${esc(s.n)}</em></a></td><td>${esc(s.a)}</td><td>${esc(s.g)}</td><td>${s.sl ? (s.sl / 10).toLocaleString('id-ID') : '—'}</td><td>${esc(s.iu || '—')}</td><td>${esc(s.d)}</td></tr>`).join('');
  return `<details class="tbl"><summary>Tabel ringkas semua spesies</summary><div class="tablewrap"><table class="sortable"><thead><tr><th>Spesies</th><th>Otoritas</th><th>Kelompok</th><th>SL maks (cm)</th><th>IUCN</th><th>Sebaran</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
}

function home() {
  const counts = Object.keys(CATS).map(c => [c, entries.filter(e => e.cat === c).length]);
  const feat = ['spesies/betta-splendens', 'sirip/halfmoon', 'genetika/lokus-biru', 'pola/koi', 'topik/breeding-sarang-busa', 'spesies/betta-channoides'].map(p => entries.find(e => `${e.cat}/${e.slug}` === p)).filter(Boolean);
  const body = `<section class="hero"><div><h1>Ensiklopedia <span>Cupang</span></h1>
<p class="lead">Semua tentang ikan cupang (genus <em>Betta</em>) dalam Bahasa Indonesia: ${species.length} spesies liar, tipe sirip, warna, pola, genetika, perawatan, breeding, pakan, penyakit, dan sejarahnya.</p>
<form action="/cari/" class="bigsearch" role="search"><input type="search" name="q" placeholder="Coba: halfmoon, Royal Blue, Kalimantan, sarang busa…" aria-label="Cari di ensiklopedia"><button>Cari</button></form>
<p class="muted">Setiap halaman mencantumkan sumber, dan klaim yang belum terverifikasi ditandai.</p></div>
<div class="hero-art">${fishSVG({ tail: 'halfmoon', dorsal: 'long', anal: 'long', body: '#1d3fbf', fin: '#c8102e', pattern: 'butterfly', c2: '#f7f3ee', sheen: true }, 'hero', 'Ilustrasi cupang halfmoon butterfly')}</div></section>
<section><h2>Jelajahi</h2><div class="cats">${counts.map(([c, n]) => `<a class="catcard" href="/${c}/"><span>${catIcon(c)}</span><b>${CATS[c].plural}</b><small>${n} entri</small><p>${CATS[c].desc}</p></a>`).join('')}<a class="catcard" href="/galeri/"><span>🎨</span><b>Galeri ilustrasi</b><small>${entries.filter(e => e.fig).length} gambar</small><p>Semua ilustrasi sirip, warna, pola, dan spesies.</p></a></div></section>
<section><h2>Mulai dari sini</h2><div class="grid">${feat.map(card).join('')}</div></section>
<section class="split"><div><h2>Fakta kilat</h2><ul>
<li>Genus <em>Betta</em> berisi sekitar ${species.length} spesies; dua terbaru (<em>B. iaspis</em> dan <em>B. mulyadii</em>) dideskripsikan dari Sumatra pada 2025.</li>
<li>Cupang bernapas dari udara dengan <a href="/topik/anatomi/">organ labirin</a>.</li>
<li>Royal Blue adalah heterozigot: Royal × Royal menghasilkan Turquoise, Royal, dan Steel dengan rasio 1 : 2 : 1. <a href="/genetika/lokus-biru/">Selengkapnya</a></li>
<li>Domestikasi menyempitkan populasi cupang hias sekitar 400 tahun lalu, dan 76% cupang hias membawa gen dari <em>B. imbellis</em> atau <em>B. mahachaiensis</em>.</li>
<li>Tidak ada satu "gen crowntail": bentuk mahkota dikendalikan beberapa lokus.</li></ul></div>
<div><h2>Hitung persilangan</h2><p>Coba <a href="/genetika/punnett/">kalkulator Punnett</a> untuk memperkirakan warna dan bentuk sirip anakan dari dua induk.</p><p><a class="btn" href="/genetika/punnett/">Buka kalkulator</a></p></div></section>`;
  return layout({ title: SITE, desc: 'Ensiklopedia ikan cupang (Betta) berbahasa Indonesia: spesies, sirip, warna, genetika, perawatan, breeding.', body, canonical: '/' });
}

function gallery() {
  const items = entries.filter(e => e.fig && ['sirip', 'warna', 'pola', 'spesies', 'kelompok'].includes(e.cat));
  const body = `<h1>Galeri ilustrasi</h1><p class="lead">Semua ilustrasi digambar secara prosedural (SVG) untuk situs ini, tanpa foto atau gambar berhak cipta. Ilustrasi bersifat skematis.</p>${facetUI(items.map(e => ({ ...e, facets: { kategori: CATS[e.cat].label } })), 'galeri').replace('data-facet="kategori"', 'data-facet="kategori"')}
<div class="gallery">${items.map(e => `<a class="gitem card" href="${url(e)}" data-cat="${e.cat}" data-facets='${esc(JSON.stringify({ kategori: CATS[e.cat].label }))}' data-text="${esc((e.title + ' ' + (e.summary || '')).toLowerCase())}">${e.fig}<span>${e.italic ? `<em>${esc(e.title)}</em>` : esc(e.title)}</span></a>`).join('')}</div>`;
  return layout({ title: 'Galeri', desc: 'Galeri ilustrasi cupang', body, active: 'galeri', canonical: '/galeri/' });
}

function sourcesPage() {
  const by = {};
  for (const e of entries) for (const s of e.sources || []) (by[s] ??= []).push(e);
  const order = ['primer', 'basisdata', 'sekunder'];
  const L = { primer: 'Sumber primer (jurnal ilmiah)', basisdata: 'Basis data', sekunder: 'Sumber sekunder & hobi' };
  const body = `<h1>Sumber & referensi</h1><p class="lead">Fakta di situs ini diperiksa dengan pencarian web pada Desember 2026. Sumber primer diutamakan; sumber sekunder dipakai bila tidak ada sumber primer yang mudah diakses, dan ditandai.</p>
${order.map(t => `<h2>${L[t]}</h2><ol class="refs">${Object.entries(sources).filter(([, s]) => s.type === t).map(([id, s]) => `<li id="src-${id}"><span class="stype ${s.type}">${s.type}</span> ${esc(s.cite)}${s.doi ? ` DOI: ${esc(s.doi)}.` : ''} <a href="${esc(s.url)}" rel="noopener" target="_blank">Tautan</a>${s.note ? `<br><small class="muted">${esc(s.note)}</small>` : ''}<br><small class="muted">Dipakai di ${(by[id] || []).length} halaman.</small></li>`).join('')}</ol>`).join('')}`;
  return layout({ title: 'Sumber & referensi', body, canonical: '/sumber/' });
}

function aboutPage() {
  const body = `<h1>Tentang & metode</h1><div class="prose">${md(`Ensiklopedia Cupang adalah situs statis berbahasa Indonesia tentang ikan cupang (genus *Betta*): spesies liar, cupang hias, genetika, perawatan, dan breeding.

## Cara konten disusun

- **Daftar spesies** mengikuti daftar 78 spesies valid di Wikipedia (otoritas dan kompleks spesies), ditambah dua spesies baru 2025 dari ZooKeys. Sebaran dan panjang standar diambil dari Seriously Fish dan FishBase.
- **Status IUCN** diambil dari FishBase (yang mengutip IUCN Red List) untuk sebagian besar spesies, lengkap dengan tahun penilaian. Pada iterasi kedua, ringkasan sekunder yang semula dipakai ternyata keliru untuk beberapa spesies (misalnya *B. fusca* dan *B. coccina*), sehingga diganti dengan data FishBase. Spesies yang statusnya masih dari sumber sekunder ditandai. Selalu periksa [IUCN Red List](https://www.iucnredlist.org/) untuk status terbaru.
- **Genetika** memisahkan tiga tingkat bukti: *didukung studi genom* (Kwon dkk. 2022; Zhang dkk. 2022; Palmiotti dkk. 2023), *studi Mendel klasik*, dan *model hobi* yang belum dipetakan.
- **Klaim yang belum pasti** diberi kotak kuning atau penanda khusus.

## Ilustrasi

Semua gambar ikan dan diagram dibuat secara prosedural dalam SVG oleh kode situs ini, sehingga bebas hak cipta pihak lain. Ilustrasi spesies liar bersifat skematis: warna diambil dari ciri umum kelompok, bukan dari spesimen.

## Audit kelengkapan

Repositori berisi skrip \`npm run audit\` yang memeriksa celah konten (bagian kosong, sumber yang hilang, klaim tanpa sumber primer). Bila kunci API TypeSafe tersedia di lingkungan server, skrip juga meminta model Jev menilai kelengkapan setiap entri; keputusan entri mana yang perlu dilengkapi tetap diambil oleh kode.

## Batasan

Informasi kesehatan ikan bersifat umum dan bukan pengganti dokter hewan akuatik. Data taksonomi dan status konservasi berubah dari waktu ke waktu.`)}</div>`;
  return layout({ title: 'Tentang & metode', body, canonical: '/tentang/' });
}

function searchPage() {
  const body = `<h1>Pencarian</h1><div id="search-app" class="search-app"><form class="bigsearch" role="search" onsubmit="return false"><input id="q" type="search" placeholder="Cari di seluruh ensiklopedia…" aria-label="Kata kunci" autofocus></form>
<div class="filters" id="catfilter">${Object.entries(CATS).map(([k, v]) => `<label class="chk"><input type="checkbox" value="${k}" checked> ${v.label}</label>`).join('')}</div>
<p class="count" id="sc" aria-live="polite"></p><div id="results" class="results"></div><noscript><p>Pencarian membutuhkan JavaScript. Silakan jelajahi melalui menu kategori.</p></noscript></div>`;
  return layout({ title: 'Pencarian', body, canonical: '/cari/' });
}

// ---------- tulis ----------
function write(rel, html) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
}

export function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  fs.cpSync(path.join(ROOT, 'src/assets'), path.join(OUT, 'assets'), { recursive: true });
  write('index.html', home());
  for (const c of Object.keys(CATS)) write(`${c}/index.html`, categoryPage(c));
  for (const e of entries) write(`${e.cat}/${e.slug}/index.html`, entryPage(e));
  write('galeri/index.html', gallery());
  write('sumber/index.html', sourcesPage());
  write('tentang/index.html', aboutPage());
  write('cari/index.html', searchPage());
  write('404.html', layout({ title: 'Halaman tidak ditemukan', body: '<h1>Halaman tidak ditemukan</h1><p>Coba <a href="/cari/">pencarian</a> atau kembali ke <a href="/">beranda</a>.</p>' }));
  const idx = entries.map(e => ({ t: e.title, u: url(e), c: e.cat, s: e.summary, k: [e.subtitle, ...(e.tags || [])].filter(Boolean).join(' '), b: e.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 600) }));
  write('search.json', JSON.stringify(idx));
  write('entries.json', JSON.stringify(entries.map(e => ({ cat: e.cat, slug: e.slug, title: e.title, summary: e.summary, text: e.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), sources: e.sources, uncertain: e.uncertain || null, facts: (e.facts || []).map(([k, v]) => [k, String(v).replace(/<[^>]+>/g, '')]) }))));
  const urls = ['/', ...Object.keys(CATS).map(c => `/${c}/`), ...entries.map(url), '/galeri/', '/sumber/', '/tentang/', '/cari/'];
  write('sitemap.txt', urls.join('\n'));
  return { pages: urls.length, entries: entries.length };
}

export { entries, CATS };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = build();
  console.log(`Selesai: ${r.entries} entri, ${r.pages} halaman → dist/`);
}
