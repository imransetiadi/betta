// Interaksi sisi klien: menu, penyaring, pencarian, tabel urut, kalkulator Punnett.
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Menu ponsel
  const tog = $('.navtoggle');
  if (tog) tog.addEventListener('click', () => { const n = $('#nav'); const o = n.classList.toggle('open'); tog.setAttribute('aria-expanded', o); });

  // ---------- Penyaring halaman kategori ----------
  $$('.filters[data-filter-for]').forEach(box => {
    const scope = box.parentElement;
    const cards = $$('.card[data-facets]', scope);
    const selects = $$('select[data-facet]', box);
    const text = $('.fsearch', box);
    const count = $('.count', box);
    const params = new URLSearchParams(location.search);
    selects.forEach(s => { const v = params.get(s.dataset.facet); if (v) s.value = v; });
    function apply() {
      const q = norm(text.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach(c => {
        const f = JSON.parse(c.dataset.facets || '{}');
        let ok = selects.every(s => !s.value || [].concat(f[s.dataset.facet] ?? []).map(String).includes(s.value));
        if (ok && q.length) { const t = norm(c.dataset.text); ok = q.every(w => t.includes(w)); }
        c.hidden = !ok; if (ok) shown++;
      });
      count.textContent = `${shown} dari ${cards.length} entri`;
    }
    selects.forEach(s => s.addEventListener('change', apply));
    text.addEventListener('input', apply);
    apply();
  });

  // ---------- Tabel yang bisa diurutkan ----------
  $$('table.sortable').forEach(tbl => {
    $$('th', tbl).forEach((th, i) => {
      th.classList.add('sortable-h'); th.title = 'Klik untuk mengurutkan';
      let asc = true;
      th.addEventListener('click', () => {
        const rows = $$('tbody tr', tbl);
        rows.sort((a, b) => {
          const x = a.cells[i].textContent.trim(), y = b.cells[i].textContent.trim();
          const nx = parseFloat(x.replace(',', '.')), ny = parseFloat(y.replace(',', '.'));
          const r = !isNaN(nx) && !isNaN(ny) ? nx - ny : x.localeCompare(y, 'id');
          return asc ? r : -r;
        });
        asc = !asc;
        rows.forEach(r => tbl.tBodies[0].appendChild(r));
      });
    });
  });

  // ---------- Pencarian global ----------
  const app = $('#search-app');
  if (app) {
    const input = $('#q'), out = $('#results'), sc = $('#sc');
    const LBL = { spesies: 'Spesies', kelompok: 'Kelompok', sirip: 'Tipe sirip', warna: 'Warna', pola: 'Pola', genetika: 'Genetika', topik: 'Topik', penyakit: 'Penyakit', pakan: 'Pakan' };
    input.value = new URLSearchParams(location.search).get('q') || '';
    let idx = [];
    fetch('/search.json').then(r => r.json()).then(d => { idx = d.map(e => ({ ...e, _t: norm(e.t), _k: norm(e.k + ' ' + e.s), _b: norm(e.b) })); run(); });
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    function hl(s, words) { let h = esc(s); for (const w of words) if (w.length > 1) h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); return h; }
    function run() {
      const words = norm(input.value).split(/\s+/).filter(Boolean);
      const cats = $$('#catfilter input:checked').map(i => i.value);
      let res = idx.filter(e => cats.includes(e.c));
      if (words.length) {
        res = res.map(e => {
          let score = 0;
          for (const w of words) {
            if (e._t.includes(w)) score += e._t.startsWith(w) ? 12 : 8;
            else if (e._k.includes(w)) score += 4;
            else if (e._b.includes(w)) score += 1;
            else return null;
          }
          return { e, score };
        }).filter(Boolean).sort((a, b) => b.score - a.score).map(x => x.e);
      }
      sc.textContent = words.length ? `${res.length} hasil untuk “${input.value}”` : `${res.length} entri. Ketik kata kunci untuk mencari.`;
      out.innerHTML = res.slice(0, 80).map(e => `<a class="card" href="${e.u}"><div class="cbody"><span class="chip">${LBL[e.c] || e.c}</span><h3>${hl(e.t, words)}</h3><p>${hl(e.s, words)}</p></div></a>`).join('');
      const u = new URL(location); if (input.value) u.searchParams.set('q', input.value); else u.searchParams.delete('q'); history.replaceState(null, '', u);
    }
    input.addEventListener('input', run);
    $$('#catfilter input').forEach(i => i.addEventListener('change', run));
  }

  // ---------- Kalkulator Punnett ----------
  const pa = $('#punnett-app');
  if (pa) {
    const loci = JSON.parse(pa.dataset.loci);
    const EV = { ilmiah: 'didukung studi genom', klasik: 'studi Mendel klasik', hobi: 'model hobi' };
    const genos = l => { const [a, b] = l.alleles.map(x => x.s); return [a + a, a + b, b + b]; };
    const canon = (l, g) => { const order = l.alleles.map(x => x.s); return g.split('').sort((x, y) => order.indexOf(x) - order.indexOf(y)).join(''); };
    const opt = l => genos(l).map(g => `<option value="${g}">${g} — ${l.pheno[g]}</option>`).join('');
    pa.innerHTML = `<h3>Kalkulator Punnett</h3>
<div class="row"><label>Lokus 1<select id="l1">${loci.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}</select></label>
<label>Lokus 2 (opsional)<select id="l2"><option value="">— tidak ada —</option>${loci.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}</select></label></div>
<div class="row" id="parents"></div><div id="pout"></div>`;
    const l1 = $('#l1', pa), l2 = $('#l2', pa), parents = $('#parents', pa), pout = $('#pout', pa);
    function renderParents() {
      const L = [loci.find(l => l.id === l1.value), loci.find(l => l.id === l2.value)].filter(Boolean);
      if (L.length === 2 && L[0].id === L[1].id) L.pop();
      parents.innerHTML = ['Induk ♂ (jantan)', 'Induk ♀ (betina)'].map((p, pi) => `<fieldset style="border:1px solid var(--line);border-radius:10px;padding:8px 12px"><legend>${p}</legend>${L.map((l, li) => `<label>${l.name}<select data-p="${pi}" data-l="${li}">${opt(l)}</select></label>`).join('')}</fieldset>`).join('');
      $$('select', parents).forEach((s, i) => { s.selectedIndex = 1; s.addEventListener('change', () => calc(L)); });
      calc(L);
    }
    function gametes(geno) { // geno: array of 2-char strings per locus
      let g = [''];
      for (const x of geno) { const n = []; for (const pre of g) for (const a of new Set(x.split(''))) n.push(pre + a); g = n; }
      // bobot: setiap alel peluang 1/2; Set dipakai agar homozigot tidak dobel — hitung bobot
      return g.map(s => ({ s, w: geno.reduce((w, x, i) => w * (x[0] === x[1] ? 1 : 0.5), 1) }));
    }
    function calc(L) {
      const sel = p => L.map((l, li) => $(`select[data-p="${p}"][data-l="${li}"]`, parents).value);
      const gm = gametes(sel(0)), gf = gametes(sel(1));
      const res = {};
      let grid = `<div class="pgrid" style="grid-template-columns:repeat(${gm.length + 1},1fr)"><div class="h">♀ \\ ♂</div>${gm.map(g => `<div class="h">${g.s}</div>`).join('')}`;
      for (const f of gf) {
        grid += `<div class="h">${f.s}</div>`;
        for (const m of gm) {
          const child = L.map((l, i) => canon(l, m.s[i] + f.s[i]));
          const pheno = L.map((l, i) => l.pheno[child[i]]).join(' + ');
          const key = child.join(' ');
          res[key] ??= { pheno, w: 0 }; res[key].w += m.w * f.w;
          grid += `<div title="${pheno}">${key}</div>`;
        }
      }
      grid += '</div>';
      const byPh = {};
      for (const [g, v] of Object.entries(res)) { byPh[v.pheno] ??= { w: 0, g: [] }; byPh[v.pheno].w += v.w; byPh[v.pheno].g.push(g); }
      const rows = Object.entries(byPh).sort((a, b) => b[1].w - a[1].w).map(([p, v]) => `<div><i style="width:${Math.round(v.w * 260)}px"></i><b>${(v.w * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</b> ${p} <small class="muted">(${v.g.join(', ')})</small></div>`).join('');
      pout.innerHTML = `${grid}<h4>Perkiraan fenotipe anakan</h4><div class="bars">${rows}</div><p class="muted">Tingkat bukti: ${L.map(l => `${l.name}: ${EV[l.evidence]}`).join('; ')}. ${L.map(l => l.note).join(' ')} Perhitungan dua lokus mengasumsikan lokus tidak terpaut.</p>`;
    }
    l1.addEventListener('change', renderParents); l2.addEventListener('change', renderParents);
    renderParents();
  }
})();
