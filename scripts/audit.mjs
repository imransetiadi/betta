// Audit kelengkapan konten.
//   node scripts/audit.mjs            → hanya aturan kode (tanpa jaringan)
//   node scripts/audit.mjs --jev      → aturan kode + penilaian Jev (butuh TYPESAFE_API_KEY di env)
//   opsi: --limit N  --cat spesies
// Kunci API hanya dibaca dari env di sisi server/CLI; tidak pernah ditulis ke repo atau klien.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, entries } from '../src/build.mjs';
import { sources } from '../content/sources.mjs';
import { MODEL, questionsFor, stateFor, YES, NO, PRACTICAL_CATS } from './jev-questions.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const useJev = args.includes('--jev');
const limit = Number(opt('--limit')) || Infinity;
const onlyCat = opt('--cat');

build();
const plain = e => e.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const MIN_CHARS = { spesies: 500, kelompok: 600, sirip: 250, warna: 250, pola: 200, genetika: 400, topik: 900, penyakit: 300, pakan: 250 };

// ---------- 1. Aturan kode ----------
function codeChecks(e) {
  const issues = [];
  const text = plain(e);
  if (text.length < (MIN_CHARS[e.cat] || 300)) issues.push(`teks pendek (${text.length} karakter < ${MIN_CHARS[e.cat]})`);
  const srcs = (e.sources || []).filter(s => sources[s]);
  if (!srcs.length) issues.push('tanpa sumber');
  if (!srcs.some(s => sources[s].type !== 'sekunder')) issues.push('hanya sumber sekunder');
  if (['spesies', 'sirip', 'warna', 'pola'].includes(e.cat) && !e.fig) issues.push('tanpa ilustrasi');
  if (e.cat === 'spesies') {
    const f = Object.fromEntries(e.facts.map(([k, v]) => [k, String(v)]));
    if (/Belum ditemukan/.test(f['Panjang standar maks.'] || '')) issues.push('ukuran maksimum belum ada');
    if (/Belum ditemukan/.test(f['Status IUCN'] || '')) issues.push('status IUCN belum ada');
    if (/belum diverifikasi/i.test(f['Sebaran'] || '')) issues.push('sebaran belum terverifikasi');
    if (/sumber sekunder/.test(f['Status IUCN'] || '')) issues.push('status IUCN dari sumber sekunder');
  }
  if (e.uncertain) issues.push('ada klaim belum pasti');
  return issues;
}

// Cakupan topik yang diminta pengguna.
const REQUIRED = {
  'jenis/spesies': () => entries.filter(e => e.cat === 'spesies').length >= 78,
  'tipe sirip': () => entries.filter(e => e.cat === 'sirip').length >= 15,
  'varietas & pola': () => entries.filter(e => e.cat === 'pola').length >= 10,
  'warna': () => entries.filter(e => e.cat === 'warna').length >= 10,
  'gen & lokus': () => entries.filter(e => e.cat === 'genetika').length >= 12,
  'genotipe vs fenotipe': () => entries.some(e => e.slug === 'dasar-genetika'),
  'tabel persilangan/Punnett': () => entries.some(e => e.slug === 'punnett') && entries.some(e => e.slug === 'tabel-persilangan'),
  'asal-usul & habitat': () => entries.some(e => e.slug === 'habitat-alami'),
  'siklus hidup': () => entries.some(e => e.slug === 'siklus-hidup'),
  'persilangan & breeding': () => ['breeding-sarang-busa', 'breeding-pengeram-mulut', 'program-breeding'].every(s => entries.some(e => e.slug === s)),
  'perkembangbiakan burayak': () => entries.some(e => e.slug === 'perawatan-burayak'),
  'pakan & nutrisi': () => entries.filter(e => e.cat === 'pakan').length >= 8,
  'penyakit': () => entries.filter(e => e.cat === 'penyakit').length >= 12,
  'sejarah domestikasi': () => entries.some(e => e.slug === 'sejarah-domestikasi'),
  'perawatan': () => entries.some(e => e.slug === 'perawatan-akuarium'),
};

// ---------- 2. Penilaian Jev ----------
async function askJev(e, key) {
  const payload = { model: MODEL, state: stateFor({ ...e, text: plain(e), facts: (e.facts || []).map(([k, v]) => `${k}: ${String(v).replace(/<[^>]+>/g, '')}`) }), questions: questionsFor(e) };
  const res = await fetch('https://api.typesafe.ai/v1/systemone', {
    method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  return { answers: data.answers, usage: data.usage, payload };
}

// Tabel keputusan: kode yang memutuskan, bukan Jev.
function decide(e, a) {
  const band = p => (p > YES ? 'ya' : p < NO ? 'tidak' : 'belum jelas');
  const depth = a.depth?.score;
  const reasons = [];
  if (band(a.defines_subject.noul) === 'tidak') reasons.push('tidak menjelaskan apa subjeknya');
  if (depth != null && depth <= 1) reasons.push(`kedalaman rendah (skor ${depth}/3)`);
  if (band(a.has_specific_facts.noul) === 'tidak') reasons.push('kurang fakta spesifik');
  if (PRACTICAL_CATS.has(e.cat) && a.has_practical_steps && band(a.has_practical_steps.noul) === 'tidak') reasons.push('tanpa panduan praktis');
  const unclear = [a.defines_subject, a.has_specific_facts, a.has_practical_steps].filter(Boolean).some(x => band(x.noul) === 'belum jelas');
  const verdict = reasons.length ? 'perlu dilengkapi' : unclear ? 'tinjau manual' : 'cukup';
  return { verdict, reasons, depth };
}

async function main() {
  let list = entries.filter(e => !onlyCat || e.cat === onlyCat);
  const rows = list.map(e => ({ id: `${e.cat}/${e.slug}`, cat: e.cat, issues: codeChecks(e) }));
  const coverage = Object.entries(REQUIRED).map(([k, f]) => [k, f()]);

  let jev = null;
  if (useJev) {
    const key = process.env.TYPESAFE_API_KEY;
    if (!key) { console.error('TYPESAFE_API_KEY tidak ada di env; audit Jev dilewati.'); process.exitCode = 2; }
    else {
      jev = [];
      const todo = list.slice(0, limit);
      let i = 0;
      const worker = async () => {
        while (i < todo.length) {
          const e = todo[i++];
          try { const r = await askJev(e, key); jev.push({ id: `${e.cat}/${e.slug}`, ...decide(e, r.answers), answers: r.answers, usage: r.usage }); }
          catch (err) { jev.push({ id: `${e.cat}/${e.slug}`, verdict: 'error', error: String(err.message) }); }
        }
      };
      await Promise.all([worker(), worker(), worker()]);
    }
  }

  const out = path.join(ROOT, 'reports');
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'audit.json'), JSON.stringify({ generated: new Date().toISOString(), coverage, rows, jev }, null, 2));
  const counts = {};
  rows.forEach(r => r.issues.forEach(i => { const k = i.replace(/\(.*\)/, '').trim(); counts[k] = (counts[k] || 0) + 1; }));
  let mdTxt = `# Laporan audit konten\n\nDibuat: ${new Date().toISOString()}\n\n## Cakupan topik yang diminta\n\n${coverage.map(([k, ok]) => `- ${ok ? '✅' : '❌'} ${k}`).join('\n')}\n\n## Temuan aturan kode (${rows.length} entri)\n\n${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n}`).join('\n')}\n\n### Entri dengan teks pendek\n\n${rows.filter(r => r.issues.some(i => i.startsWith('teks pendek'))).map(r => `- ${r.id}: ${r.issues.join('; ')}`).join('\n') || '- tidak ada'}\n`;
  if (jev) {
    const v = {}; jev.forEach(j => v[j.verdict] = (v[j.verdict] || 0) + 1);
    mdTxt += `\n## Penilaian Jev (${jev.length} entri, model ${MODEL})\n\n${Object.entries(v).map(([k, n]) => `- ${k}: ${n}`).join('\n')}\n\n${jev.filter(j => j.verdict !== 'cukup').map(j => `- ${j.id}: **${j.verdict}** ${j.reasons?.join('; ') || j.error || ''}`).join('\n')}\n`;
  } else mdTxt += `\n## Penilaian Jev\n\nTidak dijalankan${useJev ? ' (kunci API tidak tersedia)' : ' (jalankan dengan --jev)'}.\n`;
  fs.writeFileSync(path.join(out, 'audit.md'), mdTxt);
  console.log(mdTxt);
}
main();
