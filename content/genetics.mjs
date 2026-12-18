// Genetika cupang. Entri kategori "genetika".
// `loci` dipakai kalkulator Punnett interaktif (src/assets/app.js).

export const loci = [
  {
    id: 'blue', name: 'Lokus biru (Steel / Royal / Turquoise)', evidence: 'ilmiah',
    alleles: [{ s: 'T', d: 'alel turquoise' }, { s: 'S', d: 'alel steel' }],
    pheno: { TT: 'Turquoise / hijau', TS: 'Royal Blue', SS: 'Steel Blue' },
    note: 'Kodominan: heterozigot (Royal) berbeda dari kedua homozigot. Zhang dkk. 2022.',
  },
  {
    id: 'cambodian', name: 'Cambodian', evidence: 'klasik',
    alleles: [{ s: 'C', d: 'normal (dominan)' }, { s: 'c', d: 'cambodian (resesif)' }],
    pheno: { CC: 'Normal', Cc: 'Normal (pembawa cambodian)', cc: 'Cambodian: tubuh pucat, sirip berwarna' },
    note: 'Model resesif klasik (studi Mendel awal, dirangkum Lichak dkk. 2022).',
  },
  {
    id: 'finlength', name: 'Panjang sirip (panjang vs pendek)', evidence: 'ilmiah',
    alleles: [{ s: 'L', d: 'sirip panjang (dominan)' }, { s: 'l', d: 'sirip pendek' }],
    pheno: { LL: 'Sirip panjang', Ll: 'Sirip panjang (pembawa pendek)*', ll: 'Sirip pendek (plakat)' },
    note: 'Lucas 1968 (dikutip Zhang dkk. 2022): sirip panjang dominan. Lokus utama di kromosom 14 (kcnj15). *Di praktik, heterozigot sering tampak sebagai sirip "setengah panjang" sehingga dominansinya tidak selalu penuh.',
  },
  {
    id: 'doubletail', name: 'Double Tail', evidence: 'hobi',
    alleles: [{ s: 'D', d: 'single tail (dominan)' }, { s: 'd', d: 'double tail (resesif)' }],
    pheno: { DD: 'Single tail', Dd: 'Single tail (pembawa DT)', dd: 'Double tail' },
    note: 'Model hobi; ekspresi pada pembawa kadang berupa sirip punggung lebih lebar.',
  },
  {
    id: 'melano', name: 'Melano (hitam)', evidence: 'hobi',
    alleles: [{ s: 'M', d: 'normal (dominan)' }, { s: 'm', d: 'melano (resesif)' }],
    pheno: { MM: 'Normal', Mm: 'Normal (pembawa melano)', mm: 'Hitam melano (betina sering kurang subur)' },
    note: 'Model hobi. Betina mm dilaporkan sering mandul atau kurang subur.',
  },
  {
    id: 'nonred', name: 'Non-red (kuning)', evidence: 'hobi',
    alleles: [{ s: 'R', d: 'merah tampil (dominan)' }, { s: 'r', d: 'non-red (resesif)' }],
    pheno: { RR: 'Merah dapat tampil', Rr: 'Merah dapat tampil (pembawa kuning)', rr: 'Kuning / non-red' },
    note: 'Model hobi; gen penyebab belum dipetakan.',
  },
];

export const genetics = [
  {
    id: 'dasar-genetika', name: 'Dasar genetika: gen, alel, genotipe, fenotipe',
    tags: ['dasar', 'Mendel', 'genotipe', 'fenotipe'],
    summary: 'Konsep dasar untuk memahami pewarisan warna dan sirip cupang.',
    body: `**Gen** adalah potongan DNA yang membawa instruksi untuk suatu sifat. Posisi gen di kromosom disebut **lokus**. Satu gen bisa punya beberapa versi yang disebut **alel**.

Cupang adalah hewan diploid: setiap individu membawa **dua salinan** setiap gen, satu dari induk jantan dan satu dari induk betina.

- **Genotipe**: susunan alel yang dibawa ikan, misalnya *Cc*. Genotipe tidak terlihat langsung.
- **Fenotipe**: sifat yang tampak, misalnya "tubuh pucat, sirip merah". Fenotipe = genotipe + pengaruh lingkungan (pakan, suhu, air, umur, stres).
- **Homozigot**: kedua alel sama (*CC* atau *cc*).
- **Heterozigot**: kedua alel berbeda (*Cc*). Ikan heterozigot untuk sifat resesif disebut **pembawa (carrier)**.

Pola pewarisan:
- **Dominan penuh**: satu alel dominan cukup untuk menampilkan sifat. *CC* dan *Cc* tampak sama.
- **Resesif**: sifat hanya tampak bila kedua alel resesif (*cc*). Dua induk normal yang sama-sama pembawa bisa menghasilkan sekitar 25% anakan cc.
- **Kodominan / dominan tidak penuh**: heterozigot tampak berbeda dari kedua homozigot. Contoh terbaik pada cupang adalah [[genetika/lokus-biru|lokus biru]]: Turquoise × Steel → Royal.
- **Poligenik**: sifat dikendalikan banyak gen sekaligus, misalnya [[genetika/mosaik-marble|marble]], ukuran Giant, dan bentuk Halfmoon. Rasio Mendel sederhana tidak berlaku.
- **Epistasis**: satu gen menutupi efek gen lain. Contohnya, lapisan iridofor tebal (opaque/dragon) dapat menutupi warna di bawahnya, sehingga genotipe warna dasar "tersembunyi".

Ingat: banyak "gen" yang beredar di komunitas hobi (misalnya Bf untuk butterfly atau Mb untuk marble) adalah **model kerja peternak**, bukan gen yang sudah dipetakan. Situs ini memberi label *ilmiah*, *klasik*, atau *model hobi* pada setiap lokus.`,
    sources: ['zhang2022', 'lichak2022', 'hobi'],
  },
  {
    id: 'punnett', name: 'Tabel Punnett & kalkulator persilangan',
    tags: ['Punnett', 'persilangan', 'rasio', 'kalkulator'],
    summary: 'Cara menghitung peluang anakan, lengkap dengan kalkulator interaktif.',
    interactive: 'punnett',
    body: `Tabel Punnett adalah kotak sederhana untuk memperkirakan peluang genotipe anakan. Alel dari induk jantan ditulis di atas, alel dari induk betina di samping, lalu setiap kotak diisi gabungan keduanya.

Contoh: dua induk Royal Blue (*TS* × *TS*):

| | T | S |
|---|---|---|
| **T** | TT (Turquoise) | TS (Royal) |
| **S** | TS (Royal) | SS (Steel) |

Hasilnya 25% Turquoise, 50% Royal, 25% Steel (1 : 2 : 1), persis seperti yang diamati Zhang dkk. (2022).

Contoh resesif: dua induk normal pembawa Cambodian (*Cc* × *Cc*) menghasilkan 25% *CC*, 50% *Cc*, dan 25% *cc* (Cambodian). Dua pertiga anakan yang tampak normal adalah pembawa.

**Persilangan dua sifat (dihibrid):** bila dua lokus terletak di kromosom berbeda (tidak terpaut), rasio klasik F2 untuk dua sifat dominan-resesif adalah 9 : 3 : 3 : 1. Kalkulator di bawah juga bisa menghitung dua lokus sekaligus.

Catatan penting:
- Rasio adalah **peluang**, bukan jaminan. Dengan 30 anakan, angka sebenarnya bisa meleset jauh dari 25%.
- Lokus yang berdekatan di kromosom yang sama (terpaut) tidak mengikuti 9 : 3 : 3 : 1. Contohnya, lokus biru dan sinyal tembaga tumpang tindih di kromosom 24.
- Banyak sifat cupang poligenik atau ekspresinya dipengaruhi lingkungan.`,
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'lapisan-warna', name: 'Sel pigmen & lapisan warna',
    tags: ['kromatofor', 'iridofor', 'melanofor', 'xantofor', 'eritrofor'],
    summary: 'Warna cupang berasal dari beberapa jenis sel pigmen yang bertumpuk di kulit.',
    figure: 'layers',
    body: `Warna ikan berasal dari sel khusus bernama **kromatofor**. Pada cupang, jenis yang penting adalah:

- **Melanofor**: berisi melanin hitam-cokelat. Menghasilkan hitam, gelap, dan bayangan.
- **Xantofor**: berisi pigmen kuning (karotenoid/pteridin). Menghasilkan kuning.
- **Eritrofor**: pigmen merah (karotenoid). Menghasilkan merah dan oranye.
- **Iridofor**: tidak berpigmen, berisi kristal guanin yang memantulkan cahaya. Menghasilkan biru, hijau, turquoise, kilau metalik, dan putih buram.

Komunitas hobi sering memakai **model empat lapisan**: dari dalam ke luar kuning, hitam, merah, lalu iridesen. Warna yang tampak bergantung pada lapisan mana yang hadir, setebal apa, dan mana yang menutupi yang lain. Contohnya, Cellophane kekurangan hampir semua lapisan; Kuning kehilangan merah dan hitam; Dragon punya iridofor yang sangat tebal.

Model empat lapisan berguna untuk berpikir, tetapi penyederhanaan. Penelitian perkembangan embrio cupang menunjukkan pola pigmentasi yang bervariasi sejak larva, dan penelitian CRISPR menunjukkan interaksi antar-lapisan: tanpa gen *alkal2l*, iridofor biru berkurang drastis dan permukaan merah meningkat sekitar lima kali (Palmiotti dkk. 2023).`,
    sources: ['palmiotti2023', 'hobi'],
    uncertain: 'Urutan "empat lapisan" adalah model hobi, bukan hasil histologi yang dirujuk di sini.',
  },
  {
    id: 'lokus-biru', name: 'Lokus biru: Steel, Royal, Turquoise', locus: 'blue',
    tags: ['kodominan', 'iridofor', 'kromosom 24', 'mthfd1l'], evidence: 'ilmiah',
    summary: 'Satu lokus kodominan di kromosom 24 menentukan Steel, Royal, dan Turquoise.',
    body: `Zhang dkk. (2022) memetakan warna biru-hijau ke **satu lokus di kromosom 24** dengan pola **kodominan**:

| Genotipe | Fenotipe |
|---|---|
| TT | Turquoise / hijau |
| TS | Royal Blue |
| SS | Steel Blue |

Bukti: persilangan Royal × Royal menghasilkan Turquoise, Royal, dan Steel dengan rasio 1 : 2 : 1, dan 27 dari 28 ikan Royal yang diperiksa heterozigot.

Konsekuensi untuk peternak:
- Royal Blue tidak bisa dibuat 100% murni.
- Cara tercepat menghasilkan 100% Royal adalah menyilangkan Turquoise × Steel.
- Turquoise × Turquoise dan Steel × Steel bisa "true breeding" untuk lokus ini.

Gen kandidat: *mthfd1l* (sintesis purin terkait folat; guanin adalah bahan kristal iridofor). Wilayah ini juga tumpang tindih dengan sinyal warna tembaga.

Catatan sejarah: studi klasik Wallbrunn (1958) juga memodelkan biru dengan dua alel. Penamaan genotipe dalam literatur lama dan hobi tidak selalu sama dengan temuan genom terbaru. Situs ini mengikuti Zhang dkk. (2022).`,
    sources: ['zhang2022', 'wallbrunn1958'],
  },
  {
    id: 'lokus-kamboja', name: 'Cambodian', locus: 'cambodian',
    tags: ['resesif', 'klasik'], evidence: 'klasik',
    summary: 'Sifat resesif klasik yang memucatkan tubuh tetapi mempertahankan warna sirip.',
    body: `Cambodian (*c*) termasuk sifat cupang yang pertama dipelajari secara Mendel (dirangkum Lichak dkk. 2022). Ikan *cc* bertubuh pucat kemerahmudaan dengan sirip berwarna, biasanya merah.

- *CC* × *cc* → 100% *Cc* (tampak normal, semua pembawa).
- *Cc* × *Cc* → 25% Cambodian.
- *Cc* × *cc* → 50% Cambodian.

Cambodian dipakai luas sebagai "kanvas" untuk pola butterfly, marble, dan koi. Gen penyebabnya belum dipastikan dalam studi genom yang dirujuk di sini.`,
    figureFish: { body: '#f2c9b5', fin: '#c8102e', pattern: 'solid', tail: 'veiltail' },
    sources: ['lichak2022', 'wallbrunn1958'],
  },
  {
    id: 'oranye-rnf213', name: 'Oranye dan gen rnf213', tags: ['kromosom 8', 'rnf213'], evidence: 'ilmiah',
    summary: 'Varian 1 basa di gen rnf213 berkaitan dengan warna oranye.',
    body: `Zhang dkk. (2022) menemukan lokus utama warna oranye di kromosom 8. Semua varian terkait berada di dalam gen *rnf213*. Varian utamanya adalah insersi/delesi 1 basa di intron:
- Ikan **Merah** dan **Kuning** homozigot untuk alel delesi.
- Ikan **Oranye** sering membawa alel insersi (A).

Jadi oranye bukan sekadar "merah muda" atau "kuning tua", melainkan memiliki dasar genetik tersendiri.`,
    sources: ['zhang2022'],
  },
  {
    id: 'metalik', name: 'Gen metalik & tembaga', tags: ['srgap3', 'kromosom 5', 'introgresi'], evidence: 'ilmiah',
    summary: 'Kilau tembaga berkaitan dengan lokus biru dan gen kandidat srgap3.',
    body: `Galur Copper dibuat dengan memasukkan "gen metalik" ke latar Steel Blue. GWAS pada 43 ikan Copper dan 35 Steel Blue menemukan:
- puncak terkuat yang tumpang tindih dengan [[genetika/lokus-biru|lokus biru]] (kromosom 24);
- puncak kedua di kromosom 5, pada gen *srgap3*, yang oleh penulis disebut kandidat kuat untuk "gen metalik" Mendel yang selama ini dihipotesiskan peternak (Zhang dkk. 2022).

Di kalangan hobi, gen metalik dianggap dominan tidak penuh: satu salinan memberi kilau, dua salinan memberi kilau lebih kuat.`,
    sources: ['zhang2022', 'hobi'],
    uncertain: 'Pola "dominan tidak penuh" untuk metalik adalah model hobi.',
  },
  {
    id: 'mosaik-marble', name: 'Marble, koi, dan pola mosaik', tags: ['poligenik', 'transposon', 'marble'], evidence: 'ilmiah',
    summary: 'Pola mosaik ternyata poligenik: sembilan lokus di delapan kromosom.',
    body: `Marble (dan nama dagangnya: koi, candy, galaxy, lemon) adalah pola bercak yang dapat berubah seumur hidup.

Hipotesis hobi yang populer adalah **transposon** atau *jumping gene*: elemen DNA yang berpindah dan menyalakan atau mematikan pigmen di sel tertentu. Hipotesis ini masuk akal tetapi **belum dibuktikan**.

Bukti genom (Zhang dkk. 2022): fenotipe mosaik terkait dengan **sembilan lokus di delapan kromosom**, dengan gen kandidat yang berhubungan dengan pigmentasi seperti *slc39a7*, *chs3*, *chs8*, *col11a2*, *tubb*, dan *plec*. Jadi marble bukan sifat satu gen.

Konsekuensi praktis: hasil persilangan marble sangat sulit diprediksi, dan warna anakan dapat berubah sampai dewasa.`,
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'sirip-panjang', name: 'Gen sirip panjang', locus: 'finlength', tags: ['kcnj15', 'kromosom 14', 'dominan'], evidence: 'ilmiah',
    summary: 'Sirip panjang dominan dan dikendalikan lokus kuat di kromosom 14 (kcnj15).',
    body: `Lucas (1968, dikutip Zhang dkk. 2022) melaporkan bahwa sirip panjang dominan terhadap sirip pendek.

Zhang dkk. (2022) menemukan lokus yang sangat kuat di **kromosom 14** dengan tiga varian yang terpaut erat: satu di *smg8* dan satu di ujung 3′ UTR gen **kcnj15**. *kcnj15* diekspresikan tinggi pada ikan bersirip panjang dan hampir tidak terdeteksi pada ikan bersirip pendek. Penulis lebih condong pada *kcnj15*, gen saluran kalium. Menariknya, gen saluran kalium juga dikenal memengaruhi panjang sirip pada zebrafish.

Praktik peternak: persilangan sirip panjang × plakat sering menghasilkan anakan F1 bersirip "menengah" (sering disebut *HMPK panjang*), lalu F2 memisah.`,
    sources: ['zhang2022', 'hobi'],
    uncertain: 'Kaitan gen kalium dengan panjang sirip pada zebrafish ditulis dari pengetahuan umum, bukan dari sumber yang dirujuk di sini.',
  },
  {
    id: 'bentuk-ekor', name: 'Genetika bentuk ekor: Veil, Halfmoon, Crown', tags: ['frmd6', 'kromosom 22', 'kromosom 16'], evidence: 'ilmiah',
    summary: 'Beberapa wilayah genom membedakan Veiltail, Halfmoon, dan Crowntail.',
    body: `Dua studi genom besar tahun 2022 memetakan perbedaan bentuk ekor:

| Perbandingan | Wilayah genom | Kandidat |
|---|---|---|
| Veiltail vs Halfmoon | kromosom 16 | gen-gen *zinc finger* |
| Halfmoon vs Crowntail | kromosom 2 | dekat *a0zsk3* dan *cep70* (mungkin regulator) |
| Crowntail vs Veiltail | kromosom 22 | *frmd6* |
| Veil vs Crown (Kwon dkk.) | kromosom 22 dan 24 | *frmd6*; *tfap2b*, *tfap2d* |

Kesimpulan Kwon dkk. (2022): **tidak ada satu "gen crowntail"**. Bentuk mahkota adalah hasil kombinasi beberapa lokus. Halfmoon juga diperlakukan sebagai sifat poligenik oleh peternak, sehingga bentang 180° sulit diwariskan secara konsisten.`,
    sources: ['zhang2022', 'kwon2022'],
  },
  {
    id: 'double-tail', name: 'Double Tail', locus: 'doubletail', tags: ['resesif', 'model hobi'], evidence: 'hobi',
    summary: 'Ekor ganda diwariskan secara resesif menurut model hobi.',
    body: `Model hobi: *dd* menghasilkan ekor ganda, sedangkan *Dd* adalah single tail pembawa (kadang dengan sirip punggung sedikit lebih lebar). Dua pembawa menghasilkan sekitar 25% Double Tail.

Gen penyebabnya belum dipetakan dalam studi genom yang dirujuk di sini. Lihat [[sirip/double-tail|tipe sirip Double Tail]].`,
    sources: ['hobi'],
  },
  {
    id: 'dumbo-genetika', name: 'Dumbo (sirip dada besar)', tags: ['hoxa', 'kromosom 11', 'fbxl15'], evidence: 'ilmiah',
    summary: 'Sirip dada besar terkait dengan wilayah dekat gugus hoxa (kromosom 11) dan fbxl15 (kromosom 19).',
    body: `Zhang dkk. (2022) menemukan sinyal untuk sirip dada Dumbo di kromosom 11, dekat gugus gen *hoxa* (gen pengatur pola tubuh), dan di kromosom 19 dengan kandidat *fbxl15*. Mereka tidak mendukung gen *kcnh8* yang sebelumnya diusulkan sebagai penyebab.

Di kalangan hobi Dumbo sering disebut resesif. Data genom menunjukkan lebih dari satu lokus berperan.`,
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'melano', name: 'Melano & jenis hitam', locus: 'melano', tags: ['resesif', 'melanin', 'model hobi'], evidence: 'hobi',
    summary: 'Hitam melano resesif dengan betina yang sering kurang subur.',
    body: `Model hobi: hitam melano bersifat resesif (*mm*). Betina melano dilaporkan sering mandul atau kurang subur, sehingga strategi umum adalah:
- Jantan melano (*mm*) × betina pembawa (*Mm*) → 50% melano, 50% pembawa.
- Atau jantan melano × betina Black Lace atau Black Orchid.

Jenis hitam lain (Black Lace, Copper Black) memakai jalur genetik berbeda dan betinanya subur. Lihat [[warna/hitam|Hitam]].`,
    sources: ['wallbrunn1958', 'hobi'],
    uncertain: 'Semua klaim di halaman ini berasal dari model hobi dan studi lama, belum dari studi genom modern.',
  },
  {
    id: 'non-red', name: 'Non-red (kuning)', locus: 'nonred', tags: ['resesif', 'model hobi'], evidence: 'hobi',
    summary: 'Kuning dianggap resesif karena pigmen merah tidak tampil.',
    body: `Model hobi menyebut kuning sebagai *non-red* (*rr*), sehingga dua ikan kuning seharusnya menghasilkan 100% kuning. Namun di praktik, ekspresinya bisa bervariasi, dan sering muncul "kuning kotor" dengan sedikit merah atau hitam.

Data genom: Merah dan Kuning sama-sama homozigot delesi di *rnf213*, sehingga perbedaan keduanya terletak di gen lain yang belum dipetakan (Zhang dkk. 2022).`,
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'penentuan-kelamin', name: 'Penentuan jenis kelamin (dmrt1)', tags: ['XY', 'dmrt1', 'kelamin'], evidence: 'ilmiah',
    summary: 'Cupang hias memakai sistem XY dengan dmrt1 sebagai gen utama, tetapi penetrasinya tidak sempurna.',
    body: `Kwon dkk. (2022) menemukan bahwa **dmrt1** adalah gen utama penentu jenis kelamin pada cupang hias. Jantan umumnya XY dan betina XX.

Namun penetrasinya **tidak sempurna**, terutama pada populasi liar: sekitar 50% ikan liar XX ternyata betina, sisanya jantan. Artinya, faktor lain (genetik atau lingkungan, misalnya suhu) ikut menentukan jenis kelamin.

Praktis untuk peternak: rasio jantan dan betina dalam satu tetasan sering tidak 50:50.`,
    sources: ['kwon2022'],
    uncertain: 'Peran suhu dalam rasio kelamin cupang hias disebut sebagai kemungkinan; tidak dipastikan oleh sumber yang dirujuk.',
  },
  {
    id: 'genom', name: 'Genom cupang', tags: ['genom', 'DNA'], evidence: 'ilmiah',
    summary: 'Genom sekitar 440–450 juta basa, salah satu genom vertebrata paling ringkas.',
    body: `Genom *Betta splendens* berukuran sekitar **440–450 Mb** (juta pasangan basa), salah satu genom vertebrata paling ringkas (Lichak dkk. 2022). Genom tingkat kromosom pertama diterbitkan pada 2018, dan genom rujukan dari ikan liar dipakai Kwon dkk. (2022).

Ukuran genom yang kecil, waktu generasi singkat (dewasa kelamin sekitar 10 minggu di laboratorium), dan banyaknya varietas membuat cupang menjadi model yang menarik untuk penelitian genetika warna, sirip, dan perilaku agresif.`,
    sources: ['lichak2022', 'kwon2022', 'wikiSplendens'],
  },
  {
    id: 'crispr', name: 'Penyuntingan gen (CRISPR) pada cupang', tags: ['CRISPR', 'alkal2l', 'bco1l', 'mitfa'], evidence: 'ilmiah',
    summary: 'Percobaan CRISPR membuktikan peran alkal2l pada warna biru dan pentingnya bco1l untuk kelangsungan hidup.',
    body: `Palmiotti dkk. (2023) melakukan penyuntingan gen pada cupang:
- **alkal2l** (knockout): ikan homozigot hanya memiliki sekitar 25% luas biru tubuh dibanding ikan normal, sekitar lima kali lebih merah, dan tampak lebih gelap. Heterozigot tampak normal, jadi efeknya resesif. Kesimpulannya, *alkal2l* diperlukan untuk iridesen biru.
- **bco1l** (knockout): dari 55 anakan F3 tidak ada yang homozigot (19 normal, 36 heterozigot), menandakan hilangnya gen ini mematikan. Heterozigot tidak berubah warna.
- **mitfa**: dipakai sebagai kontrol efisiensi; penyisipan GFP berhasil menandai prekursor melanofor pada 26–30% embrio yang disuntik.

Gen *alkal2l* dan *bco1l* dipilih karena sebelumnya dipetakan Kwon dkk. (2022) sebagai kandidat perbedaan biru vs merah.`,
    sources: ['palmiotti2023', 'kwon2022'],
  },
  {
    id: 'genetika-domestikasi', name: 'Genom dan sejarah domestikasi', tags: ['domestikasi', 'introgresi', 'bottleneck'], evidence: 'ilmiah',
    summary: 'Cupang hias melewati penyempitan populasi sekitar 400 tahun lalu dan membawa gen dari spesies liar lain.',
    body: `Kwon dkk. (2022) mengurutkan genom 98 ikan dari lima spesies kompleks splendens (37 cupang hias dan 58 ikan liar):
- Cupang hias mengalami **penyempitan populasi (bottleneck)** kuat sekitar 680 generasi lalu, atau kira-kira **400 tahun** (rentang ketidakpastian 160–1.670 tahun).
- **76%** cupang hias (28 dari 37) membawa keturunan dari ***B. imbellis*** dan ***B. mahachaiensis***. Aliran gen juga terjadi sebaliknya, dari cupang hias ke populasi liar.
- Sumber lain (Wikipedia) menyebut domestikasi di Thailand tengah dimulai lebih dari 1.000 tahun lalu. Perbedaan ini wajar karena metode dan definisi "awal domestikasi" berbeda.

Zhang dkk. (2022) menyimpulkan bahwa semua ras cupang hias kemungkinan didomestikasi dari kelompok *B. splendens* liar yang sama, dan cupang domestik paling awal adalah **ras aduan**.`,
    sources: ['kwon2022', 'zhang2022', 'wikiSplendens'],
  },
  {
    id: 'tabel-persilangan', name: 'Tabel hasil persilangan umum',
    tags: ['persilangan', 'rasio', 'breeding'],
    summary: 'Ringkasan perkiraan hasil persilangan yang sering dilakukan peternak.',
    body: `Perkiraan di bawah memakai model satu lokus. Hasil nyata bisa berbeda karena gen lain dan lingkungan.

| Induk ♂ | Induk ♀ | Perkiraan anakan | Dasar |
|---|---|---|---|
| Royal (TS) | Royal (TS) | 25% Turquoise, 50% Royal, 25% Steel | ilmiah |
| Turquoise (TT) | Steel (SS) | 100% Royal | ilmiah |
| Royal (TS) | Steel (SS) | 50% Royal, 50% Steel | ilmiah |
| Royal (TS) | Turquoise (TT) | 50% Royal, 50% Turquoise | ilmiah |
| Sirip panjang (LL) | Plakat (ll) | 100% Ll (sering sirip "menengah") | ilmiah + hobi |
| Ll | Ll | 75% panjang/menengah, 25% pendek | ilmiah + hobi |
| Normal pembawa Cambodian (Cc) | Cc | 25% Cambodian | klasik |
| Cambodian (cc) | Cc | 50% Cambodian | klasik |
| Single tail pembawa (Dd) | Dd | 25% Double Tail | hobi |
| Double Tail (dd) | Dd | 50% Double Tail | hobi |
| Melano ♂ (mm) | Pembawa ♀ (Mm) | 50% melano, 50% pembawa | hobi |
| Kuning (rr) | Kuning (rr) | 100% kuning (ekspresi bervariasi) | hobi |
| Marble | apa pun | tidak dapat diprediksi; warna bisa berubah | ilmiah (poligenik) |

Gunakan [[genetika/punnett|kalkulator Punnett]] untuk kombinasi lainnya.`,
    sources: ['zhang2022', 'lichak2022', 'hobi'],
  },
];
