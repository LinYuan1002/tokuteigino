export interface ExamQuestionIdTranslation {
  questionId: string;
  optionsId: string[];
  explanationId: string;
}

export const EXAM_QUESTIONS_ID_MAP: Record<string, ExamQuestionIdTranslation> = {
  // ======================== 1. SAFETY (14) ========================
  'exam-safety-01': {
    questionId: 'Saat mengoperasikan mesin berbagian putar seperti mesin bubut atau mesin bor, pernyataan manakah yang BENAR tentang pemakaian sarung tangan?',
    optionsId: [
      'Wajib memakai sarung tangan kain (gunte) untuk melindungi tangan',
      'Tidak memakai sarung tangan kain atau rajut untuk mencegah terlilit mesin',
      'Jika memakai sarung tangan kulit tebal tetap aman saat mesin berputar',
      'Hanya pada hari musim dingin saja diperbolehkan memakai sarung tangan kain',
    ],
    explanationId:
      'Aturan keselamatan mutlak di pemesinan logam Jepang: DILARANG KERAS memakai sarung tangan kain (軍手) atau sarung tangan apa pun saat mengoperasikan mesin bubut, bor, atau frais karena risiko terlilit poros berputar (巻き込まれ) yang menyebabkan putus jari atau kematian.',
  },
  'exam-safety-02': {
    questionId: 'Dalam kegiatan 5S, membedakan "barang yang diperlukan" dan "barang tidak diperlukan" lalu menyingkirkan yang tidak diperlukan disebut apa?',
    optionsId: [
      'Seiri (Ringkas / Pemilahan)',
      'Seiton (Rapi / Penataan)',
      'Seisou (Resik / Pembersihan)',
      'Shitsuke (Rajin / Disiplin)',
    ],
    explanationId:
      '整理 (Seiri - Ringkas) adalah memilah barang perlu dan tidak perlu, lalu membuang yang tidak perlu. 整頓 (Seiton - Rapi) adalah menata barang yang diperlukan pada posisi tetap agar mudah diambil siapa saja.',
  },
  'exam-safety-03': {
    questionId: 'Dalam Hukum Heinrich (rasio 1 : 29 : 300), angka "300" menunjukkan hal apa?',
    optionsId: [
      'Jumlah kecelakaan kerja berat',
      'Jumlah kecelakaan kerja ringan',
      'Jumlah kejadian hampir celaka (Hiyari-hatto) yang belum menimbulkan cedera',
      'Jumlah pelatihan KYT yang harus dilakukan dalam 1 tahun',
    ],
    explanationId:
      'Hukum Heinrich menyatakan bahwa di balik 1 kecelakaan berat (重大災害) terdapat 29 kecelakaan ringan (軽微な災害) dan 300 kejadian hampir celaka (ヒヤリハット). Menangani 300 kejadian ini sejak dini mencegah kecelakaan fatal.',
  },
  'exam-safety-04': {
    questionId: 'Saat masuk ke dalam mesin untuk pemeriksaan atau perbaikan, langkah paling pasti untuk mencegah orang lain menyalakan listrik secara tidak sengaja adalah?',
    optionsId: [
      'Berpesan secara lisan kepada rekan di dekatnya agar tidak menyalakan daya',
      'Mematikan daya utama, mengunci dengan gembok pribadi (Lockout), dan menggantung label kerja (Tagout)',
      'Cukup membiarkan pintu mesin terbuka maka sudah aman',
      'Cukup menekan tombol berhenti darurat tanpa perlu mematikan daya utama',
    ],
    explanationId:
      'LOTO (Lockout / Tagout) adalah standar keselamatan wajib: matikan daya utama, kunci dengan gembok pribadi (hanya diri sendiri yang memegang kunci), dan gantung kartu nama yang sedang servis agar tidak ada yang menyalakan listrik keliru.',
  },
  'exam-safety-05': {
    questionId: 'Saat mengangkat beban berat dengan overhead crane, tindakan mengangkat sekitar 10–30cm dari lantai lalu berhenti sejenak memeriksa keseimbangan dan rem disebut apa?',
    optionsId: [
      'Menarik miring (Nanamebiki)',
      'Angkat uji lepas lantai (Jigiri)',
      'Chamfer / Peminggulan (Mentori)',
      'Kembali ke titik asal mesin (Genten fukki)',
    ],
    explanationId:
      '地切り (Jigiri) adalah tindakan mengangkat uji benda berat setinggi 10–30cm dari lantai lalu berhenti penuh untuk memastikan titik berat, keamanan pengaitan sling, dan fungsi rem sebelum mengangkat lebih tinggi.',
  },
  'exam-safety-06': {
    questionId: 'Di antara cara membersihkan geram dan debu yang menempel di pakaian kerja setelah pemotongan, manakah cara yang TIDAK TEPAT (berbahaya)?',
    optionsId: [
      'Mengarahkan pistol angin kompresor langsung ke tubuh dan pakaian kerja untuk meniup debu',
      'Melepas pakaian kerja lalu membersihkannya dengan sikat atau penyedot debu di tempat yang ditentukan',
      'Menyapu geram di meja mesin dengan kuas setelah mesin berhenti total',
      'Membuang kain lap berminyak ke wadah logam khusus bertutup rapat',
    ],
    explanationId:
      'Dilarang keras menyemprotkan pistol udara kompresor (エアーガン) ke tubuh atau pakaian karena tekanan tinggi dapat melontarkan serpihan logam ke mata, merobek gendang telinga, atau menembus luka kulit menyebabkan emboli udara.',
  },
  'exam-safety-07': {
    questionId: 'Dalam standar warna keselamatan JIS, warna manakah yang menunjukkan "Tombol berhenti darurat", "Larangan", dan "Pemadam kebakaran"?',
    optionsId: [
      'Hijau',
      'Biru',
      'Merah',
      'Kuning',
    ],
    explanationId:
      'Merah (赤) = larangan / berhenti darurat / pemadam kebakaran; Kuning (黄) = peringatan bahaya; Hijau (緑) = keselamatan / jalur evakuasi; Biru (青) = instruksi wajib.',
  },
  'exam-safety-08': {
    questionId: 'Saat mengebor pelat baja tipis di mesin bor duduk, cara BENAR untuk mencegah benda kerja ikut berputar bersama mata bor (共回り) adalah?',
    optionsId: [
      'Memakai sarung tangan kain lalu menekan kuat dengan kedua tangan',
      'Menambah putaran hingga maksimum agar tembus dengan cepat',
      'Memegang pinggir pelat dengan satu tangan sambil mengebor pelan',
      'Menjepit benda kerja dengan kuat memakai ragum mesin atau klem pada meja mesin',
    ],
    explanationId:
      'Saat mata bor hampir menembus, torsi meningkat tajam dan mudah memutar pelat hingga menyayat tangan. Wajib menjepit kuat dengan ragum (バイス) atau klem (クランプ).',
  },
  'exam-safety-09': {
    questionId: 'Bagaimana cara pembuangan kain lap (ウエス) yang terkena oli atau cat secara BENAR untuk mencegah pembakaran spontan (自然発火)?',
    optionsId: [
      'Menumpuknya di dalam kardus bekas',
      'Mencampurnya ke kantong sampah biasa yang mudah terbakar',
      'Menyimpan dan membuangnya ke dalam wadah logam khusus bertutup rapat',
      'Meletakkannya di atas motor mesin yang hangat agar cepat kering',
    ],
    explanationId:
      'Kain lap berminyak atau bercat menimbun panas akibat oksidasi sehingga mudah terbakar sendiri (自然発火). Wajib dibuang ke wadah logam bertutup rapat.',
  },
  'exam-safety-10': {
    questionId: 'Setelah menjepit benda kerja pada cekam mesin bubut, aturan WAJIB apa yang harus dipatuhi terkait kunci cekam (チャックハンドル)?',
    optionsId: [
      'Biarkan tetap menancap di cekam agar mudah saat melepas nanti',
      'Tahan dengan tangan saat mesin berputar agar tidak terlempar',
      'Taruh sementara di atas dudukan pahat yang bergerak',
      'Segera cabut begitu selesai mengencangkan dan kembalikan ke rak yang ditentukan',
    ],
    explanationId:
      'Lupa mencabut kunci cekam sangat berbahaya: saat spindel dinyalakan, kunci akan terpental keras oleh gaya sentrifugal ke arah operator.',
  },
  'exam-safety-11': {
    questionId: 'Dalam metode KYT 4 ronde (危険予知訓練), apa yang dilakukan pada Ronde ke-1 (第1ラウンド)?',
    optionsId: [
      'Memahami kondisi saat ini (menemukan semua potensi bahaya tersembunyi)',
      'Menyusun tindakan penanggulangan konkret',
      'Menetapkan target tindakan dan semboyan tunjuk-sebut',
      'Menghitung ganti rugi setelah kecelakaan terjadi',
    ],
    explanationId:
      'Urutan 4 ronde KYT: 1R 現状把握 (Temukan bahaya) → 2R 本質追求 (Pilih bahaya utama) → 3R 対策樹立 (Susun penanggulangan) → 4R 目標設定 (Tetapkan target tindakan).',
  },
  'exam-safety-12': {
    questionId: 'Saat mengenakan sepatu keselamatan (安全靴) di dalam pabrik, cara pemakaian manakah yang BENAR?',
    optionsId: [
      'Menginjak bagian tumit sepatu agar mudah dilepas-pasang',
      'Membiarkan tali sepatu terurai tanpa diikat agar kaki lebih leluasa',
      'Memasukkan tumit dengan benar dan mengencangkan tali sepatu atau perekat velcro dengan baik',
      'Mengganti ke sandal saat musim panas agar sejuk',
    ],
    explanationId:
      'Menginjak tumit sepatu (かかとを踏む) atau membiarkan tali longgar sangat mudah menyebabkan tersandung/terpeleset (転倒) dan terlilit mesin.',
  },
  'exam-safety-13': {
    questionId: 'Saat terjadi kebakaran pada peralatan listrik atau oli potong, cara pemadaman manakah yang SALAH (berbahaya)?',
    optionsId: [
      'Menyiramkan seember air dengan keras langsung ke api kebakaran oli',
      'Menggunakan APAR serbuk (ABC) atau APAR karbon dioksida (CO2)',
      'Berteriak lantang memberi tahu sekitar "Kebakaran!" dan menekan alarm darurat',
      'Memutus pemutus arus utama (breaker) jika dapat dilakukan dengan aman',
    ],
    explanationId:
      'Oli lebih ringan daripada air sehingga menyiram air ke kebakaran oli membuat oli mengapung dan memercikkan api lebih besar; pada kebakaran listrik air juga menyebabkan sengatan listrik (感電).',
  },
  'exam-safety-14': {
    questionId: 'Apa manfaat utama melakukan "Tunjuk dan Sebut" (指差呼称) saat menyeberangi jalur pabrik atau sebelum menyalakan mesin?',
    optionsId: [
      'Hanya bertujuan untuk mempersingkat waktu kerja',
      'Meningkatkan kecepatan putaran mesin',
      'Memungkinkan pekerja tidak perlu mengenakan APD',
      'Meningkatkan tingkat kesadaran dan menekan drastis kesalahan manusia (salah operasi / lupa cek)',
    ],
    explanationId:
      'Penelitian di Jepang membuktikan 指差呼称 (melihat + menunjuk + mengucapkan + mendengar) menurunkan tingkat kesalahan operasi hingga sekitar 1/6.',
  },

  // ======================== 2. DRAWING (14) ========================
  'exam-drawing-01': {
    questionId: 'Dalam proyeksi sudut ketiga standar JIS, tampak manakah yang diletakkan di "sebelah kanan" tampak depan (正面図)?',
    optionsId: [
      'Tampak samping kiri',
      'Tampak samping kanan',
      'Tampak atas (Denah)',
      'Tampak bawah',
    ],
    explanationId:
      'Pada proyeksi sudut ketiga (第三角法), tampak diletakkan di sisi arah pandangnya terhadap tampak depan (正面図): kanan = 右側面図, kiri = 左側面図, atas = 平面図.',
  },
  'exam-drawing-02': {
    questionId: 'Pada gambar teknik mesin, jenis garis apakah yang digunakan untuk menunjukkan bagian tersembunyi (lubang di dalam, tangga di sisi belakang)?',
    optionsId: [
      'Garis tebal kontinu (Garis benda tampak)',
      'Garis gores titik tipis (Garis sumbu)',
      'Garis putus-putus (Garis tersembunyi)',
      'Garis dua titik strip tipis (Garis khayal)',
    ],
    explanationId:
      'Garis tersembunyi (かくれ線) digambar dengan garis putus-putus (破線). Garis tebal kontinu adalah garis benda tampak (外形線), sedangkan garis gores titik tipis adalah garis sumbu (中心線).',
  },
  'exam-drawing-03': {
    questionId: 'Jika pada gambar tertera ukuran "Ø30 +0.02 / -0.01", berapakah lebar total toleransi dimensinya (寸法公差)?',
    optionsId: [
      '0.01 mm',
      '0.02 mm',
      '0.03 mm',
      '30.02 mm',
    ],
    explanationId:
      'Ukuran maksimum = 30.02 mm; ukuran minimum = 29.99 mm. Lebar total toleransi = 30.02 − 29.99 = 0.03 mm.',
  },
  'exam-drawing-04': {
    questionId: 'Dalam simbol suaian "Ø25 H7/g6", huruf kapital "H7" menunjukkan hal apa?',
    optionsId: [
      'Kelas daerah toleransi poros',
      'Kelas daerah toleransi lubang',
      'Tingkat kekasaran permukaan',
      'Standar kekerasan perlakuan panas',
    ],
    explanationId:
      'Menurut standar JIS/ISO: HURUF BESAR (H7) selalu menyatakan daerah toleransi LUBANG (穴), sedangkan huruf kecil (g6) untuk POROS (軸). H7/g6 adalah suaian longgar (すきまばめ).',
  },
  'exam-drawing-05': {
    questionId: 'Jika sudut komponen pada gambar diberi keterangan "C2", apakah arti yang benar?',
    optionsId: [
      'Membuat sudut melengkung berjari-jari 2mm (fillet)',
      'Melakukan chamfer (peminggulan) 2mm dengan sudut 45°',
      'Mengebor lubang sedalam 2mm',
      'Menggunakan baja berkadar karbon 2%',
    ],
    explanationId:
      'Simbol C (Chamfer) pada gambar JIS hanya digunakan jika sudut kemiringannya tepat 45°. Jadi C2 berarti chamfer 2mm × 45°. Sudut bulat memakai simbol R (misal R2).',
  },
  'exam-drawing-06': {
    questionId: 'Saat membandingkan simbol kekasaran permukaan "Ra 0.8" dan "Ra 6.3", pernyataan manakah yang BENAR?',
    optionsId: [
      'Ra 6.3 memiliki permukaan yang lebih halus',
      'Ra 0.8 memiliki permukaan yang lebih halus (finishing lebih teliti)',
      'Keduanya memiliki tingkat kekasaran yang sama',
      'Ra adalah simbol yang menyatakan berat komponen',
    ],
    explanationId:
      'Semakin KECIL angka Ra (kekasaran rata-rata aritmetika dalam µm), semakin HALUS permukaannya. Ra 0.8 umumnya dicapai dengan penggerindaan halus (研削), sedangkan Ra 6.3 setara bubut/frais semi-finishing.',
  },
  'exam-drawing-07': {
    questionId: 'Dalam gambar teknik mesin Jepang (JIS), jika tidak ada catatan khusus, apakah satuan panjang standar yang digunakan?',
    optionsId: [
      'Meter (m)',
      'Sentimeter (cm)',
      'Milimeter (mm)',
      'Inci (inch)',
    ],
    explanationId:
      'Gambar teknik mesin standar JIS selalu menggunakan milimeter (mm) sebagai satuan default sehingga tulisan "mm" tidak perlu dicantumkan di belakang angka.',
  },
  'exam-drawing-08': {
    questionId: 'Apakah arti yang benar dari simbol "M8×1.25" pada gambar teknik mesin?',
    optionsId: [
      'Batang bulat diameter 8mm, panjang 1.25mm',
      'Alur pasak lebar 8mm, dalam 1.25mm',
      'Chamfer 8mm, sudut 1.25 derajat',
      'Ulir metrik diameter nominal 8mm dengan kisar (pitch) 1.25mm',
    ],
    explanationId:
      'M adalah ulir segitiga metrik (メートルねじ); angka 8 adalah diameter nominal (呼び径 8mm); angka 1.25 adalah kisar ulir (ピッチ 1.25mm).',
  },
  'exam-drawing-09': {
    questionId: 'Di antara simbol toleransi geometris berikut, manakah yang merupakan toleransi bentuk tunggal (TIDAK memerlukan datum/acuan)?',
    optionsId: [
      'Kesejajaran (∥)',
      'Ketegaklurusan (⊥)',
      'Kebulatan (○)',
      'Konsentrisitas (◎)',
    ],
    explanationId:
      'Kebulatan (真円度 ○), kerataan (平面度), dan kelurusan (真直度) adalah toleransi bentuk independen sehingga TIDAK memerlukan datum. Kesejajaran, ketegaklurusan, dan konsentrisitas memerlukan datum.',
  },
  'exam-drawing-10': {
    questionId: 'Dalam suaian lubang dan poros, jenis suaian di mana poros selalu lebih besar dari lubang sehingga harus dipasang paksa (press-fit) atau susut panas disebut?',
    optionsId: [
      'Suaian longgar (Sukimabame)',
      'Suaian pas / transisi (Chuukanbame)',
      'Suaian sesak (Shimaribame)',
      'Suaian kendur (Yurumibame)',
    ],
    explanationId:
      'しまりばめ (Suaian sesak / interference fit, misal H7/p6) selalu memiliki selisih sesak (しめしろ) karena diameter poros lebih besar dari lubang.',
  },
  'exam-drawing-11': {
    questionId: 'Jika pada etiket gambar tertera skala "1 : 2" dan panjang yang diukur pada kertas gambar adalah 50mm, berapakah panjang SEBENARNYA dari komponen tersebut?',
    optionsId: [
      '25 mm',
      '50 mm',
      '100 mm',
      '200 mm',
    ],
    explanationId:
      'Skala 1 : 2 (縮尺 — diperkecil separuh) berarti 1mm di kertas sama dengan 2mm di dunia nyata → 50mm × 2 = 100mm. Ingat: angka ukuran yang ditulis pada gambar SELALU ukuran asli (100).',
  },
  'exam-drawing-12': {
    questionId: 'Pada gambar pelat logam atau baja lembaran, apakah arti keterangan "t=3.2"?',
    optionsId: [
      'Ketebalan pelat adalah 3.2 mm',
      'Berat pelat adalah 3.2 kg',
      'Jumlah lubang adalah 3.2 buah',
      'Toleransi ukuran adalah ±3.2 mm',
    ],
    explanationId:
      'Huruf t adalah singkatan dari thickness (板厚 — ketebalan pelat). Maka t=3.2 berarti pelat setebal 3.2 mm.',
  },
  'exam-drawing-13': {
    questionId: 'Jika simbol kekasaran permukaan dilengkapi tanda lingkaran kecil (○), instruksi apakah yang benar untuk bidang tersebut?',
    optionsId: [
      'Wajib difinishing dengan mesin gerinda',
      'Wajib membuat lubang pada permukaan tersebut',
      'Wajib diberi lapisan plating logam',
      'DILARANG melakukan pemotongan/penggerindaan (biarkan permukaan asli bahan cor/canai)',
    ],
    explanationId:
      'Tanda lingkaran ○ berarti "除去加工をしない" (tidak boleh menyayat/membuang material). Jika berupa segitiga tertutup dengan garis datar baru berarti wajib disayat.',
  },
  'exam-drawing-14': {
    questionId: 'Garis arsir (ハッチング) pada gambar potongan menurut prinsip JIS digambar dengan jenis garis dan sudut kemiringan bagaimana?',
    optionsId: [
      'Garis tebal kontinu mendatar 0°',
      'Garis putus-putus tegak lurus 90°',
      'Garis tipis kontinu miring 45° terhadap garis benda utama dengan jarak merata',
      'Garis gores titik tipis miring 30°',
    ],
    explanationId:
      'Garis arsir (ハッチング) digambar memakai garis tipis kontinu (細い実線) miring 45° secara seragam agar jelas berbeda dari garis kontur luar (太い実線).',
  },

  // ======================== 3. MEASURING (14) ========================
  'exam-measuring-01': {
    questionId: 'Ukuran manakah di bawah ini yang TIDAK DAPAT diukur secara langsung menggunakan jangka sorong standar (tipe M)?',
    optionsId: [
      'Diameter luar poros',
      'Diameter dalam lubang',
      'Kedalaman lubang',
      'Kekasaran permukaan (Ra)',
    ],
    explanationId:
      'Jangka sorong (ノギス) dapat mengukur 4 jenis ukuran: diameter luar (外径), diameter dalam (内径), kedalaman (深さ), dan tinggi tangga (段差). Kekasaran permukaan harus diukur dengan alat ukur kekasaran (表面粗さ測定機).',
  },
  'exam-measuring-02': {
    questionId: 'Pada jangka sorong ketelitian 0.05mm, garis 0 vernier melewati angka 12mm skala utama, dan garis angka "4" (0.40mm) pada vernier sejajar lurus dengan skala utama. Berapakah hasil ukurnya?',
    optionsId: [
      '12.04 mm',
      '12.40 mm',
      '12.20 mm',
      '16.00 mm',
    ],
    explanationId:
      'Pada jangka sorong 0.05mm, angka 1, 2, 3, 4... pada vernier berarti 0.10, 0.20, 0.30, 0.40mm (garis kecil di antaranya +0.05mm). Jadi hasil ukur = 12 + 0.40 = 12.40 mm.',
  },
  'exam-measuring-03': {
    questionId: 'Ketika thimble (tabung putar) mikrometer luar (ketelitian 0.01mm) diputar tepat 1 putaran penuh, berapa mm pergerakan spindelnya?',
    optionsId: [
      '0.1 mm',
      '0.5 mm',
      '1.0 mm',
      '5.0 mm',
    ],
    explanationId:
      'Kisar ulir spindel mikrometer standar adalah 0.5 mm. Lingkaran thimble dibagi menjadi 50 skala sama besar → 1 strip = 0.5 ÷ 50 = 0.01 mm.',
  },
  'exam-measuring-04': {
    questionId: 'Mengapa saat mengukur dengan mikrometer harus memutar ratchet stop (pemutar pembatas tekanan)?',
    optionsId: [
      'Agar spindel bergerak lebih cepat',
      'Untuk menjaga tekanan pengukuran tetap konstan dan mencegah kesalahan ukur',
      'Untuk mengunci nilai hasil pengukuran',
      'Untuk menyetel titik nol',
    ],
    explanationId:
      'Ratchet stop (ラチェットストップ) memastikan siapa pun operatornya memberikan gaya ukur yang seragam (5–10N) sehingga tidak membengkokkan rangka mikrometer. Putar hingga berbunyi "klik" 2–3 kali.',
  },
  'exam-measuring-05': {
    questionId: 'Saat memeriksa lubang dengan plug gauge batas (通り GO / 止まり NO-GO), kondisi manakah yang dinyatakan LULUS (合格)?',
    optionsId: [
      'Sisi GO dan sisi NO-GO keduanya masuk ke lubang',
      'Sisi GO dan sisi NO-GO keduanya tidak masuk',
      'Sisi GO (通り) masuk dengan lancar, sedangkan sisi NO-GO (止まり) TIDAK masuk',
      'Sisi GO tidak masuk, hanya sisi NO-GO yang masuk',
    ],
    explanationId:
      'Lubang lulus berada di antara batas minimum dan maksimum: sisi 通り (GO) harus MASUK lancar, dan sisi 止まり (NO-GO) TIDAK boleh masuk. Jika keduanya masuk berarti lubang terlalu besar (NG).',
  },
  'exam-measuring-06': {
    questionId: 'Alat ukur manakah yang paling tepat untuk memeriksa "keolengan" (振れ) batang bulat yang dicekam pada cekam mesin bubut?',
    optionsId: [
      'Jangka sorong',
      'Dial gauge (atau dial test indicator / jam ukur tuas)',
      'Feeler gauge (pengukur celah)',
      'Thread pitch gauge (pengukur kisar ulir)',
    ],
    explanationId:
      'Dial gauge (ダイヤルゲージ) yang dipasang pada dudukan magnet (マグネットベース) adalah alat standar untuk memeriksa keolengan poros di mesin bubut maupun kesejajaran ragum di mesin frais.',
  },
  'exam-measuring-07': {
    questionId: 'Pada mikrometer luar 0–25mm (0.01mm), skala atas sleeve menunjukkan "8mm", garis "0.5mm" di bawah terlihat jelas, dan skala thimble menunjuk "17". Berapakah hasil ukurnya?',
    optionsId: [
      '8.17 mm',
      '8.517 mm',
      '9.17 mm',
      '8.67 mm',
    ],
    explanationId:
      'Jumlahkan ketiga bagian: 8.00 mm (skala atas) + 0.50 mm (skala bawah) + 0.17 mm (thimble) = 8.67 mm. Kesalahan paling umum adalah lupa menambahkan 0.50 mm!',
  },
  'exam-measuring-08': {
    questionId: 'Apa yang diperlukan untuk pemeriksaan titik nol (零点確認) sebelum menggunakan mikrometer luar rentang 25–50mm?',
    optionsId: [
      'Merapatkan langsung anvil dan spindel hingga bersentuhan',
      'Mengukur jarak celahnya memakai jangka sorong',
      'Menjepit batang standar kalibrasi (基準棒) 25mm di antara kedua muka ukur',
      'Pemeriksaan titik nol tidak diperlukan',
    ],
    explanationId:
      'Mikrometer 25–50mm ke atas memiliki celah 25mm saat berada di posisi 0, sehingga wajib menjepit batang standar 25mm (基準棒) untuk cek titik nol.',
  },
  'exam-measuring-09': {
    questionId: 'Saat membaca skala jangka sorong, posisi pandang manakah yang BENAR untuk mencegah kesalahan paralaks (視差)?',
    optionsId: [
      'Mengintip miring dari samping',
      'Melihat tegak lurus tepat dari depan permukaan skala',
      'Menjauhkan alat ukur sejauh mungkin dari mata',
      'Menutup satu mata dan melihat miring sudut 45°',
    ],
    explanationId:
      'Melihat miring menyebabkan pergeseran optik antara garis vernier dan skala utama (視差 — paralaks). Selalu baca tegak lurus dari atas.',
  },
  'exam-measuring-10': {
    questionId: 'Menurut standar JIS dan ISO, berapakah suhu standar (標準温度) untuk pengukuran mekanik presisi?',
    optionsId: [
      '0°C',
      '20°C',
      '25°C',
      '37°C',
    ],
    explanationId:
      'Suhu referensi standar internasional untuk pengukuran presisi adalah 20°C (JIS Z 8703). Karena logam memuai oleh panas, mikrometer dilengkapi pelat isolator panas (防熱板) pada rangkanya.',
  },
  'exam-measuring-11': {
    questionId: 'Alat ukur manakah yang diletakkan di atas meja perata (定盤) untuk mengukur ketinggian dan menggores tanda (けがき) pada benda kerja?',
    optionsId: [
      'Height gauge (Alat ukur tinggi)',
      'Thread pitch gauge (Pengukur kisar ulir)',
      'Feeler gauge (Pengukur celah)',
      'Mikrometer luar',
    ],
    explanationId:
      'ハイトゲージ (Height gauge) selalu diletakkan di atas bidang datar standar meja perata (定盤) untuk mengukur tinggi dan penggoresan.',
  },
  'exam-measuring-12': {
    questionId: 'Pada jangka sorong ketelitian 0.02mm, garis 0 vernier melewati 25mm skala utama; garis kecil ke-2 setelah angka "3" pada vernier sejajar dengan skala utama. Berapakah nilainya?',
    optionsId: [
      '25.32 mm',
      '25.34 mm',
      '25.35 mm',
      '25.42 mm',
    ],
    explanationId:
      'Angka "3" = 0.30 mm; tiap garis kecil pada sigmat 0.02mm bernilai +0.02 mm → 2 garis = +0.04 mm. Total = 25 + 0.30 + 0.04 = 25.34 mm.',
  },
  'exam-measuring-13': {
    questionId: 'Ketika menemukan alat ukur yang masa berlaku kalibrasi berkalanya sudah habis (校正期限切れ), tindakan manakah yang BENAR?',
    optionsId: [
      'Tetap dipakai mengukur selama fisik luarnya terlihat baik-baik saja',
      'Menulis ulang sendiri tanggal berlaku baru memakai spidol',
      'Tetap dipakai khusus untuk mengukur komponen bertoleransi longgar',
      'Menghentikan pemakaian segera dan melapor ke penanggung jawab untuk kalibrasi ulang',
    ],
    explanationId:
      'Alat ukur lewat masa kalibrasi tidak lagi menjamin keakuratan; wajib dipisahkan/dihentikan pemakaiannya dan dilaporkan untuk dikalibrasi ulang (再校正).',
  },
  'exam-measuring-14': {
    questionId: 'Alat ukur manakah yang paling sesuai untuk pengukuran pembanding diameter dalam dan kebulatan lubang dalam secara presisi tinggi?',
    optionsId: [
      'Cylinder gauge (Alat ukur lubang dalam)',
      'Penggaris siku 90° (Try square)',
      'Mikrometer luar',
      'Meteran gulung baja',
    ],
    explanationId:
      'シリンダーゲージ (Cylinder gauge) yang dilengkapi dial gauge mampu mengukur akurat diameter dalam, ketirusan, dan keovalan pada berbagai kedalaman lubang.',
  },

  // ======================== 4. MACHINING (14) ========================
  'exam-machining-01': {
    questionId: 'Mesin perkakas manakah yang memutar benda kerja dan menekan pahat tetap untuk mengerjakan komponen terutama berbentuk silinder?',
    optionsId: [
      'Mesin frais (Milling)',
      'Mesin bubut (Lathe)',
      'Mesin bor (Drilling)',
      'Mesin gerinda datar',
    ],
    explanationId:
      'Mesin bubut (旋盤) memutar benda kerja (工作物が回転) dan pahat bubut (バイト) bergerak lurus. Sebaliknya, mesin frais (フライス盤) dan mesin bor (ボール盤) memutar pahatnya.',
  },
  'exam-machining-02': {
    questionId: 'Saat membubut batang bulat berdiameter D = 50mm dengan putaran N = 600 min⁻¹, berapakah kecepatan potong V (m/min) kira-kira? (Gunakan π = 3.14)',
    optionsId: [
      'Sekitar 47.1 m/min',
      'Sekitar 94.2 m/min',
      'Sekitar 188.4 m/min',
      'Sekitar 314.0 m/min',
    ],
    explanationId:
      'Gunakan rumus V = (π × D × N) / 1000 = (3.14 × 50 × 600) / 1000 = 94,200 / 1000 = 94.2 m/min.',
  },
  'exam-machining-03': {
    questionId: 'Dalam program mesin CNC, kode G-code manakah yang memerintahkan "gerak cepat penentuan posisi" (tanpa pemotongan)?',
    optionsId: [
      'G00 (Gerak cepat tanpa potong)',
      'G01 (Interpolasi lurus dengan pemotongan)',
      'G02 (Interpolasi busur searah jarum jam)',
      'G03 (Interpolasi busur berlawanan jarum jam)',
    ],
    explanationId:
      'G00 adalah gerak cepat tanpa potong (早送り). G01 adalah pemotongan garis lurus sesuai kecepatan pemakanan F (直線補間). G02 adalah busur searah jarum jam (CW), G03 berlawanan jarum jam (CCW).',
  },
  'exam-machining-04': {
    questionId: 'Di antara kode M-code program CNC, kode manakah yang memerintahkan "putaran spindel searah jarum jam (maju)"?',
    optionsId: [
      'M03',
      'M05',
      'M08',
      'M30',
    ],
    explanationId:
      'M03 = Putar spindel searah jarum jam (主軸正転), M04 = Putar spindel terbalik (主軸逆転), M05 = Hentikan spindel (主軸停止), M08 = Nyalakan coolant, M30 = Akhiri program dan kembali ke awal.',
  },
  'exam-machining-05': {
    questionId: 'Kombinasi manakah yang tepat menyebutkan 3 fungsi utama cairan pendingin potong (切削油 / Coolant)?',
    optionsId: [
      'Pendinginan, pelumasan, dan pembuangan geram (pembersihan)',
      'Pemanasan, perekatan, dan pengerasan',
      'Pengeringan, peredaman suara, dan pengurangan berat',
      'Oksidasi, korosi, dan percepatan keausan',
    ],
    explanationId:
      'Cairan potong (切削油) memiliki 3 fungsi inti: 冷却 (mendinginkan zona potong), 潤滑 (melumasi gesekan pahat–benda kerja), dan 切りくず排出/洗浄 (membilas geram & mencegah karat).',
  },
  'exam-machining-06': {
    questionId: 'Setelah mengganti batu gerinda baru pada mesin gerinda, berapakah waktu minimum uji putar kosong (試運転) menurut peraturan K3 Jepang?',
    optionsId: [
      '10 detik atau lebih',
      '1 menit atau lebih',
      '3 menit atau lebih',
      '30 menit atau lebih',
    ],
    explanationId:
      'Menurut Peraturan K3 Jepang (安衛則): saat MULAI SHIFT harian wajib uji putar kosong minimal 1 menit; setelah GANTI BATU GERINDA BARU wajib uji putar minimal 3 menit (dan berdiri menghindar dari arah putaran batu).',
  },
  'exam-machining-07': {
    questionId: 'Menggunakan endmill berdiameter D = 20mm dengan kecepatan potong V = 62.8 m/min (π = 3.14), berapakah putaran spindel N (min⁻¹)?',
    optionsId: [
      '500 rpm',
      '1500 rpm',
      '2000 rpm',
      '1000 rpm',
    ],
    explanationId:
      'Gunakan rumus balik N = (1000 × V) / (π × D) = (1000 × 62.8) / (3.14 × 20) = 62,800 / 62.8 = 1000 min⁻¹.',
  },
  'exam-machining-08': {
    questionId: 'Saat akan membuat ulir dalam M10×1.5 dengan tap, berapakah perkiraan diameter bor lubang awal (下穴径) yang tepat?',
    optionsId: [
      'Ø7.0 mm',
      'Ø10.0 mm',
      'Ø8.5 mm',
      'Ø11.5 mm',
    ],
    explanationId:
      'Rumus standar memilih mata bor lubang awal tap: 下穴径 ≈ Diameter nominal − Kisar ulir = 10 − 1.5 = 8.5 mm.',
  },
  'exam-machining-09': {
    questionId: 'Dalam program CNC, pasangan kode manakah yang memerintahkan "Kembali ke titik asal mesin" dan "Akhir program kembali ke awal"?',
    optionsId: [
      'G28 dan M30',
      'G00 dan M03',
      'G01 dan M08',
      'G90 dan M05',
    ],
    explanationId:
      'G28 = Kembali ke titik asal mesin (原点復帰); M30 = Mengakhiri program dan menggulung kembali ke awal program (プログラム終了・巻戻し).',
  },
  'exam-machining-10': {
    questionId: 'Pada proses frais (milling), metode penyayatan di mana arah putaran pisau SAMA dengan arah gerak pemakanan benda kerja disebut?',
    optionsId: [
      'Frais berlawanan / Up-cut',
      'Frais searah / Down-cut (Climb milling)',
      'Proses tapping',
      'Proses reaming',
    ],
    explanationId:
      'ダウンカット (Frais searah / Down-cut) memiliki arah putaran mata pisau searah gerak benda kerja, menghasilkan permukaan lebih halus dan mengurangi keausan pahat — menjadi standar mesin CNC.',
  },
  'exam-machining-11': {
    questionId: 'Alat potong manakah yang digunakan untuk finishing lubang hasil bor agar mencapai presisi tinggi (seperti H7) dan permukaan halus?',
    optionsId: [
      'Tap',
      'Reamer (Pahat peluas presisi)',
      'Pahat bubut (Tool bit)',
      'Kikir',
    ],
    explanationId:
      'リーマ (Reamer) dipakai setelah pengeboran untuk meluruskan, membulatkan, dan membawa lubang tepat ke toleransi H7. Ingat: dilarang memutar balik reamer saat menariknya keluar.',
  },
  'exam-machining-12': {
    questionId: 'Dalam kode G-code CNC, apakah perbedaan yang BENAR antara "G90" dan "G91"?',
    optionsId: [
      'G90 adalah koordinat absolut (dari titik nol), G91 adalah koordinat inkremental (dari posisi saat ini)',
      'G90 adalah coolant ON, G91 adalah coolant OFF',
      'G90 adalah satuan inci, G91 adalah satuan milimeter',
      'G90 adalah gerak cepat, G91 adalah interpolasi busur',
    ],
    explanationId:
      'G90 (絶対指令 — Absolut) menghitung semua koordinat dari titik nol benda kerja (0,0); G91 (増分指令 — Inkremental) menghitung jarak perpindahan relatif dari posisi pahat sebelumnya.',
  },
  'exam-machining-13': {
    questionId: 'Saat memasang pahat bubut (バイト) pada dudukan mesin bubut, di posisi ketinggian manakah ujung mata pahat harus disetel?',
    optionsId: [
      'Tepat sejajar dengan pusat sumbu putar benda kerja (心高さ)',
      'Lebih tinggi 5mm ke atas dari pusat putar',
      'Lebih rendah 5mm ke bawah dari pusat putar',
      'Ketinggian ujung pahat tidak berpengaruh apa pun',
    ],
    explanationId:
      'Menyetel tepat di pusat (心出し) memastikan sudut potong sesuai desain, tidak menyisakan tonjolan runcing di tengah muka (へそ) saat membubut muka, dan mencegah ujung pahat patah.',
  },
  'exam-machining-14': {
    questionId: 'Langkah manakah yang tepat untuk menekan timbulnya "built-up edge" (構成刃先 — geram menempel di ujung pahat) saat menyayat baja?',
    optionsId: [
      'Menurunkan kecepatan potong hingga sangat rendah',
      'Terus memakai pahat lama yang sudah tumpul',
      'Memperkecil sudut garuk (rake angle) hingga sangat kecil',
      'Menaikkan kecepatan potong dan menggunakan cairan potong dengan pelumasan baik',
    ],
    explanationId:
      'Built-up edge muncul pada kecepatan potong rendah; menaikkan kecepatan potong, memakai coolant yang baik, dan menjaga ketajaman pahat akan menghilangkan built-up edge dan menghaluskan permukaan.',
  },

  // ======================== 5. MATERIALS (14) ========================
  'exam-materials-01': {
    questionId: 'Pernyataan manakah yang BENAR mengenai kode material JIS "S45C"?',
    optionsId: [
      'Paduan aluminium dengan kuat tarik minimum 45 N/mm²',
      'Baja karbon konstruksi mesin dengan kadar karbon sekitar 0.45%',
      'Baja tahan karat yang mengandung 45% kromium',
      'Besi cor kelabu yang mengandung 4.5% karbon',
    ],
    explanationId:
      'S45C adalah 機械構造用炭素鋼 (baja karbon konstruksi mesin), angka "45" menunjukkan kadar karbon rata-rata 0.45% (sekitar 0.42–0.48%) yang dapat dikeraskan melalui perlakuan panas.',
  },
  'exam-materials-02': {
    questionId: 'Angka "400" pada kode baja struktural umum "SS400" menyatakan hal apa?',
    optionsId: [
      'Kadar karbon 0.40%',
      'Kuat tarik minimum 400 N/mm² (MPa)',
      'Kekerasan 400 HRC',
      'Titik leleh 400°C',
    ],
    explanationId:
      'SS400 (Steel Structure) memiliki angka 400 yang berarti batas kuat tarik minimum 400 N/mm² (400 MPa). Soal ujian sering menjebak agar tertukar dengan 0.40% C milik S40C!',
  },
  'exam-materials-03': {
    questionId: 'Manakah pernyataan yang SALAH tentang baja tahan karat Austenitik "SUS304"?',
    optionsId: [
      'Memiliki ketahanan korosi (anti karat) yang sangat baik',
      'Konduktivitas termalnya rendah sehingga panas mudah menumpuk saat pemotongan',
      'Sulit mengalami pengerasan regangan sehingga jauh lebih mudah disayat dibanding baja lunak',
      'Komposisi utamanya mengandung sekitar 18% Kromium dan 8% Nikel',
    ],
    explanationId:
      'SUS304 sangat MUDAH mengalami pengerasan regangan (加工硬化しやすい) dan daya hantar panasnya rendah, sehingga tergolong material SULIT disayat (難削材) dan cepat membuat pahat aus.',
  },
  'exam-materials-04': {
    questionId: 'Dalam perlakuan panas baja, apakah tujuan utama selalu melakukan "Tempering" (焼戻し) setelah "Hardening" (焼入れ)?',
    optionsId: [
      'Agar material menjadi jauh lebih getas lagi',
      'Untuk menghilangkan tegangan sisa internal dan memberikan keuletan (靭性)',
      'Agar permukaan lebih mudah berkarat',
      'Untuk melelehkan kembali baja dan mengecor ulang',
    ],
    explanationId:
      'Baja tepat setelah hardening (焼入れ) sangat keras namun sangat getas dan bertegangan sisa tinggi sehingga mudah retak. Tempering (焼戻し) menghilangkan tegangan sisa dan meningkatkan keuletan (靭性).',
  },
  'exam-materials-05': {
    questionId: 'Metode perlakuan panas dengan memanaskan baja hingga suhu tinggi lalu mendinginkannya sangat lambat di dalam tungku (炉冷) agar lunak dan mudah disayat disebut?',
    optionsId: [
      'Hardening / Penyepuhan (Yakiire)',
      'Tempering (Yakimodoshi)',
      'Annealing / Pelunakan (Yakinamashi)',
      'Normalizing (Yakinarashi)',
    ],
    explanationId:
      'Annealing (焼なまし) mendinginkan sangat lambat di dalam tungku (炉冷) untuk melunakkan baja dan mempermudah pemotongan. Normalizing (焼ならし) mendinginkan di udara tenang (空冷).',
  },
  'exam-materials-06': {
    questionId: 'Perlakuan permukaan yang membentuk lapisan oksida buatan pada paduan aluminium untuk meningkatkan ketahanan korosi dan keausan disebut?',
    optionsId: [
      'Karburisasi (Shintan shori)',
      'Anodizing / Alumite (Oksidasi anodik)',
      'Nitriding (Chikka shori)',
      'Hardening induksi frekuensi tinggi',
    ],
    explanationId:
      'アルマイト処理 (陽極酸化処理 — Anodizing) adalah perlakuan permukaan paling khas untuk aluminium dan paduannya guna membentuk lapisan oksida keras tahan karat.',
  },
  'exam-materials-07': {
    questionId: 'Material manakah yang banyak digunakan untuk rangka/bed mesin perkakas berkat kemampuan redam getaran (制振性) dan kemudahan cor yang sangat baik?',
    optionsId: [
      'Besi cor kelabu (FC200 dsb.)',
      'Tembaga murni (C1100)',
      'Paduan aluminium (A5052)',
      'Plastik PVC',
    ],
    explanationId:
      'Besi cor kelabu (FC — ねずみ鋳鉄) memiliki serpihan grafit yang sangat efektif menyerap getaran saat pemesinan serta mudah dicor menjadi bentuk kompleks.',
  },
  'exam-materials-08': {
    questionId: 'Perlakuan panas dengan memanaskan baja ke suhu tinggi lalu mendinginkannya di udara tenang (空冷) untuk menghaluskan dan menyeragamkan struktur butir disebut?',
    optionsId: [
      'Hardening (Yakiire)',
      'Tempering (Yakimodoshi)',
      'Annealing (Yakinamashi)',
      'Normalizing (Yakinarashi)',
    ],
    explanationId:
      'Ingat pasangan kata kunci: 焼入れ = pendinginan cepat (急冷), 焼ならし = pendinginan udara (空冷 — menyeragamkan butir), 焼なまし = pendinginan tungku (炉冷 — melunakkan).',
  },
  'exam-materials-09': {
    questionId: 'Kelompok logam manakah yang kode JIS-nya diawali huruf "C" (misalnya C3604, C1100)?',
    optionsId: [
      'Baja (Steel)',
      'Aluminium dan paduannya',
      'Tembaga dan paduan tembaga (Copper)',
      'Besi cor (Cast Iron)',
    ],
    explanationId:
      'Huruf awal standar JIS: C = Copper (tembaga/paduannya), A = Aluminum (aluminium), S = Steel (baja), F = Ferrous/Cast iron (besi cor).',
  },
  'exam-materials-10': {
    questionId: 'Pada baja karbon, bagaimana perubahan sifat mekaniknya ketika kadar karbon meningkat?',
    optionsId: [
      'Kekerasan dan kuat tarik meningkat, sedangkan keuletan (elongasi) dan kemampuan las menurun',
      'Menjadi lebih lunak dan lebih mudah dilas',
      'Massa jenisnya menyusut seringan aluminium',
      'Menjadi sama sekali tidak bisa berkarat',
    ],
    explanationId:
      'Kenaikan kadar karbon membuat baja lebih keras dan kuat tarik lebih tinggi, namun membuatnya lebih getas, menurunkan elongasi, dan lebih sulit dilas.',
  },
  'exam-materials-11': {
    questionId: 'Proses memasukkan karbon ke lapisan permukaan baja karbon rendah lalu mengeraskannya agar permukaan roda gigi keras sementara intinya tetap ulet disebut?',
    optionsId: [
      'Annealing (Pelunakan)',
      'Anodizing aluminium',
      'Pelapisan seng (Galvanis)',
      'Karburisasi hardening (Shintan yakiire)',
    ],
    explanationId:
      '浸炭焼入れ (Karburisasi hardening) adalah teknologi perlakuan panas permukaan utama untuk roda gigi dan poros nok dari baja karbon rendah (S15C, SCM415).',
  },
  'exam-materials-12': {
    questionId: 'Saat membandingkan material pahat potong "Baja HSS (SKH)" dan "Paduan Karbida (超硬合金)", pernyataan manakah yang BENAR?',
    optionsId: [
      'Paduan karbida memiliki ketahanan panas dan kekerasan lebih tinggi sehingga cocok untuk pemotongan kecepatan tinggi',
      'HSS lebih keras dari karbida dan mampu memotong lebih cepat',
      'Paduan karbida sangat tahan benturan dan tidak pernah bisa gompal',
      'Keduanya berbahan utama aluminium',
    ],
    explanationId:
      '超硬合金 (Karbida) unggul jauh dalam kekerasan dan ketahanan panas (~1000°C vs ~600°C pada HSS), namun lebih getas jika bergetar; sebaliknya HSS lebih ulet.',
  },
  'exam-materials-13': {
    questionId: 'Paduan Tembaga (Cu) dan Seng (Zn) yang sangat mudah disayat dan banyak digunakan untuk baut presisi serta konektor pneumatik disebut?',
    optionsId: [
      'Kuningan / Brass (misal C3604)',
      'Perunggu / Bronze (Cu + Sn)',
      'Duralumin (Paduan aluminium)',
      'Baja tahan karat (Stainless steel)',
    ],
    explanationId:
      '黄銅 (Kuningan / 真鍮) = Cu + Zn. Sedangkan 青銅 (Perunggu) = Cu + Sn (Timah).',
  },
  'exam-materials-14': {
    questionId: 'Jika membandingkan massa jenis (berat) Aluminium terhadap Baja, kira-kira seberapa berat aluminium dibandingkan baja?',
    optionsId: [
      'Sekitar 1/3 nya (jauh lebih ringan)',
      'Hampir sama beratnya',
      'Sekitar 2 kali lebih berat',
      'Sekitar 3 kali lebih berat',
    ],
    explanationId:
      'Massa jenis baja ≈ 7.85 g/cm³, sedangkan aluminium ≈ 2.70 g/cm³ → aluminium hanya sekitar 1/3 berat baja untuk volume yang sama.',
  },

  // ======================== 6. QC & HORENSO (14) ========================
  'exam-qc-01': {
    questionId: 'Saat menemukan produk cacat di luar toleransi (barang NG) di tengah pemesinan, tindakan pertama manakah yang BENAR?',
    optionsId: [
      'Membuangnya diam-diam ke tempat sampah tanpa memberi tahu siapa pun',
      'Karena hanya 1 buah tidak masalah, campurkan saja ke kotak barang bagus',
      'Hentikan pekerjaan/mesin, pisahkan barang NG ke kotak merah, dan segera lapor atasan',
      'Menunggu sampai jam pulang kerja lalu melaporkannya sekaligus',
    ],
    explanationId:
      'Aturan penanganan abnormal pabrik Jepang: 止める (Hentikan) → 呼ぶ (Panggil atasan) → 待つ (Tunggu instruksi). Segera pisahkan barang NG agar tidak tercampur (混入防止) dan hentikan cacat massal.',
  },
  'exam-qc-02': {
    questionId: 'Dari 7 Alat QC, diagram manakah yang memecah penyebab cacat menjadi cabang-cabang berdasarkan "Manusia, Mesin, Material, Metode (4M)"?',
    optionsId: [
      'Diagram Pareto',
      'Diagram Tulang Ikan / Sebab-Akibat (Ishikawa)',
      'Histogram',
      'Diagram Pencar (Scatter diagram)',
    ],
    explanationId:
      '特性要因図 (Diagram Tulang Ikan / Ishikawa) digunakan untuk mencari akar penyebab (要因) suatu masalah kualitas (特性) dari sudut pandang 4M: Man, Machine, Material, Method.',
  },
  'exam-qc-03': {
    questionId: 'Dari 7 Alat QC, grafik manakah yang mengurutkan jenis cacat terbanyak ke terkecil dengan batang dan menampilkan garis persentase kumulatif untuk menentukan prioritas?',
    optionsId: [
      'Peta Kendali (Control chart)',
      'Diagram Pareto',
      'Lembar Periksa (Check sheet)',
      'Diagram Pencar',
    ],
    explanationId:
      'パレート図 (Diagram Pareto) membantu memusatkan upaya perbaikan pada 20% penyebab utama yang menimbulkan 80% total cacat.',
  },
  'exam-qc-04': {
    questionId: 'Dalam siklus PDCA, pasangan arti yang BENAR untuk huruf "C" dan "A" adalah?',
    optionsId: [
      'C: Check (Evaluasi/Pemeriksaan), A: Act (Perbaikan/Tindakan korektif)',
      'C: Clean (Kebersihan), A: Ask (Bertanya)',
      'C: Cut (Pemotongan), A: Auto (Otomatis)',
      'C: Cost (Biaya), A: Area (Wilayah)',
    ],
    explanationId:
      'PDCA = Plan (計画 — Rencanakan) → Do (実行 — Laksanakan) → Check (評価/確認 — Periksa hasil) → Act (改善/処置 — Perbaiki dan standarisasi).',
  },
  'exam-qc-05': {
    questionId: 'Dalam prinsip "Horenso" di tempat kerja, ketika ragu terhadap urutan kerja dan belum tahu cara memutuskannya, tindakan apa yang harus dilakukan kepada atasan?',
    optionsId: [
      'Lapor (Houkoku)',
      'Hubungi (Renraku)',
      'Konsultasi / Diskusi (Soudan)',
      'Memutuskan sendiri lalu langsung dikerjakan',
    ],
    explanationId:
      '相談 (Soudan) adalah berkonsultasi dan meminta pendapat atasan atau senior saat menghadapi keraguan atau kesulitan — dilarang mengambil keputusan sendiri secara sepihak (勝手な判断).',
  },
  'exam-qc-06': {
    questionId: 'Mekanisme menggunakan jig fisik atau sensor untuk mencegah tuntas kesalahan kelalaian pekerja (seperti pasang terbalik atau lupa pasang komponen) disebut?',
    optionsId: [
      'Poka-yoke (Foolproof / Pencegah salah)',
      'Inspeksi sampling',
      'Manajemen lot',
      'Pergantian setup (Dandorigae)',
    ],
    explanationId:
      'ポカヨケ (Poka-yoke) adalah desain cerdas sehingga meski operator lengah, komponen tidak mungkin terpasang terbalik atau terlewat (misal pin asimetris atau sensor penghitung baut).',
  },
  'exam-qc-07': {
    questionId: 'Dari 7 Alat QC, grafik manakah yang digunakan untuk melihat bentuk sebaran/variasi (ばらつき) dimensi hasil pemesinan terhadap batas spesifikasi?',
    optionsId: [
      'Diagram Pareto',
      'Histogram',
      'Diagram Tulang Ikan',
      'Lembar Periksa',
    ],
    explanationId:
      'ヒストグラム (Histogram) menampilkan distribusi frekuensi sehingga variasi dan pergeseran terhadap batas toleransi atas/bawah langsung terlihat.',
  },
  'exam-qc-08': {
    questionId: 'Tiga huruf "Gen" dalam prinsip "3 Gen" (三現主義) di pabrik Jepang adalah kombinasi yang mana?',
    optionsId: [
      'Lokasi Nyata (現場) ・ Benda Nyata (現物) ・ Fakta/Data Nyata (現実)',
      'Uang Tunai ・ Saat Ini ・ Batas',
      'Biaya Pokok ・ Titik Asal ・ Penyebab',
      'Inspeksi ・ Gerinda ・ Fenomena',
    ],
    explanationId:
      '三現主義 mewajibkan penyelesaian masalah dengan turun langsung ke Lokasi Nyata (現場), melihat Benda Nyata (現物), dan menilai berdasarkan Fakta/Data Nyata (現実).',
  },
  'exam-qc-09': {
    questionId: 'Untuk uji merusak (破壊検査 — menghancurkan produk demi menguji kekuatannya), metode inspeksi manakah yang TEPAT?',
    optionsId: [
      'Inspeksi 100% seluruh lot',
      'Langsung dikirim tanpa inspeksi',
      'Hanya inspeksi visual saja',
      'Inspeksi sampling (Mengambil sampel acak)',
    ],
    explanationId:
      'Jika uji merusak dilakukan dengan inspeksi 100% (全数検査), seluruh produk akan hancur tak tersisa untuk dikirim! Maka wajib menggunakan 抜き取り検査 (inspeksi sampling).',
  },
  'exam-qc-10': {
    questionId: 'Bagaimana sikap pekerja yang BENAR terhadap prosedur yang tertulis pada Standar Prosedur Kerja (作業標準書 / SOP)?',
    optionsId: [
      'Jika sudah terbiasa boleh mengubah urutannya sendiri sesuka hati',
      'Saat jadwal mepet boleh melewatkan tahap pemeriksaan ukuran',
      'Selalu bekerja sesuai SOP; jika punya usulan perbaikan konsultasikan dan minta persetujuan atasan',
      'SOP hanya wajib dipatuhi oleh pekerja baru saja',
    ],
    explanationId:
      'Mematuhi 作業標準書 menjaga kualitas seragam dari semua operator. Setiap perubahan prosedur wajib melalui konsultasi (相談) dan persetujuan resmi.',
  },
  'exam-qc-11': {
    questionId: 'Kombinasi manakah yang BENAR mengenai 3 unsur inti "QCD" dalam industri manufaktur Jepang?',
    optionsId: [
      'Kualitas (Quality) ・ Biaya (Cost) ・ Tenggat Pengiriman (Delivery)',
      'Kuantitas ・ Warna ・ Gambar',
      'Pertanyaan ・ Kebersihan ・ Catatan Harian',
      'Cepat ・ Pemotongan ・ Bor',
    ],
    explanationId:
      'QCD adalah tiga pilar utama pabrik Jepang: Kualitas sesuai standar (Q), biaya kompetitif (C), dan pengiriman tepat waktu (D).',
  },
  'exam-qc-12': {
    questionId: 'Dari 7 Alat QC, diagram manakah yang digunakan untuk memeriksa "hubungan korelasi" antara 2 data (misalnya kecepatan potong dan keausan pahat)?',
    optionsId: [
      'Diagram Pencar (Scatter diagram / 散布図)',
      'Diagram Pareto',
      'Peta Kendali',
      'Lembar Periksa',
    ],
    explanationId:
      '散布図 (Diagram Pencar) memetakan pasangan titik (X, Y) untuk melihat apakah dua variabel berkorelasi positif, negatif, atau tidak berkorelasi.',
  },
  'exam-qc-13': {
    questionId: 'Saat menerima instruksi kerja dalam bahasa Jepang dari atasan namun belum memahami isinya dengan jelas, sikap manakah yang PALING TEPAT?',
    optionsId: [
      'Karena takut dimarahi, jawab saja "Ya, mengerti" lalu kerjakan berdasarkan tebakan',
      'Bertanya kembali dengan sopan di tempat, ulangi poin pentingnya (復唱) hingga paham benar baru mulai bekerja',
      'Diam saja dan membiarkan pekerjaan terbengkalai',
      'Kerjakan sembarangan dulu, nanti minta maaf kalau salah',
    ],
    explanationId:
      'Salah paham instruksi di pabrik mekanik berisiko merusak benda kerja mahal atau memicu kecelakaan. Selalu tanyakan kembali dengan sopan dan ulangi poin utamanya (復唱).',
  },
  'exam-qc-14': {
    questionId: 'Pada Peta Kendali (管理図), jika terdapat titik data yang keluar melewati Batas Kendali Atas (UCL) atau Batas Kendali Bawah (LCL), bagaimana kesimpulannya?',
    optionsId: [
      'Proses benar-benar stabil dan tidak ada masalah',
      'Hapus saja titik tersebut dari grafik agar terlihat rapi',
      'Perlebar sendiri garis UCL/LCL agar titik masuk ke dalam',
      'Dinilai terjadi ketidaknormalan pada proses, sehingga harus segera diselidiki penyebabnya dan dilakukan perbaikan',
    ],
    explanationId:
      'Titik yang melewati UCL/LCL (atau 7 titik berurutan condong ke satu sisi garis tengah CL) adalah tanda ketidaknormalan proses (工程異常) yang wajib segera diinvestigasi.',
  },
};
