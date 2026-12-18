// Spesies genus Betta (78 spesies valid menurut Wikipedia per 2025 + 1 spesies belum dideskripsikan).
// Kolom:
//  n   epitet spesies         a   otoritas (penulis, tahun)
//  g   id kelompok            d   sebaran
//  sl  panjang standar maks (mm) atau null bila tidak ditemukan
//  iu  status IUCN (kode) atau null; iuS sumber status
//  cn  nama umum (Inggris/terjemahan, bukan nama resmi)
//  h   catatan habitat khusus  x   catatan tambahan
//  s   sumber tambahan         u   catatan ketidakpastian
// Sumber dasar semua baris: wikiBetta (daftar & otoritas). Sebaran/ukuran dari
// seriouslyfish kecuali diberi sumber lain lewat `s`.

const SF = 'seriouslyfish';
export const IUCN = {
  CR: 'Kritis (Critically Endangered)',
  EN: 'Genting (Endangered)',
  VU: 'Rentan (Vulnerable)',
  NT: 'Hampir Terancam (Near Threatened)',
  LC: 'Risiko Rendah (Least Concern)',
  DD: 'Kurang Data (Data Deficient)',
  NE: 'Belum Dievaluasi (Not Evaluated)',
};

export const species = [
  // ===== Kompleks akarensis =====
  { n: 'akarensis', a: 'Regan, 1910', g: 'akarensis', cn: 'Akar betta', d: 'Kalimantan: Brunei dan Sarawak', sl: 80, iu: 'LC', iuS: 'bettadreams', s: [SF],
    x: 'Spesies acuan kompleksnya; namanya dari Sungai Akar di Sarawak.' },
  { n: 'antoni', a: 'Tan & Ng, 2006', g: 'akarensis', d: 'DAS Kapuas hilir, Kalimantan Barat', sl: 50, s: [SF] },
  { n: 'aurigans', a: 'Tan & Lim, 2004', g: 'akarensis', d: 'Pulau Natuna Besar, Indonesia', sl: null, iu: 'DD', iuS: 'fishbase', s: ['fishbase'],
    x: 'Hanya diketahui dari Natuna Besar, pulau di Laut Natuna.' },
  { n: 'balunga', a: 'Herre, 1940', g: 'akarensis', d: 'Kalimantan: dari Tawau (Sabah) ke selatan sampai DAS Sebuku dan Mahakam', sl: 50, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'chini', a: 'Ng, 1993', g: 'akarensis', cn: "Chin's betta", d: 'Sabah, Malaysia (Kalimantan)', sl: 56, iu: 'EN', iuS: 'fishbase', s: ['fishbase'],
    h: 'Rawa gambut dangkal (biasanya kurang dari 0,5 m) dengan dasar detritus, daun, dan gambut.',
    x: 'FishBase mencatat panjang maksimum 5,1 cm SL untuk jantan dan 5,6 cm SL untuk betina.' },
  { n: 'ibanorum', a: 'Tan & Ng, 2004', g: 'akarensis', d: 'Sarawak selatan dan barat', sl: 85, iu: 'DD', iuS: 'bettadreams', s: [SF],
    x: 'Dinamai menurut suku Iban di Sarawak.' },
  { n: 'nuluhon', a: 'Kamal, Tan & Ng, 2020', g: 'akarensis', d: 'Sabah barat: Pegunungan Crocker (Cagar Alam Crocker Range)', sl: 70, s: ['kamal2020'],
    h: 'Aliran perbukitan berarus deras, kaya oksigen, pH netral. Ini tidak lazim, karena kebanyakan Betta hidup di air tenang.',
    x: 'Spesimen yang diperiksa berukuran 39,8–62,6 mm; panjang standar setidaknya 7,06 cm.',
    u: 'Penempatan dalam kompleks akarensis mengikuti Wikipedia; halaman spesiesnya sendiri tidak menyebut kelompok.' },
  { n: 'obscura', a: 'Tan & Ng, 2005', g: 'akarensis', d: 'DAS Barito, Kalimantan Tengah', sl: 69, iu: 'DD', iuS: 'fishbase', s: ['fishbase'] },
  { n: 'pinguis', a: 'Tan & Kottelat, 1998', g: 'akarensis', d: 'DAS Kapuas tengah dan hulu, Kalimantan Barat', sl: 80, s: [SF] },

  // ===== Kompleks albimarginata =====
  { n: 'albimarginata', a: 'Kottelat & Ng, 1994', g: 'albimarginata', cn: 'Whiteseam fighter', d: 'DAS Sebuku, Kalimantan bagian timur', sl: 30, iu: 'NT', iuS: 'bettadreams', s: [SF],
    x: 'Salah satu Betta terkecil. Nama albimarginata berarti "bertepi putih", merujuk tepi sirip jantan.' },
  { n: 'channoides', a: 'Kottelat & Ng, 1994', g: 'albimarginata', cn: 'Snakehead betta', d: 'DAS Mahakam, Kalimantan Timur', sl: 40, iu: 'EN', iuS: 'bettadreams', s: [SF],
    x: 'Namanya berarti "mirip Channa" (ikan gabus) karena bentuk kepalanya. Jantan oranye-merah dengan sirip hitam bertepi putih.', u: 'FishBase mencatat panjang maksimum 2,0 cm SL, jauh di bawah angka Seriously Fish (4,0 cm); angka mana yang tepat belum dipastikan.' },

  // ===== Kompleks anabatoides =====
  { n: 'anabatoides', a: 'Bleeker, 1851', g: 'anabatoides', cn: 'Giant betta', d: 'Kalimantan bagian selatan dan tengah: DAS Barito hilir (Kalimantan Selatan) serta DAS Kotawaringin, Katingan, Sampit, Mentaya, dan Kahayan (Kalimantan Tengah)', sl: 82, iu: 'LC', iuS: 'fishbase', s: ['fishbase'],
    x: 'Spesies tipe kompleksnya; berbadan tebal. Ironisnya, meski dijuluki "giant betta", FishBase mencatat panjang maksimum 8,2 cm SL, lebih kecil dari beberapa anggota kompleks unimaculata dan waseri.' },
  { n: 'midas', a: 'Tan, 2009', g: 'anabatoides', d: 'DAS Kapuas hilir, Kalimantan Barat; mungkin juga DAS Sambas dan ujung barat Sarawak dekat Lundu', sl: 66, s: [SF, 'tan2009midas', 'fishbase'] },

  // ===== Kompleks bellica =====
  { n: 'bellica', a: 'Sauvage, 1884', g: 'bellica', cn: 'Slender betta', d: 'Semenanjung Malaysia dan Sumatra timur laut', sl: 90, iu: 'NT', iuS: 'bettadreams', s: [SF] },
  { n: 'simorum', a: 'Tan & Ng, 1996', g: 'bellica', d: 'Sumatra dan DAS Kapuas, Kalimantan Barat', sl: 90, iu: 'DD', iuS: 'bettadreams', s: [SF] },

  // ===== Kompleks coccina =====
  { n: 'brownorum', a: 'Witte & Schmidt, 1992', g: 'coccina', cn: "Brown's betta", d: 'Sarawak selatan dan barat; Kalimantan Barat', sl: 30, iu: 'NT', iuS: 'bettadreams', s: [SF] },
  { n: 'burdigala', a: 'Kottelat & Ng, 1994', g: 'coccina', cn: 'Wine-red betta', d: 'Pulau Bangka', sl: 35, iu: 'DD', iuS: 'bettadreams', s: [SF],
    x: 'Burdigala adalah nama Latin kota Bordeaux, merujuk warna merah anggur.' },
  { n: 'coccina', a: 'Vierke, 1979', g: 'coccina', cn: 'Wine red betta', d: 'Jambi dan Riau (Sumatra); Johor (Semenanjung Malaysia)', sl: 40, iu: 'LC', iuS: 'bettadreams', s: [SF],
    x: 'Jantan merah anggur, sering dengan bercak hijau berkilau di tengah sisi tubuh.' },
  { n: 'hendra', a: 'Schindler & Linke, 2013', g: 'coccina', d: 'Rawa gambut Sabangau dekat Palangka Raya, Kalimantan Tengah', sl: 45, iu: 'CR', iuS: 'bettadreams', s: [SF],
    x: 'Dinamai untuk Hendra, kolektor dan pedagang ikan hias dari Palangka Raya.', u: 'Asal nama ditulis dari ingatan dan belum diverifikasi.' },
  { n: 'iaspis', a: 'Ding, Lei, Haryono, Shi & Zhang, 2025', g: 'coccina', d: 'Satu rawa gambut hutan di Jambi, Sumatra (lokasi persis dirahasiakan untuk melindungi populasi)', sl: null, iu: 'CR*', iuS: 'ding2025', s: ['ding2025'],
    x: 'Jantan bertubuh kehitaman tanpa bercak hijau di tengah tubuh; sirip punggung, perut, dan ekor merah; sirip anal kehitaman dengan bercak merah di bagian belakang. Saudara terdekat B. mulyadii (beda cyt b 4,35%).',
    u: '*Status Kritis adalah usulan penulis deskripsi, belum status resmi IUCN.' },
  { n: 'livida', a: 'Ng & Kottelat, 1992', g: 'coccina', d: 'Selangor utara, Semenanjung Malaysia', sl: 36, iu: 'EN', iuS: 'bettadreams', s: [SF] },
  { n: 'miniopinna', a: 'Tan & Tan, 1994', g: 'coccina', d: 'Pulau Bintan, Kepulauan Riau', sl: 35, iu: 'DD', iuS: 'bettadreams', s: [SF, 'ding2025'],
    u: 'Ding dkk. (2025) menilai B. miniopinna kemungkinan bukan spesies yang valid karena tidak monofiletik terhadap B. persephone.' },
  { n: 'mulyadii', a: 'Ding, Lei, Haryono, Shi & Zhang, 2025', g: 'coccina', d: 'Riau, Sumatra, di area perkebunan sawit dekat Duri (lokasi persis dirahasiakan)', sl: null, iu: 'CR*', iuS: 'ding2025', s: ['ding2025'],
    x: 'Jantan merah seragam tanpa bintik, sirip punggung dan ekor bertepi biru terang, sirip anal merah polos. Wilayah yang diketahui kurang dari 5 km², terancam sumur minyak dan perkebunan.',
    u: '*Status Kritis adalah usulan penulis deskripsi, belum status resmi IUCN.' },
  { n: 'persephone', a: 'Schaller, 1986', g: 'coccina', cn: 'Black betta', d: 'Johor barat daya, Semenanjung Malaysia', sl: 35, iu: 'CR', iuS: 'bettadreams', s: [SF],
    x: 'Hampir seluruhnya hitam; dinamai menurut Persefone, ratu dunia bawah dalam mitologi Yunani. FishBase hanya mengenalnya dari lokasi tipe di Ayer Hitam, Johor, dan mencatat 2,6 cm SL, lebih kecil dari angka Seriously Fish (3,5 cm).' },
  { n: 'rutilans', a: 'Witte & Kottelat, 1991', g: 'coccina', d: 'Rawa gambut dekat Anjungan, Kalimantan Barat', sl: 35, iu: 'NT', iuS: 'bettadreams', s: [SF] },
  { n: 'tussyae', a: 'Schaller, 1985', g: 'coccina', cn: "Tussy's betta", d: 'Pesisir Pahang dan Terengganu, Semenanjung Malaysia timur', sl: 37, iu: 'EN', iuS: 'bettadreams', s: [SF] },
  { n: 'uberis', a: 'Tan & Ng, 2006', g: 'coccina', d: 'Rawa gambut Kalimantan Tengah dan Barat', sl: 36, iu: 'DD', iuS: 'bettadreams', s: [SF] },

  // ===== Kompleks dimidiata =====
  { n: 'dimidiata', a: 'Roberts, 1989', g: 'dimidiata', cn: 'Dwarf mouthbrooder', d: 'DAS Kapuas hulu, Kalimantan Barat', sl: 40, s: [SF] },
  { n: 'krataios', a: 'Tan & Ng, 2006', g: 'dimidiata', d: 'DAS Kapuas hilir, Kalimantan Barat', sl: 45, s: [SF] },

  // ===== Kompleks edithae =====
  { n: 'edithae', a: 'Vierke, 1984', g: 'edithae', cn: "Edith's betta", d: 'Kalimantan, Sumatra selatan, Bangka, Belitung, Bintan', sl: 60, iu: 'LC', iuS: 'bettadreams', s: [SF] },

  // ===== Kompleks foerschi (+ rubra) =====
  { n: 'dennisyongi', a: 'Tan, 2013', g: 'foerschi', d: 'Pesisir barat Aceh, Sumatra: dari Meulaboh sampai aliran perbukitan dataran rendah sebelum Singkil', sl: 36, s: [SF, 'fishbase'] },
  { n: 'foerschi', a: 'Vierke, 1979', g: 'foerschi', cn: "Foersch's betta", d: 'Kalimantan Tengah dan Barat', sl: 50, s: [SF],
    x: 'Jantan gelap dengan dua garis melintang emas-merah di tutup insang.' },
  { n: 'mandor', a: 'Tan & Ng, 2006', g: 'foerschi', d: 'Sekitar Mandor dan Anjungan, DAS Kapuas hilir, Kalimantan Barat', sl: 60, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'rubra', a: 'Perugia, 1893', g: 'foerschi', cn: 'Toba betta', d: 'Sumatra barat laut (Aceh dan Sumatra Utara)', sl: 42, iu: 'CR', iuS: 'bettadreams', s: [SF],
    x: 'Tubuh kemerahan dengan garis-garis gelap. Pernah lama dianggap hilang sebelum ditemukan kembali oleh penghobi. FishBase mencatat panjang maksimum 5,0 cm panjang total.', u: 'Kisah "ditemukan kembali" berasal dari sumber hobi dan belum diverifikasi.' },
  { n: 'strohi', a: 'Schaller & Kottelat, 1989', g: 'foerschi', d: 'Indonesia, Kalimantan (FishBase hanya menyebut Indonesia)', sl: null, iu: null, s: ['fishbase'],
    x: 'FishBase mencatat panjang maksimum 7,0 cm panjang total (TL).', u: 'Lokasi persis belum ditemukan di sumber yang diperiksa; FishBase tidak mencantumkan kategori IUCN.' },

  // ===== Kompleks picta =====
  { n: 'falx', a: 'Tan & Kottelat, 1998', g: 'picta', d: 'Sumatra, terutama Provinsi Jambi', sl: 50, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'picta', a: 'Valenciennes, 1846', g: 'picta', cn: 'Spotted betta', d: 'Jawa (beberapa sumber juga menyebut Sumatra dan Semenanjung Malaysia)', sl: 50, iu: 'LC', iuS: 'bettadreams', s: [SF],
    u: 'Batas sebaran berbeda antarsumber; populasi di luar Jawa mungkin spesies lain dalam kompleks ini.' },
  { n: 'simplex', a: 'Kottelat, 1994', g: 'picta', cn: 'Krabi betta', d: 'Provinsi Krabi, Thailand selatan', sl: 60, s: [SF],
    h: 'Aliran dan rawa berkapur (batu gamping) dengan air netral dan cukup sadah: FishBase mencatat pH sekitar 7,0, kesadahan sekitar 11 dH, dan suhu 22–26 °C. Ini sangat berbeda dari habitat gambut asam kebanyakan Betta.' },
  { n: 'taeniata', a: 'Regan, 1910', g: 'picta', cn: 'Banded betta', d: 'Sarawak selatan; Kalimantan Barat bagian utara', sl: 55, iu: 'NT', iuS: 'bettadreams', s: [SF] },

  // ===== Kompleks pugnax =====
  { n: 'apollon', a: 'Schindler & Schmidt, 2006', g: 'pugnax', d: 'Thailand', sl: 51, iu: 'DD', iuS: 'fishbase', s: ['fishbase'] },
  { n: 'breviobesa', a: 'Tan & Kottelat, 1998', g: 'pugnax', d: 'DAS Kapuas, Kalimantan Barat', sl: 65, iu: 'VU', iuS: 'fishbase', s: ['fishbase'] },
  { n: 'cracens', a: 'Tan & Ng, 2005', g: 'pugnax', d: 'Sekitar Jambi, Sumatra; mungkin juga Bangka', sl: 60, s: [SF] },
  { n: 'enisae', a: 'Kottelat, 1995', g: 'pugnax', d: 'DAS Kapuas, Kalimantan Barat', sl: 60, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'ferox', a: 'Schindler & Schmidt, 2006', g: 'pugnax', d: 'Sungai-sungai di Provinsi Songkhla, Thailand', sl: 63, iu: 'DD', iuS: 'wiki', s: ['wikiBetta'],
    h: 'Tepian sungai yang dangkal dan bervegetasi.' },
  { n: 'fusca', a: 'Regan, 1910', g: 'pugnax', cn: 'Dusky betta', d: 'Sumatra, Indonesia', sl: null, iu: 'CR', iuS: 'fishbase', s: ['fishbase'],
    x: 'FishBase mencatat panjang maksimum 8,2 cm panjang total (TL) dan status Kritis (kriteria D, dinilai Januari 2019), sedangkan ringkasan sekunder menyebut Risiko Rendah. Situs ini mengikuti FishBase.' },
  { n: 'kuehnei', a: 'Schindler & Schmidt, 2008', g: 'pugnax', d: 'Kelantan (Malaysia) dan Narathiwat (Thailand)', sl: 60, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'lehi', a: 'Tan & Ng, 2005', g: 'pugnax', d: 'Sarawak barat daya; DAS Kapuas hilir', sl: 61, s: [SF] },
  { n: 'pallida', a: 'Schindler & Schmidt, 2004', g: 'pugnax', d: 'Provinsi Narathiwat, Thailand selatan', sl: 40, s: [SF] },
  { n: 'prima', a: 'Kottelat, 1994', g: 'pugnax', d: 'Thailand tenggara; DAS Mekong di Kamboja dan Laos', sl: 50, iu: 'LC', iuS: 'bettadreams', s: [SF] },
  { n: 'pugnax', a: 'Cantor, 1849', g: 'pugnax', cn: 'Penang betta', d: 'Sebagian besar Semenanjung Malaysia dan Singapura', sl: 70, iu: 'LC', iuS: 'bettadreams', s: [SF],
    x: 'Nama pugnax ("suka bertarung") awalnya juga dipakai Cantor untuk ikan aduan Siam (Macropodus pugnax, 1849) sebelum Regan menamainya Betta splendens.' },
  { n: 'pulchra', a: 'Tan & Tan, 1996', g: 'pugnax', d: 'Johor barat daya, Semenanjung Malaysia selatan', sl: 60, s: [SF] },
  { n: 'raja', a: 'Tan & Ng, 2005', g: 'pugnax', d: 'DAS Batang Hari dan Indragiri, Sumatra', sl: 70, s: [SF] },
  { n: 'schalleri', a: 'Kottelat & Ng, 1994', g: 'pugnax', d: 'Pulau Bangka', sl: 45, iu: 'EN', iuS: 'fishbase', s: ['fishbase'],
    u: 'BettaDreams menyebut Bangka dan Belitung; FishBase hanya Bangka.' },
  { n: 'stigmosa', a: 'Tan & Ng, 2005', g: 'pugnax', d: 'Aliran perbukitan berhutan, Terengganu, Semenanjung Malaysia', sl: 50, s: [SF] },

  // ===== Kompleks splendens =====
  { n: 'imbellis', a: 'Ladiges, 1975', g: 'splendens', cn: 'Crescent betta / cupang damai', d: 'Thailand selatan, Semenanjung Malaysia, Sumatra bagian utara', sl: 60, iu: 'LC', iuS: 'bettadreams', s: [SF, 'kwon2022'],
    x: 'Nama imbellis berarti "tidak suka berperang"; lebih toleran daripada B. splendens. Jantan biru-hijau dengan pita merah berbentuk bulan sabit di tepi sirip ekor. Genom cupang hias membawa jejak persilangan dengan spesies ini.' },
  { n: 'mahachaiensis', a: 'Kowasupat, Panijpan, Ruenwongsa & Sriwattanarothai, 2012', g: 'splendens', cn: 'Mahachai fighter', d: 'Pesisir sekitar Bangkok, Thailand tengah (Samut Sakhon)', sl: 60, iu: 'VU', iuS: 'bettadreams', s: [SF, 'kowasupat2012', 'kwon2022'],
    h: 'Air payau di antara palem nipah, tidak lazim untuk Betta.',
    x: 'Genom cupang hias membawa jejak persilangan dengan spesies ini, dan aliran gen juga terjadi sebaliknya ke populasi liar. FishBase mencatat habitatnya berupa rawa nipah, terutama genangan air di pangkal pelepah nipah, dengan pH 6,9–7,8.' },
  { n: 'siamorientalis', a: 'Kowasupat, Panijpan, Ruenwongsa & Sriwattanarothai, 2012', g: 'splendens', d: 'Thailand timur dan Kamboja barat', sl: 33, iu: 'DD', iuS: 'bettadreams', s: [SF, 'kowasupat2012'] },
  { n: 'smaragdina', a: 'Ladiges, 1972', g: 'splendens', cn: 'Emerald betta / cupang zamrud', d: 'Dataran Tinggi Khorat (Thailand timur laut); anak sungai Mekong di Laos', sl: 60, iu: 'LC', iuS: 'bettadreams', s: [SF],
    x: 'Jantan bersisik hijau zamrud berkilau.' },
  { n: 'splendens', a: 'Regan, 1910', g: 'splendens', cn: 'Siamese fighting fish / cupang hias', d: 'Thailand tengah (sumber berbeda pendapat; ada yang menyebut juga Kamboja, Laos, Myanmar, Malaysia, Vietnam)', sl: 70, iu: 'VU', iuS: 'wiki', s: [SF, 'wikiSplendens', 'kwon2022', 'zhang2022'],
    h: 'Air dangkal bervegetasi: rawa, dataran banjir, dan sawah. Populasi liar terancam oleh pembangunan perkotaan, pertanian, dan polusi di Thailand tengah.',
    x: 'Leluhur semua cupang hias. Bentuk liarnya bersirip pendek, berwarna hijau, cokelat, atau abu-abu, dan baru berwarna cerah saat terpancing. Ditetapkan sebagai hewan air nasional Thailand pada Februari 2019. Lihat juga halaman Sejarah domestikasi dan Genetika.' },
  { n: 'stiktos', a: 'Tan & Ng, 2005', g: 'splendens', d: 'DAS Mekong, Kamboja', sl: 28, iu: 'DD', iuS: 'fishbase', s: ['fishbase'],
    x: 'Spesies terkecil di kompleks splendens menurut FishBase (2,8 cm SL).' },

  // ===== Kompleks unimaculata =====
  { n: 'compuncta', a: 'Tan & Ng, 2006', g: 'unimaculata', d: 'Kalimantan Timur', sl: 62, iu: 'DD', iuS: 'fishbase', s: ['fishbase'] },
  { n: 'gladiator', a: 'Tan & Ng, 2005', g: 'unimaculata', d: 'Lembah Maliau, Sabah', sl: 90, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'ideii', a: 'Tan & Ng, 2006', g: 'unimaculata', d: 'Kalimantan Selatan bagian selatan dan Pulau Laut', sl: 110, s: [SF] },
  { n: 'macrostoma', a: 'Regan, 1910', g: 'unimaculata', cn: 'Spotfin betta / Brunei beauty', d: 'Brunei dan ujung utara Sarawak', sl: 100, iu: 'EN', iuS: 'bettadreams', s: [SF],
    x: 'Nama macrostoma berarti "mulut besar". Jantan oranye kemerahan dengan bintik bulat gelap bertepi terang (ocellus) di sirip punggung; salah satu Betta liar paling dicari penghobi.' },
  { n: 'ocellata', a: 'de Beaufort, 1933', g: 'unimaculata', d: 'Sabah; DAS Sebuku, Kalimantan Timur', sl: 90, iu: 'NT', iuS: 'bettadreams', s: [SF] },
  { n: 'pallifina', a: 'Tan & Ng, 2005', g: 'unimaculata', d: 'DAS Barito hulu, Kalimantan Tengah', sl: 90, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'patoti', a: 'Weber & de Beaufort, 1922', g: 'unimaculata', d: 'Sungai Mangar dekat Balikpapan, Kalimantan Timur', sl: 100, iu: 'DD', iuS: 'bettadreams', s: [SF] },
  { n: 'unimaculata', a: 'Popta, 1905', g: 'unimaculata', cn: 'One-spot betta', d: 'DAS Kayan hulu dan Mahakam, Kalimantan Timur', sl: 115, iu: 'LC', iuS: 'bettadreams', s: [SF],
    x: 'Termasuk Betta terbesar (sampai 11,5 cm SL).' },

  // ===== Kompleks waseri =====
  { n: 'andrei', a: 'Tan, 2023', g: 'waseri', d: 'Endemik Pulau Singkep, Kepulauan Riau; hanya dari satu aliran rawa gambut kecil', sl: null, iu: 'NE', iuS: 'wiki', s: ['tan2023andrei'],
    h: 'Air cokelat tua yang asam (pH sekitar 4,5), 24–26 °C, dasar pasir dan serasah daun.' },
  { n: 'chloropharynx', a: 'Kottelat & Ng, 1994', g: 'waseri', cn: 'Green-throat mouthbrooder', d: 'Pulau Bangka', sl: null, iu: 'DD', iuS: 'bettadreams', s: [SF],
    x: 'Nama chloropharynx berarti "tenggorokan hijau".' },
  { n: 'hipposideros', a: 'Ng & Kottelat, 1994', g: 'waseri', cn: 'Horseshoe betta', d: 'Semenanjung Malaysia barat; Sumatra timur', sl: 80, iu: 'EN', iuS: 'bettadreams', s: [SF],
    x: 'Namanya merujuk pola gelap berbentuk tapal kuda di dagu.' },
  { n: 'omega', a: 'Tan & Ahmad, 2018', g: 'waseri', d: 'Johor, Malaysia', sl: null, iu: 'CR', iuS: 'wiki', s: ['wikiBetta'],
    x: 'Wikipedia mencatat panjang total sampai 14,77 cm; dideskripsikan sebagai ikan aduan air hitam.', u: 'Angka 14,77 cm adalah panjang total (termasuk ekor), bukan panjang standar.' },
  { n: 'pardalotos', a: 'Tan, 2009', g: 'waseri', d: 'Drainase Musi dekat Palembang, Sumatra Selatan', sl: 90, s: [SF] },
  { n: 'pi', a: 'Tan, 1998', g: 'waseri', cn: 'Pi betta', d: 'Rawa gambut Thailand selatan; Kelantan dan Terengganu', sl: 90, iu: 'EN', iuS: 'bettadreams', s: [SF],
    x: 'Pola gelap di tenggorokan jantan menyerupai huruf Yunani π.' },
  { n: 'renata', a: 'Tan, 1998', g: 'waseri', d: 'Provinsi Jambi, Sumatra Selatan, dan Riau', sl: 85, s: [SF] },
  { n: 'spilotogena', a: 'Ng & Kottelat, 1994', g: 'waseri', d: 'Pulau Bintan dan Singkep, Kepulauan Riau', sl: 70, iu: 'EN', iuS: 'bettadreams', s: [SF] },
  { n: 'tomi', a: 'Ng & Kottelat, 1994', g: 'waseri', d: 'Johor timur, Semenanjung Malaysia; dulu juga tercatat di Singapura', sl: 70, iu: 'EN', iuS: 'fishbase', s: ['fishbase'] },
  { n: 'waseri', a: 'Krummenacher, 1986', g: 'waseri', d: 'Malaysia', sl: 98, iu: 'EN', iuS: 'fishbase', s: ['fishbase'],
    h: 'Aliran air hitam di hutan gambut yang teduh.' },
];


// Data FishBase (diperiksa Desember 2026): status IUCN resmi beserta tahun penilaian,
// dan panjang maksimum. Menggantikan ringkasan sekunder bila ada.
// sl = panjang standar (mm) bila sebelumnya kosong; tl = panjang total (mm) bila hanya TL yang ada.
const FISHBASE = {
  akarensis: { iu: 'DD', y: 2018, tl: 140 }, albimarginata: { iu: 'EN', y: 2018 }, antoni: { iu: 'EN', y: 2018 },
  balunga: { iu: 'DD', y: 2018 }, bellica: { iu: 'LC', y: 2019, tl: 100 }, brownorum: { iu: 'VU', y: 2018 },
  burdigala: { iu: 'CR', y: 2019 }, channoides: { iu: 'EN', y: 2019 }, chini: { iu: 'EN', y: 2018 },
  chloropharynx: { iu: 'CR', y: 2019, sl: 59 }, coccina: { iu: 'VU', y: 2018, tl: 56 }, cracens: { iu: 'CR', y: 2019 },
  dennisyongi: { iu: 'VU', y: 2018 }, edithae: { iu: 'LC', y: 2019, tl: 82 }, falx: { iu: 'LC', y: 2019 },
  foerschi: { iu: 'EN', y: 2018, tl: 70 }, gladiator: { iu: 'LC', y: 2018 }, hipposideros: { iu: 'EN', y: 2019 },
  ibanorum: { iu: 'VU', y: 2018 }, ideii: { iu: 'DD', y: 2018 }, imbellis: { iu: 'LC', y: 2019 },
  krataios: { iu: 'DD', y: 2018 }, kuehnei: { iu: 'DD', y: 2019, tl: 80 }, lehi: { iu: 'VU', y: 2019 },
  livida: { iu: 'EN', y: 2018 }, macrostoma: { iu: 'VU', y: 2018 }, mandor: { iu: 'EN', y: 2018 },
  midas: { iu: 'VU', y: 2018 }, miniopinna: { iu: 'CR', y: 2018 }, ocellata: { iu: 'LC', y: 2018 },
  pallida: { iu: 'DD', y: 2012 }, pallifina: { iu: 'DD', y: 2018 }, pardalotos: { iu: 'CR', y: 2019 },
  persephone: { iu: 'EN', y: 2018 }, pi: { iu: 'EN', y: 2019 }, pinguis: { iu: 'CR', y: 2018 },
  prima: { iu: 'LC', y: 2012 }, pugnax: { iu: 'LC', y: 2019 }, pulchra: { iu: 'DD', y: 2019 },
  raja: { iu: 'LC', y: 2019 }, renata: { iu: 'VU', y: 2019 }, rubra: { iu: 'EN', y: 2018, tl: 50 },
  simorum: { iu: 'VU', y: 2019 }, simplex: { iu: 'CR', y: 2011, tl: 80 }, smaragdina: { iu: 'DD', y: 2011, tl: 70 },
  spilotogena: { iu: 'EN', y: 2019 }, stigmosa: { iu: 'DD', y: 2019 }, taeniata: { iu: 'DD', y: 2019 },
  tussyae: { iu: 'EN', y: 2018 }, uberis: { iu: 'VU', y: 2018 }, unimaculata: { iu: 'DD', y: 2018, tl: 126 },
  // FishBase tidak mencantumkan kategori IUCN untuk spesies berikut:
  hendra: { iu: null }, mahachaiensis: { iu: null }, siamorientalis: { iu: 'NE' },
};
for (const sp of species) {
  const f = FISHBASE[sp.n];
  if (!f) continue;
  if ('iu' in f) { sp.iu = f.iu; sp.iuS = f.iu ? 'fishbase' : undefined; sp.iuY = f.y; }
  if (f.sl && !sp.sl) sp.sl = f.sl;
  if (f.tl) sp.tl = f.tl;
  sp.s = [...new Set([...(sp.s || []), 'fishbase'])];
}

// Spesies yang belum dideskripsikan secara ilmiah.
export const undescribed = [
  { n: "sp. 'Antuta/Bulungan'", a: 'belum dideskripsikan', g: 'unimaculata', d: 'Kabupaten Bulungan, Kalimantan Utara', sl: 100, s: [SF],
    u: 'Ukuran dewasa belum dikonfirmasi (kemungkinan 90–100 mm). Penempatan kelompok mengikuti dugaan umum penghobi.' },
];
