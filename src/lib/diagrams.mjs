// Diagram SVG buatan sendiri untuk artikel.
import { fishSVG } from './fish.mjs';

const wrap = (inner, vb = '0 0 640 360', label = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}" class="diagram"><title>${label}</title>${inner}</svg>`;

function anatomy() {
  const fish = fishSVG({ tail: 'halfmoon', dorsal: 'long', anal: 'long', body: '#1d3fbf', fin: '#2546c7', sheen: true }, 'anatomi', 'Anatomi cupang')
    .replace('<svg ', '<svg x="80" y="20" width="480" height="288" ');
  const labels = [
    [120, 76, 330, 86, 'Sirip punggung (dorsal)'],
    [600, 120, 500, 164, 'Sirip ekor (kaudal)'],
    [470, 340, 350, 262, 'Sirip anal'],
    [60, 330, 214, 242, 'Sirip perut (ventral)'],
    [60, 270, 250, 178, 'Sirip dada (pektoral)'],
    [40, 210, 231, 168, 'Tutup insang (operkulum)'],
    [40, 120, 200, 152, 'Mata'],
    [420, 26, 224, 142, 'Organ labirin (di dalam, di atas insang)'],
  ];
  const l = labels.map(([x, y, tx, ty, t]) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="currentColor" stroke-width="1" opacity=".6"/><text x="${x}" y="${y - 4}" font-size="13" fill="currentColor" text-anchor="${x > 320 ? 'end' : 'start'}">${t}</text>`).join('');
  return wrap(`${fish}<ellipse cx="226" cy="142" rx="11" ry="7" fill="#ffd36b" opacity=".9"/>${l}`, '0 0 640 360', 'Diagram anatomi cupang');
}

function layers() {
  const L = [
    ['Iridofor', 'kristal guanin: biru, hijau, metalik, putih', '#5fb7e8'],
    ['Eritrofor', 'pigmen merah dan oranye', '#d1232b'],
    ['Melanofor', 'melanin hitam dan cokelat', '#2a2228'],
    ['Xantofor', 'pigmen kuning', '#f2c418'],
  ];
  const g = L.map(([n, d, c], i) => `<rect x="60" y="${40 + i * 62}" width="230" height="50" rx="6" fill="${c}" opacity="${i === 0 ? 0.8 : 1}"/><text x="310" y="${62 + i * 62}" font-size="16" font-weight="700" fill="currentColor">${n}</text><text x="310" y="${82 + i * 62}" font-size="13" fill="currentColor" opacity=".8">${d}</text>`).join('');
  return wrap(`<text x="60" y="26" font-size="13" fill="currentColor" opacity=".8">Permukaan (luar)</text>${g}<text x="60" y="320" font-size="13" fill="currentColor" opacity=".8">Dalam (dekat otot)  •  model empat lapisan menurut penghobi</text>`, '0 0 640 340', 'Model lapisan warna');
}

function lifecycle() {
  const st = [
    ['Telur', 'menetas 24–36 jam'],
    ['Larva', 'menggantung di sarang 2–3 hari'],
    ['Burayak', 'berenang bebas, makan infusoria'],
    ['Organ labirin', 'berkembang umur 3–6 minggu'],
    ['Juvenil', 'warna & sirip mulai tampak'],
    ['Dewasa', 'matang kelamin ±4–5 bulan'],
  ];
  const cx = 320, cy = 190, r = 130;
  const nodes = st.map(([t, d], i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / st.length;
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="44" fill="#16324a" stroke="#5fb7e8" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${t}</text><text x="${x.toFixed(1)}" y="${(y + 14).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#cfe3f2">${d.length > 22 ? d.slice(0, 22) + '…' : d}</text>`;
  }).join('');
  return wrap(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-dasharray="4 6" opacity=".5"/>${nodes}<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="15" fill="currentColor">Siklus hidup</text>`, '0 0 640 380', 'Diagram siklus hidup');
}

function bubblenest() {
  let bubbles = '';
  for (let i = 0; i < 60; i++) { const x = 230 + (i * 37) % 180, y = 64 + ((i * 13) % 18); bubbles += `<circle cx="${x}" cy="${y}" r="${4 + (i % 3)}" fill="#fff" opacity=".75" stroke="#9fc3e6"/>`; }
  let eggs = '';
  for (let i = 0; i < 14; i++) eggs += `<circle cx="${260 + (i * 23) % 120}" cy="${84 + (i % 3) * 4}" r="2.6" fill="#f5e7b8"/>`;
  const male = fishSVG({ tail: 'halfmoon', dorsal: 'long', anal: 'long', body: '#c8102e', fin: '#d11a2a' }, 'nest-m', 'Jantan').replace('<svg ', '<svg x="250" y="110" width="220" height="132" ');
  return wrap(`<rect x="40" y="60" width="560" height="270" rx="8" fill="#0f3b55" opacity=".55"/><line x1="40" y1="62" x2="600" y2="62" stroke="#9fc3e6"/>${bubbles}${eggs}${male}
<text x="420" y="50" font-size="13" fill="currentColor">Sarang busa + telur</text><text x="60" y="320" font-size="13" fill="#cfe3f2">Jantan menjaga sarang dan memungut telur/larva yang jatuh</text>`, '0 0 640 340', 'Diagram sarang busa');
}

export const diagrams = { anatomy, layers, lifecycle, bubblenest };
