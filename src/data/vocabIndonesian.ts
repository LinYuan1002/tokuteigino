import type { VocabTranslation } from '../types/tokutei';

export const VOCAB_ID_MAP: Record<string, VocabTranslation> = {
  // ======================== MECHANICAL: SAFETY (20) ========================
  'vocab-safety-01': {
    meaningId: 'Ringkas (buang barang tidak perlu) & Rapi (susun agar mudah diambil)',
    exampleId: 'Setelah selesai bekerja, lakukan pemilahan dan perapian alat-alat kerja.',
    examTipId: 'Ujian SSW sering menjebak perbedaan 整理 (membuang barang tak perlu) dan 整頓 (menaruh di tempat tetap berlabel).',
  },
  'vocab-safety-02': {
    meaningId: 'Pelatihan Prediksi Bahaya (KYT)',
    exampleId: 'Setelah apel pagi, seluruh regu melakukan KYT sebelum memulai pekerjaan.',
    examTipId: 'KYT terdiri dari 4 ronde: Pahami kondisi → Cari bahaya utama → Susun penanggulangan → Tetapkan target tindakan.',
  },
  'vocab-safety-03': {
    meaningId: 'Terlilit / Tergulung (ke dalam mesin berputar, poros, atau konveyor)',
    exampleId: 'Untuk mencegah terlilit pada bagian berputar, dilarang keras memakai sarung tangan kain.',
    examTipId: 'Kata kunci PALING PENTING keselamatan mekanik: mesin bubut, bor, dan frais melarang sarung tangan kain karena risiko 巻き込まれ.',
  },
  'vocab-safety-04': {
    meaningId: 'Kacamata pelindung keselamatan (Safety glasses)',
    exampleId: 'Selalu pakai kacamata pelindung agar geram tidak terpental ke mata.',
    examTipId: 'Sering muncul bersama 飛来 (benda beterbangan) dan 切削油 (cairan pendingin potong).',
  },
  'vocab-safety-05': {
    meaningId: 'Tombol berhenti darurat (Emergency stop warna merah)',
    exampleId: 'Jika timbul suara tidak normal, segera tekan tombol berhenti darurat.',
    examTipId: 'Wajib pastikan lokasi 非常停止ボタン sebelum mengoperasikan mesin apa pun.',
  },
  'vocab-safety-06': {
    meaningId: 'Kejadian hampir celaka (Near-miss / Hiyari-hatto)',
    exampleId: 'Berbagi kejadian hampir celaka sekecil apa pun dapat mencegah kecelakaan berat.',
    examTipId: 'Terkait Hukum Heinrich: 1 kecelakaan berat : 29 kecelakaan ringan : 300 kejadian hampir celaka.',
  },
  'vocab-safety-07': {
    meaningId: 'Tunjuk dan sebut konfirmasi keselamatan (Pointing and Calling)',
    exampleId: 'Saat menyeberang jalur pabrik, tunjuk dan ucapkan "Kiri kanan aman!".',
    examTipId: '指差呼称 terbukti menurunkan kesalahan manusia hingga sekitar 1/6.',
  },
  'vocab-safety-08': {
    meaningId: 'Sepatu keselamatan (berujung baja pelindung jari)',
    exampleId: 'Di dalam pabrik wajib memakai sepatu keselamatan untuk mencegah cedera benda jatuh.',
    examTipId: 'Dilarang menginjak bagian tumit sepatu (かかとを踏む) karena mudah terpeleset (転倒).',
  },
  'vocab-safety-09': {
    meaningId: 'Pekerjaan mengaitkan tali/sling beban pada kait crane (Slinging)',
    exampleId: 'Mengaitkan beban crane 1 ton ke atas memerlukan sertifikat kualifikasi khusus.',
    examTipId: 'Hafalkan pasangan kata: 玉掛け (slinging), 地切り (angkat uji 10–30cm), 当て物 (bantalan sudut).',
  },
  'vocab-safety-10': {
    meaningId: 'Penguncian sumber energi saat perawatan mesin (Lockout / LOTO)',
    exampleId: 'Sebelum memeriksa bagian dalam mesin, matikan daya utama dan lakukan Lockout.',
    examTipId: 'LOTO = Lockout (kunci gembok pribadi) + Tagout (gantung label nama pekerja yang sedang servis).',
  },
  'vocab-safety-11': {
    meaningId: 'Terjepit (di antara cetakan pres, meja mesin, pintu otomatis, atau benda berat)',
    exampleId: 'Gunakan tombol tekan dua tangan agar tangan tidak terjepit cetakan mesin pres.',
    examTipId: 'Bersama 巻き込まれ (terlilit), 挟まれ adalah kecelakaan berat tersering di pabrik logam.',
  },
  'vocab-safety-12': {
    meaningId: 'Benda terpental/terbang & Benda jatuh dari ketinggian',
    exampleId: 'Waspadai pecahan batu gerinda yang terpental dan benda berat yang jatuh.',
    examTipId: 'Cegah 飛来 dengan kacamata pelindung; cegah 落下 dengan helm dan sepatu safety.',
  },
  'vocab-safety-13': {
    meaningId: 'Tersengat listrik (Kesetrum)',
    exampleId: 'Menyentuh sakelar listrik dengan tangan basah berisiko tersengat listrik.',
    examTipId: 'Pencegahan: pasang kabel arde (アース), jangan sentuh panel dengan tangan basah.',
  },
  'vocab-safety-14': {
    meaningId: 'Alat Pelindung Diri / APD (kacamata, helm, sepatu, penyumbat telinga)',
    exampleId: 'Wajib mengenakan APD yang sesuai dengan jenis pekerjaan secara benar.',
    examTipId: 'Pastikan tali dagu helm terpasang kencang dan sepatu tidak diinjak tumitnya.',
  },
  'vocab-safety-15': {
    meaningId: 'Penutup pengaman mesin (Safety cover)',
    exampleId: 'Dilarang mengoperasikan mesin dalam kondisi penutup pengaman dilepas.',
    examTipId: 'Jangan pernah melepas 安全カバー atau menonaktifkan interlock pintu.',
  },
  'vocab-safety-16': {
    meaningId: 'Terpeleset / Terjatuh di lantai pabrik',
    exampleId: 'Membiarkan tumpahan oli potong di lantai menjadi penyebab kecelakaan terpeleset.',
    examTipId: '転倒災害 menempati peringkat 1 kecelakaan kerja di Jepang — segera lap tumpahan oli.',
  },
  'vocab-safety-17': {
    meaningId: 'Kekurangan oksigen (di dalam tangki tertutup atau ruang terbatas)',
    exampleId: 'Sebelum membersihkan dalam tangki, ukur kadar oksigen untuk mencegah kekurangan oksigen.',
    examTipId: 'Kadar oksigen aman wajib minimal 18% ke atas (酸素濃度18%以上).',
  },
  'vocab-safety-18': {
    meaningId: 'Masker antidebu halus (untuk pekerjaan gerinda, las, poles)',
    exampleId: 'Saat menggerinda, pakai masker antidebu agar tidak menghirup serbuk logam.',
    examTipId: 'Bedakan 防じんマスク (debu padat) dan 防毒マスク (gas beracun / pelarut organik).',
  },
  'vocab-safety-19': {
    meaningId: 'Penyumbat telinga peredam bising (Earplugs)',
    exampleId: 'Di area mesin pres yang bising, gunakan penyumbat telinga pelindung pendengaran.',
    examTipId: 'Wajib digunakan di area kebisingan 85 dB ke atas untuk mencegah gangguan pendengaran.',
  },
  'vocab-safety-20': {
    meaningId: 'Alat Pemadam Api Ringan / APAR',
    exampleId: 'Pastikan selalu mengetahui lokasi dan cara menggunakan APAR untuk menghadapi kebakaran.',
    examTipId: 'Kebakaran oli/listrik JANGAN disiram air! Gunakan APAR serbuk ABC atau CO2.',
  },

  // ======================== MECHANICAL: DRAWING (20) ========================
  'vocab-drawing-01': {
    meaningId: 'Proyeksi sudut ketiga (standar gambar teknik JIS Jepang)',
    exampleId: 'Pada gambar teknik mesin Jepang, pada prinsipnya digunakan proyeksi sudut ketiga.',
    examTipId: 'Sudut ke-3: tampak kanan diletakkan di kanan, tampak atas di atas tampak depan (正面図).',
  },
  'vocab-drawing-02': {
    meaningId: 'Garis benda tampak (garis tebal kontinu — 太い実線)',
    exampleId: 'Kontur luar komponen yang terlihat digambar dengan garis tebal kontinu.',
    examTipId: 'Bedakan dengan かくれ線 (garis putus-putus) dan 中心線 (garis sumbu).',
  },
  'vocab-drawing-03': {
    meaningId: 'Garis tersembunyi / garis gores (garis putus-putus — 破線)',
    exampleId: 'Bagian yang tidak terlihat seperti lubang di dalam digambar dengan garis putus-putus.',
    examTipId: 'Pertanyaan ujian sering menanyakan garis untuk bagian tak terlihat → jawabannya かくれ線 (破線).',
  },
  'vocab-drawing-04': {
    meaningId: 'Garis sumbu / garis pusat (garis gores titik tipis — 細い一点鎖線)',
    exampleId: 'Pusat lingkaran dan sumbu simetri ditunjukkan dengan garis gores titik tipis.',
    examTipId: 'Ingat frasa 一点鎖線 (garis satu titik strip) = 中心線.',
  },
  'vocab-drawing-05': {
    meaningId: 'Toleransi dimensi / ukuran',
    exampleId: 'Jika toleransi dimensi 50±0.05, rentang ukuran yang diizinkan adalah 49.95–50.05mm.',
    examTipId: 'Lebar total toleransi 50±0.05 adalah 0.10mm (bukan 0.05mm)!',
  },
  'vocab-drawing-06': {
    meaningId: 'Suaian / pemasangan pas antara lubang dan poros (Fits)',
    exampleId: 'Kombinasi lubang H7 dan poros g6 menghasilkan suaian longgar (clearance fit).',
    examTipId: 'HURUF BESAR (H7) = Lubang (穴); huruf kecil (g6) = Poros (軸).',
  },
  'vocab-drawing-07': {
    meaningId: 'Kekasaran permukaan (Ra, Rz)',
    exampleId: 'Permukaan geser difinishing hingga kekasaran permukaan Ra 1.6 ke bawah.',
    examTipId: 'Semakin KECIL angka Ra, semakin HALUS permukaannya (Ra 0.8 lebih halus dari Ra 6.3).',
  },
  'vocab-drawing-08': {
    meaningId: 'Toleransi geometris (kebulatan, kesejajaran, ketegaklurusan, konsentrisitas)',
    exampleId: 'Toleransi geometris ketegaklurusan terhadap datum A adalah 0.02mm.',
    examTipId: 'Simbol wajib hafal: ○ (kebulatan), ∥ (kesejajaran), ⊥ (tegak lurus), ◎ (konsentrisitas).',
  },
  'vocab-drawing-09': {
    meaningId: 'Peminggulan sudut / Chamfer (simbol C, misal C2 = 2mm × 45°)',
    exampleId: 'Gambar menginstruksikan chamfer C1 agar sudut tajam tidak melukai tangan.',
    examTipId: 'Simbol C hanya digunakan untuk sudut kemiringan 45°.',
  },
  'vocab-drawing-10': {
    meaningId: 'Gambar potongan / penampang (dengan garis arsir ハッチング)',
    exampleId: 'Gambar potongan digunakan agar struktur bagian dalam yang rumit mudah dipahami.',
    examTipId: 'Garis arsir (ハッチング) digambar dengan garis tipis miring 45°.',
  },
  'vocab-drawing-11': {
    meaningId: 'Gambar proyeksi (tampak depan 正面図, tampak atas 平面図, tampak samping)',
    exampleId: 'Gambar proyeksi ortogonal digunakan untuk menampilkan bentuk 3D secara akurat pada bidang datar.',
    examTipId: '3 tampak utama (三面図): 正面図 (depan), 平面図 (atas), 右側面図 (samping kanan).',
  },
  'vocab-drawing-12': {
    meaningId: 'Garis ukuran (garis tipis kontinu dengan panah di kedua ujung)',
    exampleId: 'Garis ukuran dan garis bantu ukuran digambar menggunakan garis tipis kontinu.',
    examTipId: 'Angka ukuran ditulis di atas garis horizontal dan di kiri garis vertikal.',
  },
  'vocab-drawing-13': {
    meaningId: 'Simbol pengerjaan permukaan (tanda √ perlu pemotongan atau tidak)',
    exampleId: 'Periksa simbol permukaan pada gambar untuk membedakan bidang yang wajib disayat.',
    examTipId: 'Segitiga tertutup = wajib disayat; tanda dengan lingkaran ○ = DILARANG disayat.',
  },
  'vocab-drawing-14': {
    meaningId: 'Kesejajaran (simbol ∥)',
    exampleId: 'Kesejajaran bidang atas terhadap bidang datum A difinishing dalam batas 0.02mm.',
    examTipId: 'Simbol ∥ selalu disertai huruf datum acuan, misal [∥ | 0.02 | A].',
  },
  'vocab-drawing-15': {
    meaningId: 'Kebulatan (simbol ○ — penyimpangan dari lingkaran sempurna)',
    exampleId: 'Kebulatan bagian dudukan bearing dikontrol di bawah 0.005mm.',
    examTipId: '真円度 (○) adalah toleransi bentuk tunggal sehingga TIDAK memerlukan datum.',
  },
  'vocab-drawing-16': {
    meaningId: 'Konsentrisitas / kesumbuan (simbol ◎)',
    exampleId: 'Bagian silinder kiri dan kanan poros bertingkat diberi toleransi kesumbuan 0.01mm.',
    examTipId: 'Sering muncul pada gambar poros bertingkat hasil bubut (段付き軸).',
  },
  'vocab-drawing-17': {
    meaningId: 'Ketegaklurusan (simbol ⊥ — penyimpangan terhadap sudut 90°)',
    exampleId: 'Periksa ketegaklurusan muka flensa terhadap sumbu poros dengan dial gauge.',
    examTipId: 'Hafalkan 4 simbol utama: ○ (bulat), ∥ (sejajar), ⊥ (tegak lurus), ◎ (konsentris).',
  },
  'vocab-drawing-18': {
    meaningId: 'Datum / bidang acuan dasar (ditandai kotak huruf A, B, C)',
    exampleId: 'Saat mengukur toleransi geometris, selalu gunakan bidang datum pada gambar sebagai patokan.',
    examTipId: 'Jangan membalik bidang datum saat pengukuran karena hasil ukur akan keliru.',
  },
  'vocab-drawing-19': {
    meaningId: 'Gambar bentangan (untuk pekerjaan pelat logam / tekuk)',
    exampleId: 'Sebelum menekuk pelat, hitung ukuran bahan yang dibutuhkan dari gambar bentangan.',
    examTipId: 'Sangat penting pada sub-bidang pekerjaan pelat logam (板金加工).',
  },
  'vocab-drawing-20': {
    meaningId: 'Gambar rakitan (menunjukkan posisi perakitan seluruh komponen)',
    exampleId: 'Lihat gambar rakitan dan daftar komponen untuk memastikan posisi pemasangan tiap bagian.',
    examTipId: 'Bedakan 組立図 (gambar rakitan) dan 部品図 (gambar detail satuan komponen).',
  },

  // ======================== MECHANICAL: MEASURING (20) ========================
  'vocab-measuring-01': {
    meaningId: 'Jangka sorong / Sigmat (Vernier caliper)',
    exampleId: 'Dengan jangka sorong kita dapat mengukur diameter luar, diameter dalam, kedalaman, dan tangga.',
    examTipId: 'Ujian sering menanyakan 4 fungsi jangka sorong: 外径, 内径, 深さ, 段差. Ketelitian umum: 0.05mm / 0.02mm.',
  },
  'vocab-measuring-02': {
    meaningId: 'Mikrometer (alat ukur presisi ketelitian 0.01mm)',
    exampleId: 'Diameter luar poros berpresisi tinggi diukur menggunakan mikrometer luar.',
    examTipId: '1 putaran thimble = 0.5mm dibagi 50 skala → 1 strip = 0.01mm.',
  },
  'vocab-measuring-03': {
    meaningId: 'Pemutar pembatas tekanan ukur (Ratchet stop) pada mikrometer',
    exampleId: 'Putar ratchet stop pada mikrometer agar tekanan pengukuran selalu konstan.',
    examTipId: 'Fungsi ラチェットストップ adalah menjaga gaya ukur tetap konstan (bunyi klik 2–3 kali).',
  },
  'vocab-measuring-04': {
    meaningId: 'Dial gauge / jam ukur (mengukur keolengan, kerataan, kesejajaran)',
    exampleId: 'Gunakan dial gauge untuk memeriksa keolengan poros yang dicekam di mesin bubut.',
    examTipId: 'Dipakai untuk pengukuran pembanding (比較測定), terutama keolengan poros (振れ).',
  },
  'vocab-measuring-05': {
    meaningId: 'Pengukur batas Go / No-Go (Limit gauge)',
    exampleId: 'Pemeriksaan lubang produksi massal menggunakan plug gauge batas Go / No-Go.',
    examTipId: 'Lulus (合格) jika sisi 通り (GO) MASUK dan sisi 止まり (NO-GO) TIDAK MASUK.',
  },
  'vocab-measuring-06': {
    meaningId: 'Pemeriksaan titik nol (Zero point check sebelum mengukur)',
    exampleId: 'Sebelum mengukur, selalu bersihkan permukaan ukur dan lakukan pemeriksaan titik nol.',
    examTipId: 'Mikrometer 25–50mm ke atas wajib menggunakan batang standar (基準棒) untuk cek titik nol.',
  },
  'vocab-measuring-07': {
    meaningId: 'Feeler gauge / alat ukur celah tipis',
    exampleId: 'Celah sempit di antara komponen mesin diukur dengan feeler gauge.',
    examTipId: 'Disebut juga thickness gauge, terdiri dari lembaran baja tipis bertanda ketebalan (mm).',
  },
  'vocab-measuring-08': {
    meaningId: 'Meja perata / Surface plate (terbuat dari besi cor atau granit)',
    exampleId: 'Height gauge diletakkan di atas meja perata untuk mengukur tinggi benda kerja.',
    examTipId: 'Dilarang memukul atau menjatuhkan benda berat di atas 定盤 karena merusak kerataan standar.',
  },
  'vocab-measuring-09': {
    meaningId: 'Height gauge / alat ukur tinggi dan penggores tanda',
    exampleId: 'Gunakan height gauge di atas meja perata untuk mengukur tinggi dan menggores garis.',
    examTipId: 'Selalu berpasangan dengan 定盤 (meja perata) dan けがき (penggoresan tanda).',
  },
  'vocab-measuring-10': {
    meaningId: 'Kalibrasi berkala alat ukur',
    exampleId: 'Alat ukur dikalibrasi secara berkala setahun sekali menggunakan blok ukur (block gauge).',
    examTipId: 'Alat ukur yang lewat masa kalibrasi (校正期限切れ) DILARANG digunakan.',
  },
  'vocab-measuring-11': {
    meaningId: 'Gaya / tekanan pengukuran',
    exampleId: 'Jika tekanan ukur terlalu kuat, benda kerja dan alat ukur melengkung sehingga timbul kesalahan.',
    examTipId: 'Ratchet stop pada mikrometer berfungsi menjaga 測定力 tetap seragam.',
  },
  'vocab-measuring-12': {
    meaningId: 'Kesalahan bawaan alat ukur (Instrument error)',
    exampleId: 'Jika kesalahan alat ukur terlalu besar, alat perlu diperbaiki atau diganti.',
    examTipId: '器差 = Nilai terbaca pada alat − Nilai standar sebenarnya.',
  },
  'vocab-measuring-13': {
    meaningId: 'Blok ukur standar (Gauge block untuk kalibrasi presisi)',
    exampleId: 'Gabungkan blok ukur dengan menempelkannya rapat (wringing) untuk membuat ukuran standar.',
    examTipId: 'Proses menempelkan dua blok ukur disebut リンギング (密着).',
  },
  'vocab-measuring-14': {
    meaningId: 'Cylinder gauge / alat ukur diameter lubang dalam presisi tinggi',
    exampleId: 'Diameter dalam dan kebulatan lubang yang dalam diukur dengan cylinder gauge.',
    examTipId: 'Sebelum digunakan, setel titik nol memakai ring gauge atau mikrometer luar.',
  },
  'vocab-measuring-15': {
    meaningId: 'Pengukur kisar ulir (Thread pitch gauge)',
    exampleId: 'Jika kisar ulir baut belum diketahui, tempelkan pitch gauge untuk memastikannya.',
    examTipId: 'Arahkan ke cahaya: bilah yang rapat tanpa celah cahaya adalah kisar ulir yang tepat.',
  },
  'vocab-measuring-16': {
    meaningId: 'Blok V (penyangga benda kerja silinder di atas meja perata)',
    exampleId: 'Letakkan poros bulat di atas blok V lalu ukur keolengannya dengan dial gauge.',
    examTipId: 'Selalu dipakai berpasangan (2 buah 1 set) agar sumbu poros sejajar meja perata.',
  },
  'vocab-measuring-17': {
    meaningId: 'Penggaris siku 90° (Try square)',
    exampleId: 'Tempelkan penggaris siku pada sudut blok hasil proses untuk memeriksa celah cahaya.',
    examTipId: 'Disebut juga 直角定規; gunakan metode celah cahaya (光隙法).',
  },
  'vocab-measuring-18': {
    meaningId: 'Kesalahan paralaks (salah baca skala karena sudut pandang miring)',
    exampleId: 'Untuk mencegah paralaks, selalu baca skala tegak lurus dari depan.',
    examTipId: 'Kata kunci ujian: 真上から見る (melihat tegak lurus dari atas).',
  },
  'vocab-measuring-19': {
    meaningId: 'Nilai baca terkecil / ketelitian skala (0.05mm, 0.01mm)',
    exampleId: 'Nilai baca terkecil mikrometer standar adalah 0.01mm.',
    examTipId: 'Pilih alat ukur dengan ketelitian ≤ 1/10 dari lebar toleransi gambar.',
  },
  'vocab-measuring-20': {
    meaningId: 'Batang standar kalibrasi titik nol mikrometer (25mm, 50mm...)',
    exampleId: 'Mikrometer 25–50mm menggunakan batang standar 25mm untuk pemeriksaan titik nol.',
    examTipId: 'Mikrometer 0–25mm dirapatkan langsung; 25–50mm ke atas wajib memakai 基準棒.',
  },

  // ======================== MECHANICAL: MACHINING (20) ========================
  'vocab-machining-01': {
    meaningId: 'Mesin bubut (benda kerja berputar, pahat bergerak lurus)',
    exampleId: 'Mesin bubut memutar benda kerja dan menyayat batang bulat menggunakan pahat bubut.',
    examTipId: 'Bedakan: 旋盤 = benda kerja berputar; フライス盤 / ボール盤 = pahat/bor berputar.',
  },
  'vocab-machining-02': {
    meaningId: 'Mesin frais / milling (pisau frais berputar, meja benda kerja bergerak)',
    exampleId: 'Mesin frais menggunakan endmill berputar untuk mengerjakan bidang datar dan alur.',
    examTipId: 'Ada 2 arah: ダウンカット (frais searah — standar CNC) dan アップカット (frais berlawanan).',
  },
  'vocab-machining-03': {
    meaningId: 'Mesin bor (mengebor lubang, reaming, tapping ulir dalam)',
    exampleId: 'Setelah membuat lubang awal di mesin bor, buat ulir dalam dengan tap.',
    examTipId: 'Lubang awal disebut 下穴 (したあな), pembuatan ulir dalam disebut タップ加工.',
  },
  'vocab-machining-04': {
    meaningId: 'Mesin gerinda (finishing presisi tinggi memakai batu gerinda)',
    exampleId: 'Baja keras setelah penyepuhan difinishing presisi dengan mesin gerinda.',
    examTipId: 'Sebelum ganti batu gerinda wajib cek bunyi retak (打音検査) dan uji putar kosong minimal 3 menit.',
  },
  'vocab-machining-05': {
    meaningId: 'Kecepatan potong V (satuan: m/min)',
    exampleId: 'Kecepatan potong V dihitung dengan rumus V = π × D × N ÷ 1000.',
    examTipId: 'Rumus PALING SERING keluar di ujian: V = (π × D × N) / 1000 (D dalam mm, N dalam rpm).',
  },
  'vocab-machining-06': {
    meaningId: 'Geram / tatal logam hasil penyayatan',
    exampleId: 'Gunakan chip breaker agar geram panjang tidak melilit mesin.',
    examTipId: 'Geram sangat tajam dan panas — dilarang menariknya dengan tangan kosong.',
  },
  'vocab-machining-07': {
    meaningId: 'Cairan pendingin potong / Coolant',
    exampleId: 'Cairan potong memiliki 3 fungsi: pendinginan, pelumasan, dan pembuangan geram.',
    examTipId: 'Hafalkan 3 fungsi: 冷却 (dinginkan), 潤滑 (lumasi), 切りくず排出 (buang geram).',
  },
  'vocab-machining-08': {
    meaningId: 'Built-up edge / geram menempel pada ujung mata pahat',
    exampleId: 'Jika timbul built-up edge, permukaan menjadi kasar sehingga kecepatan potong perlu dinaikkan.',
    examTipId: 'Cara mengatasi: naikkan kecepatan potong (切削速度を上げる) dan gunakan coolant yang baik.',
  },
  'vocab-machining-09': {
    meaningId: 'Machining Center CNC (dilengkapi pengganti pahat otomatis ATC)',
    exampleId: 'Machining Center dapat mengganti banyak pahat secara otomatis berkat sistem ATC.',
    examTipId: 'ATC (Automatic Tool Changer) adalah ciri khas utama Machining Center.',
  },
  'vocab-machining-10': {
    meaningId: 'Kembali ke titik asal mesin (Machine Zero Return)',
    exampleId: 'Setelah menyalakan mesin CNC, langkah pertama yang wajib dilakukan adalah zero return.',
    examTipId: 'Kode G-code untuk kembali ke titik asal mesin adalah G28.',
  },
  'vocab-machining-11': {
    meaningId: 'Kecepatan pemakanan / Feed rate F (mm/min atau mm/rev)',
    exampleId: 'Pada proses finishing, turunkan kecepatan pemakanan agar permukaan lebih halus.',
    examTipId: '3 parameter potong utama: kecepatan potong (V), pemakanan (F), kedalaman potong (ap).',
  },
  'vocab-machining-12': {
    meaningId: 'Kedalaman potong (tebal lapisan logam yang disayat dalam 1 lintasan)',
    exampleId: 'Proses kasar menggunakan kedalaman potong besar, sedangkan finishing menggunakan kedalaman kecil.',
    examTipId: 'Kedalaman potong terlalu besar menyebabkan getaran (びびり) dan pahat patah.',
  },
  'vocab-machining-13': {
    meaningId: 'Cekam / Chuck mesin bubut (3 rahang otomatis / 4 rahang independen)',
    exampleId: 'Untuk batang bulat digunakan cekam 3 rahang yang otomatis memusat.',
    examTipId: 'Cekam 3 rahang untuk benda bulat/heksagonal; 4 rahang untuk benda persegi/eksentrik.',
  },
  'vocab-machining-14': {
    meaningId: 'Pahat bubut (Tool bit)',
    exampleId: 'Tinggi ujung pahat bubut harus disetel tepat sejajar dengan sumbu putar benda kerja.',
    examTipId: 'Penyetelan tinggi pusat pahat disebut 心出し (しんだし).',
  },
  'vocab-machining-15': {
    meaningId: 'Pisau frais jari (Endmill untuk alur, kantong, dan kontur)',
    exampleId: 'Gunakan endmill karbida untuk membuat alur pada blok aluminium.',
    examTipId: 'Berbeda dengan bor, endmill dapat menyayat baik sisi samping maupun bagian ujung.',
  },
  'vocab-machining-16': {
    meaningId: 'Tap (alat pembuat ulir dalam)',
    exampleId: 'Sebelum membuat ulir M10×1.5 dengan tap, bor lubang awal berdiameter 8.5mm.',
    examTipId: 'Rumus lubang awal tap: Diameter lubang awal ≈ Diameter ulir − Kisar (10 − 1.5 = 8.5mm).',
  },
  'vocab-machining-17': {
    meaningId: 'Reamer (pahat finishing lubang agar mencapai toleransi H7)',
    exampleId: 'Lubang hasil bor difinishing dengan reamer hingga mencapai toleransi H7.',
    examTipId: 'DILARANG memutar balik reamer saat menariknya keluar karena merusak mata pisau dan dinding lubang.',
  },
  'vocab-machining-18': {
    meaningId: 'Ragum penjepit benda kerja (Vise)',
    exampleId: 'Ragum pada mesin frais disejajarkan memakai dial gauge lalu dikencangkan.',
    examTipId: 'Gunakan parallel block di bawah benda kerja dan ketuk ringan dengan palu plastik.',
  },
  'vocab-machining-19': {
    meaningId: 'Penghilangan gram tajam sisa potong (Deburring)',
    exampleId: 'Komponen setelah pemesinan dibersihkan gram tajamnya agar tidak melukai tangan saat dirakit.',
    examTipId: 'Gram tajam (バリ) yang tersisa sering menyebabkan kesalahan ukur dan cedera tangan.',
  },
  'vocab-machining-20': {
    meaningId: 'Jig / alat bantu pemegang & penentu posisi benda kerja',
    exampleId: 'Penggunaan jig khusus mempersingkat waktu setup dan menstabilkan kualitas produksi.',
    examTipId: 'Sering muncul bersama istilah 段取り (persiapan setup mesin).',
  },

  // ======================== MECHANICAL: MATERIALS (20) ========================
  'vocab-materials-01': {
    meaningId: 'Baja struktural umum canai panas (SS400)',
    exampleId: 'Angka "400" pada SS400 menunjukkan kuat tarik minimum 400 N/mm².',
    examTipId: 'SS400 mudah dilas dan dibubut, tetapi tidak dirancang untuk penyepuhan keras (焼入れ).',
  },
  'vocab-materials-02': {
    meaningId: 'Baja karbon konstruksi mesin (S45C ≈ 0.45% karbon)',
    exampleId: 'S45C mengandung sekitar 0.45% karbon dan dapat dikeraskan melalui proses hardening.',
    examTipId: 'Angka di tengah S45C dibagi 100 = persentase karbon (S45C = 0.45% C).',
  },
  'vocab-materials-03': {
    meaningId: 'Baja tahan karat / Stainless steel (SUS304: 18%Cr-8%Ni)',
    exampleId: 'SUS304 sangat tahan korosi tetapi mudah mengalami pengerasan regangan sehingga sulit disayat.',
    examTipId: 'SUS304 adalah jenis Austenitik, non-magnetik, dan konduktivitas termalnya rendah.',
  },
  'vocab-materials-04': {
    meaningId: 'Besi cor / Cast iron (FC: besi cor kelabu; FCD: besi cor nodular)',
    exampleId: 'Besi cor kelabu (FC) dipakai untuk rangka mesin karena sangat baik meredam getaran.',
    examTipId: 'FC (getas, meredam getaran, geram hancur); FCD (lebih ulet dan kuat terhadap benturan).',
  },
  'vocab-materials-05': {
    meaningId: 'Paduan aluminium (ringan, tahan korosi, penghantar panas baik)',
    exampleId: 'A5052 ringan dan mudah dikerjakan sehingga banyak dipakai untuk penutup mesin dan jig.',
    examTipId: 'Massa jenis aluminium ≈ 2.7 g/cm³ (hanya sekitar 1/3 dari berat baja 7.85 g/cm³).',
  },
  'vocab-materials-06': {
    meaningId: 'Penyepuhan / Hardening (dipanaskan lalu didinginkan cepat di air/oli)',
    exampleId: 'Kekerasan baja ditingkatkan dengan memanaskannya lalu mendinginkan cepat dalam oli.',
    examTipId: '焼入れ membuat baja sangat KERAS namun GETAS → wajib dilanjutkan dengan 焼戻し (Tempering).',
  },
  'vocab-materials-07': {
    meaningId: 'Tempering (pemanasan ulang suhu lebih rendah setelah hardening untuk menambah keuletan)',
    exampleId: 'Karena baja setelah hardening bersifat getas, wajib dilakukan tempering agar ulet.',
    examTipId: 'Pasangan wajib di ujian: 焼入れ (keraskan) → 焼戻し (hilangkan tegangan sisa, tambah 靭性).',
  },
  'vocab-materials-08': {
    meaningId: 'Annealing / pelunakan (pendinginan sangat lambat di dalam tungku)',
    exampleId: 'Agar mudah disayat, bahan dilunakkan dengan annealing pendinginan tungku.',
    examTipId: 'Urutan kecepatan dingin: 焼入れ (cepat) > 焼ならし (udara) > 焼なまし (dalam tungku).',
  },
  'vocab-materials-09': {
    meaningId: 'Normalizing (pendinginan di udara tenang agar struktur butir seragam)',
    exampleId: 'Normalizing dengan pendinginan udara dilakukan untuk menyeragamkan struktur baja setelah ditempa.',
    examTipId: 'Kata kunci 焼ならし: 空冷 (pendinginan udara) dan penyeragaman/penghalusan butir.',
  },
  'vocab-materials-10': {
    meaningId: 'Pelapisan logam / Plating (seng, krom keras, nikel anti karat)',
    exampleId: 'Permukaan poros dilapisi krom keras untuk mencegah karat dan meningkatkan ketahanan aus.',
    examTipId: 'Untuk aluminium digunakan アルマイト処理 (anodizing).',
  },
  'vocab-materials-11': {
    meaningId: 'Baja karbon (paduan besi + karbon di bawah 2.1%)',
    exampleId: 'Semakin tinggi kadar karbon pada baja karbon, semakin tinggi kekerasan dan kuat tariknya.',
    examTipId: 'Kadar karbon tinggi menaikkan kekerasan, tetapi menurunkan keuletan dan kemudahan las.',
  },
  'vocab-materials-12': {
    meaningId: 'Baja paduan (ditambah Cr, Mo, Ni seperti SCM435)',
    exampleId: 'Baut kekuatan tinggi dan roda gigi menggunakan baja paduan krom-molibdenum (SCM435).',
    examTipId: 'SCM adalah baja krom-molibdenum yang sangat sering muncul pada gambar mesin Jepang.',
  },
  'vocab-materials-13': {
    meaningId: 'Paduan tembaga (kuningan 黄銅 Cu-Zn, perunggu 青銅 Cu-Sn)',
    exampleId: 'Kuningan (C3604) sangat mudah disayat dan banyak dipakai untuk baut presisi serta konektor.',
    examTipId: 'Bedakan: 黄銅 (kuningan = Cu + Zn) dan 青銅 (perunggu = Cu + Sn).',
  },
  'vocab-materials-14': {
    meaningId: 'Kekerasan material (diukur dalam skala HRC, HV, HB)',
    exampleId: 'Kekerasan baja setelah hardening diukur dengan alat uji Rockwell (HRC).',
    examTipId: '3 skala utama: HRC (baja keras), HV (Vickers lapisan tipis), HB (Brinell besi cor/lunak).',
  },
  'vocab-materials-15': {
    meaningId: 'Kekuatan tarik (tegangan maksimum sebelum putus, satuan MPa = N/mm²)',
    exampleId: 'Kekuatan tarik diperoleh dari beban maksimum saat spesimen uji ditarik hingga putus.',
    examTipId: 'Angka 400 pada SS400 dan 200 pada FC200 adalah kuat tarik minimum (N/mm²).',
  },
  'vocab-materials-16': {
    meaningId: 'Keuletan / Ketangguhan (kemampuan menahan benturan tanpa patah getas)',
    exampleId: 'Tempering dilakukan untuk menyesuaikan kekerasan sekaligus meningkatkan keuletan baja.',
    examTipId: 'Lawan kata 靭性 (ulet) adalah 脆性 (getas).',
  },
  'vocab-materials-17': {
    meaningId: 'Karburisasi (menambah karbon di permukaan baja rendah karbon lalu dikeraskan)',
    exampleId: 'Karburisasi dilakukan agar permukaan roda gigi keras tahan aus sementara intinya tetap ulet.',
    examTipId: 'Diterapkan pada baja karbon rendah (S15C, SCM415).',
  },
  'vocab-materials-18': {
    meaningId: 'Anodizing aluminium (membentuk lapisan oksida pelindung anti korosi)',
    exampleId: 'Permukaan komponen aluminium diberi perlakuan anodizing putih agar tahan karat.',
    examTipId: 'Di ujian dapat ditulis アルマイト処理 atau 陽極酸化処理 — keduanya sama.',
  },
  'vocab-materials-19': {
    meaningId: 'Baja perkakas kecepatan tinggi / HSS (bahan mata bor, tap, reamer)',
    exampleId: 'HSS (SKH) memiliki keuletan tinggi sehingga banyak dipakai sebagai bahan bor dan tap.',
    examTipId: 'Lebih ulet daripada karbida (超硬), tetapi ketahanan panasnya lebih rendah.',
  },
  'vocab-materials-20': {
    meaningId: 'Paduan karbida semen (Carbide — sangat keras & tahan panas untuk kecepatan tinggi)',
    exampleId: 'Insert karbida tahan panas tinggi dan sangat cocok untuk pemotongan kecepatan tinggi.',
    examTipId: '超硬合金 lebih keras & cepat dari HSS, tetapi lebih mudah gompal jika bergetar.',
  },

  // ======================== MECHANICAL: QC & HORENSO (20) ========================
  'vocab-qc-01': {
    meaningId: 'Pengendalian Kualitas (Quality Control)',
    exampleId: 'Dasar pengendalian kualitas adalah tidak membuat produk cacat dan tidak meloloskannya.',
    examTipId: 'Filosofi pabrik Jepang: 後工程はお客様 (Proses berikutnya adalah pelanggan kita).',
  },
  'vocab-qc-02': {
    meaningId: 'Produk cacat / Barang NG (tidak memenuhi standar)',
    exampleId: 'Jika menemukan produk cacat, segera pisahkan ke kotak merah agar tidak tercampur barang bagus.',
    examTipId: 'Selalu pisahkan ke kotak merah (赤箱) dan laporkan atasan; dilarang membuang diam-diam.',
  },
  'vocab-qc-03': {
    meaningId: 'Horenso: Lapor (報告) — Hubungi (連絡) — Konsultasi (相談)',
    exampleId: 'Semakin buruk berita atau masalah yang terjadi, semakin cepat harus di-Horenso secara akurat.',
    examTipId: '報告 (ke atasan), 連絡 (berbagi fakta ke rekan terkait), 相談 (bertanya saat ragu memutuskan).',
  },
  'vocab-qc-04': {
    meaningId: 'Diagram Pareto (mencari penyebab cacat terbesar — aturan 80/20)',
    exampleId: 'Membuat diagram Pareto menunjukkan jenis cacat prioritas yang harus ditangani terlebih dahulu.',
    examTipId: 'Terdiri dari grafik batang menurun + garis persentase kumulatif.',
  },
  'vocab-qc-05': {
    meaningId: 'Diagram Tulang Ikan / Ishikawa (analisis akar masalah dengan 4M)',
    exampleId: 'Gunakan diagram tulang ikan untuk menyusun penyebab cacat dari sudut pandang 4M.',
    examTipId: '4M = Man (Manusia), Machine (Mesin), Material (Bahan), Method (Metode).',
  },
  'vocab-qc-06': {
    meaningId: 'Histogram (melihat bentuk sebaran/variasi ukuran terhadap toleransi)',
    exampleId: 'Dengan melihat histogram, variasi dan pergeseran dimensi langsung terlihat jelas.',
    examTipId: 'Kata kunci utama: ばらつき (variasi / sebaran data).',
  },
  'vocab-qc-07': {
    meaningId: 'Peta Kendali / Control Chart (memantau tren proses dengan batas UCL/LCL)',
    exampleId: 'Jika titik melewati garis batas kendali, proses dinilai mengalami ketidaknormalan.',
    examTipId: 'UCL (batas kendali atas), LCL (batas kendali bawah), CL (garis tengah).',
  },
  'vocab-qc-08': {
    meaningId: 'Poka-yoke (mekanisme pencegah kesalahan manusia secara fisik/sensor)',
    exampleId: 'Pin penentu posisi dipasang pada jig sebagai poka-yoke agar komponen tidak terpasang terbalik.',
    examTipId: 'Mencegah kesalahan akibat kelalaian manusia (うっかりミス).',
  },
  'vocab-qc-09': {
    meaningId: 'Inspeksi sampling (memeriksa sebagian sampel acak mewakili satu lot)',
    exampleId: 'Baut produksi massal dinilai kelulusannya melalui inspeksi sampling, bukan 100%.',
    examTipId: 'Kebalikannya adalah 全数検査 (inspeksi 100% semua unit).',
  },
  'vocab-qc-10': {
    meaningId: 'Standar Prosedur Kerja (SOP)',
    exampleId: 'Demi kestabilan kualitas, selalu bekerja sesuai urutan dalam standar prosedur kerja.',
    examTipId: 'Dilarang mengubah urutan SOP sendiri tanpa persetujuan atasan.',
  },
  'vocab-qc-11': {
    meaningId: 'Inspeksi 100% seluruh produk (tanpa terkecuali)',
    exampleId: 'Komponen keselamatan penting menjalani inspeksi 100% agar tidak ada cacat yang lolos.',
    examTipId: 'Uji merusak (破壊検査) TIDAK bisa menggunakan 全数検査 — wajib 抜き取り検査.',
  },
  'vocab-qc-12': {
    meaningId: 'Variasi / penyebaran ukuran yang tidak seragam',
    exampleId: 'Optimalkan parameter potong untuk menekan variasi dimensi produk sekecil mungkin.',
    examTipId: 'Alat terbaik untuk melihat ばらつき adalah ヒストグラム.',
  },
  'vocab-qc-13': {
    meaningId: 'Diagram Pencar / Scatter diagram (cek korelasi antara 2 variabel X dan Y)',
    exampleId: 'Buat diagram pencar untuk meneliti hubungan antara kecepatan potong dan kekasaran permukaan.',
    examTipId: 'Kata kunci di 7 Alat QC: 2つのデータの相関関係 (korelasi 2 data).',
  },
  'vocab-qc-14': {
    meaningId: 'Lembar Periksa / Check sheet (mencatat frekuensi cacat atau daftar cek)',
    exampleId: 'Manfaatkan lembar periksa untuk mencatat tren munculnya cacat secara praktis.',
    examTipId: 'Ada 2 jenis: pencatatan data (tanda turus 正) dan konfirmasi agar langkah tidak terlewat.',
  },
  'vocab-qc-15': {
    meaningId: 'Tenggat pengiriman / Delivery (huruf D dalam QCD)',
    exampleId: 'Jika mesin bermasalah dan berisiko terlambat kirim, segera hubungi atasan lebih awal.',
    examTipId: 'QCD = Quality (品質), Cost (コスト), Delivery (納期).',
  },
  'vocab-qc-16': {
    meaningId: 'Kaizen / perbaikan berkelanjutan (menghilangkan 3M: Muri, Muda, Mura)',
    exampleId: 'Perbaikan kecil menata ulang posisi alat memangkas waktu kerja sebesar 10%.',
    examTipId: 'Terkait erat dengan siklus PDCA dan eliminasi pemborosan (ムダ).',
  },
  'vocab-qc-17': {
    meaningId: 'Manajemen Lot produksi (untuk pelacakan asal-usul jika terjadi cacat)',
    exampleId: 'Dengan manajemen lot yang ketat, cakupan produk terdampak mudah dilacak saat cacat muncul.',
    examTipId: 'Terapkan FIFO (先入れ先出し) dan jangan mencampur lot yang berbeda.',
  },
  'vocab-qc-18': {
    meaningId: 'Produk baik / lulus standar (OK)',
    exampleId: 'Hanya produk baik yang lulus pemeriksaan yang dimasukkan ke kotak untuk proses berikutnya.',
    examTipId: 'Selalu pisahkan jelas area 良品 dan 不良品 (kotak merah).',
  },
  'vocab-qc-19': {
    meaningId: 'Kapabilitas proses (Cp / Cpk — kemampuan menjaga kualitas dalam batas toleransi)',
    exampleId: 'Jika indeks kapabilitas proses Cp ≥ 1.33, proses dinilai cukup stabil.',
    examTipId: 'Patokan standar: Cp ≥ 1.33 baik; Cp < 1.0 kemampuan proses kurang.',
  },
  'vocab-qc-20': {
    meaningId: 'Prinsip 3 Gen (Lokasi nyata 現場, Benda nyata 現物, Fakta nyata 現実)',
    exampleId: 'Penyelesaian masalah dilakukan dengan turun langsung memeriksa lokasi, barang, dan data nyata.',
    examTipId: 'Jangan menduga di atas kertas — cek langsung 現場・現物・現実.',
  },

  // ======================== FOOD (30: food-01..30) ========================
  'food-01': {
    meaningId: 'Kontaminasi benda asing (rambut, logam, plastik, serangga dalam makanan)',
    exampleId: 'Untuk mencegah benda asing, bersihkan pakaian kerja dengan roller perekat sebelum masuk ruangan.',
    examTipId: 'Topik paling sering di ujian SSW Pengolahan Makanan: benda asing keras (logam/kaca) sangat berbahaya.',
  },
  'food-02': {
    meaningId: 'Keracunan makanan',
    exampleId: 'Tiga prinsip pencegahan keracunan makanan: Jangan menempelkan, Jangan memperbanyak, Musnahkan.',
    examTipId: 'Hafalkan 3 prinsip: つけない (cuci tangan), 増やさない (dinginkan), やっつける (panaskan ≥75℃ min 1 menit).',
  },
  'food-03': {
    meaningId: 'Cuci tangan higienis (prosedur cuci tangan 2 kali dengan sabun + alkohol)',
    exampleId: 'Setelah dari toilet atau menyentuh daging mentah, wajib melakukan cuci tangan higienis.',
    examTipId: 'Cuci sela jari, ujung kuku, pergelangan tangan; keringkan tisu sekali pakai lalu semprot alkohol.',
  },
  'food-04': {
    meaningId: 'Sterilisasi / Pembasmian bakteri (dengan panas atau bahan kimia)',
    exampleId: 'Panaskan hingga suhu pusat mencapai 75°C ke atas selama minimal 1 menit untuk membunuh bakteri.',
    examTipId: 'Untuk Norovirus pada kerang/tiram: panaskan suhu pusat 85–90℃ minimal 90 detik!',
  },
  'food-05': {
    meaningId: 'Manajemen higiene (kebersihan diri, peralatan, dan sistem HACCP)',
    exampleId: 'Manajemen higiene sesuai standar HACCP dan penyimpanan catatannya bersifat wajib.',
    examTipId: 'HACCP mengawasi Titik Kendali Kritis (CCP) seperti suhu pemanasan dan detektor logam.',
  },
  'food-06': {
    meaningId: 'Kontaminasi silang (bakteri dari bahan mentah berpindah ke makanan matang)',
    exampleId: 'Pisahkan area bahan mentah dan makanan matang untuk mencegah kontaminasi silang.',
    examTipId: 'Area bersih (清潔区域) dan area kotor (汚染区域) tidak boleh saling melintas atau berbagi alat.',
  },
  'food-07': {
    meaningId: 'Larutan Natrium Hipoklorit (disinfektan yang ampuh membasmi Norovirus)',
    exampleId: 'Untuk pencegahan Norovirus, encerkan natrium hipoklorit sesuai konsentrasi lalu gunakan untuk disinfeksi.',
    examTipId: 'Alkohol KURANG efektif terhadap Norovirus → wajib pakai 次亜塩素酸ナトリウム!',
  },
  'food-08': {
    meaningId: 'Air shower (ruang semprot udara untuk menghilangkan debu/rambut sebelum masuk ruang produksi)',
    exampleId: 'Setelah memakai roller perekat, lewati air shower sebelum memasuki ruang produksi.',
    examTipId: 'Putar badan dan angkat tangan di dalam air shower agar debu di seluruh baju hilang.',
  },
  'food-09': {
    meaningId: 'Suhu pusat makanan (diukur di bagian paling tebal daging/produk)',
    exampleId: 'Setelah dipanggang, ukur suhu pusat daging hamburg dengan termometer tusuk dan catat.',
    examTipId: 'Suhu permukaan tidak cukup; standar pembasmian bakteri selalu memakai 中心温度 (≥75℃/1 menit).',
  },
  'food-10': {
    meaningId: 'Manajemen kondisi kesehatan (cek demam, diare, luka bernanah di tangan)',
    exampleId: 'Jika mengalami diare atau demam, jangan memaksakan masuk kerja dan segera lapor atasan.',
    examTipId: 'Luka bernanah di tangan mengandung bakteri Staphylococcus aureus → dilarang menyentuh makanan langsung.',
  },
  'food-11': {
    meaningId: 'Penimbangan / pengukuran takaran bahan baku dan produk',
    exampleId: 'Timbang bumbu dengan akurat sesuai resep sebelum memasukkannya.',
    examTipId: 'Sebelum menimbang, selalu nolkan berat wadah (風袋引き — tare).',
  },
  'food-12': {
    meaningId: 'Pengemasan (penyegelan kemasan, pembungkusan, pengepakan)',
    exampleId: 'Periksa secara visual apakah ada makanan yang terjepit pada garis segel kemasan.',
    examTipId: 'Segel bocor disebut シール不良, menyebabkan udara masuk dan makanan cepat basi.',
  },
  'food-13': {
    meaningId: 'Batas aman konsumsi (Use-by date — lewat tanggal ini DILARANG DIMAKAN)',
    exampleId: 'Makanan yang mudah basi seperti bento dan kue segar mencantumkan batas aman konsumsi.',
    examTipId: 'Bedakan: 消費期限 (aman dikonsumsi — makanan mudah basi) vs 賞味期限 (enak dikonsumsi).',
  },
  'food-14': {
    meaningId: 'Batas baik sebelum (Best-before date — makanan awet seperti kalengan/snack)',
    exampleId: 'Makanan kaleng dan camilan mencantumkan tanggal baik sebelum agar rasa tetap lezat.',
    examTipId: 'Untuk makanan tahan lama (>5 hari); lewat tanggal tidak langsung berbahaya namun rasa menurun.',
  },
  'food-15': {
    meaningId: 'Detektor logam (memeriksa serpihan besi/stainless di jalur konveyor)',
    exampleId: 'Lewatkan semua produk setelah pengemasan melalui detektor logam untuk cek benda asing.',
    examTipId: 'Wajib uji kepekaan mesin dengan test piece (Fe & SUS) sebelum produksi dan secara berkala.',
  },
  'food-16': {
    meaningId: 'Ruang pembeku (-18℃ ke bawah) & Ruang pendingin (0–10℃)',
    exampleId: 'Makanan beku disimpan di freezer -18°C ke bawah untuk mencegah fluktuasi suhu.',
    examTipId: 'Zona suhu bahaya pertumbuhan bakteri tercepat adalah 10℃ hingga 60℃ (危険温度帯).',
  },
  'food-17': {
    meaningId: 'Masuk pertama keluar pertama (prinsip FIFO)',
    exampleId: 'Gunakan bahan baku dengan prinsip masuk pertama keluar pertama agar tidak kedaluwarsa.',
    examTipId: 'Barang baru ditaruh di belakang/bawah, barang lama di depan/atas.',
  },
  'food-18': {
    meaningId: 'Pencairan makanan beku (Thawing)',
    exampleId: 'Jangan mencairkan daging beku di suhu ruang; cairkan dengan aman di kulkas atau air mengalir.',
    examTipId: 'Dilarang mencairkan di suhu ruang (常温解凍) karena bakteri cepat berkembang di permukaan.',
  },
  'food-19': {
    meaningId: 'Inspeksi produk jadi (cek penampilan, cetakan tanggal kedaluwarsa, berat)',
    exampleId: 'Periksa sebelum pengiriman apakah cetakan tanggal kedaluwarsa meleset atau buram.',
    examTipId: 'Salah cetak tanggal (印字ミス) adalah penyebab utama penarikan produk massal.',
  },
  'food-20': {
    meaningId: 'Rasio hasil / Yield (perbandingan produk jadi terhadap bahan mentah)',
    exampleId: 'Kupas kulit sayuran dengan rapi untuk meningkatkan rasio hasil produksi.',
    examTipId: 'Semakin tinggi 歩留まり, semakin sedikit bahan baku yang terbuang percuma.',
  },
  'food-21': {
    meaningId: 'Mesin pengiris daging/sayur (Slicer — sangat tajam, rawan melukai jari)',
    exampleId: 'Saat mencuci pisau slicer, wajib matikan daya utama dan kenakan sarung tangan anti-potong.',
    examTipId: 'Kecelakaan terpotong oleh スライサー dan mixer selalu muncul di ujian keselamatan pabrik makanan.',
  },
  'food-22': {
    meaningId: 'Konveyor sabuk lini produksi (Belt conveyor)',
    exampleId: 'Dilarang memasukkan tangan ke bagian bawah konveyor yang sedang berjalan.',
    examTipId: 'Waspadai bahaya terlilit/terjepit (巻き込まれ・挟まれ) di bagian roller ujung konveyor.',
  },
  'food-23': {
    meaningId: 'Luka bakar panas (akibat ketel uap, minyak goreng, air mendidih)',
    exampleId: 'Saat membuka tutup ketel uap, buka miring dari sisi jauh agar uap tidak mengenai wajah.',
    examTipId: 'Pertolongan pertama luka bakar ringan: aliri air dingin mengalir 15–20 menit dan lapor atasan.',
  },
  'food-24': {
    meaningId: 'Sepatu bot karet antiselip (digunakan di pabrik makanan basah)',
    exampleId: 'Di pabrik yang banyak menggunakan air, pakai sepatu bot higienis antiselip untuk mencegah jatuh.',
    examTipId: 'Lantai pabrik pangan sering licin oleh air dan minyak → jaga lantai bersih dan dilarang berlari.',
  },
  'food-25': {
    meaningId: 'Perangkat pengaman mesin (sensor pintu, tombol darurat pada mixer/mesin kemas)',
    exampleId: 'Dilarang keras menonaktifkan perangkat pengaman demi mengejar kecepatan kerja.',
    examTipId: 'Selalu uji fungsi 安全装置 sebelum memulai produksi setiap shift.',
  },
  'food-26': {
    meaningId: 'Deterjen / cairan pembersih (basa/asam untuk sanitasi mesin dan lantai)',
    exampleId: 'Jangan pernah mencampur pembersih berbahan klorin dan asam karena menghasilkan gas beracun.',
    examTipId: 'Peringatan wajib Jepang: 「まぜるな危険」 (Berbahaya jika dicampur — timbul gas klorin mematikan).',
  },
  'food-27': {
    meaningId: 'Pencegahan sakit pinggang (saat mengangkat kardus bahan berat)',
    exampleId: 'Saat mengangkat kotak berat, tekuk lutut dan turunkan pinggul terlebih dahulu sebelum mengangkat.',
    examTipId: 'Jangan membungkuk dengan kaki lurus; dekatkan beban ke badan dan gunakan troli (台車).',
  },
  'food-28': {
    meaningId: 'Heatstroke / Sengatan panas (di area oven, penggorengan bersuhu tinggi)',
    exampleId: 'Di ruang pemanasan, rutin konsumsi air dan garam/elektrolit untuk mencegah heatstroke.',
    examTipId: 'Minum air dan garam secara berkala meski belum merasa haus.',
  },
  'food-29': {
    meaningId: 'Pencegahan rambut jatuh (memakai jaring rambut dan topi tertutup rapat)',
    exampleId: 'Periksa di depan cermin agar tidak ada sehelai rambut pun keluar dari jaring dan topi.',
    examTipId: 'Rambut adalah benda asing nomor 1 yang paling sering dikeluhkan konsumen.',
  },
  'food-30': {
    meaningId: 'Laporan kejadian hampir celaka di pabrik makanan',
    exampleId: 'Melaporkan kepada ketua regu kejadian hampir terpeleset di lantai basah.',
    examTipId: 'Berbagi ヒヤリハット mencegah kecelakaan berat sesuai Hukum Heinrich.',
  },

  // ======================== RESTAURANT (30: rest-01..30) ========================
  'rest-01': {
    meaningId: 'Selamat datang (sapaan standar saat tamu masuk restoran)',
    exampleId: 'Saat tamu datang, sambut dengan senyuman dan ucapan "Irasshaimase".',
    examTipId: 'Perhatikan kontak mata, senyum, dan suara jelas; jangan membungkuk terlalu dalam hingga kehilangan kontak mata.',
  },
  'rest-02': {
    meaningId: 'Pesanan makanan / Order',
    exampleId: 'Ulangi kembali pesanan tamu untuk memastikan tidak ada kesalahan.',
    examTipId: 'Selalu lakukan pengulangan (復唱) nama menu dan jumlah pesanan.',
  },
  'rest-03': {
    meaningId: 'Pembayaran / Kasir',
    exampleId: 'Saat transaksi di kasir, sebutkan dengan jelas jumlah uang yang diterima dan kembaliannya.',
    examTipId: 'Serahkan uang dan struk di atas nampan kasir (カルトン) dengan dua tangan.',
  },
  'rest-04': {
    meaningId: 'Mengantar / Mengarahkan tamu ke meja',
    exampleId: 'Arahkan tamu dengan telapak tangan terbuka menghadap ke atas sambil berkata "Silakan duduk di sebelah sini".',
    examTipId: 'Jangan menunjuk dengan satu jari; gunakan seluruh telapak tangan yang rapat.',
  },
  'rest-05': {
    meaningId: 'Reservasi / Pemesanan meja',
    exampleId: 'Periksa nama tamu, jumlah orang, dan jam reservasi pada buku reservasi.',
    examTipId: 'Saat menerima telepon reservasi, catat: tanggal/jam, jumlah orang, nama, nomor telepon, dan alergi.',
  },
  'rest-06': {
    meaningId: 'Keluhan / Komplain pelanggan',
    exampleId: 'Saat menerima keluhan, jangan membela diri; minta maaf terlebih dahulu lalu lapor manajer toko.',
    examTipId: 'Urutan standar: ① Dengarkan & minta maaf → ② Konfirmasi fakta → ③ Lapor atasan (店長).',
  },
  'rest-07': {
    meaningId: 'Menyajikan hidangan ke meja tamu',
    exampleId: 'Saat menyajikan masakan panas, ingatkan tamu "Hati-hati, hidangan ini panas".',
    examTipId: 'Jangan menyentuh bibir gelas atau bagian dalam piring; pegang bagian luar atau bawah.',
  },
  'rest-08': {
    meaningId: 'Membersihkan / Mengangkat piring kosong dari meja (Bussing)',
    exampleId: 'Saat mengangkat piring yang sudah selesai dimakan, tanyakan "Bolehkah saya angkat piring ini?".',
    examTipId: 'Selalu minta izin terlebih dahulu sebelum mengangkat piring saat tamu masih duduk.',
  },
  'rest-09': {
    meaningId: 'Handuk basah lap tangan untuk tamu (Oshibori)',
    exampleId: 'Sajikan air dingin dan handuk basah segera setelah tamu duduk.',
    examTipId: 'Letakkan di sebelah kanan tamu dengan rapi menggunakan nampan kecil.',
  },
  'rest-10': {
    meaningId: 'Penampilan diri yang rapi dan bersih (Grooming)',
    exampleId: 'Di industri layanan, penampilan yang bersih membangun kepercayaan pelanggan.',
    examTipId: 'Dilarang memakai cat kuku atau parfum menyengat karena mengganggu aroma makanan.',
  },
  'rest-11': {
    meaningId: 'Persiapan bahan dapur sebelum buka (memotong sayur, membuat kaldu)',
    exampleId: 'Selesaikan persiapan seperti memotong sayur dan membuat kaldu sebelum jam buka.',
    examTipId: 'Bahan hasil 仕込み wajib diberi label tanggal dan batas pemakaian.',
  },
  'rest-12': {
    meaningId: 'Penataan hidangan di atas piring (Plating)',
    exampleId: 'Tata hidangan sesuai manual agar keindahan penyajian selalu seragam.',
    examTipId: 'Gunakan penjepit atau sarung tangan sekali pakai untuk makanan siap santap.',
  },
  'rest-13': {
    meaningId: 'Memasak dengan pemanasan (goreng, tumis, rebus, panggang matang)',
    exampleId: 'Daging ayam harus dimasak matang sempurna untuk mencegah bakteri Campylobacter.',
    examTipId: 'Ayam mentah rawan Campylobacter; daging sapi rawan O157 → masak suhu pusat ≥75℃ selama ≥1 menit.',
  },
  'rest-14': {
    meaningId: 'Talenan (dipisahkan warna untuk daging mentah, ikan mentah, sayuran)',
    exampleId: 'Pisahkan warna talenan untuk daging dan sayuran agar tidak terjadi kontaminasi silang.',
    examTipId: 'Sering keluar di ujian: memakai talenan/pisau yang sama untuk daging mentah & salad menyebabkan 交差汚染.',
  },
  'rest-15': {
    meaningId: 'Pisau dapur',
    exampleId: 'Saat berjalan membawa pisau, arahkan ujung pisau ke bawah dan beri suara peringatan ke sekitar.',
    examTipId: 'Jangan merendam pisau di bak cuci penuh busa sabun karena orang lain bisa terluka saat meraba.',
  },
  'rest-16': {
    meaningId: 'Penggorengan celup / Deep fryer (suhu 170–180℃)',
    exampleId: 'Memasukkan bahan berair banyak ke deep fryer membuat minyak meletup berbahaya.',
    examTipId: 'Tiriskan air bahan sebelum digoreng dan ganti minyak jika sudah teroksidasi/gelap.',
  },
  'rest-17': {
    meaningId: 'Manajemen stok bahan makanan',
    exampleId: 'Setiap malam setelah tutup, lakukan cek stok dan pesan bahan secukupnya.',
    examTipId: 'Stock opname berkala disebut 棚卸し (たなおろし).',
  },
  'rest-18': {
    meaningId: 'Perangkap lemak saluran air dapur (Grease trap)',
    exampleId: 'Bersihkan grease trap secara rutin untuk mencegah bau tak sedap dan serangga.',
    examTipId: 'Bersihkan keranjang sampah setiap hari dan angkat lapisan lemak setiap minggu.',
  },
  'rest-19': {
    meaningId: 'Kipas ventilasi / Exhaust penghisap asap dapur',
    exampleId: 'Selalu nyalakan kipas ventilasi saat memakai kompor gas untuk mencegah keracunan gas CO.',
    examTipId: 'Pembakaran gas kurang oksigen menghasilkan gas CO beracun yang tidak berwarna dan tidak berbau.',
  },
  'rest-20': {
    meaningId: 'Limbah / pemborosan makanan (Food loss)',
    exampleId: 'Menghitung jumlah persiapan yang tepat membantu menekan pemborosan makanan.',
    examTipId: 'Terapkan FIFO dan kontrol porsi untuk mengurangi 食品ロス.',
  },
  'rest-21': {
    meaningId: 'Alergi makanan (dapat memicu syok anafilaksis yang mengancam nyawa)',
    exampleId: 'Untuk tamu dengan alergi makanan, selalu periksa daftar bahan sebelum memberikan penjelasan.',
    examTipId: 'Jika ragu, JANGAN menebak — wajib tanyakan kepada koki/lihat daftar bahan resmi.',
  },
  'rest-22': {
    meaningId: 'Bahan penyebab alergi wajib dicantumkan (8 jenis: telur, susu, gandum, soba, kacang tanah, udang, kepiting, kenari)',
    exampleId: 'Telur, susu, gandum, udang, kepiting, soba, kacang tanah, dan kenari adalah 8 alergen wajib.',
    examTipId: 'Ingat: kenari (くるみ) telah ditambahkan menjadi 8 item wajib (特定原材料8品目)!',
  },
  'rest-23': {
    meaningId: 'Disinfeksi / Sterilisasi (alkohol 70%, air mendidih, atau klorin encer)',
    exampleId: 'Meja tamu dan buku menu disterilkan dengan alkohol setelah digunakan.',
    examTipId: 'Alkohol bekerja maksimal hanya jika tangan/permukaan sudah dicuci bersih dan dikeringkan.',
  },
  'rest-24': {
    meaningId: 'Pemeriksaan feses berkala (mendeteksi pembawa bakteri tanpa gejala)',
    exampleId: 'Staf dapur restoran wajib menjalani pemeriksaan feses secara berkala.',
    examTipId: 'Bertujuan mendeteksi dini pembawa Salmonella, O157, atau disentri.',
  },
  'rest-25': {
    meaningId: 'Norovirus (penyebab utama keracunan makanan musim dingin yang sangat menular)',
    exampleId: 'Norovirus dapat menular meski dalam jumlah sangat sedikit sehingga cuci tangan ketat sangat penting.',
    examTipId: '2 poin ujian: ① Panaskan 85–90℃ min 90 detik; ② Disinfeksi pakai 次亜塩素酸ナトリウム.',
  },
  'rest-26': {
    meaningId: 'Bakteri Staphylococcus aureus (banyak terdapat pada luka bernanah di tangan)',
    exampleId: 'Jika ada luka di tangan, tempel plester lalu wajib kenakan sarung tangan sekali pakai.',
    examTipId: 'Racun bakteri ini TAHAN PANAS (tidak hilang meski direbus) → cegah agar tidak menempel ke makanan.',
  },
  'rest-27': {
    meaningId: 'Pembasmian & pencegahan hama (kecoa, lalat, tikus)',
    exampleId: 'Tutup rapat tempat sampah dan jaga kebersihan untuk mencegah munculnya hama.',
    examTipId: 'Disebut juga 防虫・防鼠 (pencegahan serangga dan tikus).',
  },
  'rest-28': {
    meaningId: 'Pengelolaan suhu kulkas, freezer, dan penghangat makanan',
    exampleId: 'Periksa suhu kulkas dan freezer 2 kali sehari lalu catat pada tabel kontrol suhu.',
    examTipId: 'Kulkas ≤ 10℃ (daging/ikan ≤ 4℃), freezer ≤ -15℃ (-18℃ ideal), penghangat ≥ 65℃.',
  },
  'rest-29': {
    meaningId: 'Makanan Halal & Vegetarian',
    exampleId: 'Perhatikan keragaman budaya makan dan jawab akurat ada tidaknya daging babi atau alkohol masak.',
    examTipId: 'Masakan Jepang sering memakai mirin/sake masak dan kaldu ikan/daging — selalu cek resep.',
  },
  'rest-30': {
    meaningId: 'Pencegahan mengemudi sambil mabuk & Larangan alkohol bagi usia di bawah 20 tahun',
    exampleId: 'Hukum Jepang melarang menyajikan minuman beralkohol kepada pengemudi dan orang di bawah 20 tahun.',
    examTipId: 'Batas usia legal minum alkohol di Jepang adalah 20 tahun ke atas (20歳以上).',
  },

  // ======================== NURSING (30: nurs-01..30) ========================
  'nurs-01': {
    meaningId: 'Bantuan makan untuk lansia',
    exampleId: 'Saat membantu makan, duduk sejajar dengan pandangan lansia dan suapkan perlahan.',
    examTipId: 'Duduk sejajar agar lansia tidak mendongak (mendongak sangat mudah menyebabkan tersedak 誤嚥).',
  },
  'nurs-02': {
    meaningId: 'Bantuan mandi',
    exampleId: 'Sebelum membantu mandi, selalu ukur tekanan darah, suhu tubuh, dan cek kehangatan air.',
    examTipId: 'Hangatkan ruang ganti pakaian untuk mencegah heat shock akibat perubahan suhu mendadak.',
  },
  'nurs-03': {
    meaningId: 'Bantuan buang air / eliminasi (menjaga privasi dan martabat)',
    exampleId: 'Saat membantu buang air, tutup tirai untuk melindungi privasi dan harga diri pengguna.',
    examTipId: 'Kata kunci inti Kaigo: perlindungan privasi (プライバシー保護) dan dukungan kemandirian (自立支援).',
  },
  'nurs-04': {
    meaningId: 'Perpindahan / Transfer (dari tempat tidur ke kursi roda atau sebaliknya)',
    exampleId: 'Saat memindahkan dari tempat tidur ke kursi roda, selalu kunci rem kursi roda terlebih dahulu.',
    examTipId: 'Letakkan kursi roda di SISI SEHAT (健側) pengguna yang mengalami lumpuh sebelah!',
  },
  'nurs-05': {
    meaningId: 'Kursi roda',
    exampleId: 'Di turunan curam, tarik kursi roda mundur ke belakang agar pengguna tidak terjatuh ke depan.',
    examTipId: 'Sangat sering keluar di ujian Kaigo: Tanjakan dorong MAJU (前向き), turunan curam tarik MUNDUR (後ろ向き)!',
  },
  'nurs-06': {
    meaningId: 'Penggantian popok dewasa',
    exampleId: 'Saat membersihkan area intim, seka dari depan ke belakang untuk mencegah infeksi saluran kemih.',
    examTipId: 'Ingat arah seka: 前から後ろへ (dari depan ke belakang) dengan sarung tangan sekali pakai.',
  },
  'nurs-07': {
    meaningId: 'Bantuan memakai & melepas pakaian (prinsip 脱健着患)',
    exampleId: 'Untuk penderita lumpuh sebelah, prinsip dasarnya adalah melepas dari sisi sehat dan memakai dari sisi sakit.',
    examTipId: 'Hafalkan 4 kanji emas: 脱健着患 (Lepas sisi sehat dulu, Pakai sisi lemah/sakit dulu)!',
  },
  'nurs-08': {
    meaningId: 'Perubahan posisi tidur (tiap ±2 jam untuk mencegah luka tekan)',
    exampleId: 'Lakukan perubahan posisi setiap 2 jam bagi lansia tirah baring untuk mencegah dekubitus.',
    examTipId: 'Jangan menyeret kulit di atas seprai agar tidak terjadi gesekan yang melukai kulit.',
  },
  'nurs-09': {
    meaningId: 'Perawatan kebersihan mulut dan gigi palsu (Oral care)',
    exampleId: 'Perawatan mulut setelah makan sangat efektif mencegah pneumonia aspirasi.',
    examTipId: 'Gigi palsu (義歯) dicuci air dingin/hangat kuku (bukan air mendidih) dan direndam air saat disimpan.',
  },
  'nurs-10': {
    meaningId: 'Mekanika tubuh (postur mengangkat yang ergonomis untuk melindungi punggung perawat)',
    exampleId: 'Manfaatkan mekanika tubuh dengan melebarkan pijakan kaki dan merendahkan titik berat.',
    examTipId: 'Prinsip: ① Lebarkan kaki, ② Rendahkan pinggul, ③ Dekatkan tubuh pengguna, ④ Jangan memelintir pinggang.',
  },
  'nurs-11': {
    meaningId: 'Tekanan darah',
    exampleId: 'Ukur tekanan darah, suhu tubuh, dan denyut nadi setiap pagi saat cek tanda vital.',
    examTipId: '4 tanda vital utama: 体温 (suhu), 脈拍 (nadi), 呼吸 (napas), 血圧 (tekanan darah).',
  },
  'nurs-12': {
    meaningId: 'Suhu tubuh',
    exampleId: 'Karena suhu normal lansia cenderung lebih rendah, bandingkan dengan suhu normal hariannya.',
    examTipId: 'Lap keringat di ketiak sebelum menjepit termometer agar hasil akurat.',
  },
  'nurs-13': {
    meaningId: 'Denyut nadi (normal dewasa sekitar 60–80 kali/menit)',
    exampleId: 'Tempelkan jari pada arteri pergelangan tangan untuk menghitung frekuensi dan irama nadi selama 1 menit.',
    examTipId: 'Gunakan 3 jari (telunjuk, tengah, manis) — JANGAN ibu jari karena ibu jari memiliki denyut sendiri.',
  },
  'nurs-14': {
    meaningId: 'Tersedak / Aspirasi makanan ke saluran napas (risiko pneumonia aspirasi)',
    exampleId: 'Untuk lansia yang mudah tersedak, tambahkan pengental (toromi) pada air minum.',
    examTipId: 'Posisi makan aman: dagu sedikit menunduk (顎を引く), jangan mendongak.',
  },
  'nurs-15': {
    meaningId: 'Luka tekan / Dekubitus (luka akibat tekanan lama pada area tulang menonjol)',
    exampleId: 'Area tulang ekor dan tumit yang menonjol sangat mudah terkena luka tekan.',
    examTipId: 'Titik rawan saat terlentang: tulang ekor/sakrum (仙骨部), tumit (踵), tulang belikat.',
  },
  'nurs-16': {
    meaningId: 'Demensia (penurunan daya ingat dan orientasi pada lansia)',
    exampleId: 'Jangan membantah perkataan penderita demensia; terima dan dengarkan dengan empati.',
    examTipId: 'Aturan emas demensia: Jangan menyangkal (否定しない), jangan memarahi, jaga rutinitas.',
  },
  'nurs-17': {
    meaningId: 'Gejala dehidrasi (lansia kurang peka terhadap rasa haus)',
    exampleId: 'Karena lansia sulit merasakan haus, jadwalkan waktu minum secara teratur.',
    examTipId: 'Dehidrasi juga bisa terjadi di musim dingin karena udara kering.',
  },
  'nurs-18': {
    meaningId: 'Hemiplegia / Lumpuh sebelah (umumnya akibat stroke)',
    exampleId: 'Untuk pengguna lumpuh sisi kanan, bantu dengan memanfaatkan sisi kiri yang sehat.',
    examTipId: 'Bedakan 健側 (sisi sehat) dan 患側 (sisi sakit/lumpuh).',
  },
  'nurs-19': {
    meaningId: 'Pencegahan penyakit menular (influenza, Norovirus, dll.)',
    exampleId: 'Terapkan cuci tangan setiap selesai satu tindakan untuk mencegah penularan di fasilitas.',
    examTipId: 'Kewaspadaan standar: anggap semua cairan tubuh dan darah berpotensi menular.',
  },
  'nurs-20': {
    meaningId: 'Konfirmasi minum obat (benar orang, obat, dosis, dan waktu)',
    exampleId: 'Periksa nama dan waktu pada kantong obat agar tidak terjadi salah minum obat.',
    examTipId: 'Perawat Kaigo membantu minum obat sesuai resep, bukan melakukan tindakan medis suntik.',
  },
  'nurs-21': {
    meaningId: 'Menyapa & memberi tahu sebelum bertindak agar lansia merasa tenang',
    exampleId: 'Jangan menyentuh tubuh secara tiba-tiba; sapa lembut "Sekarang saya bantu duduk ya".',
    examTipId: '声かけ wajib dilakukan sebelum mendorong kursi roda, membalik tubuh, atau tindakan apa pun.',
  },
  'nurs-22': {
    meaningId: 'Pencegahan jatuh (penyebab utama patah tulang panggul pada lansia)',
    exampleId: 'Singkirkan kabel dan gundukan lantai serta gunakan sepatu antiselip untuk mencegah jatuh.',
    examTipId: 'Jika lansia jatuh: JANGAN langsung ditarik berdiri — cek kesadaran & nyeri dulu, lalu panggil perawat medis.',
  },
  'nurs-23': {
    meaningId: 'Tombol panggil perawat (Nurse call — letakkan dalam jangkauan tangan)',
    exampleId: 'Sebelum tidur, pastikan tombol panggil berada di posisi yang mudah dijangkau pengguna.',
    examTipId: 'Untuk lansia lumpuh sebelah, letakkan tombol di sisi tangan yang SEHAT (健側).',
  },
  'nurs-24': {
    meaningId: 'Catatan perawatan (mencatat fakta objektif sesuai 5W1H)',
    exampleId: 'Tulis fakta objektif hasil pengamatan di catatan perawatan, bukan sekadar dugaan pribadi.',
    examTipId: 'Contoh benar: "Makan habis 1/2 porsi" (fakta), bukan "Sepertinya tidak enak" (dugaan).',
  },
  'nurs-25': {
    meaningId: 'Mendengarkan aktif dengan penuh perhatian dan empati',
    exampleId: 'Dengarkan cerita lansia tanpa memotong sambil mengangguk dengan sopan.',
    examTipId: 'Komunikasi non-verbal (kontak mata, senyum, anggukan) sama pentingnya dengan ucapan.',
  },
  'nurs-26': {
    meaningId: 'Dukungan kemandirian (membiarkan lansia melakukan apa yang masih mampu ia lakukan)',
    exampleId: 'Dukungan kemandirian berarti memanfaatkan kemampuan pengguna, bukan mengerjakan semuanya untuk mereka.',
    examTipId: 'Filosofi utama Kaigo Jepang: membantu berlebihan justru mempercepat penurunan fungsi tubuh lansia.',
  },
  'nurs-27': {
    meaningId: 'Kewajiban menjaga kerahasiaan informasi pribadi pengguna',
    exampleId: 'Mengunggah data pribadi atau foto pengguna ke media sosial melanggar kewajiban kerahasiaan.',
    examTipId: '守秘義務 tetap berlaku bahkan setelah Anda berhenti bekerja dari panti tersebut!',
  },
  'nurs-28': {
    meaningId: 'Larangan pengekangan fisik (mengikat, mengurung lansia)',
    exampleId: 'Mengikat pengguna ke kursi roda dengan sabuk pada prinsipnya dilarang keras.',
    examTipId: 'Termasuk menaikkan keempat pagar tempat tidur agar lansia tidak bisa turun sendiri.',
  },
  'nurs-29': {
    meaningId: 'Serah terima shift (menyampaikan kondisi pengguna antar shift)',
    exampleId: 'Sampaikan perubahan kondisi kesehatan hari ini secara ringkas saat serah terima ke staf shift malam.',
    examTipId: 'Bagian penting dari kerja tim (チームケア) antara dokter, perawat medis, dan staf Kaigo.',
  },
  'nurs-30': {
    meaningId: 'Bantuan berjalan dengan tongkat (pendamping berdiri agak di belakang sisi lemah)',
    exampleId: 'Saat mendampingi jalan bertongkat, berdiri agak di belakang sisi lemah pengguna untuk berjaga-jaga.',
    examTipId: 'Urutan jalan 3 titik: ① Tongkat → ② Kaki sakit (患側) → ③ Kaki sehat (健側). Naik tangga: kaki sehat dulu!',
  },

  // ======================== CONSTRUCTION (30: cons-01..30) ========================
  'cons-01': {
    meaningId: 'Perancah / Scaffolding untuk kerja di ketinggian',
    exampleId: 'Sebelum bekerja di ketinggian, periksa apakah papan perancah longgar atau bercelah.',
    examTipId: 'Pemasangan/pembongkaran perancah ≥5m wajib dipimpin oleh pengawas bersertifikat.',
  },
  'cons-02': {
    meaningId: 'Besi tulangan beton (diikat kawat bendrat 結束線)',
    exampleId: 'Susun besi tulangan sesuai jarak pada gambar kerja dan ikat kuat dengan kawat ikat.',
    examTipId: 'Perhatikan ketebalan selimut beton (かぶり厚さ) agar besi tidak berkarat.',
  },
  'cons-03': {
    meaningId: 'Bekisting / Cetakan beton',
    exampleId: 'Sebelum mengecor beton, kunci bekisting dengan separator agar tidak menggelembung.',
    examTipId: 'Pembongkaran bekisting (型枠解体) hanya boleh dilakukan setelah beton mencapai kekuatan standar.',
  },
  'cons-04': {
    meaningId: 'Pengecoran beton (dipadatkan dengan vibrator agar tidak keropos)',
    exampleId: 'Saat pengecoran beton, padatkan dengan vibrator untuk mencegah beton keropos (janka).',
    examTipId: 'Beton keropos/sarang lebah disebut ジャンカ; beton segar siap cor disebut 生コン.',
  },
  'cons-05': {
    meaningId: 'Pengukuran topografi / Survei elevasi dan koordinat proyek',
    exampleId: 'Sebelum mulai konstruksi, ukur ketinggian dan posisi lahan memakai waterpass dan teodolit.',
    examTipId: 'Menandai garis sumbu di lantai beton disebut 墨出し (sumidashi).',
  },
  'cons-06': {
    meaningId: 'Pekerjaan pondasi bangunan',
    exampleId: 'Kerjakan pondasi dengan teliti karena menyalurkan seluruh beban bangunan ke tanah.',
    examTipId: 'Penggalian disebut 掘削 (くっさく); penahan dinding galian agar tidak longsor disebut 土留め.',
  },
  'cons-07': {
    meaningId: 'Penandaan garis tinta / Sipatan (menentukan letak dinding & kolom di lantai)',
    exampleId: 'Gunakan kotak tinta (sumitsubo) untuk menandai garis acuan utama secara akurat di lantai.',
    examTipId: 'Kesalahan pada 墨出し akan menggeser seluruh dinding dan kolom di atasnya.',
  },
  'cons-08': {
    meaningId: 'Perawatan beton (curing) & Pelindungan permukaan bangunan dari goresan',
    exampleId: 'Lindungi lantai dan dinding dengan papan pelindung agar tidak tergores saat mengangkut material.',
    examTipId: '養生 punya 2 arti besar: ① perawatan kelembapan beton baru, ② pelapisan pelindung permukaan.',
  },
  'cons-09': {
    meaningId: 'Pekerjaan pemipaan (air bersih, pembuangan, AC, gas)',
    exampleId: 'Pada pemasangan pipa pembuangan, buat kemiringan yang tepat agar air mengalir lancar.',
    examTipId: 'Kemiringan pipa disebut 勾配 (こうばい); setelah terpasang wajib uji tekanan air (水圧試験).',
  },
  'cons-10': {
    meaningId: 'Pekerjaan plesteran dinding / Aci menggunakan sendok semen (鏝)',
    exampleId: 'Oleskan mortar merata ke dinding lalu ratakan dengan sendok semen.',
    examTipId: 'Adukan semen pasir disebut モルタル; alat sendok plester disebut 鏝 (こて).',
  },
  'cons-11': {
    meaningId: 'Impact driver / Bor obeng listrik bertenaga tumbukan',
    exampleId: 'Pasang mata bit hingga masuk penuh dan terkunci sebelum memakai impact driver.',
    examTipId: 'Di ketinggian wajib pasang tali pengaman alat (落下防止コード) agar mesin tidak jatuh!',
  },
  'cons-12': {
    meaningId: 'Waterpass / Pengukur kedataran dan ketegakan',
    exampleId: 'Periksa gelembung udara pada waterpass untuk memastikan tiang berdiri tegak lurus.',
    examTipId: 'Gelembung tepat di tengah dua garis menandakan bidang sudah datar (水平) atau tegak (垂直).',
  },
  'cons-13': {
    meaningId: 'Crane / Derek pengangkat material berat',
    exampleId: 'Saat mengangkat material dengan crane, ikuti aba-aba juru sinyal dan jangan berdiri di bawah beban.',
    examTipId: 'Jika kecepatan angin rata-rata 10 menit ≥ 10 m/s, hentikan pekerjaan pengangkatan crane.',
  },
  'cons-14': {
    meaningId: 'Ekskavator hidrolik / Bego (di proyek Jepang biasa disebut Yunbo)',
    exampleId: 'Area jangkauan putar ekskavator dilarang dimasuki untuk mencegah kecelakaan tertabrak.',
    examTipId: 'Radius putar ekskavator memiliki banyak titik buta — selalu lakukan kontak mata dengan operator.',
  },
  'cons-15': {
    meaningId: 'Tangga lipat huruf A (Stepladder)',
    exampleId: 'Dilarang berdiri di papan paling atas atau mengangkangi tangga lipat saat bekerja.',
    examTipId: 'Selalu buka penuh pengunci penahan bukaan (開き止め金具) sebelum menaiki tangga.',
  },
  'cons-16': {
    meaningId: 'Gergaji bundar portabel / Circular saw (rawan mental balik kickback)',
    exampleId: 'Mengganjal penutup pengaman gergaji bundar agar tetap terbuka sangat berbahaya.',
    examTipId: 'Waspadai fenomena キックバック (gergaji mental balik ke arah tubuh) saat mata pisau terjepit kayu.',
  },
  'cons-17': {
    meaningId: 'Mesin gerinda tangan / Angle grinder (potong besi, ratakan las)',
    exampleId: 'Saat memakai gerinda tangan, kenakan kacamata pelindung dan masker antidebu.',
    examTipId: 'Perhatikan arah percikan api (火花) agar tidak mengenai bahan mudah terbakar atau rekan kerja.',
  },
  'cons-18': {
    meaningId: 'Meteran gulung baja (Tape measure)',
    exampleId: 'Ukur panjang dan jarak besi tulangan secara akurat dengan meteran gulung.',
    examTipId: 'Ujung pengait meteran memang dibuat sedikit longgar setebal pelat kait agar ukur dalam & luar sama akurat.',
  },
  'cons-19': {
    meaningId: 'Mesin las listrik (wajib kedok las pelindung sinar UV)',
    exampleId: 'Pada las busur listrik, wajib memakai kedok las gelap dan sarung tangan kulit.',
    examTipId: 'Melihat sinar las langsung merusak kornea mata; selalu siapkan APAR di sekitar area pengelasan.',
  },
  'cons-20': {
    meaningId: 'Pengait pemutar kawat besi tulangan (Rebar tying hook / Hacker)',
    exampleId: 'Pekerja besi menggunakan hacker untuk mengikat besi tulangan dengan cepat dan kuat.',
    examTipId: 'Tekuk ujung kawat ke arah dalam agar tidak melukai tangan atau menembus permukaan beton.',
  },
  'cons-21': {
    meaningId: 'Full Body Harness / Sabuk pengaman seluruh tubuh untuk ketinggian',
    exampleId: 'Saat bekerja di ketinggian, kenakan full harness penahan jatuh secara benar.',
    examTipId: 'Jepang mewajibkan Full Harness untuk kerja ketinggian ≥6.75m (proyek konstruksi umumnya mulai 2m/5m).',
  },
  'cons-22': {
    meaningId: 'Alat penahan jatuh dari ketinggian (istilah hukum resmi pengganti 安全帯)',
    exampleId: 'Kaitkan pengait sabuk pengaman pada tali utama di posisi lebih tinggi dari pinggang.',
    examTipId: 'Mengaitkan di atas pinggang memperpendek jarak jatuh dan mengurangi hentakan.',
  },
  'cons-23': {
    meaningId: 'Helm keselamatan proyek (wajib mengencangkan tali dagu あご紐)',
    exampleId: 'Di dalam proyek wajib mengencangkan tali dagu helm untuk melindungi kepala dari benda jatuh.',
    examTipId: 'Helm yang pernah terkena benturan keras wajib diganti baru meski tampak tidak retak.',
  },
  'cons-24': {
    meaningId: 'Dilarang masuk (area berbahaya di bawah crane, galian dalam, pembongkaran)',
    exampleId: 'Jangan pernah memasuki area dilarang masuk yang dibatasi kerucut dan palang pengaman.',
    examTipId: 'Dilarang menerobos barikade 立入禁止 meski sebagai jalan pintas.',
  },
  'cons-25': {
    meaningId: 'Apel pagi proyek (penjelasan jadwal, senam peregangan, dan KYT)',
    exampleId: 'Pada apel pagi, semua pekerja mengecek rencana kerja, titik bahaya, dan kondisi kesehatan.',
    examTipId: 'Setelah apel dilanjutkan senam radio dan KYT per regu (TBM-KY).',
  },
  'cons-26': {
    meaningId: 'Lubang bukaan lantai/dinding (shaft lift, lubang tangga — rawan jatuh)',
    exampleId: 'Lubang bukaan di lantai wajib dipasangi pagar pengaman atau tutup kuat agar tidak ada yang jatuh.',
    examTipId: 'Kecelakaan jatuh dari ketinggian (墜落・転落) adalah penyebab kematian nomor 1 di konstruksi Jepang!',
  },
  'cons-27': {
    meaningId: 'Tali keselamatan utama / Lifeline (tempat mengaitkan hook harness)',
    exampleId: 'Saat berpindah di ketinggian, pindahkan pengait secara bergantian tanpa melepas keduanya sekaligus.',
    examTipId: 'Aturan dua pengait (二丁掛け): minimal 1 kait harus selalu terpasang kuat pada 親綱.',
  },
  'cons-28': {
    meaningId: 'Larangan kerja bertumpuk atas–bawah pada satu garis vertikal',
    exampleId: 'Kerja bertumpuk atas–bawah dilarang untuk mencegah alat dari lantai atas menimpa pekerja di bawah.',
    examTipId: 'Koordinasikan jadwal antar regu saat apel pagi agar lokasi kerja tidak tumpang tindih.',
  },
  'cons-29': {
    meaningId: 'Jaring pengaman (penahan orang jatuh atau penahan puing di luar perancah)',
    exampleId: 'Pasang jaring pengaman di sisi luar perancah untuk mencegah material dan alat jatuh ke jalan.',
    examTipId: 'Periksa jaring secara rutin dari robekan, bekas percikan las, atau tumpukan sampah berat.',
  },
  'cons-30': {
    meaningId: 'Induksi keselamatan bagi pekerja baru yang pertama kali masuk proyek',
    exampleId: 'Saat masuk lokasi proyek baru, wajib mengikuti induksi keselamatan sebelum mulai bekerja.',
    examTipId: 'Kenali jalur evakuasi, ruang P3K, area merokok, dan aturan khusus lokasi proyek.',
  },

  // ======================== AGRICULTURE (30: agri-01..30) ========================
  'agri-01': {
    meaningId: 'Menabur benih / Penyemaian biji (disebut juga 播種 — hashu)',
    exampleId: 'Tabur benih pada kedalaman dan jarak yang seragam agar tumbuh bersamaan.',
    examTipId: 'Hafalkan baik istilah umum 種まき maupun istilah teknis 播種 (はしゅ).',
  },
  'agri-02': {
    meaningId: 'Bibit tanaman / Semai (penanaman bibit ke lahan disebut 定植)',
    exampleId: 'Bibit sehat yang dibesarkan di rumah semai dipindahkan tanam ke ladang.',
    examTipId: 'Ingat pasangan: 育苗 (pembibitan) dan 定植 (penanaman bibit ke lahan tetap).',
  },
  'agri-03': {
    meaningId: 'Panen hasil pertanian',
    exampleId: 'Panen tomat dengan cepat di pagi hari yang sejuk agar buah tidak memar.',
    examTipId: 'Panen pagi menjaga kesegaran sayuran lebih lama karena suhu rendah dan kadar air tinggi.',
  },
  'agri-04': {
    meaningId: 'Sortasi / Pemilahan hasil panen (berdasarkan ukuran S/M/L dan mutu)',
    exampleId: 'Sayuran hasil panen disortir sesuai standar berdasarkan ada tidaknya cacat dan ukurannya.',
    examTipId: 'Jepang membedakan 階級 (ukuran: S, M, L) dan 等級 (mutu/tampilan: 秀, 優, 良).',
  },
  'agri-05': {
    meaningId: 'Rumah kaca plastik / Greenhouse (mengatur suhu & kelembapan tanaman)',
    exampleId: 'Di musim panas suhu dalam greenhouse sangat tinggi sehingga ventilasi dan minum air sangat penting.',
    examTipId: 'Budidaya greenhouse disebut 施設園芸; budidaya lahan terbuka disebut 露地栽培.',
  },
  'agri-06': {
    meaningId: 'Pengairan / Penyiraman tanaman (disebut juga 水やり)',
    exampleId: 'Periksa kekeringan tanah lalu lakukan penyiraman cukup pada pagi hari.',
    examTipId: 'Hindari menyiram siang terik karena air panas merusak akar dan tetesan air di daun memicu luka bakar daun.',
  },
  'agri-07': {
    meaningId: 'Bedengan tanah (gundukan tanam agar drainase air lancar)',
    exampleId: 'Olah tanah dan buat bedengan lurus agar pembuangan air lancar.',
    examTipId: 'Menutup bedengan dengan plastik mulsa hitam untuk menahan gulma & kelembapan disebut マルチング.',
  },
  'agri-08': {
    meaningId: 'Penjarangan bibit (mencabut bibit lemah agar tanaman sehat tumbuh optimal)',
    exampleId: 'Jika tunas lobak tumbuh terlalu rapat, lakukan penjarangan dengan menyisakan tanaman yang kuat.',
    examTipId: 'Penjarangan buah muda agar buah tersisa besar dan manis disebut 摘果 (てきか).',
  },
  'agri-09': {
    meaningId: 'Tanah pertanian / Media tanam (perlu pengaturan pH dan kegemburan)',
    exampleId: 'Tanah yang terlalu asam dicampur kapur pertanian (石灰) untuk menyesuaikan pH.',
    examTipId: 'Curah hujan tinggi di Jepang membuat tanah cenderung asam → netralkan dengan kapur (石灰).',
  },
  'agri-10': {
    meaningId: 'Penyambungan tanaman / Grafting (meningkatkan ketahanan penyakit tanah)',
    exampleId: 'Buat bibit tomat sambungan memakai batang bawah yang tahan penyakit tanah.',
    examTipId: 'Batang bawah disebut 台木 (だいぎ), batang atas disebut 穂木 (ほぎ).',
  },
  'agri-11': {
    meaningId: 'Pupuk (3 unsur utama N – P – K: Nitrogen, Fosfor, Kalium)',
    exampleId: 'Tiga unsur utama pupuk adalah Nitrogen (N), Fosfor (P), dan Kalium (K).',
    examTipId: 'SERING KELUAR UJIAN: N (daun — 葉肥), P (bunga/buah — 実肥), K (akar/umbi — 根肥).',
  },
  'agri-12': {
    meaningId: 'Pestisida / Obat perlindungan tanaman (insektisida, fungisida, herbisida)',
    exampleId: 'Saat menyemprot pestisida, patuhi ketat takaran pengenceran, batas frekuensi, dan masa jeda sebelum panen.',
    examTipId: 'Pakai kacamata, masker, sarung tangan karet, dan semprot SEARAH ANGIN (berdiri di arah datangnya angin 風上).',
  },
  'agri-13': {
    meaningId: 'Gulma / Rumput liar (merebut nutrisi dan menjadi sarang hama)',
    exampleId: 'Bersihkan gulma sejak dini karena menjadi sumber munculnya hama dan penyakit.',
    examTipId: 'Penyiangan disebut 除草. Saat memakai mesin potong rumput (刈払機), jaga jarak ≥15m dari orang lain.',
  },
  'agri-14': {
    meaningId: 'Pemangkasan cabang (agar sirkulasi udara dan sinar matahari merata)',
    exampleId: 'Pangkas pohon buah pada masa dorman musim dingin agar sirkulasi udara dan cahaya baik.',
    examTipId: 'Membuang tunas ketiak pada tomat/melon disebut 芽かき (mekaki).',
  },
  'agri-15': {
    meaningId: 'Hama serangga perusak tanaman (kutu daun, thrips, ulat)',
    exampleId: 'Amati hingga bagian bawah daun untuk mendeteksi hama sejak dini.',
    examTipId: 'Musuh alami pemakan hama disebut 天敵 (misalnya kepik pemakan kutu daun).',
  },
  'agri-16': {
    meaningId: 'Gangguan tanam terus-menerus (penyakit tanah akibat menanam famili sama berulang)',
    exampleId: 'Lakukan rotasi tanaman (輪作) dari famili berbeda untuk mencegah gangguan tanam berulang.',
    examTipId: 'Solusi: rotasi tanaman (輪作), bibit sambung (接ぎ木), dan sterilisasi panas matahari (太陽熱消毒).',
  },
  'agri-17': {
    meaningId: 'Pupuk kompos organik matang (menggemburkan tanah dan menahan air)',
    exampleId: 'Mencampurkan kompos matang ke tanah membuat tanah gembur dan daya simpan air meningkat.',
    examTipId: 'Wajib gunakan kompos matang (完熟堆肥); pupuk mentah menghasilkan panas & gas yang membakar akar.',
  },
  'agri-18': {
    meaningId: 'Pemupukan susulan (pupuk tambahan saat tanaman sedang tumbuh)',
    exampleId: 'Lakukan pemupukan susulan pada waktu yang tepat sambil mengamati warna daun.',
    examTipId: 'Bedakan: 元肥 (pupuk dasar sebelum tanam) dan 追肥 (pupuk susulan saat masa tumbuh).',
  },
  'agri-19': {
    meaningId: 'Penyerbukan bunga (dengan bantuan lebah, angin, atau manual)',
    exampleId: 'Di greenhouse stroberi digunakan lebah madu agar penyerbukan berjalan efisien.',
    examTipId: 'Berhati-hatilah saat menyemprot pestisida agar tidak membunuh lebah penyerbuk.',
  },
  'agri-20': {
    meaningId: 'Fotosintesis (tanaman memakai cahaya matahari, air, dan CO2 untuk tumbuh)',
    exampleId: 'Tanaman melakukan fotosintesis menggunakan cahaya matahari, air, dan karbon dioksida.',
    examTipId: 'Plastik rumah kaca yang kotor mengurangi intensitas cahaya dan menurunkan fotosintesis.',
  },
  'agri-21': {
    meaningId: 'Pakan ternak (hijauan/jerami dan konsentrat untuk sapi, babi, ayam)',
    exampleId: 'Berikan pakan hijauan dan pakan konsentrat secara seimbang kepada sapi perah.',
    examTipId: 'Ingat 2 jenis pakan sapi: 粗飼料 (hijauan/rumput) dan 濃厚飼料 (konsentrat biji-bijian).',
  },
  'agri-22': {
    meaningId: 'Pemerahan susu sapi (menggunakan mesin perah dengan higienitas tinggi)',
    exampleId: 'Disinfeksi puting sebelum memerah dan lakukan perah awal untuk cek tanda radang ambing.',
    examTipId: 'Perah awal (前搾り) mendeteksi dini penyakit mastitis / radang ambing (乳房炎).',
  },
  'agri-23': {
    meaningId: 'Pengiriman hasil panen ke pasar / koperasi pertanian (JA)',
    exampleId: 'Sayuran segar yang selesai disortir dan dikemas dikirim ke pasar dengan truk pendingin.',
    examTipId: 'Pendinginan cepat sebelum pengiriman disebut 予冷 (pre-cooling).',
  },
  'agri-24': {
    meaningId: 'Pengepakan kardus hasil panen',
    exampleId: 'Masukkan bahan peredam benturan dan kemas rapi agar buah tidak rusak selama pengiriman.',
    examTipId: 'Pengemasan kantong eceran disebut 袋詰め atau パック詰め.',
  },
  'agri-25': {
    meaningId: 'Traktor pertanian (rawan kecelakaan terguling di lahan miring)',
    exampleId: 'Karena traktor mudah terguling di tanjakan/lereng, pastikan sabuk pengaman dan rangka pelindung.',
    examTipId: 'Kecelakaan traktor terguling adalah penyebab kematian tertinggi di sektor pertanian Jepang!',
  },
  'agri-26': {
    meaningId: 'Mesin dan peralatan pertanian (traktor, penanam padi, mesin panen)',
    exampleId: 'Saat membersihkan rumput yang tersangkut di mesin pertanian, wajib matikan mesin sepenuhnya.',
    examTipId: 'Dilarang memasukkan tangan ke pisau/rotary saat mesin masih menyala!',
  },
  'agri-27': {
    meaningId: 'Biosekuriti / Pencegahan wabah ternak (flu burung, demam babi, PMK)',
    exampleId: 'Ganti sepatu bot khusus dan lewati bak disinfektan sebelum masuk kandang ternak.',
    examTipId: 'Zona sanitasi kandang (衛生管理区域) melarang orang luar masuk tanpa izin dan sterilisasi.',
  },
  'agri-28': {
    meaningId: 'Deteksi birahi ternak (agar inseminasi buatan dilakukan tepat waktu)',
    exampleId: 'Mengamati perilaku sapi untuk mendeteksi masa birahi adalah dasar manajemen reproduksi.',
    examTipId: 'Inseminasi buatan disebut 人工授精 (じんこうじゅせい).',
  },
  'agri-29': {
    meaningId: 'Pengumpulan telur (di peternakan ayam petelur)',
    exampleId: 'Kumpulkan telur pada jam tetap setiap hari dan pisahkan telur retak atau kotor.',
    examTipId: 'Pemeriksaan telur dengan sinar lampu disebut 検卵 (けんらん).',
  },
  'agri-30': {
    meaningId: 'Pendinginan awal hasil panen (Pre-cooling untuk menjaga kesegaran)',
    exampleId: 'Pendinginan vakum pada selada segera setelah panen menjaga kesegarannya lebih lama.',
    examTipId: 'Semakin cepat panas lapangan (圃場熱) diturunkan, semakin lama sayuran tetap segar.',
  },
};
