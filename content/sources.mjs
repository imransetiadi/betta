// Daftar sumber/referensi. Setiap entri merujuk sumber lewat id-nya.
// type: 'primer' (jurnal/deskripsi ilmiah), 'basisdata' (FishBase, IUCN),
// 'sekunder' (ensiklopedia/situs hobi) — sumber sekunder dipakai hanya bila
// tidak ada sumber primer yang mudah diakses, dan ditandai di halaman.

export const sources = {
  kwon2022: {
    type: 'primer',
    cite: 'Kwon YM, Vranken N, Hoge C, dkk. (2022). Genomic consequences of domestication of the Siamese fighting fish. Science Advances 8: eabm4950.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8906746',
    doi: '10.1126/sciadv.abm4950',
  },
  zhang2022: {
    type: 'primer',
    cite: 'Zhang W, Wang H, Brandt DYC, dkk. (2022). The genetic architecture of phenotypic diversity in the Betta fish (Betta splendens). Science Advances 8(38): eabm4955.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9491723',
    doi: '10.1126/sciadv.abm4955',
  },
  lichak2022: {
    type: 'primer',
    cite: 'Lichak MR, Barber JR, Kwon YM, Francis KX, Bendesky A. (2022). Care and Use of Siamese Fighting Fish (Betta splendens) for Research. Comparative Medicine 72(3): 169–180.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9334006',
    doi: '10.30802/AALAS-CM-22-000051',
  },
  palmiotti2023: {
    type: 'primer',
    cite: 'Palmiotti A, Lichak MR, Shih P-Y, Kwon YM, Bendesky A. (2023). Genetic manipulation of betta fish. Frontiers in Genome Editing 5: 1167093.',
    url: 'https://www.frontiersin.org/articles/10.3389/fgeed.2023.1167093',
    doi: '10.3389/fgeed.2023.1167093',
  },
  ding2025: {
    type: 'primer',
    cite: 'Ding J, Lei W, Haryono H, Shi W, Zhang W. (2025). Phylogenetic analysis of Betta coccina complex from Peninsular Malaysia and Sumatra Island with descriptions of two new species. ZooKeys 1238: 161–181.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12099314',
    doi: '10.3897/zookeys.1238.142857',
  },
  tan2023andrei: {
    type: 'primer',
    cite: 'Tan HH. (2023). Deskripsi Betta andrei dari Pulau Singkep. Raffles Bulletin of Zoology 2023.',
    url: 'https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/10/2023/08/RBZ-2023-0036.pdf',
  },
  kamal2020: {
    type: 'primer',
    cite: 'Kamal, Tan HH & Ng PKL. (2020). Betta nuluhon, spesies baru dari Sabah (ringkasan taksonomi di Plazi).',
    url: 'https://treatment.plazi.org/id/0386E26A-FFF0-FFF9-DAC4-48DDFD091F5A',
  },
  kowasupat2012: {
    type: 'primer',
    cite: 'Kowasupat C, Panijpan B, Ruenwongsa P, Sriwattanarothai N. (2012). Betta mahachaiensis, spesies baru kelompok Betta splendens dari Thailand (perlakuan taksonomi di Plazi).',
    url: 'https://treatment.plazi.org/id/03ac8017f63e-ff9b-ff49-faeefb623be3',
  },
  tan2009midas: {
    type: 'primer',
    cite: 'Tan HH. (2009). Betta midas (perlakuan taksonomi di Plazi).',
    url: 'https://treatment.plazi.org/id/5C0887D37F4BE25A61C1FADF590AF821',
  },
  tanNg2005: {
    type: 'primer',
    cite: 'Tan HH & Ng PKL. (2005). The fighting fishes (Teleostei: Osphronemidae: genus Betta) of Singapore, Malaysia and Brunei. Raffles Bulletin of Zoology Suppl. 13: 43–99. (Dasar pembagian kelompok spesies yang banyak dipakai.)',
    url: 'https://en.wikipedia.org/wiki/Betta',
    note: 'Rincian sitasi ditulis dari ingatan dan belum diperiksa langsung ke naskah aslinya; pembagian kelompoknya dirangkum di Wikipedia.',
    uncertain: true,
  },
  fishbase: {
    type: 'basisdata',
    cite: 'Froese R & Pauly D (ed.). FishBase — ringkasan spesies Betta (ukuran maksimum, sebaran, status IUCN).',
    url: 'https://www.fishbase.se/',
  },
  iucn: {
    type: 'basisdata',
    cite: 'IUCN Red List of Threatened Species — status konservasi resmi. Selalu periksa versi terbaru.',
    url: 'https://www.iucnredlist.org/',
  },
  seriouslyfish: {
    type: 'sekunder',
    cite: 'Seriously Fish — profil genus Betta (sebaran dan panjang standar maksimum per spesies).',
    url: 'https://seriouslyfish.com/genus/betta',
  },
  wikiBetta: {
    type: 'sekunder',
    cite: 'Wikipedia — Betta (daftar spesies, otoritas, dan kompleks spesies).',
    url: 'https://en.wikipedia.org/wiki/Betta',
  },
  wikiSplendens: {
    type: 'sekunder',
    cite: 'Wikipedia — Siamese fighting fish (sejarah, perilaku, reproduksi, habitat).',
    url: 'https://en.wikipedia.org/wiki/Siamese_fighting_fish',
  },
  bettadreams: {
    type: 'sekunder',
    cite: 'BettaDreams — Wild Betta Species List (status IUCN ringkas; situs menyarankan verifikasi ke IUCN).',
    url: 'https://bettadreams.com/wild/species-list/',
  },
  aquaristatlas: {
    type: 'sekunder',
    cite: 'Aquarist Atlas — daftar 79 spesies Betta berdasarkan kelompok.',
    url: 'https://www.aquaristatlas.com/bettas/',
  },
  wallbrunn1958: {
    type: 'primer',
    cite: 'Wallbrunn HM. (1958). Genetics of the Siamese fighting fish, Betta splendens. Genetics 43: 289–298. (Studi klasik pewarisan warna; dirujuk oleh Lichak dkk. 2022.)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9334006',
    note: 'Tautan menuju tinjauan Lichak dkk. 2022 yang merangkum studi Mendel awal; naskah asli tidak diperiksa langsung.',
  },
  ibc: {
    type: 'sekunder',
    cite: 'International Betta Congress (IBC) — organisasi kontes dan standar penilaian betta, berdiri 1967.',
    url: 'https://en.wikipedia.org/wiki/Siamese_fighting_fish',
    note: 'Tahun berdiri dari Wikipedia; detail standar kontes mengikuti praktik umum komunitas.',
  },
  hobi: {
    type: 'sekunder',
    cite: 'Pengetahuan komunitas penghobi/peternak betta (forum, standar kontes, literatur hobi). Model genetika hobi belum semuanya diuji secara ilmiah.',
    url: 'https://www.tapatalk.com/groups/bettabreeders/color-genetics-t1670.html',
  },
};
