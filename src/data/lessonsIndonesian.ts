export interface LessonSectionIdTranslation {
  headingId: string;
  contentId: string;
  keyPointsId?: string[];
  warningId?: string;
  tipId?: string;
  tableId?: { headers: string[]; rows: string[][] };
}

export interface LessonQuickCheckIdTranslation {
  questionId: string;
  optionsId: string[];
  explanationId: string;
}

export interface LessonIdTranslation {
  titleId: string;
  summaryId: string;
  sections: LessonSectionIdTranslation[];
  quickCheck: LessonQuickCheckIdTranslation[];
}

export const LESSONS_ID_MAP: Record<string, LessonIdTranslation> = {
  // =========================================================================
  // LESSON 1: Safety — 5S & Basic Workshop Safety
  // =========================================================================
  'safety-01-5s-basic': {
    titleId: '5S & Keselamatan Dasar di Bengkel Mekanik',
    summaryId:
      'Kuasai makna tepat 5S di pabrik Jepang, Hukum Heinrich 1:29:300, aturan berjalan di area pabrik, serta pencegahan kecelakaan terpeleset dan kebakaran.',
    sections: [
      {
        headingId: '1. Makna Tepat 5S (5S活動)',
        contentId:
          '5S adalah fondasi inti setiap pabrik manufaktur mekanik di Jepang untuk menjamin keselamatan kerja (安全), meningkatkan kualitas (品質), dan produktivitas (生産性). Dalam ujian Tokutei, peserta sering terjebak tertukar antara 整理 (Seiri) dan 整頓 (Seiton).',
        tableId: {
          headers: ['Huruf S', 'Bahasa Jepang', 'Makna Inti', 'Contoh di Bengkel Mekanik'],
          rows: [
            ['S1', '整理 (せいり)', 'Ringkas: Memisahkan barang yang diperlukan dan tidak diperlukan, lalu membuang yang tidak perlu.', 'Membuang mata bor patah, pahat aus habis umur pakai, dan gambar revisi lama.'],
            ['S2', '整頓 (せいとん)', 'Rapi: Menata barang yang diperlukan di tempat tetap berlabel agar siapa pun cepat menemukannya.', 'Menggantung kunci pas pada papan siluet (姿置き), membuat garis batas posisi palet.'],
            ['S3', '清掃 (せいそう)', 'Resik: Membersihkan sekaligus memeriksa kelainan pada mesin (清掃は点検).', 'Menyapu tatal, mengelap kebocoran oli di lantai agar kebocoran pipa cepat terdeteksi.'],
            ['S4', '清潔 (せいけつ)', 'Rawat: Mempertahankan kondisi baik dari 3S pertama secara berkelanjutan.', 'Membuat jadwal piket 5S dan daftar periksa mingguan.'],
            ['S5', '躾 (しつけ)', 'Rajin (Disiplin): Membentuk kebiasaan mematuhi semua aturan secara mandiri.', 'Selalu memakai kacamata pengaman dan melakukan tunjuk-sebut (指差呼称) tanpa perlu diingatkan.'],
          ],
        },
        tipId:
          'Tips hafalan ujian: 整理 = Membuang (捨てる); 整頓 = Mengembalikan ke tempat yang ditentukan (決められた場所に戻す); 清掃 = Membersihkan sekaligus inspeksi mesin.',
      },
      {
        headingId: '2. Hukum Heinrich (ハインリッヒの法則) & Hiyari-hatto',
        contentId:
          'Hukum Heinrich (1 : 29 : 300) menunjukkan bahwa di balik 1 kecelakaan kerja berat (重大災害) selalu terdapat 29 kecelakaan ringan (軽微な災害) dan 300 kejadian nyaris celaka (ヒヤリハット — situasi menegangkan yang untungnya belum menimbulkan cedera).',
        keyPointsId: [
          'Melaporkan dan membagikan kejadian ヒヤリハット segera membantu menghilangkan bahaya sebelum kecelakaan nyata terjadi.',
          'Kecelakaan terpeleset/jatuh (転倒 — てんとう) akibat lantai terkena oli pemotongan atau tersandung kabel adalah jenis kecelakaan paling umum di bengkel.',
          'Selalu berjalan di jalur pejalan kaki (安全通路 — berwarna hijau), berhenti lalu lakukan tunjuk-sebut "左右よし！" (Kiri kanan aman!) di persimpangan forklift.',
        ],
        warningId:
          'Kain majun yang terkena oli pemotongan atau pelarut (油付きウエス) TIDAK BOLEH dibuang ke tempat sampah biasa, melainkan harus dimasukkan ke wadah logam bertutup rapat untuk mencegah kebakaran spontan (自然発火).',
      },
      {
        headingId: '3. Kode Warna Keselamatan (安全色彩 — JIS Z 9103)',
        contentId:
          'Pabrik Jepang menetapkan standar warna secara ketat agar pekerja dapat langsung mengenali kondisi bahaya tanpa perlu membaca banyak teks.',
        tableId: {
          headers: ['Warna', 'Bahasa Jepang', 'Arti Standar JIS', 'Penerapan di Lapangan'],
          rows: [
            ['Merah', '赤 (あか)', 'Larangan, berhenti darurat, alat pemadam api', 'Tombol berhenti darurat (非常停止), APAR, kotak produk NG.'],
            ['Kuning / Kuning-Hitam', '黄 (き)', 'Peringatan bahaya, waspada benturan', 'Palang derek (crane), anak tangga, area mesin bergerak.'],
            ['Hijau', '緑 (みどり)', 'Keselamatan, jalur evakuasi, P3K', 'Jalur aman (安全通路), tanda pintu darurat, kotak P3K.'],
            ['Biru', '青 (あお)', 'Kewajiban pelaksanaan, instruksi keselamatan', 'Rambu wajib memakai kacamata pelindung, helm, dan penyumbat telinga.'],
          ],
        },
      },
    ],
    quickCheck: [
      {
        questionId: 'Dalam 5S, tindakan memilah barang yang diperlukan dan membuang barang yang tidak diperlukan termasuk huruf S yang mana?',
        optionsId: ['整頓 (Seiton)', '整理 (Seiri)', '清掃 (Seisou)', '清潔 (Seiketsu)'],
        explanationId: '整理 (Seiri - Ringkas) berarti menyingkirkan barang-barang yang tidak diperlukan dari tempat kerja.',
      },
      {
        questionId: 'Menurut Hukum Heinrich (1 : 29 : 300), angka 300 mewakili hal apa?',
        optionsId: [
          '300 hari kerja aman berturut-turut',
          '300 kejadian nyaris celaka (ヒヤリハット)',
          '300 aturan keselamatan di dalam pabrik',
          '300 kali pemeriksaan mesin setiap tahun',
        ],
        explanationId: '1 kecelakaan berat : 29 kecelakaan ringan : 300 kejadian nyaris celaka (ヒヤリハット).',
      },
    ],
  },

  // =========================================================================
  // LESSON 2: Safety — KYT, PPE, Rotating Machines & LOTO
  // =========================================================================
  'safety-02-kyt-ppe-loto': {
    titleId: 'KYT, APD (PPE), Aturan Mesin Berputar & LOTO',
    summaryId:
      'Pahami metode prediksi bahaya KYT 4 putaran, perlengkapan APD standar, aturan vital "Dilarang sarung tangan kain pada mesin berputar", dan penguncian daya LOTO.',
    sections: [
      {
        headingId: '1. Pelatihan Prediksi Bahaya KYT (危険予知訓練)',
        contentId:
          'KYT (Kiken Yochi Training) adalah kegiatan tim bersama-sama melihat ilustrasi atau kondisi lapangan sebelum bekerja untuk memprediksi "bahaya apa yang tersembunyi?" dan menyepakati langkah pencegahannya.',
        keyPointsId: [
          'Putaran 1 (現状把握 — Pahami situasi): Temukan seluruh potensi bahaya ("Jika melakukan X, maka akan terjadi Y").',
          'Putaran 2 (本質追求 — Cari inti masalah): Pilih 1–2 bahaya paling kritis (beri tanda ◎).',
          'Putaran 3 (対策樹立 — Susun penanggulangan): Rumuskan langkah konkret dan realistis untuk menghilangkan bahaya.',
          'Putaran 4 (目標設定 — Tetapkan target tindakan): Sepakati slogan tindakan singkat lalu serukan bersama dengan tunjuk-sebut (指差呼称).',
        ],
      },
      {
        headingId: '2. Aturan VITAL Mesin Berputar (回転機械の安全)',
        contentId:
          'Di industri pemesinan mekanik, kecelakaan terlilit poros berputar (巻き込まれ災害 — まきこまれさいがい) adalah penyebab utama jari putus, patah tangan, hingga kematian.',
        warningId:
          'DILARANG KERAS MEMAKAI SARUNG TANGAN KAIN / RAJUT (軍手 — ぐんて) saat mengoperasikan mesin bubut (旋盤), mesin bor (ボール盤), mesin frais (フライス盤), dan mesin gerinda (研削盤)! Serat kain sangat mudah tersangkut mata bor, benda kerja, atau cekam dan menarik seluruh tangan ke dalam mesin.',
        keyPointsId: [
          'Pakaian kerja (作業服): Kancingkan rapat pergelangan tangan, jangan memakai baju longgar, jangan memakai syal, jam tangan, atau cincin.',
          'APD wajib (PPE): Kacamata pengaman (保護めがね — pelindung tatal panas & cairan pendingin), sepatu keselamatan ujung baja (安全靴 — jangan diinjak bagian tumitnya), helm keselamatan (ヘルメット — kaitkan tali dagu saat ada crane), penyumbat telinga (耳栓 — area bising ≥ 85 dB).',
          'Mesin bubut: Segera cabut kunci cekam (チャックハンドル) setelah menjepit benda kerja; bersihkan tatal hanya dengan pengait (フック) saat mesin berhenti total.',
          'Mesin bor: Selalu jepit benda kerja dengan ragum (バイス), dilarang menahan pelat tipis dengan tangan kosong agar tidak ikut berputar liar (共回り).',
        ],
      },
      {
        headingId: '3. Penguncian Sumber Daya LOTO (ロックアウト・タグアウト)',
        contentId:
          'Saat harus memasukkan tangan atau tubuh ke dalam mesin CNC, mesin press, atau konveyor untuk perbaikan, pembersihan, atau ganti pahat, menekan tombol berhenti biasa TIDAK CUKUP aman karena orang lain bisa saja menyalakannya kembali.',
        tableId: {
          headers: ['Langkah LOTO', 'Bahasa Jepang', 'Tindakan Wajib'],
          rows: [
            ['1. Putus daya', 'エネルギー遮断', 'Matikan sakelar daya utama (主電源) dan tutup katup udara tekan/hidrolik.'],
            ['2. Lockout', 'ロックアウト（施錠）', 'Kunci sakelar daya dengan gembok pribadi (kunci dipegang sendiri oleh teknisi).'],
            ['3. Tagout', 'タグアウト（表示）', 'Pasang kartu peringatan "Sedang Perawatan — Dilarang Menyalakan Listrik" dengan nama jelas.'],
            ['4. Cek energi nol', '残圧・動作確認', 'Tekan tombol start untuk memastikan mesin tidak menyala dan buang seluruh tekanan sisa.'],
          ],
        },
        tipId:
          'Soal ujian yang sangat sering muncul: Saat menemukan kelainan pada mesin yang sedang berjalan, urutan standar adalah ① Tekan tombol berhenti darurat (非常停止) → ② Lapor atasan (上司に報告) → ③ Tunggu instruksi.',
      },
    ],
    quickCheck: [
      {
        questionId: 'Mengapa sarung tangan kain (軍手) dilarang keras saat mengoperasikan mesin bor duduk dan mesin bubut?',
        optionsId: [
          'Karena sarung tangan kain mudah kotor oleh oli pemotongan',
          'Karena sarung tangan kain mudah terlilit poros/pahat berputar menyebabkan kecelakaan 巻き込まれ',
          'Karena sarung tangan kain menurunkan kecepatan potong mesin',
          'Karena harga sarung tangan kain terlalu mahal',
        ],
        explanationId: 'Serat kain sangat mudah tersangkut pada mata bor atau benda kerja berputar sehingga menyeret seluruh tangan ke dalam mesin (巻き込まれ災害).',
      },
      {
        questionId: 'Sebelum masuk ke dalam mesin CNC untuk perbaikan, langkah mana yang menjamin orang lain tidak menyalakan listrik secara tidak sengaja?',
        optionsId: [
          'Meminta rekan berdiri di samping untuk menjaga',
          'Cukup membuka pintu mesin saja',
          'Memutus daya utama, memasang gembok pribadi (Lockout), dan menggantung kartu nama (Tagout)',
          'Menempelkan kertas catatan di layar panel kontrol',
        ],
        explanationId: 'LOTO (Lockout + Tagout) adalah prosedur wajib untuk mencegah mesin menyala secara tidak sengaja.',
      },
    ],
  },

  // =========================================================================
  // LESSON 3: Drawing — JIS Third-Angle Projection & Line Types
  // =========================================================================
  'drawing-01-jis-projection-lines': {
    titleId: 'Membaca Gambar JIS: Proyeksi Sudut Ketiga & Jenis Garis',
    summaryId:
      'Kuasai metode proyeksi sudut ketiga (第三角法) standar JIS B 0001, cara mengenali 6 jenis garis dasar, serta simbol dimensi Ø, R, C, M, dan t.',
    sections: [
      {
        headingId: '1. Proyeksi Sudut Ketiga (第三角法 — だいさんかくほう)',
        contentId:
          'Gambar teknik mesin Jepang (JIS) menggunakan proyeksi sudut ketiga (第三角法). Prinsipnya sangat intuitif: jadikan Pandangan Depan (正面図 — しょうめんず) sebagai pusat; dari arah mana pun benda dilihat, gambar pandangannya diletakkan tepat di sisi tersebut.',
        tableId: {
          headers: ['Posisi terhadap 正面図', 'Nama Pandangan (Jepang)', 'Nama Indonesia', 'Arah Pengamatan'],
          rows: [
            ['Pusat', '正面図 (しょうめんず)', 'Pandangan depan', 'Dilihat lurus dari depan (menampilkan bentuk paling jelas)'],
            ['Di atas', '平面図 (へいめんず)', 'Pandangan atas', 'Dilihat lurus dari atas ke bawah'],
            ['Di kanan', '右側面図 (みぎそくめんず)', 'Pandangan samping kanan', 'Dilihat dari sisi kanan'],
            ['Di kiri', '左側面図 (ひだりそくめんず)', 'Pandangan samping kiri', 'Dilihat dari sisi kiri'],
            ['Di bawah', '下面図 (かめんず)', 'Pandangan bawah', 'Dilihat dari sisi bawah ke atas'],
          ],
        },
        tipId:
          'Simbol sudut ketiga pada kepala gambar (表題欄): Lingkaran konsentris berada di SEBELAH KIRI, sedangkan trapesium sama kaki (sisi pendek menghadap lingkaran) berada di SEBELAH KANAN.',
      },
      {
        headingId: '2. Jenis-Jenis Garis Standar JIS (線の種類と用途)',
        contentId:
          'Setiap jenis garis pada gambar memiliki arti khusus. Salah mengenali garis dapat mengakibatkan kesalahan ukuran pemesinan atau salah memahami struktur lubang bagian dalam.',
        tableId: {
          headers: ['Jenis Garis', 'Bahasa Jepang', 'Fungsi Utama'],
          rows: [
            ['Garis tebal kontinu', '太い実線 (ふといじっせん)', 'Garis tepi/kontur tampak (外形線 — がいけいせん) benda kerja.'],
            ['Garis tipis kontinu', '細い実線 (ほそいじっせん)', 'Garis ukuran (寸法線), garis bantu ukuran (寸法補助線), arsiran potongan (ハッチング).'],
            ['Garis putus-putus', '破線 (はせん)', 'Garis tersembunyi (かくれ線) — menggambarkan lubang atau alur di bagian dalam.'],
            ['Garis titik-strip tipis', '細い一点鎖線', 'Garis sumbu lingkaran atau sumbu simetri (中心線 — ちゅうしんせん).'],
            ['Garis dua-titik-strip tipis', '細い二点鎖線', 'Garis khayal (想像線 — posisi pergerakan komponen).'],
          ],
        },
      },
      {
        headingId: '3. Simbol Dimensi Umum pada Gambar Teknik Mesin',
        contentId:
          'Satuan ukuran baku pada gambar teknik mesin Jepang adalah milimeter (mm), sehingga huruf "mm" tidak ditulis di belakang angka.',
        keyPointsId: [
          'Ø (Phi / ファイ): Diameter lingkaran atau silinder (contoh: Ø20 = diameter 20 mm).',
          'R (Radius / アール): Jari-jari busur lingkaran atau pembulatan sudut (contoh: R5 = radius 5 mm).',
          'C (Chamfer / シー): Pemotongan miring tepi sudut 45° (contoh: C2 = chamfer 2 mm × 45°).',
          't (Thickness / ティー): Ketebalan pelat logam (contoh: t=3.2 = pelat tebal 3,2 mm).',
          'M (Metric / エム): Ulir metrik (contoh: M10×1.5 = ulir luar/dalam diameter nominal 10 mm, pitch 1,5 mm).',
          '□ (Persegi / かく): Penampang bujur sangkar (contoh: □20 = persegi 20×20 mm).',
        ],
        warningId:
          'Jangan tertukar antara C2 (chamfer miring rata 2 mm sudut 45°) dan R2 (pembulatan lengkung radius 2 mm)! Ini adalah soal yang sangat sering muncul di ujian Tokutei.',
      },
    ],
    quickCheck: [
      {
        questionId: 'Menurut standar JIS 第三角法, pandangan dari atas (平面図) digambar pada posisi mana terhadap pandangan depan (正面図)?',
        optionsId: ['Di bawah', 'Di atas', 'Di kanan', 'Di kiri'],
        explanationId: 'Pada proyeksi sudut ketiga, pandangan dari atas (平面図) selalu diletakkan DI ATAS pandangan depan.',
      },
      {
        questionId: 'Garis sumbu lingkaran (中心線) digambarkan menggunakan jenis garis apa?',
        optionsId: ['Garis tebal kontinu (太い実線)', 'Garis putus-putus (破線)', 'Garis titik-strip tipis (細い一点鎖線)', 'Garis bergelombang'],
        explanationId: 'Garis sumbu (中心線) selalu memakai garis titik-strip tunggal tipis (細い一点鎖線).',
      },
    ],
  },

  // =========================================================================
  // LESSON 4: Drawing — Dimensional Tolerance, Fits, Roughness & GD&T
  // =========================================================================
  'drawing-02-tolerance-roughness-gdt': {
    titleId: 'Toleransi Dimensi, Suaian H7/g6, Kekasaran Ra & Toleransi Geometri',
    summaryId:
      'Hitung batas ukuran atas/bawah dengan tepat, bedakan 3 jenis suaian (H7/g6, H7/js6, H7/p6), baca nilai kekasaran permukaan Ra, dan pahami simbol toleransi geometri GD&T.',
    sections: [
      {
        headingId: '1. Toleransi Dimensi (寸法公差 — すんぽうこうさ)',
        contentId:
          'Dalam pemesinan mekanik tidak mungkin menghasilkan ukuran akurat 100% absolut, sehingga gambar menetapkan rentang penyimpangan yang diizinkan yang disebut toleransi dimensi.',
        keyPointsId: [
          'Contoh: 50 +0.03 / -0.01 → Ukuran maksimum (最大許容寸法) = 50,03 mm; Ukuran minimum (最小許容寸法) = 49,99 mm.',
          'Lebar toleransi (寸法公差) = Ukuran maksimum − Ukuran minimum = 50,03 − 49,99 = 0,04 mm.',
          'Dimensi yang tidak mencantumkan toleransi khusus mengikuti Toleransi Umum (普通公差 — JIS B 0405) pada kepala gambar.',
        ],
      },
      {
        headingId: '2. Suaian / Fits (はめあい — JIS B 0401)',
        contentId:
          'Saat merakit poros (軸) ke dalam lubang (穴), digunakan simbol huruf + tingkat presisi (misalnya Ø20 H7/g6). Aturan mutlak: HURUF KAPITAL adalah LUBANG (穴), huruf kecil adalah POROS (軸).',
        tableId: {
          headers: ['Jenis Suaian', 'Bahasa Jepang', 'Contoh Umum', 'Karakteristik Fisik'],
          rows: [
            ['Suaian longgar', 'すきまばめ', 'H7/g6, H7/f7', 'Lubang selalu lebih besar dari poros → ada celah (すきま), poros berputar atau meluncur ringan.'],
            ['Suaian pas', '中間ばめ', 'H7/js6, H7/k6', 'Tergantung ukuran aktual bisa sedikit longgar atau sedikit sesak → untuk penentuan posisi presisi.'],
            ['Suaian sesak (paksa)', 'しまりばめ', 'H7/p6, H7/s6', 'Poros selalu lebih besar dari lubang → ada interferensi (しめしろ), dipasang dengan press hidrolik atau pemanasan.'],
          ],
        },
        tipId:
          'Trik cepat: Lubang standar H7 tetap; huruf poros awal abjad (a..h) → LONGGAR; tengah (j..n) → PAS; akhir (p..z) → SESAK.',
      },
      {
        headingId: '3. Kekasaran Permukaan (表面粗さ — Ra) & Toleransi Geometri (幾何公差)',
        contentId:
          'Kekasaran permukaan umumnya dinyatakan dengan Ra (算術平均粗さ — satuan µm). Semakin KECIL nilai Ra, semakin HALUS permukaannya dan semakin tinggi biaya pemesinannya.',
        tableId: {
          headers: ['Simbol', 'Nama Jepang', 'Arti Indonesia', 'Makna Teknis'],
          rows: [
            ['Ra 12.5 ~ 6.3', '粗加工〜中仕上げ', 'Pemesinan kasar / semi-halus', 'Permukaan non-rakitan, bubut/frais biasa.'],
            ['Ra 3.2 ~ 1.6', '仕上げ加工', 'Pemesinan halus', 'Permukaan rakitan standar, dudukan baut.'],
            ['Ra 0.8 ~ 0.2', '精密仕上げ（研削）', 'Finishing gerinda presisi', 'Permukaan poros geser, dudukan bantalan (bearing).'],
            ['◯', '真円度 (しんえんど)', 'Kebulatan', 'Tingkat kebulatan penampang silinder.'],
            ['∥', '平行度 (へいこうど)', 'Kesejajaran', 'Kesejajaran bidang/sumbu terhadap datum (データム).'],
            ['⊥', '直角度 (ちょっかくど)', 'Ketegaklurusan', 'Ketegaklurusan 90° terhadap bidang datum (データム).'],
            ['◎', '同軸度 (どうじくど)', 'Kesumbuan', 'Apakah dua silinder memiliki garis sumbu yang sama.'],
            ['↗', '円周振れ (ふれ)', 'Keolengan radial (runout)', 'Besarnya goyangan poros saat diputar pada sumbu datum.'],
          ],
        },
        warningId:
          'Simbol kekasaran dengan lingkaran kecil (○) di dalamnya berarti "Dilarang melakukan pemotongan/pengurangan material" (除去加工をしない — biarkan permukaan cor/rol asli).',
      },
    ],
    quickCheck: [
      {
        questionId: 'Pada dimensi gambar 40 ± 0.05 mm, berapakah lebar toleransi dimensinya (寸法公差)?',
        optionsId: ['0.05 mm', '0.10 mm', '39.95 mm', '40.05 mm'],
        explanationId: 'Batas ukuran dari 39,95 hingga 40,05 mm → lebar toleransi = 40,05 − 39,95 = 0,10 mm.',
      },
      {
        questionId: 'Simbol suaian H7/g6 termasuk jenis suaian yang mana?',
        optionsId: ['Suaian sesak (しまりばめ)', 'Suaian longgar (すきまばめ)', 'Suaian pas (中間ばめ)', 'Tidak dapat dirakit'],
        explanationId: 'Lubang H7 dipasangkan dengan poros g6 selalu menghasilkan celah positif → suaian longgar (すきまばめ).',
      },
      {
        questionId: 'Simbol toleransi geometri "⊥" menunjukkan parameter apa?',
        optionsId: ['Kesejajaran (平行度)', 'Kerataan (平面度)', 'Ketegaklurusan (直角度)', 'Kebulatan (真円度)'],
        explanationId: 'Simbol ⊥ adalah 直角度 (ketegaklurusan), sedangkan ∥ adalah 平行度 (kesejajaran).',
      },
    ],
  },

  // =========================================================================
  // LESSON 5: Measuring — Vernier Caliper (Nogisu)
  // =========================================================================
  'measuring-01-vernier-caliper': {
    titleId: 'Jangka Sorong (ノギス): Struktur & Cara Membaca Nonius 0.05mm / 0.02mm',
    summaryId:
      'Kuasai 4 fungsi pengukuran jangka sorong (ノギス), cara membaca skala nonius 0,05 mm dan 0,02 mm tanpa kesalahan paralaks, serta perawatan standar pabrik Jepang.',
    sections: [
      {
        headingId: '1. Struktur & 4 Fungsi Pengukuran Jangka Sorong (ノギス)',
        contentId:
          'Jangka sorong (ノギス — Vernier Caliper) adalah alat ukur paling umum di bengkel mekanik karena serbaguna dan cepat dipakai. Jangka sorong standar (M形ノギス) dapat mengukur tepat 4 jenis dimensi.',
        tableId: {
          headers: ['Fungsi Pengukuran', 'Bahasa Jepang', 'Bagian Alat yang Digunakan'],
          rows: [
            ['Ukur luar (diameter poros, lebar)', '外側測定 (外径)', 'Rahang luar (外側用ジョウ — sepasang rahang besar di bawah).'],
            ['Ukur dalam (diameter lubang, lebar alur)', '内側測定 (内径)', 'Rahang dalam (内側用くちばし — sepasang rahang kecil di atas).'],
            ['Ukur kedalaman (lubang buntu, alur dalam)', '深さ測定', 'Batang pengukur kedalaman (デプスバー) di ujung ekor alat.'],
            ['Ukur tinggi tangga / step', '段差測定', 'Bidang ukur tangga (段差測定面) di pangkal rahang dalam.'],
          ],
        },
      },
      {
        headingId: '2. Cara Membaca Skala Nonius 0.05mm dan 0.02mm',
        contentId:
          'Prinsip membaca jangka sorong terdiri dari 2 langkah: ① Baca angka bulat (mm) pada skala utama (本尺 — ほんしゃく) tepat di SEBELAH KIRI garis 0 nonius (バーニヤ); ② Cari garis pada skala nonius yang paling sejajar lurus dengan salah satu garis skala utama untuk membaca angka desimal.',
        keyPointsId: [
          'Tipe 0,05 mm (paling umum di Jepang): Nonius dibagi 20 bagian sama (panjang 19 mm atau 39 mm). Angka 0, 1, 2...9 berarti 0,00; 0,10; 0,20...0,90 mm; tiap garis kecil di tengahnya bernilai +0,05 mm.',
          'Contoh 0,05 mm: Garis 0 nonius melewati 23 mm skala utama; garis kecil antara 6 dan 7 sejajar lurus → 23 + 0,65 = 23,65 mm.',
          'Tipe 0,02 mm: Nonius dibagi 50 bagian (panjang 49 mm). Antara dua angka berurutan ada 5 ruas kecil, tiap garis kecil = 0,02 mm (0,02; 0,04; 0,06; 0,08).',
          'Contoh 0,02 mm: Garis 0 nonius melewati 15 mm; garis kecil ke-2 setelah angka 3 sejajar lurus → 15 + 0,34 = 15,34 mm.',
        ],
        tipId:
          'Saat membaca, mata harus melihat TEGAK LURUS (真上から見る) ke garis skala untuk menghindari kesalahan paralaks (視差 — しさ).',
      },
      {
        headingId: '3. Keselamatan & Perawatan Jangka Sorong',
        contentId:
          'Jangka sorong adalah alat ukur presisi tinggi; benturan kecil atau jepitan terlalu keras saja dapat membengkokkan rahang ukur dan merusak akurasi seluruh lot produksi.',
        keyPointsId: [
          'Sebelum mengukur: Lap tatal/oli pada permukaan ukur dan rapatkan rahang untuk cek titik nol (零点確認 — pastikan tidak ada celah cahaya).',
          'Saat ukur luar: Masukkan benda kerja JAUH ke pangkal rahang (bukan di ujung lancip) dengan tekanan ukur sedang.',
          'Saat ukur lubang (ukur dalam): Masukkan rahang tegak lurus sumbu lubang dan cari nilai TERBESAR.',
          'Setelah dipakai: Bersihkan, oleskan sedikit minyak anti-karat, biarkan rahang sedikit terbuka (jangan dirapatkan paksa) lalu simpan di kotaknya.',
        ],
        warningId:
          'DILARANG KERAS mengukur benda kerja yang masih berputar di mesin (merusak alat dan membahayakan), serta dilarang memakai ujung rahang sebagai penggores (けがき)!',
      },
    ],
    quickCheck: [
      {
        questionId: 'Jangka sorong 0,05 mm menunjukkan garis 0 nonius melewati 18 mm skala utama, dan garis kecil di antara angka 2 dan 3 sejajar dengan skala utama. Berapakah hasilnya?',
        optionsId: ['18.20 mm', '18.25 mm', '18.30 mm', '18.025 mm'],
        explanationId: 'Angka 2 adalah 0,20 mm, garis tengah antara 2 dan 3 adalah 0,25 mm → 18 + 0,25 = 18,25 mm.',
      },
      {
        questionId: 'Saat mengukur diameter luar poros dengan jangka sorong, di manakah posisi penempatan poros yang benar?',
        optionsId: [
          'Di ujung paling lancip luar rahang ukur',
          'Jauh ke dalam mendekati pangkal rahang ukur dan tegak lurus terhadap poros',
          'Dipasang miring 45 derajat agar garis mudah terlihat',
          'Dijepit sekuat tenaga agar poros tidak bergeser',
        ],
        explanationId: 'Menempatkan benda dekat pangkal rahang mengurangi kesalahan kelonggaran (prinsip Abbe) dan menjaga posisi tegak lurus.',
      },
    ],
  },

  // =========================================================================
  // LESSON 6: Measuring — Micrometer, Dial Gauge & Limit Gauges
  // =========================================================================
  'measuring-02-micrometer-dial-gauge': {
    titleId: 'Mikrometer (マイクロメータ 0.01mm), Dial Gauge & Limit Gauge',
    summaryId:
      'Mahir membaca mikrometer 0,01 mm (tidak lupa garis 0,5 mm), pahami fungsi ratchet stop, dial gauge untuk cek keolengan, serta prinsip Go/No-Go pada limit gauge.',
    sections: [
      {
        headingId: '1. Mikrometer Luar (外側マイクロメータ — 0.01mm)',
        contentId:
          'Ketika toleransi gambar lebih ketat dari ±0,05 mm (misalnya ±0,02 mm), jangka sorong tidak cukup akurat sehingga wajib memakai Mikrometer (マイクロメータ) dengan ketelitian 0,01 mm (10 µm).',
        keyPointsId: [
          'Komponen utama: Rangka U dengan pelat isolator panas (防熱板 — mencegah pemuaian dari panas tangan), landasan tetap (アンビル), spindel ukur (スピンドル), selubung tetap (スリーブ), bidal putar (シンブル), dan ratchet stop (ラチェットストップ).',
          'Prinsip ulir: Memutar bidal 1 putaran penuh = spindel maju 0,5 mm. Keliling bidal dibagi 50 garis → 1 garis = 0,01 mm.',
          'Cara membaca: Pada selubung tetap (スリーブ), garis ATAS berjarak 1,0 mm, garis BAWAH di tengahnya bernilai +0,5 mm. Tambahkan angka garis pada bidal putar (× 0,01 mm).',
          'Contoh: Terlihat garis 7 mm di atas DAN garis 0,5 mm di bawah, garis patokan sejajar angka 28 di bidal putar → 7 + 0,5 + 0,28 = 7,78 mm.',
        ],
        warningId:
          'KESALAHAN PALING SERING SAAT MEMBACA MIKROMETER: Lupa menambahkan garis 0,5 mm di baris bawah (membaca 7,28 padahal 7,78)! Selalu putar ラチェットストップ hingga berbunyi "klik" 2–3 kali agar gaya ukur konstan.',
      },
      {
        headingId: '2. Dial Gauge (ダイヤルゲージ) & Limit Gauge (限界ゲージ)',
        contentId:
          'Selain pengukuran ukuran absolut, bengkel mekanik Jepang banyak memakai dial gauge untuk pengukuran perbandingan/keolengan serta limit gauge untuk inspeksi cepat produksi massal.',
        tableId: {
          headers: ['Alat Ukur', 'Bahasa Jepang', 'Fungsi Inti', 'Hal Penting Saat Pemakaian'],
          rows: [
            ['Dial gauge', 'ダイヤルゲージ', 'Mengukur keolengan poros (振れ), kerataan, kesejajaran ragum.', 'Pasang kuat pada dudukan magnet, posisikan sensor tegak lurus bidang, beri tekanan awal jarum (1–2 mm).'],
            ['Plug limit gauge', '限界プラグゲージ', 'Memeriksa cepat diameter LUBANG produksi massal.', 'Lulus (合格) bila: sisi 通り (GO) MASUK mulus & sisi 止まり (NO-GO) TIDAK MASUK.'],
            ['Snap limit gauge', '限界はさみゲージ', 'Memeriksa cepat diameter POROS produksi massal.', 'Lulus (合格) bila: poros melewati celah 通り (GO) dan tertahan di celah 止まり (NO-GO).'],
            ['Feeler gauge', 'すきまゲージ', 'Mengukur celah sempit antara dua komponen rakitan.', 'Jangan membengkokkan bilah baja tipis, lap bersih setelah digunakan.'],
          ],
        },
        tipId:
          'Untuk mikrometer rentang 25–50 mm, 50–75 mm, dst., sebelum mengukur wajib memakai batang standar (基準棒 — きじゅんぼう) untuk memeriksa titik nol (零点確認).',
      },
    ],
    quickCheck: [
      {
        questionId: 'Pada mikrometer 0–25 mm, selubung tetap menampilkan garis 12 mm di atas dan garis 0,5 mm di bawah; bidal putar menunjuk angka 15. Berapakah hasil pengukurannya?',
        optionsId: ['12.15 mm', '12.65 mm', '12.515 mm', '13.15 mm'],
        explanationId: '12,0 + 0,5 + 0,15 = 12,65 mm.',
      },
      {
        questionId: 'Saat memeriksa lubang dengan plug limit gauge (限界プラグゲージ), jika KEDUA SISI 通り dan 止まり sama-sama masuk ke lubang, bagaimana status produk tersebut?',
        optionsId: [
          'Lulus sempurna (合格)',
          'Produk cacat NG — Lubang terlalu BESAR melebihi toleransi',
          'Produk cacat NG — Lubang terlalu KECIL di bawah toleransi',
          'Dapat diperbaiki dengan menggerinda ulang',
        ],
        explanationId: 'Sisi 止まり (NO-GO) berdiameter batas atas; jika sampai masuk berarti lubang telah melebihi ukuran maksimum yang diizinkan (produk NG, tidak bisa diperbaiki).',
      },
    ],
  },

  // =========================================================================
  // LESSON 7: Machining — Conventional Machine Tools
  // =========================================================================
  'machining-01-machine-tools': {
    titleId: 'Mesin Bubut (旋盤), Mesin Frais (フライス盤), Mesin Bor & Gerinda',
    summaryId:
      'Bedakan prinsip pemotongan 4 jenis mesin perkakas utama, jenis pahat potong, climb vs conventional milling, fenomena built-up edge, serta aturan uji coba mesin gerinda.',
    sections: [
      {
        headingId: '1. Perbandingan 4 Jenis Mesin Perkakas Dasar (工作機械)',
        contentId:
          'Ujian Tokutei sering menguji perbedaan antara bagian yang berputar (主運動) dan gerak pemakanan (送り運動) pada setiap jenis mesin perkakas.',
        tableId: {
          headers: ['Mesin Perkakas', 'Bahasa Jepang', 'Bagian Berputar', 'Pahat Utama', 'Pekerjaan Umum'],
          rows: [
            ['Mesin bubut', '旋盤 (せんばん)', 'Benda kerja (工作物)', 'Pahat bubut (バイト)', 'Poros silinder, facing, lubang bulat, ulir luar/dalam, potong putus.'],
            ['Mesin frais', 'フライス盤', 'Pahat (工具)', 'Face mill (フェイスミル), End mill (エンドミル)', 'Bidang datar, alur pasak, tangga, kontur kompleks.'],
            ['Mesin bor', 'ボール盤', 'Pahat (工具)', 'Mata bor (ドリル), Reamer (リーマ), Tap (タップ)', 'Pengeboran lubang, counterbore, reaming halus, pembuatan ulir dalam.'],
            ['Mesin gerinda', '研削盤 (けんさくばん)', 'Batu gerinda berputar sangat cepat', 'Batu gerinda (研削といし)', 'Finishing Ra rendah, penggerindaan baja keras pasca-perlakuan panas.'],
          ],
        },
      },
      {
        headingId: '2. Climb Milling (ダウンカット) vs Conventional Milling (アップカット)',
        contentId:
          'Pada mesin frais, arah putaran pahat terhadap arah gerak meja benda kerja terbagi menjadi 2 metode:',
        keyPointsId: [
          'Down-cut / Climb milling (ダウンカット): Arah putaran mata potong SEARAH gerak benda kerja. Permukaan lebih halus dan pahat lebih awet, tetapi memerlukan mesin tanpa kelonggaran backlash → standar pada mesin CNC.',
          'Up-cut / Conventional milling (アップカット): Arah putaran mata potong BERLAWANAN arah gerak benda kerja. Pemotongan dari tipis ke tebal, lebih aman pada mesin frais manual lama yang memiliki backlash.',
        ],
      },
      {
        headingId: '3. Cairan Pendingin, Built-up Edge & Aturan Keselamatan Gerinda',
        contentId:
          'Pengendalian panas pemotongan dan tatal menentukan usia pakai pahat serta kualitas permukaan.',
        keyPointsId: [
          '3 fungsi cairan pendingin (切削油): Mendinginkan (冷却), Melumasi (潤滑), Membuang tatal & mencegah karat (切りくず排出・洗浄).',
          'Built-up edge / BUE (構成刃先 — こうせいはさき): Saat memotong baja lunak pada kecepatan rendah, logam benda kerja menempel di ujung pahat dan merusak permukaan. Solusi: NAIKKAN kecepatan potong dan gunakan cairan pendingin yang tepat.',
          'Aturan mesin gerinda (研削盤): Sebelum memasang batu gerinda baru wajib uji ketok suara (打音検査 — cek retakan). Uji putar tanpa beban (試運転): minimal 1 menit sebelum kerja harian, dan minimal 3 menit setelah ganti batu gerinda baru.',
        ],
        warningId:
          'Saat melakukan uji putar batu gerinda (試運転), DILARANG KERAS berdiri tepat searah bidang putar batu gerinda — berdirilah menyamping untuk menghindari serpihan bila batu pecah!',
      },
    ],
    quickCheck: [
      {
        questionId: 'Dari 4 jenis mesin perkakas dasar, mesin manakah yang MEMUTAR BENDA KERJA (工作物が回転) sementara pahat bergerak lurus?',
        optionsId: ['Mesin frais (フライス盤)', 'Mesin bor (ボール盤)', 'Mesin bubut (旋盤)', 'Mesin gerinda datar (平面研削盤)'],
        explanationId: 'Mesin bubut (旋盤) memutar benda kerja pada cekam, sementara pahat bubut (バイト) bergerak translasi.',
      },
      {
        questionId: 'Untuk mengatasi fenomena built-up edge (構成刃先) saat membubut baja karbon, langkah mana yang paling efektif?',
        optionsId: [
          'Menurunkan kecepatan potong serendah mungkin',
          'Menaikkan kecepatan potong dan memakai cairan pendingin yang sesuai',
          'Mematikan cairan pendingin sepenuhnya',
          'Menggunakan pahat yang lebih tumpul',
        ],
        explanationId: 'Built-up edge muncul pada kecepatan potong rendah/menengah; menaikkan kecepatan potong menghilangkan penempelan logam pada ujung pahat.',
      },
    ],
  },

  // =========================================================================
  // LESSON 8: Machining — CNC Basics, G/M Codes & Cutting Speed Formula
  // =========================================================================
  'machining-02-cnc-gcode-formula': {
    titleId: 'Dasar Pemesinan CNC: Sistem Koordinat, Kode G/M & Rumus Kecepatan Potong',
    summaryId:
      'Pahami sistem koordinat mesin CNC (X, Y, Z), hafalkan kode G-code & M-code yang paling sering diujikan, serta hitung cepat kecepatan potong V = πDN/1000.',
    sections: [
      {
        headingId: '1. Sistem Koordinat & Titik Nol Mesin CNC',
        contentId:
          'Mesin CNC (NC工作機械) mengendalikan gerak pahat berdasarkan sistem koordinat Kartesius (aturan tangan kanan). Sumbu Z selalu sejajar dengan SPINDEL UTAMA (主軸 — しゅじく).',
        keyPointsId: [
          'Machining Center vertikal (マシニングセンタ): X adalah kiri–kanan, Y adalah depan–belakang, Z adalah naik–turun (+Z naik menjauh aman, −Z turun memotong benda kerja).',
          'Mesin bubut CNC (NC旋盤): Hanya memakai 2 sumbu utama yaitu Z (sepanjang sumbu spindel) dan X (arah diameter radial).',
          'Titik nol mesin (機械原点): Titik referensi tetap dari pabrikan — wajib menjalankan 原点復帰 (G28) saat mesin baru dinyalakan.',
          'Titik nol benda kerja (ワーク原点 — G54..G59): Titik nol pemrograman yang ditetapkan operator pada benda kerja.',
        ],
      },
      {
        headingId: '2. Tabel Kode G-code & M-code WAJIB HAFAL untuk Ujian',
        contentId:
          'G-code (準備機能) mengatur geometri lintasan pahat; M-code (補助機能) mengatur fungsi bantu seperti putaran spindel, cairan pendingin, dan pergantian pahat.',
        tableId: {
          headers: ['Kode', 'Nama Jepang', 'Fungsi Utama'],
          rows: [
            ['G00', '位置決め（早送り）', 'Gerak cepat pemosisian (tanpa memotong).'],
            ['G01', '直線補間', 'Interpolasi pemotongan garis lurus dengan kecepatan makan F.'],
            ['G02', '円弧補間（時計回り）', 'Interpolasi busur lingkaran searah jarum jam (CW).'],
            ['G03', '円弧補間（反時計回り）', 'Interpolasi busur lingkaran berlawanan jarum jam (CCW).'],
            ['G28', '原点復帰', 'Kembali ke titik nol mesin (Machine Home).'],
            ['G90 / G91', '絶対指令 / 増分指令', 'Koordinat absolut (G90) / Koordinat inkremental (G91).'],
            ['M03 / M04', '主軸正転 / 逆転', 'Putar spindel searah jarum jam (CW) / berlawanan (CCW).'],
            ['M05', '主軸停止', 'Hentikan putaran spindel.'],
            ['M06', '工具交換', 'Penggantian pahat otomatis (ATC pada Machining Center).'],
            ['M08 / M09', '切削油 ON / OFF', 'Nyalakan / Matikan cairan pendingin (coolant).'],
            ['M30', 'プログラム終了・巻戻し', 'Akhiri program dan kembalikan kursor ke awal program.'],
          ],
        },
      },
      {
        headingId: '3. Rumus Kecepatan Potong (切削速度) & Putaran Spindel',
        contentId:
          'Ini adalah rumus perhitungan TERPENTING dalam seluruh ujian Tokutei Mekanik. Hafalkan kedua bentuk rumusnya:',
        keyPointsId: [
          'Menghitung kecepatan potong V (m/min): V = (π × D × N) / 1000',
          'Menghitung putaran spindel N (min⁻¹ atau rpm): N = (1000 × V) / (π × D)',
          'Keterangan: D = diameter benda kerja (bubut) atau diameter pahat (frais/bor) dalam mm; π ≈ 3,14.',
          'Contoh nyata: Frais memakai pahat D = 20 mm dengan kecepatan potong V = 62,8 m/min → N = (1000 × 62,8) / (3,14 × 20) = 62800 / 62,8 = 1000 rpm.',
        ],
        tipId:
          'Trik hitung cepat ujian: Jika melihat V = 62,8; 94,2; atau 125,6 → dibagi 3,14 akan menghasilkan angka bulat rapi (20, 30, 40)!',
      },
    ],
    quickCheck: [
      {
        questionId: 'Kode G-code manakah yang digunakan untuk interpolasi busur lingkaran BERLAWANAN arah jarum jam (CCW)?',
        optionsId: ['G00', 'G01', 'G02', 'G03'],
        explanationId: 'G02 = busur searah jarum jam (CW); G03 = busur berlawanan jarum jam (CCW).',
      },
      {
        questionId: 'Mengebor lubang dengan mata bor D = 10 mm pada kecepatan potong V = 31,4 m/min (gunakan π = 3,14). Berapakah putaran spindel N?',
        optionsId: ['100 rpm', '500 rpm', '1000 rpm', '3140 rpm'],
        explanationId: 'N = (1000 × 31,4) / (3,14 × 10) = 31400 / 31,4 = 1000 min⁻¹ (rpm).',
      },
    ],
  },

  // =========================================================================
  // LESSON 9: Materials — Engineering Metals (JIS Codes)
  // =========================================================================
  'materials-01-metals-jis': {
    titleId: 'Material Logam Teknik Standar JIS (SS400, S45C, SUS304, FC, A5052, C3604)',
    summaryId:
      'Pahami kode material JIS yang paling umum di pabrik mekanik Jepang: baja struktural, baja karbon, baja tahan karat, besi cor, serta logam non-fero (aluminium, tembaga).',
    sections: [
      {
        headingId: '1. Kelompok Baja & Besi Cor (鉄鋼材料 — てっこうざいりょう)',
        contentId:
          'Paduan besi–karbon dibedakan menurut kadar karbonnya: Baja (鋼 — はがね) mengandung di bawah 2,1% C (umumnya 0,02–1,5% C), sedangkan Besi Cor (鋳鉄 — ちゅうてつ) mengandung di atas 2,1% C (biasanya 2,5–4,0% C).',
        tableId: {
          headers: ['Kode JIS', 'Nama Jepang', 'Karakteristik Inti', 'Penggunaan Umum'],
          rows: [
            ['SS400', '一般構造用圧延鋼材', 'Angka 400 = kekuatan tarik minimum 400 N/mm². Mudah dilas & dipotong, TIDAK untuk dikeraskan (quenching).', 'Rangka mesin, dudukan, struktur baja, pelat dasar.'],
            ['S45C', '機械構造用炭素鋼', 'Mengandung ~0,45% karbon. Dapat dikeraskan (焼入れ) untuk meningkatkan kekuatan & tahan aus.', 'Poros penggerak, roda gigi, pin penentu posisi.'],
            ['SUS304', 'オーステナイト系ステンレス鋼', '18% Cr – 8% Ni. Sangat tahan karat, non-magnetik, sulit dipotong (mudah work hardening, konduktivitas panas rendah).', 'Mesin pangan, alat medis, baut tahan karat.'],
            ['FC200', 'ねずみ鋳鉄 (Besi cor kelabu)', 'Kekuatan tarik ≥ 200 N/mm². Rapuh, mudah dicor, peredaman getaran sangat baik, tatal pendek hancur.', 'Bodi/bed mesin bubut, mesin frais, meja rata (surface plate).'],
            ['FCD450', '球状黒鉛鋳鉄 (Besi cor nodular)', 'Grafit berbentuk bulat sehingga kuat dan ulet mendekati baja, lebih tahan benturan dibanding FC.', 'Poros engkol, rumah girboks, komponen otomotif.'],
          ],
        },
        warningId:
          'Jebakan ujian sangat populer: "400" pada SS400 adalah KEKUATAN TARIK (引張強さ 400 MPa), sedangkan "45" pada S45C adalah KADAR KARBON (0,45% C). Jangan pernah tertukar!',
      },
      {
        headingId: '2. Kelompok Logam Non-Fero (非鉄金属 — ひてつきんぞく)',
        contentId:
          'Logam non-fero tidak berbahan dasar besi, unggul karena bobot ringan, penghantar listrik/panas yang baik, atau kemudahan pemotongan berkecepatan tinggi.',
        tableId: {
          headers: ['Kode JIS', 'Kelompok Material', 'Keunggulan Utama', 'Aplikasi'],
          rows: [
            ['A5052', 'Paduan aluminium (アルミ合金)', 'Ringan (≈ 2,7 g/cm³, 3x lebih ringan dari baja), tahan korosi, mudah ditekuk/dilas.', 'Penutup mesin, rangka ringan, jig.'],
            ['A7075', 'Aluminium super keras (超々ジュラルミン)', 'Kekuatan sangat tinggi di kelas aluminium, banyak dipakai di dirgantara.', 'Komponen beban tinggi ringan, cetakan.'],
            ['C3604', 'Kuningan mudah potong (快削黄銅)', 'Paduan Cu–Zn dengan sedikit timbal (Pb), pemotongan sangat mulus, tatal patah pendek.', 'Sambungan pneumatik, sekrup kuningan, komponen presisi.'],
            ['C1100', 'Tembaga murni (タフピッチ銅)', 'Penghantar listrik dan panas sangat baik, sangat lunak dan ulet.', 'Busbar listrik, elektroda pemesinan EDM.'],
          ],
        },
        tipId:
          'Huruf awal kode JIS: S = Steel (Baja), F = Ferrous/Cast Iron (Besi cor), A = Aluminum (Aluminium), C = Copper (Tembaga).',
      },
    ],
    quickCheck: [
      {
        questionId: 'Mengapa bodi/bed mesin bubut dan mesin frais umumnya dicor menggunakan besi cor kelabu (FC)?',
        optionsId: [
          'Karena besi cor kelabu lebih ringan daripada aluminium',
          'Karena besi cor kelabu memiliki daya redam getaran (制振性) dan mampu cor yang sangat baik',
          'Karena besi cor kelabu tidak pernah berkarat',
          'Karena besi cor kelabu sangat lunak dan mudah dibengkokkan',
        ],
        explanationId: 'Grafit berbentuk serpih dalam besi cor kelabu (FC) sangat efektif menyerap getaran pemotongan sehingga mesin stabil dan presisi.',
      },
      {
        questionId: 'Material manakah di bawah ini yang termasuk kelompok logam non-fero (非鉄金属)?',
        optionsId: ['S45C', 'SUS304', 'FCD450', 'A5052'],
        explanationId: 'A5052 adalah paduan aluminium (non-fero). S45C, SUS304, dan FCD450 semuanya berbasis besi (鉄鋼材料).',
      },
    ],
  },

  // =========================================================================
  // LESSON 10: Materials — Heat Treatment & Surface Treatment
  // =========================================================================
  'materials-02-heat-surface-treatment': {
    titleId: 'Perlakuan Panas (Quenching, Tempering, Annealing, Normalizing) & Perlakuan Permukaan',
    summaryId:
      'Bedakan 4 metode perlakuan panas dasar baja menurut kecepatan pendinginan dan tujuannya, beserta pengerasan permukaan, pelapisan logam, dan anodizing aluminium.',
    sections: [
      {
        headingId: '1. 4 Metode Perlakuan Panas Menyeluruh (全体熱処理)',
        contentId:
          'Perlakuan panas (熱処理) adalah proses pemanasan baja hingga suhu tertentu, penahanan suhu, lalu pendinginan terkendali untuk mengubah sifat mekanis (kekerasan, ketangguhan, mampu potong) tanpa mengubah bentuk benda.',
        tableId: {
          headers: ['Metode', 'Bahasa Jepang', 'Cara Pendinginan', 'Tujuan & Hasil'],
          rows: [
            ['Quenching', '焼入れ (やきいれ)', 'Pendinginan SANGAT CEPAT (急冷 — air atau oli)', 'Meningkatkan kekerasan (硬さ) & tahan aus drastis, tetapi baja menjadi RAPUH (脆い).'],
            ['Tempering', '焼戻し (やきもどし)', 'Dipanaskan ulang di suhu lebih rendah lalu didinginkan', 'Wajib dilakukan SETELAH QUENCHING untuk menghilangkan tegangan sisa dan menambah ketangguhan (靭性).'],
            ['Annealing', '焼なまし (やきなまし)', 'Pendinginan SANGAT LAMBAT di dalam tungku (炉冷)', 'Melunakkan baja, menghilangkan tegangan dalam, mempermudah pemotongan dan pembentukan dingin.'],
            ['Normalizing', '焼ならし (やきならし)', 'Pendinginan di udara tenang (空冷)', 'Menghaluskan dan menyeragamkan struktur butir kristal (組織の微細化・均一化) pasca-tempa/cor.'],
          ],
        },
        tipId:
          'Urutan kecepatan pendinginan dari TERCEPAT ke TERLAMBAT: 焼入れ (air/oli) > 焼ならし (udara) > 焼なまし (di dalam tungku).',
      },
      {
        headingId: '2. Pengerasan Permukaan (表面硬化) & Perlakuan Permukaan (表面処理)',
        contentId:
          'Banyak komponen seperti roda gigi atau poros nok membutuhkan PERMUKAAN yang sangat keras agar tahan aus, namun bagian INTI tetap ulet agar tidak patah saat menerima benturan.',
        keyPointsId: [
          'Induction hardening (高周波焼入れ): Pemanasan induksi cepat hanya pada lapisan permukaan baja karbon menengah (seperti S45C) lalu disemprot air.',
          'Karburasi (浸炭焼入れ): Memasukkan karbon ke permukaan baja karbon rendah lalu di-quenching → permukaan super keras, inti tetap lunak dan ulet.',
          'Nitridasi (窒化処理): Dilakukan pada suhu rendah (~500°C) sehingga distorsi panas sangat minim, cocok untuk poros presisi tinggi.',
          'Pelapisan logam / Plating (めっき): Galvanis seng (亜鉛めっき — anti-karat ekonomis), krom keras (硬質クロムめっき — tahan aus untuk batang silinder).',
          'Black oxide (黒染め / 四三酸化鉄皮膜): Membentuk lapisan oksida hitam tipis anti-karat ringan tanpa mengubah ukuran komponen.',
          'Anodizing aluminium (アルマイト処理 / 陽極酸化処理): Membentuk lapisan oksida keras anti-korosi dan estetis khusus untuk aluminium.',
        ],
        warningId:
          'Setelah proses Quenching (焼入れ), komponen dapat mengalami sedikit distorsi akibat tegangan termal; karena itu permukaan berpresisi tinggi diberi sisa material untuk digerinda halus (研削) setelah perlakuan panas.',
      },
    ],
    quickCheck: [
      {
        questionId: 'Urutkan 3 metode perlakuan panas berikut dari pendinginan TERCEPAT hingga TERLAMBAT:',
        optionsId: [
          '焼なまし → 焼ならし → 焼入れ',
          '焼入れ → 焼ならし → 焼なまし',
          '焼ならし → 焼入れ → 焼なまし',
          '焼入れ → 焼なまし → 焼ならし',
        ],
        explanationId: '焼入れ (pendinginan cepat air/oli) > 焼ならし (pendinginan udara) > 焼なまし (pendinginan sangat lambat dalam tungku).',
      },
      {
        questionId: 'Metode perlakuan permukaan manakah yang khusus digunakan pada paduan aluminium untuk membentuk lapisan oksida anti-korosi?',
        optionsId: ['浸炭処理 (Karburasi)', 'アルマイト処理 (Anodizing)', '黒染め (Black oxide baja)', '高周波焼入れ (Induction hardening)'],
        explanationId: 'アルマイト処理 (陽極酸化処理 — Anodizing) adalah teknologi pelapisan oksida khusus untuk aluminium.',
      },
    ],
  },

  // =========================================================================
  // LESSON 11: QC — Quality Control, 7 QC Tools & NG Handling
  // =========================================================================
  'qc-01-7tools-ng-handling': {
    titleId: 'Kontrol Kualitas QC, 7 Alat QC & Penanganan Produk NG',
    summaryId:
      'Pahami filosofi mutu pabrik Jepang, bedakan fungsi tepat 7 Alat QC (QC7つ道具), Poka-yoke, serta prosedur penanganan saat menemukan produk cacat NG.',
    sections: [
      {
        headingId: '1. 7 Alat QC Dasar (QC7つ道具)',
        contentId:
          'Untuk meningkatkan mutu berdasarkan data faktual (事実に基づく管理) bukan sekadar perkiraan, pabrik Jepang menggunakan 7 alat statistik visual berikut:',
        tableId: {
          headers: ['No', 'Nama Jepang', 'Nama Indonesia', 'Fungsi Penggunaan Utama'],
          rows: [
            ['1', 'パレート図', 'Diagram Pareto', 'Mengurutkan cacat dari terbesar + kurva kumulatif untuk menemukan masalah prioritas (aturan 80/20).'],
            ['2', '特性要因図', 'Diagram Tulang Ikan (Ishikawa)', 'Menganalisis akar penyebab berdasarkan 4M (Man, Machine, Material, Method).'],
            ['3', 'ヒストグラム', 'Histogram', 'Melihat pola distribusi dan variasi ukuran (ばらつき) dibandingkan batas toleransi.'],
            ['4', '管理図', 'Peta Kendali (Control Chart)', 'Memantau proses dari waktu ke waktu dengan garis batas UCL/LCL untuk mendeteksi kelainan dini.'],
            ['5', 'チェックシート', 'Lembar Periksa (Check Sheet)', 'Mengumpulkan data cepat dengan tanda hitung (正) dan mencegah langkah terlewat.'],
            ['6', '散布図', 'Diagram Tebar (Scatter Plot)', 'Melihat hubungan korelasi (相関関係) antara 2 variabel (misalnya kecepatan potong dan kekasaran).'],
            ['7', '層別（グラフ）', 'Stratifikasi Data', 'Memisahkan data per mesin, per sif, atau per lot material untuk melacak sumber cacat.'],
          ],
        },
        tipId:
          '4 alat yang paling sering ditanyakan di ujian: パレート図 (cari prioritas), 特性要因図 (cari akar 4M), ヒストグラム (lihat sebaran data), 管理図 (pantau UCL/LCL seiring waktu).',
      },
      {
        headingId: '2. Prosedur Penanganan Produk Cacat (不良品 — NG品) & Poka-yoke',
        contentId:
          'Di pabrik Jepang, prinsip mutu mutlak adalah "3 TIDAK": Tidak menerima barang cacat (受け取らない), Tidak membuat barang cacat (作らない), dan Tidak meloloskan barang cacat ke proses berikutnya (流さない).',
        keyPointsId: [
          'Saat menemukan produk NG: ① Hentikan mesin segera (止める) → ② Pisahkan produk NG ke kotak merah/area khusus (赤箱に隔離) agar tidak tercampur barang OK (良品) → ③ Lapor atasan segera (呼ぶ) → ④ Tunggu instruksi & periksa ulang produk yang baru saja dibuat sebelumnya.',
          'Inspeksi 100% (全数検査): Memeriksa setiap unit satu per satu, diterapkan pada komponen keselamatan kritis atau saat baru terjadi cacat.',
          'Inspeksi sampling (抜き取り検査): Mengambil sampel acak mewakili lot besar (atau untuk uji merusak seperti uji tarik putus).',
          'Poka-yoke (ポカヨケ): Desain jig/sensor pencegah kesalahan manusia (misalnya pin pemosisian agar benda kerja tidak mungkin terpasang terbalik).',
        ],
        warningId:
          'DILARANG KERAS menyembunyikan barang cacat, membuangnya diam-diam ke tempat sampah, atau memperbaikinya sendiri tanpa melapor! Menyembunyikan cacat adalah pelanggaran paling berat di pabrik Jepang.',
      },
    ],
    quickCheck: [
      {
        questionId: 'Untuk melihat sebaran/variasi (ばらつき) dimensi poros hasil pemesinan terhadap batas toleransi, alat QC manakah yang digunakan?',
        optionsId: ['特性要因図 (Tulang ikan)', 'ヒストグラム (Histogram)', 'チェックシート (Check sheet)', '散布図 (Scatter plot)'],
        explanationId: 'ヒストグラム (Histogram) menampilkan distribusi frekuensi yang memperlihatkan sebaran dan pergeseran dimensi dengan jelas.',
      },
      {
        questionId: 'Mengapa produk cacat (不良品) harus segera dimasukkan ke kotak merah terpisah saat ditemukan?',
        optionsId: [
          'Agar mudah dibuang di akhir hari',
          'Agar tidak tercampur dengan produk baik (良品との混入防止) dan sebagai bukti investigasi penyebab',
          'Karena kotak merah berkapasitas lebih besar',
          'Agar tersembunyi dari proses berikutnya',
        ],
        explanationId: 'Isolasi segera ke kotak merah (赤箱) mencegah produk NG lolos ke proses selanjutnya dan menjadi bukti pencarian akar masalah.',
      },
    ],
  },

  // =========================================================================
  // LESSON 12: QC — Horenso, PDCA & Japanese Factory Mindset
  // =========================================================================
  'qc-02-horenso-pdca-mindset': {
    titleId: 'Horenso (報連相), Siklus PDCA & Etos Kerja Pabrik Jepang',
    summaryId:
      'Terapkan standar Horenso (Lapor – Koordinasi – Konsultasi), jalankan siklus perbaikan berkelanjutan PDCA, aturan 5W1H, dan budaya kerja di pabrik mekanik Jepang.',
    sections: [
      {
        headingId: '1. Prinsip Komunikasi Emas: Horenso (報連相)',
        contentId:
          '報連相 adalah singkatan dari 3 kata: 報告 (Melapor) — 連絡 (Menghubungi/Koordinasi) — 相談 (Berdiskusi/Konsultasi). Inilah urat nadi agar pabrik Jepang beroperasi akurat dan mencegah masalah meluas.',
        tableId: {
          headers: ['Elemen', 'Bahasa Jepang', 'Pihak & Arah', 'Waktu Pelaksanaan'],
          rows: [
            ['Lapor', '報告 (ほうこく)', 'Bawahan → Atasan', 'Saat tugas selesai, laporan progres berkala, atau SEGERA saat terjadi kesalahan/kendala.'],
            ['Koordinasi', '連絡 (れんらく)', 'Rekan kerja, sif berikutnya, divisi terkait', 'Membagikan fakta objektif (jadwal ganti pahat, sisa bahan baku, serah terima sif).'],
            ['Konsultasi', '相談 (そうだん)', 'Atasan atau senior (先輩)', 'Saat ragu mengenai prosedur, menghadapi kesulitan, atau ingin mengusulkan cara kerja lebih baik.'],
          ],
        },
        tipId:
          'Aturan melapor ala Jepang: ① Sampaikan KESIMPULAN lebih dulu (結論から先に言う), ② Pisahkan fakta dan dugaan, ③ Semakin buruk beritanya, semakin cepat harus dilaporkan (悪い報告ほど早く)!',
      },
      {
        headingId: '2. Siklus Perbaikan PDCA & Metode 5W1H',
        contentId:
          'Untuk menjaga dan meningkatkan kualitas secara berkelanjutan (改善 — Kaizen), seluruh aktivitas produksi berputar mengikuti siklus PDCA (Siklus Deming).',
        keyPointsId: [
          'P — Plan (計画): Menyusun rencana target dan metode pelaksanaan berdasarkan data.',
          'D — Do (実行): Melaksanakan pekerjaan sesuai rencana dan standar kerja (作業標準書).',
          'C — Check (評価・確認): Memeriksa, mengukur, dan membandingkan hasil aktual dengan target awal.',
          'A — Act (改善・処置): Jika berhasil maka distandardisasi; jika belum tercapai maka cari penyebab, perbaiki, lalu mulai siklus P baru.',
          '5W1H agar penyampaian jelas tanpa salah paham: When (いつ), Where (どこで), Who (誰が), What (何を), Why (なぜ), How (どのように).',
        ],
      },
      {
        headingId: '3. Etos Kerja & Disiplin di Pabrik Mekanik Jepang',
        contentId:
          'Selain keterampilan teknis, sikap patuh terhadap aturan (ルール遵守) sangat dihargai baik dalam ujian Tokutei maupun dunia kerja nyata.',
        keyPointsId: [
          'Patuhi mutlak Standar Operasional Kerja (作業標準書): Jangan mengurangi langkah atau membuat jalan pintas sendiri tanpa persetujuan.',
          'Prinsip "5 menit sebelum jadwal" (5分前行動): Sudah siap di posisi kerja sebelum apel pagi (朝礼) atau pergantian sif.',
          'Prinsip 3 Nyata (三現主義 — さんげんしゅぎ): Saat ada masalah wajib datang ke Lokasi nyata (現場), melihat Benda nyata (現物), dan memeriksa Fakta/data nyata (現実).',
        ],
        warningId:
          'Jika kurang memahami instruksi bahasa Jepang dari atasan, JANGAN PERNAH sekadar mengangguk dan berkata "はい、わかりました"! Segera tanyakan kembali ("もう一度お願いできますか？") agar tidak merusak seluruh lot produk mahal.',
      },
    ],
    quickCheck: [
      {
        questionId: 'Dalam prinsip Horenso, saat terjadi kendala mesin atau produk rusak, sikap manakah yang PALING BENAR?',
        optionsId: [
          'Menunggu hingga rapat sore selesai baru melapor',
          'Memperbaikinya diam-diam sendiri tanpa memberi tahu siapa pun',
          'Segera melapor kepada atasan dengan menyampaikan kesimpulan kejadian terlebih dahulu',
          'Meminta rekan sif berikutnya untuk mengurusnya',
        ],
        explanationId: 'Semakin buruk beritanya, semakin cepat harus dilaporkan (悪い報告ほど早く) agar masalah segera ditangani dan kerugian tidak meluas.',
      },
      {
        questionId: 'Dalam siklus PDCA, apakah makna dari tahap "A" (Act)?',
        optionsId: [
          'Mulai menjalankan mesin produksi massal',
          'Mengevaluasi hasil kerja terhadap rencana',
          'Melakukan tindakan perbaikan, koreksi, dan standardisasi prosedur',
          'Menyusun rencana target baru dari awal',
        ],
        explanationId: 'Plan (Rencana) → Do (Pelaksanaan) → Check (Pemeriksaan) → Act (Perbaikan / Koreksi / Standardisasi).',
      },
    ],
  },
};
