export interface KytScenarioIdTranslation {
  titleId: string;
  machineOrAreaId: string;
  descriptionId: string;
  hazards: Record<string, { labelId: string; explanationId: string }>;
  countermeasuresId: string[];
}

export const KYT_SCENARIOS_ID_MAP: Record<string, KytScenarioIdTranslation> = {
  'kyt-lathe-operation': {
    titleId: 'Pengoperasian Mesin Bubut Konvensional (汎用旋盤作業)',
    machineOrAreaId: 'Mesin Bubut Konvensional (汎用旋盤 — はんようせんばん)',
    descriptionId:
      'Seorang pekerja sedang bersiap membubut poros baja S45C berdiameter Ø40mm pada mesin bubut konvensional dengan kecepatan spindel 900 rpm. Amati setiap tindakan dan kondisi sekitar mesin untuk mengidentifikasi mana yang merupakan BAHAYA NYATA yang harus segera disingkirkan.',
    hazards: {
      'kyt-lathe-h1': {
        labelId: 'Memakai sarung tangan kain (軍手) saat mengoperasikan mesin bubut agar tangan tidak tergores',
        explanationId:
          'BAHAYA SERIUS (巻き込まれ): DILARANG KERAS memakai sarung tangan kain/rajut saat mengoperasikan mesin berporos putar seperti mesin bubut, bor, atau frais karena serat kain mudah terlilit cekam atau benda kerja berputar hingga menarik dan memutuskan jari atau lengan.',
      },
      'kyt-lathe-h2': {
        labelId: 'Lupa mencabut kunci cekam (チャックハンドル) setelah menjepit benda kerja',
        explanationId:
          'BAHAYA SERIUS (飛来・落下): Jika mesin dinyalakan sementara kunci cekam masih menancap, gaya sentrifugal akan melontarkan kunci dengan kecepatan sangat tinggi ke wajah atau dada operator dan dapat berakibat fatal.',
      },
      'kyt-lathe-h3': {
        labelId: 'Memakai kacamata pelindung tahan benturan (保護めがね) sepanjang proses penyayatan',
        explanationId:
          'Ini adalah tindakan AMAN SESUAI ATURAN. Kacamata pelindung menahan geram logam panas dan percikan cairan pendingin agar tidak mengenai mata.',
      },
      'kyt-lathe-h4': {
        labelId: 'Menarik geram panjang yang melilit pahat bubut dengan tangan kosong saat spindel masih berputar',
        explanationId:
          'BAHAYA SERIUS (切れ・こすれ & 巻き込まれ): Geram bubut sangat tajam dan panas, dapat menyayat tangan sekaligus menarik tangan ke benda kerja yang berputar. Wajib hentikan mesin total lalu gunakan kait penarik geram (切りくずフック).',
      },
      'kyt-lathe-h5': {
        labelId: 'Mengancingkan ujung lengan baju kerja dengan rapi serta melepas jam tangan dan cincin',
        explanationId:
          'Ini adalah tindakan AMAN SESUAI ATURAN untuk menghilangkan risiko pakaian atau perhiasan tersangkut bagian yang berputar.',
      },
      'kyt-lathe-h6': {
        labelId: 'Mengukur diameter poros dengan jangka sorong saat spindel baru dimatikan namun masih berputar karena inersia',
        explanationId:
          'BAHAYA (巻き込まれ・飛来): Pengukuran hanya boleh dilakukan setelah spindel BERHENTI TOTAL (完全停止). Mengukur saat benda kerja masih berputar dapat mematahkan/melontarkan jangka sorong dan melukai tangan.',
      },
    },
    countermeasuresId: [
      'Lepaskan sepenuhnya sarung tangan kain (軍手) sebelum mengoperasikan mesin bubut; bekerja dengan tangan kosong yang bersih.',
      'Biasakan segera mencabut kunci cekam (チャックハンドル) dan menaruhnya di rak tetap begitu selesai mengencangkan; jangan lepaskan tangan saat kunci masih terpasang.',
      'Bersihkan geram hanya setelah spindel berhenti total dan selalu gunakan kait penarik geram atau tang, dilarang keras memakai tangan kosong.',
      'Tunggu hingga spindel berhenti sempurna sebelum mengukur dengan jangka sorong atau mikrometer.',
    ],
  },
  'kyt-drill-press': {
    titleId: 'Pengeboran Lubang pada Mesin Bor Duduk (ボール盤作業)',
    machineOrAreaId: 'Mesin Bor Duduk / Tegak (ボール盤 — ぼーるばん)',
    descriptionId:
      'Seorang pekerja sedang mengebor lubang Ø12mm menembus pelat baja tipis SS400 setebal 6mm pada mesin bor duduk. Identifikasi semua tindakan yang berpotensi menimbulkan kecelakaan kerja pada situasi ini.',
    hazards: {
      'kyt-drill-h1': {
        labelId: 'Menahan langsung pelat baja kecil dengan tangan kiri tanpa menjepitnya di ragum (バイス)',
        explanationId:
          'BAHAYA SERIUS (共回り・切れ): Saat mata bor hampir menembus pelat, torsi melonjak drastis sehingga benda kerja ikut berputar kencang bersama mata bor (共回り) dan menyayat tangan yang memegangnya.',
      },
      'kyt-drill-h2': {
        labelId: 'Memakai sarung tangan kain saat memegang tuas bor dan menahan benda kerja',
        explanationId:
          'BAHAYA SERIUS (巻き込まれ): Mata bor berputar cepat sangat mudah melilit serat sarung tangan kain, menyebabkan patah tulang atau putusnya jari.',
      },
      'kyt-drill-h3': {
        labelId: 'Meniup geram bor di meja mesin dengan mulut agar garis gores terlihat jelas',
        explanationId:
          'BAHAYA (飛来・目への異物混入): Meniup geram dengan mulut atau pistol angin bertekanan tinggi mudah membuat serpihan besi masuk ke mata. Wajib gunakan kuas (刷毛 — はけ) setelah mesin berhenti.',
      },
      'kyt-drill-h4': {
        labelId: 'Mengencangkan ragum mesin di meja atau menyandarkannya kuat pada tiang mesin sebelum mengebor',
        explanationId:
          'Ini adalah tindakan AMAN SESUAI ATURAN untuk mencegah benda kerja ikut berputar bersama mata bor.',
      },
      'kyt-drill-h5': {
        labelId: 'Membuka penutup kotak sabuk V (Vベルトカバー) untuk mengubah kecepatan tanpa mematikan sakelar daya utama',
        explanationId:
          'BAHAYA (挟まれ・巻き込まれ): Jika mesin tidak sengaja menyala saat tangan sedang menyetel sabuk, jari dapat terjepit putus antara puli dan sabuk. Selalu matikan daya utama dan kunci LOTO sebelum menyetel.',
      },
      'kyt-drill-h6': {
        labelId: 'Mengurangi tekanan tuas tangan sesaat sebelum mata bor menembus sisi bawah benda kerja',
        explanationId:
          'Ini adalah teknik AMAN SESUAI ATURAN untuk mencegah mata bor macet, patah, atau menyentak benda kerja saat tembus.',
      },
    },
    countermeasuresId: [
      'Selalu jepit benda kerja dengan kuat menggunakan ragum mesin (マシンバイス) atau klem (クランプ), dilarang keras menahan benda kecil dengan tangan kosong.',
      'Dilarang memakai sarung tangan kain (軍手) saat mengoperasikan mesin bor; ikat rapi rambut panjang di dalam helm/topi kerja.',
      'Gunakan kuas (刷毛) untuk membersihkan geram setelah mesin berhenti, jangan meniup dengan mulut atau menyemprot angin sembarangan.',
      'Putuskan sepenuhnya daya listrik utama sebelum membuka penutup kotak sabuk untuk mengganti kecepatan putaran.',
    ],
  },
  'kyt-overhead-crane': {
    titleId: 'Pemindahan Benda Berat dengan Overhead Crane (クレーン玉掛け作業)',
    machineOrAreaId: 'Area Overhead Crane & Jalur Pabrik (天井クレーン・通路)',
    descriptionId:
      'Dua pekerja menggunakan overhead crane (天井クレーン) untuk mengangkat blok baja seberat 800kg dari palet ke meja mesin frais CNC. Temukan semua pelanggaran keselamatan kerja slinging (玉掛け — たまかけ).',
    hazards: {
      'kyt-crane-h1': {
        labelId: 'Berjalan melintas tepat di bawah blok baja yang sedang tergantung di udara',
        explanationId:
          'BAHAYA FATAL (落下・挟まれ): Aturan emas crane adalah DILARANG KERAS MASUK KE BAWAH BEBAN GANTUNG (吊り荷の下に入るな). Jika sling putus atau kait terlepas, akibatnya langsung fatal.',
      },
      'kyt-crane-h2': {
        labelId: 'Mengangkat beban lurus sekaligus hingga tinggi 2m tanpa berhenti cek keseimbangan (地切り)',
        explanationId:
          'BAHAYA (荷崩れ・落下): Wajib melakukan angkat uji setinggi 10–30cm dari lantai (地切り — じぎり), berhenti sejenak memeriksa keseimbangan, pegangan sling, dan rem crane sebelum mengangkat lebih tinggi.',
      },
      'kyt-crane-h3': {
        labelId: 'Mengaitkan sling baja langsung ke sudut tajam blok baja tanpa bantalan pelindung (当て物)',
        explanationId:
          'BAHAYA (切断・落下): Sudut tajam baja akan memotong kawat sling atau webbing sling saat menahan beban berat. Wajib memasang bantalan pelindung sudut (当て物).',
      },
      'kyt-crane-h4': {
        labelId: 'Memakai helm keselamatan (ヘルメット) dengan tali dagu terpasang dan sepatu safety berujung baja (安全靴)',
        explanationId:
          'Ini adalah perlengkapan APD AMAN DAN WAJIB di area crane dan pemindahan beban berat.',
      },
      'kyt-crane-h5': {
        labelId: 'Menarik miring tali sling untuk menyeret benda kerja dari sudut (斜め引き)',
        explanationId:
          'BAHAYA (激突・荷振れ): Menarik miring (斜め引き) membuat benda berat mengayun keras saat terangkat dari lantai, berisiko menghantam pekerja atau merusak drum penggulung kabel.',
      },
      'kyt-crane-h6': {
        labelId: 'Memastikan pengunci anti-lepas pada kait crane (外れ止め装置) tertutup rapat sebelum mengangkat',
        explanationId:
          'Ini adalah langkah pemeriksaan AMAN SESUAI ATURAN untuk mencegah sling terlepas dari kait crane.',
      },
    },
    countermeasuresId: [
      'Dilarang keras berdiri atau melintas di bawah beban gantung; berikan sinyal peringatan kepada sekitar sebelum memindahkan beban.',
      'Selalu posisikan kait crane tegak lurus tepat di atas titik berat beban (真上), dilarang menarik miring (斜め引き).',
      'Lakukan prosedur angkat uji 地切り (10–30cm dari lantai), berhenti memeriksa keseimbangan dan rem sebelum menaikkan beban.',
      'Gunakan bantalan pelindung sudut (当て物) pada tepi logam tajam dan pastikan pekerja memiliki sertifikat slinging (玉掛け技能講習).',
    ],
  },
  'kyt-cnc-cleaning': {
    titleId: 'Pembersihan Mesin CNC, Geram & Perawatan Akhir Shift (CNC清掃・点検)',
    machineOrAreaId: 'Machining Center CNC (マシニングセンタ)',
    descriptionId:
      'Di akhir shift kerja, pekerja membuka pintu ruang mesin frais CNC untuk membersihkan geram aluminium/baja dan memeriksa holder pahat. Identifikasi bahaya tersembunyi dalam kegiatan pembersihan dan perawatan ini.',
    hazards: {
      'kyt-cnc-h1': {
        labelId: 'Membuka pintu dan memasukkan setengah badan ke dalam mesin untuk memperbaiki sensor tanpa menekan emergency stop atau kunci LOTO',
        explanationId:
          'BAHAYA FATAL (挟まれ・激突): Jika rekan kerja tidak sengaja menekan tombol Cycle Start atau mesin melakukan penggantian pahat otomatis (ATC), pekerja di dalam bisa terjepit fatal. Wajib matikan daya utama, pasang kunci LOTO, dan gantung label perawatan.',
      },
      'kyt-cnc-h2': {
        labelId: 'Menggunakan pistol angin kompresor (エアブロー) untuk menyemprot langsung baju kerja demi membersihkan debu geram',
        explanationId:
          'BAHAYA SERIUS: Dilarang keras menyemprotkan udara bertekanan ke tubuh atau pakaian! Tekanan tinggi dapat melontarkan serpihan logam ke mata, merobek gendang telinga, atau masuk lewat luka kulit menyebabkan emboli udara.',
      },
      'kyt-cnc-h3': {
        labelId: 'Membiarkan genangan cairan pendingin potong (切削油) yang bocor di depan pintu mesin CNC tanpa dilap',
        explanationId:
          'BAHAYA (転倒): Kecelakaan terpeleset/jatuh (転倒災害) menempati urutan pertama di pabrik Jepang. Lantai licin oleh coolant membuat pekerja mudah jatuh terbentur sudut mesin.',
      },
      'kyt-cnc-h4': {
        labelId: 'Memakai sarung tangan anti-potong (耐切創手袋) saat mengumpulkan geram tajam setelah daya utama mesin dimatikan total',
        explanationId:
          'Ini adalah tindakan AMAN SESUAI ATURAN. Berbeda dengan saat mesin berjalan (dilarang sarung tangan), ketika daya SUDAH MATI TOTAL untuk membersihkan geram tajam maka DIANJURKAN memakai sarung tangan anti-potong dan sekop/kuas.',
      },
      'kyt-cnc-h5': {
        labelId: 'Menonaktifkan sakelar interlock pintu mesin (インターロック) agar bisa membuka pintu sambil menonton proses pemotongan',
        explanationId:
          'BAHAYA SERIUS: Door interlock adalah pengaman vital untuk menahan geram panas/pahat patah agar tidak terlempar keluar dan mencegah tangan masuk ke zona potong. Menonaktifkan pengaman adalah pelanggaran serius hukum K3 Jepang.',
      },
      'kyt-cnc-h6': {
        labelId: 'Memilah terpisah geram baja, geram aluminium, dan kain lap berminyak ke wadah khusus masing-masing',
        explanationId:
          'Ini adalah praktik 5S dan pencegahan kebakaran yang AMAN SESUAI ATURAN (kain berminyak yang tercampur mudah terbakar sendiri akibat oksidasi).',
      },
    },
    countermeasuresId: [
      'Terapkan LOTO (Lockout / Tagout — kunci sumber daya utama dengan gembok pribadi dan gantung kartu nama) sebelum memasukkan tubuh ke dalam ruang mesin.',
      'Dilarang keras menyemprotkan pistol udara kompresor ke tubuh atau pakaian; gunakan hanya di dalam ruang mesin dengan kacamata pelindung tertutup.',
      'Segera lap tumpahan cairan potong di lantai memakai kain lap (ウエス) atau serbuk penyerap oli untuk mencegah terpeleset (転倒防止).',
      'Jangan pernah menonaktifkan sakelar pengaman atau door interlock mesin (インターロック).',
    ],
  },
};
