// Artikel topik umum (kategori "topik").

export const topics = [
  {
    id: 'taksonomi', name: 'Taksonomi & klasifikasi', tags: ['klasifikasi', 'Osphronemidae', 'labirin', 'nama'],
    summary: 'Di mana posisi cupang dalam pohon kehidupan, dan dari mana namanya berasal.',
    body: `**Klasifikasi**
- Kelas: Actinopterygii (ikan bersirip jari-jari)
- Ordo: Anabantiformes (ikan labirin dan kerabatnya)
- Famili: Osphronemidae (gurami dan kerabatnya)
- Genus: *Betta* Bleeker, 1850
- Spesies tipe ikan hias: *Betta splendens* Regan, 1910

Genus *Betta* berisi sekitar **78 spesies** yang sudah dideskripsikan (Wikipedia, 2025), ditambah beberapa spesies yang belum diberi nama ilmiah. Dua spesies terbaru, *B. iaspis* dan *B. mulyadii* dari Sumatra, dideskripsikan pada 2025.

**Nama**
- *Betta* diduga berasal dari bahasa Melayu *ikan betah* atau *ikan betta*. Sumber berbeda tentang artinya: ada yang mengaitkan dengan "ikan yang tahan/betah", ada pula yang mengaitkan dengan nama suku pejuang. Wikipedia menandai asal-usul ini sebagai belum kuat.
- *Plakat* berasal dari bahasa Thai *pla kat* (ปลากัด), "ikan penggigit", yang dipakai orang Thai untuk semua *Betta*.
- *Cupang* adalah nama umum di Indonesia; ikan aduan juga dikenal sebagai *ikan laga* di Malaysia.
- Theodore Cantor menamai ikan aduan Siam *Macropodus pugnax* pada 1849. Karena nama *pugnax* sudah dipakai untuk spesies lain, Regan menamainya ulang *Betta splendens* pada 1910 ("splendens" = cemerlang).

**Kelompok spesies**
Spesies *Betta* dibagi ke dalam 13 kompleks (Tan & Ng 2005). Secara reproduksi, ada dua strategi besar: **pembuat sarang busa** (kompleks splendens, coccina, bellica) dan **pengeram mulut** (kompleks lainnya). Lihat [[kelompok|daftar kelompok]].`,
    sources: ['wikiBetta', 'wikiSplendens', 'ding2025', 'tanNg2005'],
    uncertain: 'Arti nama "Betta" diperdebatkan.',
  },
  {
    id: 'anatomi', name: 'Anatomi & organ labirin', tags: ['anatomi', 'labirin', 'sirip', 'bernapas'],
    summary: 'Bagian tubuh cupang, nama-nama sirip, dan organ labirin untuk menghirup udara.',
    figure: 'anatomy',
    body: `**Sirip**
- **Sirip punggung (dorsal)**: di punggung, menjaga keseimbangan.
- **Sirip ekor (kaudal)**: pendorong utama; bentuknya menentukan tipe sirip (Halfmoon, Crowntail, dan lain-lain).
- **Sirip anal**: memanjang di bawah tubuh dari perut sampai pangkal ekor.
- **Sirip perut (ventral)**: sepasang sirip runcing di bawah dada; jantan memakainya saat memamerkan diri.
- **Sirip dada (pektoral)**: sepasang sirip kecil dan bening di belakang insang, terus bergerak untuk mengatur posisi. Pada Dumbo, sirip ini sangat besar.

**Bagian lain**
- **Operkulum**: tutup insang. Saat *flaring*, jantan membuka operkulum dan menampakkan selaput insang ("jenggot" atau *beard*).
- **Sisik**: sisik sikloid; pada galur dragon, sisik dilapisi iridofor tebal.
- **Gurat sisi (linea lateralis)**: organ peraba getaran air.

**Organ labirin**
Seperti semua anggota Anabantiformes, cupang punya **organ labirin**, ruang berlipat-lipat di atas insang yang kaya pembuluh darah. Dengan organ ini cupang mengambil oksigen langsung dari udara di permukaan. Organ labirin berkembang ketika larva berumur sekitar 3–6 minggu (Wikipedia).

Karena organ ini, cupang dapat hidup di air yang miskin oksigen, dan bahkan bertahan sebentar di atas daun basah. Namun ini bukan alasan untuk memeliharanya di wadah sempit tanpa perawatan: kualitas air tetap menentukan kesehatan. Cupang juga **wajib** bisa mencapai permukaan air; cupang yang terhalang ke permukaan bisa mati lemas.`,
    sources: ['wikiSplendens', 'lichak2022'],
  },
  {
    id: 'habitat-alami', name: 'Habitat alami & sebaran', tags: ['habitat', 'gambut', 'sawah', 'Asia Tenggara'],
    summary: 'Dari sawah Thailand sampai rawa gambut asam di Kalimantan dan Sumatra.',
    body: `Genus *Betta* tersebar di **Asia Tenggara**: Thailand, Kamboja, Laos, Vietnam, Myanmar, Semenanjung Malaysia, Singapura, dan pulau-pulau Sunda Besar (Sumatra, Kalimantan, Jawa) serta pulau-pulau kecil seperti Bangka, Belitung, Bintan, Singkep, dan Natuna. **Indonesia** adalah rumah bagi sebagian besar spesies, terutama di Kalimantan dan Sumatra.

**Tipe habitat utama**
1. **Sawah, rawa, dan dataran banjir terbuka**: air dangkal, hangat, banyak tumbuhan. Rumah bagi *B. splendens*, *B. imbellis*, *B. smaragdina*. Wikipedia mencatat pH air habitat *B. splendens* liar sekitar 6,9–8,2, dengan kepadatan sekitar 1,7 ekor per m².
2. **Rawa gambut berair hitam (blackwater)**: air berwarna teh karena tanin dari daun yang membusuk, sangat asam (pH bisa sekitar 4–5), lunak, dan teduh. Rumah bagi kompleks coccina, banyak anggota waseri, dan foerschi. Contohnya *B. andrei* di Singkep pada pH sekitar 4,5.
3. **Aliran hutan dan perbukitan**: air jernih, lebih sejuk, kadang berarus. Rumah bagi banyak pengeram mulut seperti kompleks unimaculata, dan *B. nuluhon* yang hidup di aliran deras Pegunungan Crocker.
4. **Habitat khusus**: air payau di antara palem nipah (*B. mahachaiensis*) dan air berkapur yang sadah (*B. simplex* di Krabi).

**Ancaman**
Rawa gambut adalah habitat paling terancam: dikeringkan untuk perkebunan sawit, pertambangan, dan permukiman. Banyak spesies endemik hanya dikenal dari satu lokasi kecil. Lihat [[topik/konservasi|Konservasi]].`,
    sources: ['wikiSplendens', 'seriouslyfish', 'ding2025', 'tan2023andrei', 'kamal2020'],
  },
  {
    id: 'siklus-hidup', name: 'Siklus hidup', tags: ['telur', 'larva', 'burayak', 'umur'],
    summary: 'Dari telur di sarang busa sampai dewasa dalam beberapa bulan.',
    figure: 'lifecycle',
    body: `Tahapan siklus hidup *Betta splendens* (pembuat sarang busa):

1. **Telur (0–1,5 hari)**: telur dibuahi lalu dijaga di sarang busa oleh jantan. Telur menetas setelah sekitar **24–36 jam** (Wikipedia; lebih cepat di air hangat).
2. **Larva (sekitar 2–3 hari)**: larva menggantung di sarang dan hidup dari kuning telur. Jantan memungut larva yang jatuh dan mengembalikannya ke sarang.
3. **Burayak berenang bebas (sekitar hari ke-3 sampai 4 setelah menetas)**: kuning telur habis, burayak mulai berenang mendatar dan perlu pakan sangat kecil (infusoria, mikroworm).
4. **Pembentukan organ labirin (umur 3–6 minggu)**: burayak mulai mengambil udara dari permukaan.
5. **Juvenil (1–3 bulan)**: warna dan bentuk sirip mulai terlihat; jantan mulai saling serang.
6. **Dewasa kelamin**: di alam bisa sejak umur **4–5 bulan** (Wikipedia). Laboratorium yang dioptimalkan melaporkan dewasa kelamin sekitar **10 minggu** (Lichak dkk. 2022).

**Umur**
Cupang hias umumnya hidup sekitar 2–5 tahun di akuarium yang terawat. Tipe bersirip panjang cenderung lebih rentan dibanding plakat.

Pada spesies pengeram mulut, tahap telur dan larva berlangsung di dalam mulut jantan sampai burayak dilepas dalam keadaan sudah bisa berenang.`,
    sources: ['wikiSplendens', 'lichak2022', 'hobi'],
    uncertain: 'Angka umur 2–5 tahun adalah perkiraan umum penghobi.',
  },
  {
    id: 'perilaku', name: 'Perilaku & agresi', tags: ['agresi', 'flaring', 'teritorial', 'perilaku'],
    summary: 'Mengapa jantan saling serang, apa itu flaring, dan bisakah cupang belajar.',
    body: `**Teritorial**
Jantan *B. splendens* sangat teritorial. Di alam, perkelahian biasanya berlangsung beberapa menit sampai salah satu pergi. Ikan aduan hasil seleksi bisa bertarung jauh lebih lama (Wikipedia). Karena itu **jangan menempatkan dua jantan dalam satu wadah**.

**Flaring**
Jantan mengembangkan semua sirip, membuka tutup insang, dan menegakkan "jenggot" untuk tampak lebih besar. Flaring singkat (misalnya beberapa menit sehari di depan cermin) sering dipakai penghobi sebagai latihan, tetapi flaring terus-menerus karena melihat jantan lain membuat ikan stres.

**Betina**
Betina juga bisa agresif. Dalam kelompok, betina membentuk hierarki (*pecking order*). Kelompok betina (*sorority*) hanya bisa dicoba di akuarium luas bertanaman rapat, dengan jumlah yang cukup, dan selalu disertai pengawasan serta wadah cadangan.

**Kemampuan belajar**
Cupang mampu belajar asosiatif, misalnya mengenali pemberi pakan. Penelitian menunjukkan agresi jantan dapat dipengaruhi senyawa seperti fluoksetin dan metformin, dan betina lebih memilih jantan yang dilihatnya menang dalam pertarungan (*eavesdropping*) (Wikipedia).

**Spesies lain**
Banyak spesies pengeram mulut (misalnya kompleks pugnax dan picta) jauh lebih toleran dan bisa dipelihara berpasangan atau berkelompok.

**Etika adu ikan**
Adu cupang masih dipraktikkan di beberapa tempat, sering dengan taruhan. Adu ikan menimbulkan luka dan stres berat; situs ini tidak menganjurkannya.`,
    sources: ['wikiSplendens', 'lichak2022'],
  },
  {
    id: 'perawatan-akuarium', name: 'Perawatan & akuarium', tags: ['akuarium', 'perawatan', 'pemula', 'pemanas'],
    summary: 'Ukuran wadah, suhu, filter, tanaman, dan teman akuarium untuk cupang hias.',
    body: `**Ukuran wadah**
Cupang memang bisa bertahan di wadah kecil, tetapi bertahan berbeda dengan sehat. Penghobi dan panduan kesejahteraan umumnya menganjurkan minimal sekitar **20 liter** untuk satu ekor, dan sekitar 45 liter bila digabung dengan ikan lain (Wikipedia). Wadah kecil (toples atau botol) cepat menumpuk amonia, suhunya tidak stabil, dan menuntut ganti air jauh lebih sering.

**Parameter dasar (cupang hias)**
- Suhu: **24–30 °C** (ideal sekitar 26–28 °C). Di daerah tropis dataran rendah biasanya tanpa pemanas, tetapi di ruang ber-AC atau dataran tinggi perlu pemanas.
- pH: sekitar 6–7,5. Cupang hias lebih toleran daripada spesies gambut liar.
- Amonia dan nitrit: **0**. Nitrat: serendah mungkin.

**Perlengkapan**
- **Tutup**: cupang pandai melompat. Beri celah udara di antara permukaan dan tutup.
- **Filter berarus lemah**: filter spons ideal. Arus kuat melelahkan tipe bersirip panjang.
- **Tanaman dan tempat istirahat**: tanaman hidup (anubias, cryptocoryne, tanaman apung), daun ketapang kering, atau tempat istirahat dekat permukaan. Hindari dekorasi tajam yang merobek sirip.
- **Pencahayaan**: siklus terang-gelap yang teratur.

**Ganti air**
- Akuarium bersiklus (dengan filter): ganti sekitar 20–30% seminggu sekali.
- Wadah kecil tanpa filter: ganti lebih sering, sebagian atau seluruhnya, beberapa kali seminggu.
- Gunakan air yang sudah bebas klorin dengan suhu yang sama.

**Teman akuarium**
Cupang jantan sebaiknya sendiri. Bila ingin digabung, pilih ikan kecil yang tenang dan tidak menggigit sirip (misalnya rasbora kecil atau koridoras), hindari ikan bersirip panjang yang mirip cupang, dan siapkan rencana cadangan. Udang hias kecil berisiko dimakan.

**Mitos yang keliru**
- "Cupang hidup di kubangan, jadi cukup di gelas": habitat aslinya adalah rawa dan sawah yang luas, bukan genangan kecil.
- "Cupang tidak butuh ganti air karena bisa menghirup udara": organ labirin tidak melindungi dari racun amonia.`,
    sources: ['wikiSplendens', 'lichak2022', 'hobi'],
    uncertain: 'Angka ukuran wadah minimum, pH, dan jadwal ganti air adalah panduan umum penghobi, bukan standar tunggal.',
  },
  {
    id: 'kualitas-air', name: 'Kualitas air & siklus nitrogen', tags: ['air', 'amonia', 'nitrit', 'ketapang', 'pH'],
    summary: 'Siklus nitrogen, cara menyiapkan air, dan pemakaian daun ketapang.',
    body: `**Siklus nitrogen**
1. Sisa pakan dan kotoran ikan menghasilkan **amonia** (sangat beracun).
2. Bakteri baik mengubah amonia menjadi **nitrit** (juga beracun).
3. Bakteri lain mengubah nitrit menjadi **nitrat** (jauh kurang beracun, dibuang lewat ganti air dan diserap tanaman).

Akuarium baru belum memiliki koloni bakteri ini. Proses "cycling" biasanya makan waktu beberapa minggu. Selama belum bersiklus, ganti air lebih sering dan beri pakan sedikit.

**Menyiapkan air**
- Air PDAM mengandung klorin atau kloramin: netralkan dengan *water conditioner*, atau endapkan air yang hanya berklorin selama 24 jam atau lebih (endapan tidak menghilangkan kloramin).
- Samakan suhu air baru dengan air lama.

**Daun ketapang (Terminalia catappa)**
Penghobi di Asia Tenggara memakai daun ketapang kering untuk melepaskan tanin, sehingga air berwarna teh, sedikit lebih asam, dan menyerupai habitat gambut. Ketapang dipercaya membantu kesehatan kulit dan sirip serta merangsang pemijahan. Bukti ilmiah tentang efek penyembuhannya masih terbatas, jadi anggap sebagai pendukung, bukan obat.

**Untuk spesies liar dari rawa gambut**
Kompleks coccina dan banyak waseri membutuhkan air yang sangat lunak dan asam (pH sekitar 4–6). Air keras dan basa membuat mereka mudah sakit.`,
    sources: ['hobi', 'tan2023andrei'],
    uncertain: 'Manfaat kesehatan daun ketapang berasal dari pengalaman penghobi; bukti ilmiahnya masih terbatas.',
  },
  {
    id: 'pakan-nutrisi', name: 'Pakan & nutrisi', tags: ['pakan', 'karnivora', 'protein', 'jadwal makan'],
    summary: 'Cupang adalah karnivora: kebutuhan protein, jenis pakan, dan jadwal makan.',
    body: `**Pakan alami**
Di alam, *B. splendens* adalah **karnivora**: memakan zooplankton, krustasea kecil, jentik nyamuk, dan serangga yang jatuh ke air, serta sedikit alga. Cupang **tidak bisa hidup dari tumbuhan saja**, dan juvenil kurang mampu mencerna karbohidrat (Wikipedia).

**Prinsip pemberian pakan**
- Beri porsi kecil, 1–2 kali sehari, sebanyak yang habis dalam 1–2 menit. Lambung cupang kira-kira sebesar matanya.
- Variasikan: pelet berkualitas sebagai dasar, ditambah pakan hidup atau beku beberapa kali seminggu.
- Puasakan sehari dalam seminggu untuk mencegah sembelit, cara yang umum dilakukan penghobi.
- Angkat sisa pakan agar air tidak tercemar.

**Komposisi yang dicari pada pelet**
Protein hewani tinggi (ikan, udang, krill, serangga) sebagai bahan pertama, rendah bahan pengisi tepung. Karotenoid (astaxanthin dari krill atau udang) membantu warna merah dan oranye.

**Pakan untuk burayak**
Infusoria → mikroworm atau nauplii artemia → kutu air dan cacing kecil seiring burayak membesar. Lihat [[pakan|daftar pakan]].

**Tanda salah pakan**
Perut kembung, kotoran putih panjang, atau ikan lesu bisa berarti kebanyakan makan atau sembelit. Sirip kusam dan pertumbuhan lambat bisa berarti nutrisi kurang.`,
    sources: ['wikiSplendens', 'hobi'],
    uncertain: 'Jadwal makan dan puasa mingguan adalah praktik umum penghobi.',
  },
  {
    id: 'membedakan-kelamin', name: 'Membedakan jantan & betina', tags: ['sexing', 'jantan', 'betina', 'ovipositor'],
    summary: 'Ciri jantan dan betina, termasuk titik telur (ovipositor).',
    body: `| Ciri | Jantan | Betina |
|---|---|---|
| Sirip | lebih panjang dan lebar (pada tipe sirip panjang sangat jelas) | lebih pendek |
| Warna | lebih cerah | sering lebih kusam, tetapi banyak betina modern juga cerah |
| Jenggot (selaput insang) | tampak jelas saat flaring | kecil |
| Tubuh | ramping memanjang | lebih gemuk di perut |
| Titik telur (ovipositor) | tidak ada | bintik putih kecil di antara sirip perut dan anal |
| Garis vertikal (breeding bars) | jarang | muncul saat siap kawin |
| Sarang busa | sering membuat | jarang |

Pada **Plakat**, membedakan jantan dan betina lebih sulit karena siripnya sama-sama pendek. Lihat ovipositor dan bentuk sirip perut (jantan lebih panjang dan runcing), serta sirip anal jantan yang lebih panjang dan bersudut.

Juvenil di bawah sekitar 2 bulan sulit dibedakan dengan pasti.`,
    sources: ['wikiSplendens', 'hobi'],
  },
  {
    id: 'breeding-sarang-busa', name: 'Breeding cupang hias (sarang busa)', tags: ['breeding', 'pemijahan', 'sarang busa', 'langkah'],
    summary: 'Langkah demi langkah memijahkan Betta splendens.',
    figure: 'bubblenest',
    body: `**1. Pilih indukan**
- Umur ideal sekitar 4–12 bulan, sehat, aktif, tanpa cacat.
- Pilih pasangan yang saling melengkapi sesuai target (warna, bentuk sirip). Lihat [[topik/program-breeding|program breeding]] dan [[genetika/punnett|kalkulator Punnett]].

**2. Kondisikan indukan (1–2 minggu)**
Pisahkan jantan dan betina, beri pakan hidup bergizi (cacing darah, jentik, kutu air). Betina yang siap terlihat berperut penuh dengan ovipositor jelas.

**3. Siapkan wadah pemijahan**
- Wadah 20–40 liter dengan air dangkal sekitar 10–15 cm.
- Suhu sekitar 27–29 °C, air tenang tanpa arus (filter spons sangat lemah atau tanpa filter).
- Benda apung untuk menambat sarang (daun ketapang, plastik busa, atau tanaman apung) dan tempat sembunyi untuk betina.

**4. Perkenalkan pasangan**
Masukkan betina dalam wadah bening atau sekat di dalam wadah jantan selama 1–2 hari. Jantan akan membangun sarang busa. Betina yang siap menampilkan *breeding bars* (garis vertikal) dan menundukkan kepala.

**5. Lepaskan betina**
Kejar-kejaran dan sedikit robekan sirip itu normal. Bila betina luka parah atau terus bersembunyi tanpa tanda siap, pisahkan lagi dan coba beberapa hari kemudian.

**6. Pemijahan**
Jantan membungkus (*embrace*) betina di bawah sarang. Setiap pelukan melepaskan sekitar 10–40 telur, dan total telur bisa 12 sampai hampir 500, dengan proses berlangsung 1–4 jam (Wikipedia). Jantan memungut telur dan menaruhnya di sarang.

**7. Angkat betina**
Setelah selesai, jantan akan mengusir betina. Pindahkan betina ke wadah sendiri, obati luka bila perlu, dan beri istirahat **minimal 4 minggu** sebelum dipijahkan lagi.

**8. Jantan menjaga telur**
Telur menetas dalam 24–36 jam. Larva menggantung 2–3 hari lagi. Jangan memberi makan jantan selama periode ini, atau beri sangat sedikit.

**9. Angkat jantan**
Ketika burayak sudah berenang mendatar (sekitar 3 hari setelah menetas), angkat jantan agar tidak memakan anaknya. Mulai beri pakan burayak. Lihat [[topik/perawatan-burayak|Perawatan burayak]].`,
    sources: ['wikiSplendens', 'hobi'],
    uncertain: 'Ukuran wadah, kedalaman air, dan suhu adalah praktik umum peternak, bukan standar ilmiah.',
  },
  {
    id: 'breeding-pengeram-mulut', name: 'Breeding Betta pengeram mulut', tags: ['breeding', 'mouthbrooder', 'spesies liar'],
    summary: 'Cara spesies liar pengeram mulut berkembang biak dan cara memijahkannya.',
    body: `Sebagian besar spesies *Betta* (kompleks pugnax, picta, akarensis, unimaculata, waseri, albimarginata, anabatoides, dimidiata, edithae, foerschi) adalah **pengeram mulut**.

**Proses alami**
1. Pasangan berpelukan di dasar, mirip pembuat sarang busa.
2. Betina memungut telur yang dikeluarkan, lalu "meludahkan" atau menyerahkan telur kepada jantan. Pada banyak spesies, betina aktif mengumpulkan telur dan memberikannya kepada jantan.
3. Jantan menyimpan telur di mulut dan tidak makan selama mengerami, biasanya sekitar 1,5–3 minggu tergantung spesies dan suhu.
4. Jantan melepaskan burayak yang sudah bisa berenang dan cukup besar untuk memakan nauplii artemia.

**Tips memijahkan**
- Pelihara pasangan atau kelompok kecil di akuarium yang tenang, bertanaman, dengan banyak persembunyian dan air sesuai habitatnya (sering lunak dan asam).
- Jangan mengganggu jantan yang sedang mengerami. Stres dapat membuat jantan menelan atau memuntahkan telur.
- Sebagian peternak memindahkan jantan yang mengerami ke wadah terpisah agar tidak diganggu.

Karena banyak spesies ini terancam, membiakkan mereka di penangkaran membantu mengurangi tekanan penangkapan dari alam.`,
    sources: ['wikiBetta', 'hobi'],
    uncertain: 'Lama pengeraman dan rincian peran betina bervariasi antarspesies; angka di sini adalah kisaran umum dari literatur hobi.',
  },
  {
    id: 'perawatan-burayak', name: 'Perawatan burayak (anakan)', tags: ['burayak', 'anakan', 'fry', 'pembesaran'],
    summary: 'Pakan, air, dan pemisahan anakan dari menetas sampai siap jual.',
    body: `**Minggu 1**
- Burayak berenang bebas sekitar hari ke-3 setelah menetas.
- Pakan pertama: **infusoria** (mikroorganisme dari rendaman sayur atau daun), **air hijau**, atau pakan cair khusus. Beberapa hari kemudian: **mikroworm**, **nauplii artemia** baru menetas, atau *walter worm*.
- Jaga permukaan air tetap tenang dan hangat. Tutup wadah agar udara di atas permukaan ikut hangat; ini penting saat organ labirin mulai berkembang.

**Minggu 2–4**
- Terus beri nauplii artemia dan mikroworm beberapa kali sehari dalam porsi kecil.
- Mulai ganti air sedikit demi sedikit (10–20%) dengan air bersuhu sama, karena burayak sangat sensitif.
- Pisahkan burayak yang jauh lebih besar (*shooter*) agar tidak memakan saudaranya.

**Bulan 2–3**
- Perkenalkan kutu air (daphnia/moina), cacing kecil, dan pelet halus.
- Ketika jantan mulai berkelahi (sering sekitar 8–10 minggu), pindahkan jantan ke wadah tersendiri (botol atau sekat). Di Indonesia ini disebut **"membotolkan"**.

**Seleksi**
Pilih anakan terbaik sebagai calon indukan dan catat silsilahnya.

**Masalah umum**
- Burayak mati massal pada minggu ke-3 sampai 4: sering karena udara dingin di atas permukaan atau kualitas air buruk.
- Pertumbuhan tidak merata: kepadatan terlalu tinggi atau pakan kurang.
- Gelembung renang bermasalah ("burayak tenggelam"): sering dikaitkan dengan air terlalu dalam atau suhu tidak stabil.`,
    sources: ['hobi'],
    uncertain: 'Semua jadwal di halaman ini adalah panduan praktis peternak.',
  },
  {
    id: 'program-breeding', name: 'Seleksi & program breeding', tags: ['line breeding', 'outcross', 'backcross', 'silsilah'],
    summary: 'Strategi peternak: line breeding, outcross, backcross, dan pencatatan.',
    body: `**Strategi utama**
- **Line breeding / inbreeding terkendali**: menyilangkan kerabat (saudara atau induk-anak) untuk memperkuat sifat yang diinginkan. Sifat cepat stabil, tetapi risiko depresi silang dalam (fertilitas turun, cacat, tubuh kecil) meningkat.
- **Outcross**: menyilangkan dengan galur lain untuk memasukkan sifat baru atau memulihkan vitalitas. Generasi F1 sering seragam, lalu F2 memisah.
- **Backcross**: menyilangkan anakan kembali ke salah satu induk atau galurnya untuk "mengembalikan" sifat sambil mempertahankan sifat baru.
- **Test cross**: menyilangkan ikan bersifat dominan dengan ikan homozigot resesif untuk mengetahui apakah ia pembawa. Bila ada anakan resesif, berarti induk dominan itu heterozigot.

**Pencatatan**
Catat setiap pasangan: tanggal, galur, fenotipe induk, jumlah anakan, dan hasil fenotipe. Data ini membantu menebak genotipe tersembunyi.

**Contoh rencana: membuat Turquoise HMPK dari Royal HM**
1. Royal HM (TS, LL) × Turquoise Plakat (TT, ll) → F1 semua Ll; sekitar 50% Royal dan 50% Turquoise.
2. Pilih F1 Turquoise (TT, Ll) terbaik, silangkan sesama → F2: 25% plakat (ll), semuanya Turquoise.
3. Pertahankan dan line-breed F2 plakat yang punya bentang ekor terbaik.

**Etika**
Seleksi ekstrem (sirip terlalu berat, dragon yang menutupi mata, tubuh terlalu pendek) dapat merugikan kesejahteraan ikan. Tetapkan kesehatan sebagai kriteria seleksi pertama.`,
    sources: ['zhang2022', 'hobi'],
  },
  {
    id: 'sejarah-domestikasi', name: 'Sejarah domestikasi', tags: ['sejarah', 'Thailand', 'domestikasi', 'linimasa'],
    summary: 'Dari ikan aduan di sawah Thailand menjadi ikan hias paling populer di dunia.',
    body: `**Linimasa**
- **Ratusan tahun lalu**: domestikasi di Thailand tengah. Kwon dkk. (2022) memperkirakan bottleneck domestikasi sekitar 400 tahun lalu (rentang 160–1.670 tahun). Wikipedia menyebut lebih dari 1.000 tahun dan menyebut bukti DNA bahwa pembiakan untuk aduan sudah ada pada abad ke-13.
- **Abad ke-19**: adu cupang dengan taruhan sudah lazim di Thailand dan Malaysia.
- **1840**: Raja Rama III dari Siam dilaporkan memberikan ikan aduan kepada dokter Denmark Theodore Cantor.
- **1849**: Cantor menamai ikan ini *Macropodus pugnax*.
- **1874**: ikan aduan tiba di Prancis; **1896** di Jerman (lewat Moskow); **1904** sudah ada di Australia; Amerika Serikat sekitar 1910.
- **1910**: Regan memberi nama *Betta splendens*.
- **1927**: tipe Veiltail dideskripsikan di Jerman.
- **Sekitar 1960**: Double Tail muncul dari peternak India. **1960-an**: Delta dikembangkan peternak Jerman.
- **1967**: International Betta Congress (IBC) berdiri.
- **Akhir 1990-an**: Crowntail berkembang di Indonesia (catatan hobi).
- **2018**: genom tingkat kromosom diterbitkan.
- **Februari 2019**: Thailand menetapkan cupang sebagai **hewan air nasional**.
- **2022**: dua studi genom besar (Kwon dkk.; Zhang dkk.) memetakan gen warna, sirip, dan kelamin.

**Dari aduan ke hias**
Cupang domestik paling awal adalah ras aduan bersirip pendek. Seleksi untuk keindahan kemudian menghasilkan sirip panjang, ratusan warna, dan pola. Genom cupang hias membawa jejak persilangan dengan *B. imbellis* dan *B. mahachaiensis*.`,
    sources: ['kwon2022', 'zhang2022', 'wikiSplendens', 'lichak2022'],
    uncertain: 'Tanggal kedatangan di Eropa, Australia, dan AS serta asal Crowntail berasal dari sumber sekunder.',
  },
  {
    id: 'cupang-di-indonesia', name: 'Cupang di Indonesia', tags: ['Indonesia', 'hobi', 'kontes', 'spesies lokal'],
    summary: 'Indonesia sebagai rumah banyak spesies liar sekaligus pusat penghobi dan peternak cupang hias.',
    body: `**Rumah spesies liar**
Sebagian besar spesies *Betta* hidup di wilayah Indonesia, terutama **Kalimantan** dan **Sumatra**, serta pulau-pulau seperti Bangka, Belitung, Bintan, Singkep, dan Natuna. *B. picta* hidup di Jawa. Banyak di antaranya endemik dan hanya dikenal dari satu daerah aliran sungai, misalnya *B. hendra* di Sabangau (Kalimantan Tengah), *B. channoides* di DAS Mahakam, dan *B. iaspis* serta *B. mulyadii* yang baru dideskripsikan pada 2025 dari Jambi dan Riau.

**Penghobi dan peternak**
Cupang hias sangat populer di Indonesia: dipelihara di rumah, dibiakkan oleh peternak rumahan, dan dilombakan dalam kontes. Tipe Crowntail (*serit*) dikenal luas berkembang di Indonesia. Istilah lokal yang sering dipakai:
- **Cupang alam**: spesies liar.
- **Cupang aduan**: plakat untuk adu (praktik yang tidak dianjurkan situs ini).
- **Membotolkan**: memisahkan jantan muda ke botol masing-masing.
- **Serit**: Crowntail.

**Tren**
Popularitas cupang di Indonesia sempat melonjak tajam pada 2020, ketika banyak orang mencari hobi di rumah selama pembatasan pandemi.

Situs ini sengaja tidak memuat angka ekspor atau harga karena datanya cepat berubah dan sulit diverifikasi.`,
    sources: ['seriouslyfish', 'ding2025', 'hobi'],
    uncertain: 'Lonjakan popularitas 2020 dan asal Indonesia untuk Crowntail adalah catatan umum yang belum diverifikasi dari sumber primer.',
  },
  {
    id: 'kontes', name: 'Kontes & standar penilaian', tags: ['kontes', 'IBC', 'penilaian', 'standar'],
    summary: 'Bagaimana cupang dinilai dalam kontes, dari bentuk sirip sampai warna.',
    body: `Kontes cupang mengelompokkan ikan berdasarkan **tipe sirip** (misalnya Halfmoon, Plakat, Crowntail, Double Tail, Giant) dan **kelas warna atau pola** (solid gelap, solid terang, bicolor, butterfly, marble/koi, multicolor, metalik, dan lain-lain). International Betta Congress (IBC), yang berdiri pada 1967, adalah salah satu organisasi yang membuat standar penilaian.

**Aspek yang umumnya dinilai**
- **Bentuk dan proporsi**: tubuh sehat dan seimbang dengan sirip; simetri sirip punggung, ekor, dan anal.
- **Sirip**: bentang sesuai tipe, tepi rapi, tidak robek, percabangan jari sirip.
- **Warna**: kerataan dan kepekatan sesuai kelas, tanpa "warna kotor".
- **Kondisi dan perilaku**: aktif, flaring baik, tanpa penyakit atau cacat.

**Tips persiapan (praktik umum)**
- Kondisikan ikan dengan pakan bergizi dan air bersih beberapa minggu sebelum kontes.
- Latih flaring singkat setiap hari.
- Hindari stres saat transportasi: kantong berisi sedikit air dan banyak udara, suhu stabil.

Standar rinci berbeda antarorganisasi dan negara; selalu baca standar penyelenggara kontes.`,
    sources: ['ibc', 'wikiSplendens', 'hobi'],
  },
  {
    id: 'konservasi', name: 'Konservasi & ancaman', tags: ['konservasi', 'IUCN', 'gambut', 'sawit', 'invasif'],
    summary: 'Banyak Betta liar terancam punah karena hilangnya rawa gambut.',
    body: `**Status**
*B. splendens* liar sendiri berstatus **Rentan (Vulnerable)** di Daftar Merah IUCN. Menurut data IUCN yang dikutip FishBase, banyak spesies lain berstatus **Kritis**, misalnya *B. pinguis*, *B. cracens*, *B. pardalotos*, *B. chloropharynx*, *B. burdigala*, *B. miniopinna*, *B. fusca*, *B. simplex*, dan *B. omega*, atau **Genting**, misalnya *B. persephone*, *B. rubra*, *B. chini*, *B. channoides*, dan *B. waseri*. Banyak spesies lain berstatus **Kurang Data** karena hanya diketahui dari sedikit lokasi.

**Ancaman utama**
- **Konversi rawa gambut** menjadi perkebunan sawit dan lahan pertanian (habitat utama kompleks coccina dan waseri).
- **Pertambangan dan industri minyak**: misalnya ancaman terhadap *B. iaspis* (tambang batu bara) dan *B. mulyadii* (sumur minyak) menurut Ding dkk. (2025).
- **Urbanisasi dan polusi**: di Thailand tengah, habitat *B. splendens* liar.
- **Kebakaran gambut** dan perubahan tata air.
- **Hibridisasi**: aliran gen dari cupang hias ke populasi liar *B. mahachaiensis* dan *B. splendens* (Kwon dkk. 2022).
- **Penangkapan berlebihan** untuk perdagangan, terutama spesies langka dan berwarna.

**Cupang sebagai spesies invasif**
Populasi *B. splendens* yang lepas telah ditemukan di luar habitat aslinya, misalnya di Northern Territory, Australia (2014), serta Texas dan Florida (Wikipedia). **Jangan pernah melepas cupang ke alam.**

**Yang bisa dilakukan penghobi**
- Beli spesies liar hasil penangkaran bila tersedia.
- Pelihara spesies liar dalam garis murni, tanpa disilangkan dengan spesies lain, dan catat lokasi asalnya.
- Dukung perlindungan rawa gambut.
- Penulis deskripsi spesies baru sering merahasiakan lokasi tipe demi melindungi populasi; hormati praktik ini.`,
    sources: ['iucn', 'wikiSplendens', 'ding2025', 'kwon2022', 'bettadreams'],
  },
  {
    id: 'glosarium', name: 'Glosarium', tags: ['istilah', 'kamus'],
    summary: 'Kamus istilah cupang, dari "alel" sampai "webbing".',
    body: `- **Alel**: versi berbeda dari suatu gen.
- **Bicolor**: tubuh dan sirip berbeda warna.
- **Bottleneck**: penyempitan ukuran populasi yang menurunkan keragaman genetik.
- **Breeding bars**: garis vertikal pada betina yang siap kawin.
- **Burayak**: anak ikan yang baru menetas.
- **Carrier (pembawa)**: heterozigot yang membawa alel resesif tanpa menampakkannya.
- **Cycling**: proses tumbuhnya bakteri pengurai amonia dan nitrit di akuarium baru.
- **DT / Double Tail**: ekor terbelah dua.
- **Dumbo / EE**: sirip dada sangat besar.
- **Epistasis**: satu gen menutupi efek gen lain.
- **F1, F2**: generasi anakan pertama dan kedua dari suatu persilangan.
- **Fenotipe**: sifat yang tampak.
- **Flaring**: memamerkan diri dengan membuka sirip dan insang.
- **Genotipe**: susunan alel.
- **GWAS**: studi asosiasi genom, mencari varian DNA yang terkait dengan suatu sifat.
- **HM / HMPK**: Halfmoon / Halfmoon Plakat.
- **Heterozigot / homozigot**: dua alel berbeda / sama.
- **Introgresi**: masuknya gen dari satu spesies ke spesies lain lewat persilangan.
- **Iridofor**: sel pemantul cahaya yang memberi kilau biru, hijau, dan metalik.
- **Kromatofor**: sel pigmen.
- **Labirin**: organ pernapasan udara di atas insang.
- **Line breeding**: pembiakan antar-kerabat untuk mengunci sifat.
- **Lokus**: lokasi gen di kromosom.
- **Membotolkan**: memisahkan jantan muda ke wadah sendiri.
- **Mouthbrooder (pengeram mulut)**: spesies yang mengerami telur di mulut.
- **Ovipositor**: titik telur putih pada betina.
- **Plakat / PK**: cupang bersirip pendek.
- **Poligenik**: dikendalikan banyak gen.
- **Ray branching**: percabangan jari-jari sirip.
- **SL (standard length)**: panjang standar, dari moncong sampai pangkal ekor, tanpa sirip ekor.
- **Serit**: sebutan lokal untuk Crowntail.
- **Shooter**: burayak yang tumbuh jauh lebih cepat dari saudaranya.
- **Sorority**: kelompok betina dalam satu akuarium.
- **Webbing**: selaput di antara jari-jari sirip.`,
    sources: ['hobi'],
  },
];
