// Penyakit (kategori "penyakit") dan jenis pakan (kategori "pakan").
// Informasi penyakit adalah panduan umum, bukan pengganti dokter hewan akuatik.

const SAFE = 'Ikuti dosis pada label produk dan konsultasikan dengan dokter hewan akuatik atau toko ikan tepercaya. Obat yang sama bisa berbahaya bila dosisnya salah, dan banyak antibiotik membutuhkan resep.';

export const diseases = [
  {
    id: 'busuk-sirip', name: 'Busuk sirip (fin rot)', agent: 'Bakteri (sering Aeromonas, Pseudomonas, atau Flavobacterium)', tags: ['bakteri', 'sirip', 'umum'],
    summary: 'Tepi sirip menghitam, menipis, atau tergerus; sangat umum pada tipe sirip panjang.',
    symptoms: ['Tepi sirip menghitam, keputihan, atau "termakan"', 'Sirip makin pendek dari waktu ke waktu', 'Pada kasus berat, pangkal sirip dan tubuh memerah'],
    causes: ['Kualitas air buruk (amonia, nitrit)', 'Luka sirip dari dekorasi tajam atau gigitan', 'Stres dan suhu tidak stabil'],
    treatment: ['Perbaiki kualitas air: ganti air lebih sering', 'Air ketapang dan garam ikan dosis ringan sering dipakai untuk kasus ringan', 'Kasus berat: antibiotik untuk ikan sesuai petunjuk ahli'],
    prevention: ['Air bersih stabil', 'Dekorasi halus', 'Hindari arus kuat untuk sirip panjang'],
  },
  {
    id: 'gigit-ekor', name: 'Gigit ekor (tail biting)', agent: 'Perilaku (bukan infeksi)', tags: ['perilaku', 'sirip'],
    summary: 'Ikan menggigit siripnya sendiri, sering pada Halfmoon bersirip berat.',
    symptoms: ['Robekan sirip berbentuk setengah lingkaran atau tepi rata seperti digunting', 'Sirip mengecil dalam semalam tanpa tanda busuk'],
    causes: ['Sirip terlalu berat dan melelahkan', 'Bosan atau stres', 'Arus terlalu kuat, wadah terlalu kecil'],
    treatment: ['Kurangi stres: tanaman, tempat istirahat, arus lemah', 'Jaga air sangat bersih agar luka tidak terinfeksi'],
    prevention: ['Lingkungan yang kaya rangsangan', 'Tidak memilih indukan dengan sirip ekstrem'],
  },
  {
    id: 'white-spot', name: 'White spot (Ich)', agent: 'Parasit protozoa Ichthyophthirius multifiliis', tags: ['parasit', 'bintik putih'],
    summary: 'Bintik putih seperti butiran garam di tubuh dan sirip.',
    symptoms: ['Bintik putih kecil timbul di tubuh, sirip, insang', 'Menggosokkan tubuh ke benda', 'Sirip menguncup, napas cepat'],
    causes: ['Ikan baru tanpa karantina', 'Penurunan suhu mendadak'],
    treatment: ['Naikkan suhu perlahan ke sekitar 28–30 °C untuk mempercepat siklus parasit', 'Obat anti-Ich atau anti-parasit sesuai label', 'Ganti air dan bersihkan dasar karena kista parasit ada di lingkungan'],
    prevention: ['Karantina ikan baru 2–4 minggu', 'Suhu stabil'],
  },
  {
    id: 'velvet', name: 'Velvet (Oodinium)', agent: 'Parasit dinoflagelata (Piscinoodinium/Oodinium)', tags: ['parasit', 'debu emas'],
    summary: 'Lapisan seperti debu emas atau karat di tubuh; paling jelas terlihat dengan senter.',
    symptoms: ['Tubuh berlapis debu kuning keemasan', 'Sirip menguncup, lesu, tidak mau makan', 'Napas cepat, menggosok tubuh'],
    causes: ['Ikan atau air yang terkontaminasi', 'Stres dan air buruk'],
    treatment: ['Gelapkan akuarium (parasit ini butuh cahaya untuk fotosintesis)', 'Naikkan suhu perlahan', 'Obat anti-parasit berbasis tembaga atau lainnya sesuai label (tembaga beracun bagi udang dan siput)'],
    prevention: ['Karantina', 'Kualitas air baik'],
  },
  {
    id: 'kolumnaris', name: 'Kolumnaris', agent: 'Bakteri Flavobacterium columnare', tags: ['bakteri', 'cepat'],
    summary: 'Bercak putih keabuan seperti kapas atau "pelana" di punggung; bisa berkembang sangat cepat.',
    symptoms: ['Bercak putih keabuan di mulut, punggung (pola pelana), atau insang', 'Sirip rusak cepat', 'Kematian dalam hitungan hari bila tidak ditangani'],
    causes: ['Suhu tinggi dengan air buruk', 'Kepadatan tinggi, stres'],
    treatment: ['Turunkan suhu sedikit (bakteri ini menyukai air hangat)', 'Antibiotik sesuai petunjuk ahli', 'Isolasi ikan sakit'],
    prevention: ['Air bersih', 'Hindari kepadatan tinggi'],
    uncertain: 'Sering tertukar dengan jamur karena tampak seperti kapas.',
  },
  {
    id: 'jamur', name: 'Infeksi jamur (Saprolegnia)', agent: 'Jamur air (oomiset Saprolegnia dan kerabatnya)', tags: ['jamur', 'kapas'],
    summary: 'Gumpalan putih seperti kapas di luka atau telur.',
    symptoms: ['Benang putih halus seperti kapas', 'Biasanya di luka atau sirip rusak', 'Pada telur: telur memutih dan berbulu'],
    causes: ['Luka terbuka', 'Air kotor, sisa pakan membusuk', 'Telur yang tidak dibuahi'],
    treatment: ['Obat anti-jamur atau methylene blue sesuai label', 'Air ketapang', 'Bersihkan sumber bahan organik busuk'],
    prevention: ['Angkat sisa pakan', 'Rawat luka segera'],
  },
  {
    id: 'dropsy', name: 'Dropsy (sisik nanas)', agent: 'Gejala dari gangguan organ dalam, sering infeksi bakteri', tags: ['bakteri', 'kembung', 'serius'],
    summary: 'Perut membengkak dan sisik berdiri seperti buah nanas; prognosis buruk.',
    symptoms: ['Perut sangat buncit', 'Sisik berdiri (tampak seperti nanas dari atas)', 'Lesu, tidak makan, kadang mata menonjol'],
    causes: ['Penumpukan cairan karena gangguan ginjal atau organ dalam', 'Infeksi bakteri internal', 'Kualitas air buruk jangka panjang'],
    treatment: ['Isolasi', 'Garam Epsom (magnesium sulfat) dosis ringan sering dipakai penghobi untuk mengurangi cairan', 'Antibiotik internal sesuai petunjuk ahli'],
    prevention: ['Air bersih', 'Pakan berkualitas, tidak berlebihan'],
    uncertain: 'Pemakaian garam Epsom adalah praktik penghobi; tingkat keberhasilannya rendah pada kasus lanjut.',
  },
  {
    id: 'mata-menonjol', name: 'Mata menonjol (popeye)', agent: 'Infeksi bakteri atau cedera', tags: ['mata', 'bakteri'],
    summary: 'Satu atau kedua mata membengkak dan menonjol keluar.',
    symptoms: ['Mata menonjol', 'Mata keruh atau berselaput putih'],
    causes: ['Cedera (satu mata) atau infeksi (dua mata)', 'Kualitas air buruk'],
    treatment: ['Ganti air rutin, air ketapang', 'Garam Epsom dosis ringan sering dipakai penghobi', 'Antibiotik bila infeksi'],
    prevention: ['Dekorasi aman', 'Air bersih'],
  },
  {
    id: 'gelembung-renang', name: 'Gangguan gelembung renang', agent: 'Sembelit, cacat bentuk tubuh, atau infeksi', tags: ['renang', 'sembelit'],
    summary: 'Ikan mengambang miring, terbalik, atau tenggelam dan sulit berenang.',
    symptoms: ['Berenang miring atau terbalik', 'Sulit naik ke permukaan atau terus mengapung', 'Perut tampak penuh'],
    causes: ['Makan berlebihan atau sembelit (paling sering)', 'Tubuh pendek bawaan (misalnya sebagian Double Tail)', 'Infeksi'],
    treatment: ['Puasakan 2–3 hari', 'Turunkan permukaan air agar mudah bernapas', 'Beri daphnia atau kutu air yang membantu pencernaan'],
    prevention: ['Porsi pakan kecil', 'Puasa sehari seminggu', 'Rendam pelet kering sebelum diberikan'],
  },
  {
    id: 'sembelit', name: 'Sembelit (konstipasi)', agent: 'Pakan', tags: ['pencernaan', 'kembung'],
    summary: 'Perut kembung, tidak buang kotoran atau kotoran panjang menggantung.',
    symptoms: ['Perut buncit simetris', 'Tidak ada kotoran atau kotoran panjang', 'Lesu'],
    causes: ['Terlalu banyak pelet kering', 'Kurang variasi pakan'],
    treatment: ['Puasakan 1–3 hari', 'Beri daphnia atau kutu air'],
    prevention: ['Variasi pakan', 'Jangan memberi makan berlebihan'],
  },
  {
    id: 'tbc-ikan', name: 'TBC ikan (mikobakteriosis)', agent: 'Bakteri Mycobacterium (misalnya M. marinum)', tags: ['bakteri', 'kronis', 'zoonosis'],
    summary: 'Penyakit kronis: ikan kurus, tulang punggung bengkok, luka tak sembuh. Bisa menular ke manusia lewat luka.',
    symptoms: ['Kurus meski mau makan', 'Tulang punggung membengkok', 'Luka atau benjolan yang tidak sembuh', 'Lesu jangka panjang'],
    causes: ['Bakteri yang menetap di lingkungan akuarium', 'Ikan terinfeksi dari sumber lain'],
    treatment: ['Sulit diobati; sering disarankan eutanasia yang manusiawi untuk melindungi ikan lain', 'Sterilkan wadah dan alat'],
    prevention: ['Karantina', 'Pakai sarung tangan bila tangan luka saat membersihkan akuarium'],
    uncertain: 'Diagnosis pasti membutuhkan pemeriksaan laboratorium.',
  },
  {
    id: 'cacing-insang', name: 'Cacing insang & kulit (flukes)', agent: 'Cacing pipih monogenea (Dactylogyrus, Gyrodactylus)', tags: ['parasit', 'insang'],
    summary: 'Parasit kecil di insang atau kulit yang membuat ikan sulit bernapas.',
    symptoms: ['Insang merah atau membengkak, operkulum terbuka', 'Menggosok tubuh', 'Napas cepat, sering ke permukaan'],
    causes: ['Ikan baru', 'Pakan hidup yang terkontaminasi'],
    treatment: ['Obat anti-cacing untuk ikan (misalnya praziquantel) sesuai label'],
    prevention: ['Karantina', 'Bersihkan pakan hidup'],
  },
  {
    id: 'camallanus', name: 'Cacing usus (Camallanus)', agent: 'Cacing nematoda Camallanus', tags: ['parasit', 'usus'],
    summary: 'Cacing merah kecil yang menjulur dari anus ikan.',
    symptoms: ['Benang merah kecil keluar dari anus', 'Kurus, perut cekung'],
    causes: ['Pakan hidup atau ikan yang terinfeksi'],
    treatment: ['Obat cacing untuk ikan (misalnya levamisol atau fenbendazol) sesuai petunjuk ahli'],
    prevention: ['Karantina', 'Sumber pakan hidup yang bersih'],
  },
  {
    id: 'keracunan-amonia', name: 'Keracunan amonia & nitrit', agent: 'Kualitas air', tags: ['air', 'racun'],
    summary: 'Penyebab paling umum kematian cupang di wadah kecil.',
    symptoms: ['Insang merah, napas terengah di permukaan', 'Lesu, sirip menguncup', 'Garis atau bercak kemerahan di tubuh dan sirip'],
    causes: ['Wadah kecil tanpa filter, ganti air jarang', 'Pakan berlebihan, bangkai atau sisa pakan'],
    treatment: ['Ganti air segera (bertahap bila perlu) dengan air bebas klorin bersuhu sama', 'Kurangi pakan', 'Uji air dengan test kit'],
    prevention: ['Siklus nitrogen yang matang', 'Ganti air rutin'],
  },
  {
    id: 'tumor', name: 'Tumor & benjolan', agent: 'Beragam (genetik, virus, atau tidak diketahui)', tags: ['tumor', 'benjolan'],
    summary: 'Benjolan yang tumbuh perlahan di tubuh atau di bawah kulit.',
    symptoms: ['Benjolan yang membesar dari waktu ke waktu', 'Tubuh tidak simetris'],
    causes: ['Sering tidak diketahui; lebih sering pada ikan tua'],
    treatment: ['Umumnya tidak dapat diobati di rumah; jaga kenyamanan ikan'],
    prevention: ['Indukan sehat, lingkungan bersih'],
    uncertain: 'Penyebab tumor pada cupang sebagian besar belum dipahami.',
  },
].map(d => ({ ...d, safety: SAFE, sources: d.sources || ['hobi'] }));

export const foods = [
  { id: 'pelet', name: 'Pelet khusus cupang', tags: ['kering', 'harian'], stage: 'Dewasa & remaja', kind: 'kering',
    summary: 'Pakan dasar harian yang praktis; pilih yang tinggi protein hewani.',
    body: `Pelet adalah pakan dasar yang praktis dan tahan lama. Pilih pelet dengan bahan pertama protein hewani (ikan, udang, krill, larva serangga). Pelet terapung memudahkan cupang yang makan di permukaan.

- Beri 2–4 butir per makan, 1–2 kali sehari.
- Pelet mengembang di air; merendamnya sebentar sebelum diberikan dapat mengurangi risiko kembung.
- Simpan di tempat kering dan tertutup; vitamin berkurang setelah kemasan lama dibuka.` },
  { id: 'cacing-darah', name: 'Cacing darah (bloodworm)', tags: ['beku', 'hidup', 'protein'], stage: 'Dewasa', kind: 'hidup/beku',
    summary: 'Larva nyamuk Chironomidae berwarna merah; sangat disukai dan bergizi tinggi.',
    body: `Cacing darah sebenarnya bukan cacing, melainkan larva serangga *Chironomidae* yang berwarna merah karena hemoglobin. Sangat disukai cupang dan bagus untuk mengondisikan indukan.

- Tersedia hidup, beku, atau kering (freeze-dried).
- Beri sebagai selingan 2–3 kali seminggu, bukan satu-satunya pakan.
- Bilas pakan beku yang sudah dicairkan, dan jangan beri berlebihan karena cepat mencemari air.` },
  { id: 'jentik-nyamuk', name: 'Jentik nyamuk', tags: ['hidup', 'alami'], stage: 'Dewasa & remaja', kind: 'hidup',
    summary: 'Pakan alami cupang di habitat aslinya.',
    body: `Jentik nyamuk adalah bagian dari pakan alami cupang di sawah dan rawa. Kaya protein dan merangsang naluri berburu.

- Ambil dari wadah air bersih, bukan selokan, untuk menghindari parasit dan polutan.
- Jangan biarkan jentik berubah menjadi nyamuk dewasa: berikan secukupnya dan habiskan.` },
  { id: 'kutu-air', name: 'Kutu air (Daphnia & Moina)', tags: ['hidup', 'serat', 'pencernaan'], stage: 'Burayak besar sampai dewasa', kind: 'hidup',
    summary: 'Krustasea kecil yang membantu pencernaan dan cocok untuk burayak yang mulai besar.',
    body: `*Daphnia* dan *Moina* adalah krustasea air tawar kecil. Cangkangnya yang berkitin membantu pencernaan, sehingga sering dipakai untuk mengatasi sembelit. *Moina* lebih kecil dan cocok untuk burayak umur sekitar 2 minggu ke atas.

- Bisa dibudidayakan di rumah dengan air hijau atau ragi.
- Tersedia juga dalam bentuk beku.` },
  { id: 'artemia', name: 'Artemia (brine shrimp)', tags: ['hidup', 'burayak', 'beku'], stage: 'Burayak sampai dewasa', kind: 'hidup/beku',
    summary: 'Nauplii artemia yang baru menetas adalah pakan burayak paling penting.',
    body: `Artemia adalah udang renik dari air asin. Telur kistanya bisa ditetaskan di rumah dalam air garam selama sekitar 24 jam dengan aerasi dan cahaya.

- **Nauplii** (baru menetas) kaya kuning telur dan ideal untuk burayak sejak sekitar minggu pertama.
- Bilas dengan air tawar sebelum diberikan agar garam tidak masuk ke wadah burayak.
- Artemia dewasa beku adalah camilan yang baik untuk cupang dewasa.` },
  { id: 'infusoria', name: 'Infusoria', tags: ['burayak', 'mikro'], stage: 'Burayak 1–7 hari', kind: 'hidup',
    summary: 'Kumpulan mikroorganisme sangat kecil untuk pakan pertama burayak.',
    body: `Infusoria adalah kumpulan protozoa dan mikroorganisme yang tumbuh di air berisi bahan organik, misalnya rendaman kulit pisang, daun selada, atau jerami. Air akan keruh lalu jernih kembali ketika infusoria berkembang (biasanya dalam beberapa hari).

- Siapkan beberapa hari sebelum burayak menetas.
- Berikan beberapa tetes sampai satu sendok, beberapa kali sehari.` },
  { id: 'mikroworm', name: 'Mikroworm & walter worm', tags: ['burayak', 'budidaya'], stage: 'Burayak 3 hari – 3 minggu', kind: 'hidup',
    summary: 'Cacing nematoda kecil yang mudah dibudidayakan di media oat.',
    body: `Mikroworm (*Panagrellus*) dan walter worm adalah nematoda sangat kecil yang dibudidayakan di media bubur oat dengan sedikit ragi. Cacing merayap ke dinding wadah dan bisa diambil dengan kuas atau jari.

- Ukurannya pas untuk burayak setelah infusoria.
- Tetap hidup beberapa jam di air, jadi tidak cepat mencemari.` },
  { id: 'cacing-sutra', name: 'Cacing sutra (Tubifex)', tags: ['hidup', 'risiko'], stage: 'Remaja & dewasa', kind: 'hidup',
    summary: 'Pakan hidup populer di Indonesia, tetapi berisiko membawa bakteri dan parasit.',
    body: `Cacing sutra (*Tubifex* dan kerabatnya) sangat populer di Indonesia karena murah dan disukai ikan. Namun cacing ini hidup di lumpur dan air yang kaya bahan organik, sehingga berisiko membawa bakteri dan parasit.

- Bilas dengan air mengalir berkali-kali dan biarkan beberapa jam sampai isi perutnya keluar.
- Beri secukupnya dan jangan biarkan cacing mati di wadah.` },
  { id: 'cacing-grindal', name: 'Cacing grindal (Enchytraeus)', tags: ['hidup', 'budidaya', 'lemak'], stage: 'Remaja & dewasa', kind: 'hidup',
    summary: 'Cacing putih kecil yang mudah dibudidayakan; kaya lemak.',
    body: `Cacing grindal (*Enchytraeus buchholzi*) dibudidayakan di media tanah atau sabut kelapa lembap dan diberi makan oat. Kaya protein dan lemak, sehingga bagus untuk pembesaran dan mengondisikan indukan, tetapi jangan berlebihan karena lemaknya tinggi.` },
  { id: 'kuning-telur', name: 'Kuning telur rebus', tags: ['burayak', 'darurat'], stage: 'Burayak (darurat)', kind: 'olahan',
    summary: 'Pakan darurat burayak; sangat cepat mencemari air.',
    body: `Kuning telur rebus yang dihaluskan dan dilarutkan dalam air kadang dipakai sebagai pakan darurat burayak. Kelemahannya, sisa telur sangat cepat membusuk dan mencemari air. Gunakan sedikit saja, dan prioritaskan infusoria atau mikroworm.` },
].map(f => ({ ...f, sources: ['hobi'], uncertain: f.uncertain || 'Takaran dan jadwal adalah praktik umum penghobi.' }));
