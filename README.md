# Ensiklopedia Cupang

Ensiklopedia ikan cupang (genus *Betta*) berbahasa Indonesia, berupa situs statis tanpa dependensi.

**Isi:** 78 spesies valid + 1 spesies belum dideskripsikan, 13 kelompok spesies, 19 tipe sirip, warna & pola, genetika (lokus, genotipe/fenotipe, tabel persilangan, kalkulator Punnett interaktif), habitat, siklus hidup, perilaku, perawatan, breeding, pakan, penyakit, sejarah domestikasi, dan konservasi. Setiap halaman mencantumkan sumber, dan klaim yang belum terverifikasi ditandai.

## Menjalankan

```bash
npm run build     # menghasilkan dist/
npm run serve     # build lalu sajikan di http://localhost:8080
```

Butuh Node.js 18+. Tidak ada `npm install`.

## Struktur

| Lokasi | Isi |
|---|---|
| `content/` | Data dan teks: spesies, kelompok, sirip, warna/pola, genetika, topik, penyakit & pakan, sumber, tambahan hasil audit |
| `src/build.mjs` | Pembangun situs (render markdown ringan, halaman detail, indeks pencarian) |
| `src/lib/fish.mjs` | Generator ilustrasi SVG ikan (prosedural, bebas hak cipta) |
| `src/lib/diagrams.mjs` | Diagram anatomi, lapisan warna, siklus hidup, sarang busa |
| `src/assets/` | CSS, JavaScript klien (pencarian, penyaring, tabel urut, kalkulator Punnett) |
| `scripts/audit.mjs` | Audit kelengkapan konten |

## Audit kelengkapan

```bash
npm run audit       # aturan kode saja, tanpa jaringan
npm run audit:jev   # + penilaian model Jev dari TypeSafe
```

Audit Jev membutuhkan `TYPESAFE_API_KEY` di environment dan akses jaringan ke `api.typesafe.ai`. Kunci hanya dibaca dari env oleh skrip CLI, tidak pernah ditulis ke repo atau dikirim ke browser. Pola integrasinya: Jev menjawab pertanyaan penilaian (apakah entri menjelaskan subjeknya, seberapa dalam, ada fakta spesifik, ada panduan praktis), sedangkan kode di `scripts/audit.mjs` yang memutuskan entri mana "perlu dilengkapi". Semua pertanyaan ada di `scripts/jev-questions.mjs`. Teks setiap entri dikirim ke TypeSafe saat audit Jev dijalankan.

Laporan ditulis ke `reports/audit.md` dan `reports/audit.json`.

## Deploy ke Vercel

`vercel.json` sudah disiapkan (`npm run build` → `dist/`). Impor repositori di Vercel; tidak perlu pengaturan tambahan.

## Menambah konten

Tambahkan entri di berkas `content/*.mjs` yang sesuai, sertakan `sources` (id dari `content/sources.mjs`), dan tulis catatan `uncertain` untuk klaim yang belum terverifikasi. Jalankan `npm run audit` untuk memeriksa celah.
