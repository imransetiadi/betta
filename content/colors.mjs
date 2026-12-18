// Warna (solid) dan pola cupang hias.
// fig: { body, fin, pattern, c2, c3, edge } untuk generator ilustrasi.

export const colors = [
  {
    id: 'merah', name: 'Merah (Red)', kind: 'warna', tags: ['solid', 'pigmen'],
    summary: 'Warna solid paling klasik, dari sel pigmen merah (eritrofor).',
    body: `Cupang merah solid punya lapisan pigmen merah yang menutupi tubuh dan sirip secara merata. Cupang merah yang baik tidak menunjukkan kilau biru di tubuh dan tidak bercampur hitam.

Kelemahan umum: "kilau biru" di pipi atau sisik akibat sel iridofor, serta tepi sirip yang memudar (*red loss* atau garis tepi bening).

Penelitian CRISPR (Palmiotti dkk. 2023) menunjukkan bahwa ikan tanpa gen *alkal2l* yang berfungsi kehilangan sebagian besar kilau biru tubuh dan menjadi sekitar lima kali lebih merah. Artinya, kilau biru dan merah "bersaing" di permukaan tubuh.`,
    fig: { body: '#c8102e', fin: '#d11a2a', pattern: 'solid' },
    sources: ['palmiotti2023', 'hobi'],
  },
  {
    id: 'biru-steel', name: 'Biru Steel (Steel Blue)', kind: 'warna', tags: ['solid', 'iridesen', 'lokus Blue'],
    summary: 'Biru keabu-abuan seperti baja; homozigot pada lokus biru.',
    body: `Steel Blue tampak biru keabuan seperti logam. Pada lokus biru-hijau, Steel Blue dan Turquoise adalah dua homozigot berbeda, sedangkan Royal Blue adalah heterozigotnya (Zhang dkk. 2022). Lihat [[genetika/lokus-biru|Lokus biru (Blue)]].`,
    fig: { body: '#6f8fae', fin: '#7c9cbb', pattern: 'solid', sheen: true },
    sources: ['zhang2022'],
  },
  {
    id: 'biru-royal', name: 'Biru Royal (Royal Blue)', kind: 'warna', tags: ['solid', 'iridesen', 'lokus Blue'],
    summary: 'Biru tua cerah keunguan; heterozigot antara Steel dan Turquoise.',
    body: `Royal Blue berwarna biru pekat yang cerah. Zhang dkk. (2022) menemukan bahwa 27 dari 28 ikan Royal Blue yang diperiksa heterozigot di lokus biru (kromosom 24), dan persilangan Royal × Royal menghasilkan Turquoise : Royal : Steel dengan rasio 1 : 2 : 1. Karena itu Royal Blue tidak bisa "true breeding" (tidak bisa menghasilkan 100% Royal).`,
    fig: { body: '#1d3fbf', fin: '#2546c7', pattern: 'solid', sheen: true },
    sources: ['zhang2022'],
  },
  {
    id: 'turquoise', name: 'Turquoise / Hijau', kind: 'warna', tags: ['solid', 'iridesen', 'lokus Blue'],
    summary: 'Hijau kebiruan; homozigot pada lokus biru, berlawanan dengan Steel.',
    body: `Turquoise (sering disebut "green" bila lebih hijau) adalah homozigot untuk alel yang berlawanan dengan Steel Blue (Zhang dkk. 2022). Persilangan Turquoise × Steel menghasilkan 100% Royal Blue (heterozigot), meskipun warna tampilan sebenarnya juga dipengaruhi gen lain.

Kandidat gen yang diusulkan untuk lokus ini adalah *mthfd1l*, yang terlibat dalam sintesis purin terkait folat. Purin (guanin) adalah bahan kristal pemantul di sel iridofor.`,
    fig: { body: '#18a6a0', fin: '#1fb5ae', pattern: 'solid', sheen: true },
    sources: ['zhang2022'],
  },
  {
    id: 'hitam', name: 'Hitam (Melano, Black Lace, Black Orchid)', kind: 'warna', tags: ['solid', 'melanin'],
    summary: 'Hitam pekat dari melanofor; ada beberapa "jenis hitam" dengan genetika berbeda.',
    body: `Ada beberapa cara cupang menjadi hitam:
- **Melano**: hitam pekat dan beludru. Dalam literatur hobi, betina melano sering dilaporkan **mandul atau kurang subur**, sehingga peternak biasanya mengawinkan jantan melano dengan betina hitam non-melano pembawa gen tersebut.
- **Black Lace**: hitam dengan sirip yang menipis menjadi transparan di tepi; betina umumnya subur.
- **Copper Black / Metallic Black**: dasar hitam dengan kilau tembaga atau metalik.
- **Black Orchid**: hitam dengan "urat" iridesen biru-ungu di sirip.

Studi klasik pewarisan warna (Wallbrunn 1958) sudah membahas sifat hitam, dan model hobi menganggap melano diwariskan secara resesif.`,
    fig: { body: '#111014', fin: '#18161c', pattern: 'solid' },
    sources: ['wallbrunn1958', 'hobi'],
    uncertain: 'Kemandulan betina melano dan pewarisan resesifnya berasal dari literatur hobi dan studi lama; belum ditemukan studi genom modern yang memastikannya.',
  },
  {
    id: 'kuning', name: 'Kuning (Yellow / Non-Red)', kind: 'warna', tags: ['solid', 'pigmen'],
    summary: 'Kuning muncul ketika pigmen merah "hilang" dan lapisan kuning terlihat.',
    body: `Dalam model hobi, kuning disebut *non-red* (NR): ikan tidak mampu menampilkan pigmen merah sehingga lapisan kuning (xantofor) terlihat. Model ini menganggap sifat tersebut resesif. Cupang kuning sering dipakai dalam program koi dan "mustard gas".

Zhang dkk. (2022) menemukan bahwa ikan Merah dan Kuning sama-sama homozigot untuk alel delesi di gen *rnf213* (kromosom 8), sedangkan ikan Oranye sering membawa alel insersi. Jadi perbedaan merah dan kuning tidak terletak di lokus itu.`,
    fig: { body: '#f2c418', fin: '#f6d23a', pattern: 'solid' },
    sources: ['zhang2022', 'hobi'],
    uncertain: 'Model "non-red resesif" adalah model hobi; gen penyebabnya belum dipastikan.',
  },
  {
    id: 'oranye', name: 'Oranye (Orange)', kind: 'warna', tags: ['solid', 'pigmen'],
    summary: 'Oranye cerah, berkaitan dengan varian di gen rnf213 (kromosom 8).',
    body: `Zhang dkk. (2022) menemukan lokus utama untuk warna oranye di kromosom 8. Semua varian yang terkait berada di gen *rnf213*, dengan varian utama berupa insersi/delesi 1 basa di sebuah intron. Ikan Oranye sering membawa alel insersi (A), sedangkan Merah dan Kuning homozigot delesi.`,
    fig: { body: '#f07818', fin: '#f58a2a', pattern: 'solid' },
    sources: ['zhang2022'],
  },
  {
    id: 'putih-opaque', name: 'Putih (Opaque, Platinum White)', kind: 'warna', tags: ['solid', 'iridesen'],
    summary: 'Putih susu atau putih platinum, dari lapisan iridofor yang tebal.',
    body: `Putih pada cupang bukan albino, melainkan hasil lapisan sel pemantul (iridofor) yang tebal dan buram sehingga menutup warna di bawahnya.
- **Opaque / Pastel**: putih susu buram; "pastel" bila warna dasar samar masih terlihat.
- **Platinum White**: putih berkilau logam, sering dari galur metalik atau dragon.

Albino sejati pada cupang sangat jarang dan dilaporkan sulit dipertahankan karena ikan albino cenderung bermasalah penglihatan.`,
    fig: { body: '#f4f1ea', fin: '#f8f6f0', pattern: 'solid' },
    sources: ['hobi'],
    uncertain: 'Klaim tentang albino berasal dari sumber hobi dan belum diverifikasi.',
  },
  {
    id: 'cellophane', name: 'Cellophane & Clear', kind: 'warna', tags: ['solid', 'tanpa pigmen'],
    summary: 'Hampir tanpa pigmen sehingga tubuh tampak merah muda (daging) dan sirip bening.',
    body: `Cellophane kekurangan hampir semua lapisan pigmen. Tubuh tampak merah muda karena darah dan jaringan terlihat menembus kulit, dan siripnya bening seperti plastik. Ikan ini sering menjadi bahan dasar untuk menghasilkan warna putih atau pastel.

Cellophane sering dikacaukan dengan [[warna/kamboja|Cambodian]], yang tubuhnya pucat tetapi siripnya berwarna (biasanya merah).`,
    fig: { body: '#f3d1c6', fin: '#eee8e4', pattern: 'solid', finOpacity: 0.45 },
    sources: ['hobi'],
  },
  {
    id: 'kamboja', name: 'Cambodian (Kamboja)', kind: 'warna', tags: ['pola tubuh', 'resesif', 'sejarah'],
    summary: 'Tubuh pucat berwarna daging dengan sirip berwarna, biasanya merah. Salah satu sifat yang pertama dipelajari secara genetik.',
    body: `Cambodian adalah sifat yang mengurangi pigmen gelap dan iridesen di tubuh, sementara sirip tetap berwarna (biasanya merah). Hasilnya tubuh pucat kemerahmudaan dengan sirip merah.

Sifat Cambodian termasuk sifat pertama yang dipelajari pewarisannya secara Mendel (Lichak dkk. 2022 merangkum studi awal ini, termasuk Wallbrunn 1958). Model yang umum: Cambodian **resesif** (c/c).

Cambodian kini menjadi bagian penting dari pola [[pola/butterfly|butterfly]], [[pola/marble|marble]], dan koi karena tubuh pucatnya menjadi "kanvas".`,
    fig: { body: '#f2c9b5', fin: '#c8102e', pattern: 'solid' },
    sources: ['lichak2022', 'wallbrunn1958', 'hobi'],
  },
  {
    id: 'tembaga', name: 'Tembaga & Metalik (Copper, Metallic, Gold)', kind: 'warna', tags: ['iridesen', 'metalik'],
    summary: 'Kilau logam seperti tembaga, emas, atau platinum dari "gen metalik".',
    body: `Galur Copper diturunkan dengan memasukkan "gen metalik" ke latar Steel Blue (menurut catatan peternak yang dikutip Zhang dkk. 2022). Studi GWAS mereka pada 43 ikan Copper dan 35 Steel Blue menemukan puncak terkuat tumpang tindih dengan lokus biru, ditambah puncak kedua di kromosom 5 pada gen *srgap3*, yang disebut kandidat kuat untuk "gen metalik" Mendel yang dihipotesiskan.

Gen metalik diduga berasal dari persilangan dengan spesies liar seperti *B. imbellis* atau *B. mahachaiensis*. Ini sejalan dengan temuan Kwon dkk. (2022) bahwa 76% cupang hias membawa keturunan dari kedua spesies itu.

Varian di kalangan hobi: Copper, Gold, Platinum, Metallic Blue/Green/Red, "Avatar" (gold/copper pekat).`,
    fig: { body: '#b8733a', fin: '#c98448', pattern: 'solid', sheen: true },
    sources: ['zhang2022', 'kwon2022', 'hobi'],
    uncertain: 'Asal gen metalik dari spesies liar tertentu adalah dugaan hobi yang konsisten dengan data introgresi, tetapi belum dibuktikan untuk gen ini secara khusus.',
  },
  {
    id: 'ungu', name: 'Ungu (Purple / Violet)', kind: 'warna', tags: ['langka'],
    summary: 'Ungu sejati sangat jarang; biasanya merupakan campuran merah dan biru iridesen.',
    body: `Cupang "ungu" atau "violet" biasanya merupakan efek optik dari lapisan merah di bawah kilau biru iridesen. Ungu yang merata dan stabil sulit dibiakkan karena bergantung pada keseimbangan beberapa gen. Banyak ikan yang dijual sebagai ungu sebenarnya Royal Blue atau merah dengan kilau biru.`,
    fig: { body: '#6b2d8f', fin: '#7a3aa0', pattern: 'solid', sheen: true },
    sources: ['hobi'],
    uncertain: 'Mekanisme warna ungu belum dipetakan secara ilmiah.',
  },
  {
    id: 'cokelat', name: 'Chocolate (Cokelat)', kind: 'warna', tags: ['bicolor'],
    summary: 'Tubuh cokelat gelap dengan sirip kuning-oranye.',
    body: `Chocolate adalah kombinasi tubuh gelap kecokelatan (sering dari dasar hitam atau biru gelap) dengan sirip kuning atau oranye. Secara teknis ini termasuk [[pola/bicolor|bicolor]].`,
    fig: { body: '#4a2e1f', fin: '#e8a21a', pattern: 'bicolor' },
    sources: ['hobi'],
  },
  {
    id: 'mustard-gas', name: 'Mustard Gas', kind: 'warna', tags: ['bicolor'],
    summary: 'Tubuh biru atau hijau gelap dengan sirip kuning-oranye bertepi gelap.',
    body: `Mustard Gas adalah bicolor dengan tubuh biru/hijau (sering Steel atau Royal) dan sirip kuning hingga oranye yang dibatasi pita gelap di dekat pangkal. Banyak dibiakkan pada tipe Halfmoon dan Plakat.`,
    fig: { body: '#1f4f7a', fin: '#f0b21e', pattern: 'bicolor', edge: '#1f4f7a' },
    sources: ['hobi'],
  },
];

export const patterns = [
  {
    id: 'bicolor', name: 'Bicolor', kind: 'pola', tags: ['dua warna'],
    summary: 'Tubuh satu warna, sirip warna lain yang kontras.',
    body: `Bicolor punya tubuh dan sirip dengan dua warna berbeda yang kontras, misalnya tubuh biru dengan sirip merah, atau tubuh gelap dengan sirip kuning ([[warna/cokelat|Chocolate]], [[warna/mustard-gas|Mustard Gas]]). Istilah "bicolor" di beberapa standar kontes juga dipakai untuk sirip yang transparan sebagian.`,
    fig: { body: '#1d3fbf', fin: '#c8102e', pattern: 'bicolor' },
    sources: ['hobi'],
  },
  {
    id: 'butterfly', name: 'Butterfly', kind: 'pola', tags: ['pita sirip'],
    summary: 'Sirip berwarna di pangkal dengan pita terang (putih atau bening) yang tegas di bagian tepi.',
    body: `Butterfly menampilkan batas tegas di sirip: bagian dalam berwarna sama seperti tubuh, lalu pita terang di luar. Butterfly yang ideal membagi sirip kira-kira 50:50 dengan garis batas yang rapi.

Pola ini terkenal sulit "dikunci". Ekspresinya bervariasi antaranak, dan sering berubah seiring umur karena berkaitan dengan gen [[pola/marble|marble]] di beberapa galur.`,
    fig: { body: '#c8102e', fin: '#c8102e', pattern: 'butterfly', c2: '#f7f3ee' },
    sources: ['hobi'],
    uncertain: 'Model pewarisan butterfly (gen "Bf") dan kaitannya dengan marble adalah model hobi.',
  },
  {
    id: 'marble', name: 'Marble (Marmer)', kind: 'pola', tags: ['berubah warna', 'mosaik'],
    summary: 'Bercak warna tidak beraturan yang bisa berubah seumur hidup ikan.',
    body: `Ikan marble memiliki bercak gelap dan terang yang tidak beraturan, dan polanya dapat berubah berkali-kali seumur hidup. Seekor ikan putih bisa berubah menjadi hitam, merah, atau berbintik dalam hitungan minggu.

Di kalangan hobi, marble sering dijelaskan sebagai **"jumping gene"** (transposon). Ini adalah hipotesis, bukan temuan yang sudah dibuktikan.

Bukti ilmiah: Zhang dkk. (2022) memperlakukan marble, koi, candy, galaxy, dan lemon sebagai satu kelompok fenotipe **mosaik**, dan menemukan sembilan lokus di delapan kromosom. Artinya, sifat ini **poligenik**. Gen kandidatnya meliputi *slc39a7*, *chs3*, *chs8*, *col11a2*, *tubb*, dan *plec*.`,
    fig: { body: '#f2ede6', fin: '#f2ede6', pattern: 'marble', c2: '#16141a', c3: '#1d3fbf' },
    sources: ['zhang2022', 'hobi'],
    uncertain: 'Hipotesis transposon ("jumping gene") belum dibuktikan.',
  },
  {
    id: 'koi', name: 'Koi', kind: 'pola', tags: ['mosaik', 'marble'],
    summary: 'Pola mirip ikan koi: bercak merah, hitam, dan putih, turunan dari marble.',
    body: `Koi adalah varian [[pola/marble|marble]] yang diseleksi untuk menampilkan bercak merah, hitam, dan putih (atau kuning/oranye) seperti ikan koi. Karena didasari marble, pola koi bisa berubah seiring waktu. Hampir semua koi yang dijual bertipe Halfmoon Plakat.`,
    fig: { body: '#f4f0ea', fin: '#f4f0ea', pattern: 'koi', c2: '#d1161f', c3: '#121116' },
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'galaxy-koi', name: 'Galaxy Koi', kind: 'pola', tags: ['mosaik', 'iridesen'],
    summary: 'Koi dengan taburan sisik iridesen seperti bintang.',
    body: `Galaxy Koi adalah koi yang dipadukan dengan sisik-sisik iridesen (biru/hijau/putih metalik) yang tersebar seperti bintang di langit. Biasanya berasal dari persilangan koi dengan galur dragon atau metalik.`,
    fig: { body: '#f4f0ea', fin: '#f4f0ea', pattern: 'koi', c2: '#d1161f', c3: '#121116', stars: true },
    sources: ['hobi'],
  },
  {
    id: 'nemo', name: 'Nemo', kind: 'pola', tags: ['mosaik', 'marble'],
    summary: 'Varian koi/marble berwarna oranye, kuning, merah, dan hitam, mengingatkan pada ikan badut.',
    body: `Nemo adalah nama dagang untuk cupang marble dengan dominasi oranye-kuning-merah dan bercak hitam. Polanya juga bisa berubah seiring umur.`,
    fig: { body: '#f6a21b', fin: '#f6a21b', pattern: 'koi', c2: '#e4321b', c3: '#121116' },
    sources: ['hobi'],
  },
  {
    id: 'dragon', name: 'Dragon Scale (Sisik Naga)', kind: 'pola', tags: ['iridesen', 'metalik', 'sisik'],
    summary: 'Sisik tebal putih-metalik seperti baju zirah yang menutup tubuh berwarna.',
    body: `Dragon memiliki lapisan iridofor yang sangat tebal pada sisik, sehingga tubuh tampak dilapisi zirah putih perak, sementara sirip tetap berwarna (misalnya Red Dragon). Pola ini muncul sekitar awal 2000-an dan diduga melibatkan gen metalik dari persilangan dengan spesies liar.

Catatan kesehatan: lapisan yang terlalu tebal kadang menutupi mata ("dragon eye" atau buta sebagian). Peternak yang bertanggung jawab menghindari seleksi ekstrem ini.`,
    fig: { body: '#c8102e', fin: '#c8102e', pattern: 'dragon', c2: '#f4f6f8' },
    sources: ['hobi'],
    uncertain: 'Waktu munculnya dragon dan dugaan asal gen metaliknya berasal dari sumber hobi.',
  },
  {
    id: 'samurai', name: 'Samurai', kind: 'pola', tags: ['iridesen', 'sisik'],
    summary: 'Tubuh gelap dengan sisik metalik bertepi gelap, seperti baju zirah samurai.',
    body: `Samurai memiliki sisik iridesen (biasanya biru-perak) yang tepinya tetap gelap, sehingga tubuh tampak berpola sisik seperti zirah. Biasanya muncul dari galur dragon atau metalik pada dasar hitam.`,
    fig: { body: '#141218', fin: '#141218', pattern: 'samurai', c2: '#9fc3e6' },
    sources: ['hobi'],
  },
  {
    id: 'full-mask', name: 'Full Mask', kind: 'pola', tags: ['iridesen', 'kepala'],
    summary: 'Kilau iridesen menutup kepala hingga moncong, sehingga wajah tidak gelap.',
    body: `Pada cupang biasa, kepala cenderung gelap. Pada Full Mask, iridesen tubuh meluas ke kepala dan moncong sehingga seluruh tubuh tampak satu warna. Sifat ini diduga berasal dari persilangan dengan *B. mahachaiensis* yang secara alami bermuka iridesen.`,
    fig: { body: '#1d3fbf', fin: '#1d3fbf', pattern: 'solid', mask: true, sheen: true },
    sources: ['kwon2022', 'hobi'],
    uncertain: 'Kaitan full mask dengan B. mahachaiensis adalah dugaan hobi; Kwon dkk. (2022) hanya menunjukkan introgresi dari spesies ini secara umum.',
  },
  {
    id: 'grizzle', name: 'Grizzle', kind: 'pola', tags: ['bintik'],
    summary: 'Bintik atau semburat halus warna gelap dan terang yang bercampur di sirip.',
    body: `Grizzle menampilkan campuran halus dua warna (misalnya gelap dan terang) di sirip, seperti taburan merica. Sering dikaitkan dengan galur marble.`,
    fig: { body: '#3a2f6b', fin: '#cfc8e8', pattern: 'grizzle', c2: '#3a2f6b' },
    sources: ['hobi'],
  },
  {
    id: 'multicolor', name: 'Multicolor', kind: 'pola', tags: ['banyak warna'],
    summary: 'Tiga warna atau lebih yang tidak masuk pola baku.',
    body: `Multicolor adalah kategori untuk ikan dengan tiga warna atau lebih yang tidak membentuk pola standar seperti butterfly atau koi. Di kontes biasanya masuk kelas tersendiri.`,
    fig: { body: '#1d3fbf', fin: '#c8102e', pattern: 'multicolor', c2: '#f2c418', c3: '#f7f3ee' },
    sources: ['hobi'],
  },
  {
    id: 'thai-flag', name: 'Thai Flag', kind: 'pola', tags: ['pita sirip'],
    summary: 'Sirip berpita merah, putih, dan biru, seperti bendera Thailand.',
    body: `Thai Flag adalah variasi butterfly dengan pita warna seperti bendera Thailand: biru di tubuh dan pangkal sirip, lalu pita putih dan merah ke arah tepi.`,
    fig: { body: '#1d3fbf', fin: '#1d3fbf', pattern: 'butterfly', c2: '#f7f3ee', c3: '#c8102e' },
    sources: ['hobi'],
  },
  {
    id: 'piebald', name: 'Piebald', kind: 'pola', tags: ['kepala'],
    summary: 'Wajah dan kepala pucat (tanpa pigmen) pada tubuh berwarna gelap.',
    body: `Piebald menampilkan wajah pucat berwarna daging, sedangkan bagian tubuh lainnya berwarna. Pola ini berkaitan dengan galur marble atau cellophane.`,
    fig: { body: '#1a1720', fin: '#1a1720', pattern: 'piebald', c2: '#f2c9b5' },
    sources: ['hobi'],
  },
  {
    id: 'candy', name: 'Candy', kind: 'pola', tags: ['mosaik', 'marble'],
    summary: 'Varian marble/koi berwarna cerah seperti permen, tanpa dominasi hitam.',
    body: `Candy adalah nama dagang untuk ikan mosaik (marble) dengan kombinasi warna cerah: merah, kuning, biru, dan putih. Zhang dkk. (2022) menyebut candy sebagai salah satu nama dagang untuk fenotipe mosaik yang poligenik.`,
    fig: { body: '#f4f0ea', fin: '#f4f0ea', pattern: 'koi', c2: '#e4321b', c3: '#1d3fbf' },
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'dalmatian', name: 'Dalmatian', kind: 'pola', tags: ['bintik'],
    summary: 'Sirip terang dengan bintik-bintik merah atau gelap seperti anjing dalmatian.',
    body: `Dalmatian biasanya bertubuh terang dengan bintik kecil berwarna (sering merah) yang tersebar di sirip. Umumnya berasal dari galur marble atau orange dalmatian.`,
    fig: { body: '#f4e8d8', fin: '#f6efe4', pattern: 'dalmatian', c2: '#d1161f' },
    sources: ['hobi'],
  },
];
