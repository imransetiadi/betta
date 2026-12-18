// Tipe/bentuk sirip & ekor cupang hias (Betta splendens domestik).
// fig: parameter ilustrasi (lihat src/lib/fish.mjs).
// Sintaks teks: paragraf dipisah baris kosong, "- " butir, **tebal**, *miring*,
// [[kategori/slug|teks]] tautan internal, {?teks?} penanda klaim belum pasti.

export const fins = [
  {
    id: 'plakat', name: 'Plakat (sirip pendek tradisional)', aka: ['PK', 'Plakat Thai', 'Plakat tradisional', 'cupang aduan'],
    finLength: 'pendek', tags: ['sirip pendek', 'aduan'],
    summary: 'Bentuk sirip pendek yang paling dekat dengan cupang liar; asal mula ikan aduan.',
    body: `Plakat berasal dari kata Thai *pla kat* ("ikan penggigit"). Dalam dunia hias, istilah ini dipakai untuk cupang bersirip pendek dengan ekor membulat. Bentuk inilah yang dibiakkan untuk adu ikan di Thailand dan Semenanjung Malaysia, jauh sebelum muncul sirip panjang.

Sirip pendek membuat ikan gesit dan tidak mudah robek, sehingga Plakat cenderung lebih aktif dan lebih jarang terkena busuk sirip dibanding tipe bersirip panjang.

Ciri:
- Ekor pendek, membulat atau sedikit bersudut.
- Sirip punggung dan anal pendek, sirip perut runcing.
- Tubuh cenderung lebih tebal dan berotot.

Secara genetik, sirip panjang dominan terhadap sirip pendek (Lucas 1968, dikutip Zhang dkk. 2022), dan lokus utamanya ada di kromosom 14 dekat gen *kcnj15*. Lihat [[genetika/sirip-panjang|Gen sirip panjang]].`,
    fig: { tail: 'plakat', dorsal: 'short', anal: 'short' },
    sources: ['wikiSplendens', 'zhang2022', 'hobi'],
  },
  {
    id: 'halfmoon-plakat', name: 'Halfmoon Plakat (HMPK)', aka: ['HMPK'], finLength: 'pendek', tags: ['sirip pendek', 'kontes'],
    summary: 'Plakat dengan ekor yang membentang 180° seperti huruf D, hasil persilangan Plakat dan Halfmoon.',
    body: `HMPK menggabungkan tubuh dan sirip pendek Plakat dengan bentang ekor Halfmoon. Ikan yang baik menunjukkan ekor berbentuk huruf D yang tegak dengan sudut atas dan bawah yang tajam saat membuka sirip (flaring).

Ciri penilaian umum di kontes:
- Ekor membuka 180° dengan tepi lurus.
- Sirip punggung dan anal simetris, membentuk keseimbangan dengan ekor.
- Percabangan jari ekor (biasanya 2–4 cabang) rapi.

HMPK sangat populer di Indonesia karena tangguh, mudah dirawat, dan tetap tampak megah.`,
    fig: { tail: 'hmpk', dorsal: 'short', anal: 'short' },
    sources: ['hobi', 'ibc'],
  },
  {
    id: 'halfmoon', name: 'Halfmoon (HM)', aka: ['HM', 'setengah bulan'], finLength: 'panjang', tags: ['sirip panjang', 'kontes'],
    summary: 'Sirip panjang dengan ekor yang membentang tepat 180° membentuk setengah lingkaran.',
    body: `Halfmoon adalah tipe kontes klasik: saat ikan mengembangkan sirip, sirip ekor membuka 180° sehingga tepi lurusnya membentuk huruf D. Sirip punggung, ekor, dan anal idealnya menyatu menjadi bentuk lingkaran penuh dilihat dari samping.

Ciri:
- Bentang ekor 180°, sudut atas-bawah tajam.
- Banyak percabangan jari sirip (4, 8, atau lebih, disebut *ray branching*).
- Sirip punggung lebar dan tinggi.

Catatan perawatan: sirip yang sangat besar memberatkan ikan, sehingga mudah robek, kelelahan, dan sering menggigiti ekornya sendiri (*tail biting*). Arus air harus sangat lemah.

Penelitian GWAS (Zhang dkk. 2022) menemukan wilayah genom di kromosom 16 (gen *zinc finger*) yang membedakan Veiltail dan Halfmoon, serta wilayah di kromosom 2 yang membedakan Halfmoon dan Crowntail.`,
    fig: { tail: 'halfmoon', dorsal: 'long', anal: 'long' },
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'over-halfmoon', name: 'Over Halfmoon (OHM)', aka: ['OHM', 'Rosetail (bila berlebihan)'], finLength: 'panjang', tags: ['sirip panjang'],
    summary: 'Halfmoon yang bentang ekornya melebihi 180°.',
    body: `Over Halfmoon membuka lebih dari 180°. Bentang yang berlebihan biasanya disertai percabangan jari sirip yang sangat banyak, dan bila ekstrem tepinya bergelombang menjadi [[sirip/rosetail|Rosetail]].

Banyak penghobi berpengalaman tidak menganjurkan seleksi ke arah bentang berlebihan karena berkaitan dengan sirip yang berat, mudah sobek, dan masalah renang.`,
    fig: { tail: 'ohm', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
  },
  {
    id: 'super-delta', name: 'Super Delta (SD)', aka: ['SD'], finLength: 'panjang', tags: ['sirip panjang'],
    summary: 'Ekor membuka antara sekitar 130° dan 180°, di antara Delta dan Halfmoon.',
    body: `Super Delta adalah bentuk antara: ekornya lebar tetapi belum mencapai 180°. Banyak anakan dari indukan Halfmoon justru menjadi Super Delta, karena bentang 180° sulit diwariskan secara konsisten.

- Bentang ekor kira-kira 130–170°.
- Tepi ekor sedikit melengkung, sudutnya membulat.`,
    fig: { tail: 'superdelta', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
    uncertain: 'Rentang derajat Delta/Super Delta adalah konvensi hobi, bukan standar ilmiah, dan sedikit berbeda antarorganisasi kontes.',
  },
  {
    id: 'delta', name: 'Delta', aka: ['Deltatail'], finLength: 'panjang', tags: ['sirip panjang', 'sejarah'],
    summary: 'Ekor berbentuk segitiga seperti huruf Yunani Δ; dikembangkan peternak Jerman pada 1960-an.',
    body: `Ekor Delta melebar seperti kipas berbentuk segitiga dengan tepi lurus, bentang kurang dari Super Delta (kira-kira di bawah 130°). Menurut Wikipedia, Delta dikembangkan oleh seorang peternak Jerman pada 1960-an dan menjadi jembatan menuju Halfmoon.`,
    fig: { tail: 'delta', dorsal: 'long', anal: 'long' },
    sources: ['wikiSplendens', 'hobi'],
  },
  {
    id: 'veiltail', name: 'Veiltail (VT)', aka: ['VT', 'ekor kerudung', 'slayer'], finLength: 'panjang', tags: ['sirip panjang', 'sejarah'],
    summary: 'Tipe sirip panjang pertama yang tercatat; ekor menjuntai ke bawah seperti kerudung.',
    body: `Veiltail adalah bentuk sirip panjang pertama yang tercatat (Zhang dkk. 2022) dan dideskripsikan di Jerman pada 1927. Ekornya panjang, tidak simetris, dan jatuh ke bawah. Karena mudah dibiakkan, Veiltail adalah cupang yang paling sering dijual di toko ikan murah.

Di kontes modern, Veiltail jarang dilombakan karena standar kontes mengutamakan simetri.`,
    fig: { tail: 'veiltail', dorsal: 'long', anal: 'long' },
    sources: ['zhang2022', 'wikiSplendens'],
  },
  {
    id: 'crowntail', name: 'Crowntail (CT)', aka: ['CT', 'serit', 'ekor mahkota'], finLength: 'panjang', tags: ['sirip panjang', 'Indonesia'],
    summary: 'Selaput sirip berkurang sehingga jari-jari sirip menjulur seperti mahkota atau sisir.',
    body: `Crowntail punya selaput (webbing) antarjari sirip yang berkurang, sehingga ujung jari sirip menonjol seperti duri mahkota. Bentuk ini dikembangkan di Indonesia pada akhir 1990-an dan sangat dikenal dengan nama lokal *serit*.

Tipe jari ekor:
- **Single ray**: tiap jari tidak bercabang.
- **Double ray**: tiap jari bercabang dua.
- **Crossray**: cabang jari saling bersilangan, sangat dihargai.

Genetika: dulu sering disebut ada "gen crowntail" dominan tunggal. Kwon dkk. (2022) menunjukkan bahwa perbedaan sirip veil dan crown terutama dikendalikan dua lokus di kromosom 22 (kandidat *frmd6*) dan 24 (dekat *tfap2b* dan *tfap2d*), dan menyimpulkan **tidak ada satu "gen crowntail"** tunggal.`,
    fig: { tail: 'crowntail', dorsal: 'crown', anal: 'crown' },
    sources: ['kwon2022', 'zhang2022', 'hobi'],
    uncertain: 'Asal Indonesia pada akhir 1990-an adalah catatan sejarah hobi yang banyak dikutip tetapi belum diverifikasi dari sumber primer.',
  },
  {
    id: 'crowntail-plakat', name: 'Crowntail Plakat (CTPK)', aka: ['CTPK', 'serit pendek'], finLength: 'pendek', tags: ['sirip pendek'],
    summary: 'Versi sirip pendek dari Crowntail.',
    body: `Crowntail Plakat memadukan jari sirip menjulur khas Crowntail dengan panjang sirip Plakat. Sirip yang pendek mengurangi beban, sehingga ikannya lincah.`,
    fig: { tail: 'ctpk', dorsal: 'crownshort', anal: 'crownshort' },
    sources: ['hobi'],
  },
  {
    id: 'double-tail', name: 'Double Tail (DT)', aka: ['DT', 'ekor ganda'], finLength: 'panjang', tags: ['sirip panjang', 'resesif', 'sejarah'],
    summary: 'Sirip ekor terbelah menjadi dua lobus; sirip punggung jauh lebih lebar.',
    body: `Double Tail punya dua lobus ekor yang terpisah di pangkal (bukan sekadar ekor yang robek). Sirip punggungnya ikut melebar hampir sepanjang sirip anal, dan tubuhnya cenderung lebih pendek.

Menurut Wikipedia, Double Tail muncul sekitar 1960 dari peternak di India.

Genetika (model hobi): DT diwariskan secara **resesif**. Dua induk Single Tail pembawa (DT/st) dapat menghasilkan sekitar 25% anakan DT. Dalam praktik, ada laporan ekspresi yang bervariasi, misalnya ekor yang hanya terbelah sebagian.

Catatan: tubuh yang memendek kadang disertai masalah gelembung renang.`,
    fig: { tail: 'doubletail', dorsal: 'wide', anal: 'long' },
    sources: ['wikiSplendens', 'hobi'],
    uncertain: 'Pola resesif DT adalah model hobi yang luas diterima; belum ditemukan studi genom yang memetakan gennya.',
  },
  {
    id: 'double-tail-plakat', name: 'Double Tail Plakat (DTPK)', aka: ['DTPK'], finLength: 'pendek', tags: ['sirip pendek', 'resesif'],
    summary: 'Double Tail bersirip pendek.',
    body: `Versi sirip pendek dari [[sirip/double-tail|Double Tail]]: dua lobus ekor pendek dan sirip punggung lebar. Genetikanya sama dengan Double Tail.`,
    fig: { tail: 'dtpk', dorsal: 'wideshort', anal: 'short' },
    sources: ['hobi'],
  },
  {
    id: 'rosetail', name: 'Rosetail & Feathertail', aka: ['Feathertail', 'RT'], finLength: 'panjang', tags: ['sirip panjang', 'ekstrem'],
    summary: 'Percabangan jari sirip berlebihan sehingga tepi sirip bergelombang seperti kelopak mawar.',
    body: `Rosetail adalah Halfmoon atau Over Halfmoon dengan percabangan jari sirip yang sangat banyak, sehingga tepi sirip berlipat-lipat seperti kelopak mawar. Bila tepinya bergerigi lebih dalam disebut **Feathertail**.

Banyak peternak menghindari bentuk ini karena sirip yang berat membuat ikan sulit berenang, dan sirip mudah robek serta busuk.`,
    fig: { tail: 'rosetail', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
  },
  {
    id: 'round-tail', name: 'Round Tail (RdT)', aka: ['ekor bulat'], finLength: 'panjang', tags: ['sirip panjang'],
    summary: 'Ekor penuh membulat tanpa sudut tajam, seperti kipas bundar.',
    body: `Round Tail mirip Delta, tetapi tepi ekornya membulat penuh tanpa sudut. Sering dianggap bentuk antara yang muncul di anakan Delta atau Halfmoon.`,
    fig: { tail: 'round', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
  },
  {
    id: 'spade-tail', name: 'Spade Tail (ST)', aka: ['ekor sekop'], finLength: 'panjang', tags: ['sirip panjang', 'langka'],
    summary: 'Ekor yang melebar lalu meruncing ke satu titik seperti sekop kartu.',
    body: `Spade Tail melebar dari pangkal, lalu meruncing ke satu titik di tengah, seperti simbol sekop pada kartu remi. Kini jarang dibiakkan secara khusus.`,
    fig: { tail: 'spade', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
  },
  {
    id: 'combtail', name: 'Combtail', aka: ['ekor sisir'], finLength: 'panjang', tags: ['sirip panjang'],
    summary: 'Bentuk antara Crowntail dan Delta/Veiltail: jari sirip sedikit menjulur.',
    body: `Combtail punya selaput sirip yang sedikit berkurang, sehingga jari-jarinya menonjol tipis seperti sisir, tetapi tidak sedalam Crowntail. Umumnya muncul dari persilangan Crowntail dengan tipe sirip penuh.`,
    fig: { tail: 'comb', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
  },
  {
    id: 'dumbo', name: 'Dumbo / Elephant Ear (EE)', aka: ['EE', 'Big Ear', 'kuping gajah'], finLength: 'bervariasi', tags: ['sirip dada', 'Indonesia'],
    summary: 'Sirip dada (pektoral) sangat besar dan lebar, seperti telinga gajah.',
    body: `Pada Dumbo, sirip dada yang biasanya kecil dan bening menjadi sangat lebar, sering putih atau berwarna terang, dan dikibas-kibaskan seperti telinga gajah. Sifat ini dapat dipadukan dengan tipe ekor apa pun, misalnya Dumbo HMPK.

Genetika: Zhang dkk. (2022) menemukan sinyal di kromosom 11 (dekat gugus gen *hoxa*) dan kromosom 19 (kandidat *fbxl15*), serta tidak mendukung gen *kcnh8* yang sebelumnya diusulkan. Pola pewarisan di kalangan hobi sering disebut resesif.`,
    fig: { tail: 'hmpk', dorsal: 'short', anal: 'short', pect: 'dumbo' },
    sources: ['zhang2022', 'hobi'],
    uncertain: 'Pewarisan "resesif" untuk Dumbo adalah klaim hobi; data genom menunjukkan lebih dari satu lokus terlibat.',
  },
  {
    id: 'giant', name: 'Giant & King Betta', aka: ['Giant', 'King', 'cupang raksasa'], finLength: 'biasanya pendek', tags: ['ukuran tubuh'],
    summary: 'Galur cupang berukuran tubuh sangat besar, sampai dua kali ukuran normal.',
    body: `Giant adalah galur yang diseleksi untuk ukuran tubuh. Istilah di kalangan hobi:
- **King**: lebih besar dari cupang biasa, tetapi belum sebesar Giant.
- **Giant**: tumbuh terus sampai kira-kira 2 kali ukuran normal (sering disebut 7–8 cm tubuh atau lebih).

Kebanyakan Giant bersirip pendek (Giant Plakat). Ukuran besar dipengaruhi banyak gen (poligenik), pakan, ruang, dan suhu. Giant sejati tetap tumbuh setelah cupang biasa berhenti tumbuh.`,
    fig: { tail: 'plakat', dorsal: 'short', anal: 'short', scale: 1.15 },
    sources: ['hobi'],
    uncertain: 'Batas ukuran King dan Giant adalah konvensi hobi; tidak ada studi genetika yang memetakan sifat ini.',
  },
  {
    id: 'halfsun', name: 'Halfsun', aka: [], finLength: 'panjang', tags: ['sirip panjang', 'persilangan'],
    summary: 'Persilangan Halfmoon dan Crowntail: bentang 180° dengan jari sirip sedikit menjulur.',
    body: `Halfsun memadukan bentang Halfmoon dengan sedikit pengurangan selaput seperti Crowntail. Tepi ekornya tampak bergerigi halus seperti sinar matahari.`,
    fig: { tail: 'halfsun', dorsal: 'long', anal: 'long' },
    sources: ['hobi'],
  },
  {
    id: 'wild-type', name: 'Tipe liar (wild type)', aka: ['cupang alam'], finLength: 'pendek', tags: ['liar'],
    summary: 'Bentuk sirip asli Betta splendens di alam: pendek, membulat, warna kusam.',
    body: `Betta splendens liar bersirip pendek, berwarna hijau, cokelat, atau abu-abu, dan baru berwarna cerah ketika terpancing atau saat berkembang biak. Semua tipe sirip hias berasal dari bentuk ini lewat seleksi buatan manusia selama ratusan tahun. Lihat [[spesies/betta-splendens|Betta splendens]].`,
    fig: { tail: 'wild', dorsal: 'short', anal: 'short' },
    sources: ['wikiSplendens'],
  },
];
