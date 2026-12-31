import fs from 'fs';
import path from 'path';
import type { AgentMessage, AgentToolCall, AppLanguage } from '@/types/tokutei';
import {
  TOOL_DEFINITIONS,
  executeTool,
  calculateMachiningParams,
  checkSafetyRule,
  explainDrawingSymbol,
  generatePracticeQuestion,
  lookupMechanicalTerm,
  type CalculateMachiningParamsArgs,
  type DrawingSymbolEntry,
  type MechanicalTermEntry,
  type SafetyRuleEntry,
} from './tools';

export interface AgentRunResult {
  reply: string;
  toolCalls: AgentToolCall[];
  mode: 'cloud' | 'local';
}

const DEFAULT_INSTRUCTIONS =
  'You are Tokutei Cơ Khí AI Sensei, a bilingual mechanical engineering tutor for 特定技能「工業製品製造業」(機械金属加工). Use your engineering tools accurately.';

let cachedInstructions: string | null = null;

export function loadAgentInstructions(): string {
  if (cachedInstructions) return cachedInstructions;
  try {
    const filePath = path.join(process.cwd(), 'agent', 'instructions.md');
    cachedInstructions = fs.readFileSync(filePath, 'utf-8');
    return cachedInstructions;
  } catch {
    return DEFAULT_INSTRUCTIONS;
  }
}

// ============================================================================
// CLOUD LLM MODE (OpenAI-compatible / AI Gateway with Tool Calling)
// ============================================================================
interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string | null;
  tool_call_id?: string;
  name?: string;
  tool_calls?: {
    id: string;
    type: 'function';
    function: {
      name: string;
      arguments: string;
    };
  }[];
}

async function runCloudAgent(
  messages: AgentMessage[],
  apiKey: string,
  lang: AppLanguage
): Promise<AgentRunResult | null> {
  const baseUrl = (
    process.env.AI_GATEWAY_BASE_URL ||
    process.env.OPENAI_BASE_URL ||
    'https://api.openai.com/v1'
  ).replace(/\/+$/, '');
  const model = process.env.AI_MODEL || 'gpt-4o-mini';

  const langDirective =
    lang === 'id'
      ? '\n\n## Active Output Language\nThe learner selected **Indonesian–Japanese (ID-JP)** mode. Respond clearly in **Bahasa Indonesia** paired with accurate **Japanese technical terms** (`漢字 (ひらがな / romaji)` or `カタカナ`). Translate any Vietnamese tool output fields naturally into Bahasa Indonesia.'
      : '\n\n## Active Output Language\nThe learner selected **Vietnamese–Japanese (VI-JP)** mode. Respond clearly in **Vietnamese** paired with accurate **Japanese technical terms** (`漢字 (ひらがな / romaji)` or `カタカナ`).';

  const systemPrompt = `${loadAgentInstructions()}${langDirective}`;

  const conversation: OpenAIMessage[] = [
    { role: 'system', content: systemPrompt },
    ...messages.slice(-12).map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
  ];

  const recordedToolCalls: AgentToolCall[] = [];

  try {
    for (let step = 0; step < 4; step++) {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: conversation,
          tools: TOOL_DEFINITIONS,
          tool_choice: 'auto',
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        return null;
      }

      const data = (await response.json()) as {
        choices?: {
          message?: {
            content?: string | null;
            tool_calls?: {
              id: string;
              type: 'function';
              function: { name: string; arguments: string };
            }[];
          };
        }[];
      };

      const msg = data.choices?.[0]?.message;
      if (!msg) return null;

      if (msg.tool_calls && msg.tool_calls.length > 0) {
        conversation.push({
          role: 'assistant',
          content: msg.content ?? null,
          tool_calls: msg.tool_calls,
        });

        for (const call of msg.tool_calls) {
          let parsedArgs: Record<string, unknown> = {};
          try {
            parsedArgs = JSON.parse(call.function.arguments || '{}') as Record<
              string,
              unknown
            >;
          } catch {
            parsedArgs = {};
          }

          const output = executeTool(call.function.name, parsedArgs);
          recordedToolCalls.push({
            tool: call.function.name,
            input: parsedArgs,
            output,
          });

          conversation.push({
            role: 'tool',
            tool_call_id: call.id,
            name: call.function.name,
            content: JSON.stringify(output),
          });
        }
        continue;
      }

      if (msg.content) {
        return {
          reply: msg.content.trim(),
          toolCalls: recordedToolCalls,
          mode: 'cloud',
        };
      }
      break;
    }
  } catch {
    return null;
  }

  return null;
}

// ============================================================================
// INDONESIAN LOCALIZATION MAPS (for Local Engineering Agent ID-JP mode)
// ============================================================================
const ID_VOCAB_ALIASES: Record<string, string> = {
  mikrometer: 'マイクロメータ',
  'jangka sorong': 'ノギス',
  'dial gauge': 'ダイヤルゲージ',
  'mesin bubut': '旋盤',
  bubut: '旋盤',
  'mesin frais': 'フライス盤',
  frais: 'フライス盤',
  'mesin bor': 'ボール盤',
  'mesin gerinda': '研削盤',
  gerinda: '研削盤',
  'kecepatan potong': '切削速度',
  'kecepatan pemakanan': '送り速度',
  geram: '切りくず',
  'minyak potong': '切削油',
  coolant: '切削油',
  chuck: 'チャック',
  pahat: 'バイト',
  deburring: 'バリ取り',
  chamfer: '面取り',
  tap: 'タップ',
  reamer: 'リーマ',
  'proyeksi sudut ketiga': '第三角法',
  toleransi: '公差',
  suaian: 'はめあい',
  kekasaran: '表面粗さ',
  'sarung tangan': '軍手',
  kacamata: '保護メガネ',
  'kacamata pelindung': '保護メガネ',
  sling: '玉掛け',
  derek: '玉掛け',
  crane: '玉掛け',
  pengerasan: '焼き入れ',
  hardening: '焼き入れ',
  tempering: '焼き戻し',
  annealing: '焼きなまし',
  stainless: 'ステンレス鋼',
  'baja karbon': '炭素鋼',
  'produk ng': '不適合品',
  'poka yoke': 'ポカヨケ',
  horenso: '報連相',
};

const ID_TERM_MEANINGS: Record<string, { meaningId: string; usageId?: string; tipId?: string }> = {
  'ノギス': {
    meaningId: 'Jangka sorong (Vernier caliper)',
    usageId: 'Mengukur diameter luar, diameter dalam, undakan, dan kedalaman dengan jangka sorong.',
    tipId: 'Ketelitian standar jangka sorong manual adalah 0.05 mm; baca garis skala vernier yang sejajar dengan skala utama.',
  },
  'マイクロメータ': {
    meaningId: 'Mikrometer luar (Outside micrometer)',
    usageId: 'Gunakan ratchet stop (ラチェットストップ) agar tekanan pengukuran selalu stabil.',
    tipId: 'Ketelitian standar 0.01 mm (1 putaran thimble = 0.5 mm, 50 garis). Selalu cek titik nol (零点確認) sebelum mengukur.',
  },
  'ダイヤルゲージ': {
    meaningId: 'Dial gauge (indikator jarum)',
    usageId: 'Mengukur runout (keolengan) poros dan kerataan permukaan benda kerja.',
    tipId: 'Alat ukur perbandingan (比較測定器); pasang kuat pada magnetic stand.',
  },
  '旋盤': {
    meaningId: 'Mesin bubut (Lathe)',
    usageId: 'Membubut diameter luar dan muka (facing) batang silinder.',
    tipId: 'DILARANG KERAS memakai sarung tangan kain (軍手) saat mengoperasikan mesin bubut karena risiko terlilit chuck.',
  },
  'フライス盤': {
    meaningId: 'Mesin frais (Milling machine)',
    usageId: 'Mengerjakan alur (slot) dan permukaan datar pada mesin frais vertikal.',
  },
  'ボール盤': {
    meaningId: 'Mesin bor duduk / tegak (Drilling machine)',
    usageId: 'Jepit benda kerja dengan ragum (バイス) dan lepas sarung tangan saat mengebor.',
  },
  '研削盤': {
    meaningId: 'Mesin gerinda (Grinding machine)',
    usageId: 'Cek keretakan batu gerinda dan uji jalan tanpa beban (≥ 1 menit; ≥ 3 menit setelah ganti batu baru).',
  },
  '切削速度': {
    meaningId: 'Kecepatan potong (V, satuan m/min)',
    usageId: 'Dihitung dengan rumus V = πDN / 1000.',
    tipId: 'Rumus paling sering keluar di ujian! D dalam mm, N dalam rpm (min⁻¹), V dalam m/min.',
  },
  '送り速度': {
    meaningId: 'Kecepatan pemakanan / feed rate (Vf, satuan mm/min)',
    usageId: 'Jika pemakanan terlalu cepat, permukaan hasil potong menjadi kasar.',
  },
  '切りくず': {
    meaningId: 'Geram / tatal potongan logam (Chips)',
    usageId: 'Jangan sentuh geram dengan tangan kosong; bersihkan memakai sikat atau pengait setelah mesin berhenti.',
  },
  '切削油': {
    meaningId: 'Minyak potong / cairan pendingin (Coolant)',
    usageId: 'Memiliki 3 fungsi utama: pendinginan (冷却), pelumasan (潤滑), dan pembuangan geram (切りくず排出).',
  },
  '軍手': {
    meaningId: 'Sarung tangan kain kerja',
    usageId: 'Dilarang digunakan pada mesin berputar seperti bubut, bor, dan frais agar tidak terlilit (巻き込まれ).',
  },
  '保護メガネ': {
    meaningId: 'Kacamata pelindung keselamatan (Safety glasses)',
    usageId: 'Wajib dipakai saat pemotongan, penggerindaan, dan pembersihan.',
  },
  '玉掛け': {
    meaningId: 'Pemasangan sling / pengikatan beban crane',
    usageId: 'Dilarang keras berdiri atau melintas di bawah beban yang sedang diangkat crane.',
  },
  '公差': {
    meaningId: 'Toleransi ukuran (Tolerance)',
    usageId: 'Toleransi = ukuran maksimum yang diizinkan − ukuran minimum yang diizinkan.',
  },
  'はめあい': {
    meaningId: 'Suaian poros dan lubang (Fit)',
    usageId: 'Terdiri dari suaian longgar (すきまばめ), suaian pas (中間ばめ), dan suaian sesak (しまりばめ).',
  },
  '表面粗さ': {
    meaningId: 'Kekasaran permukaan (Surface roughness)',
    usageId: 'Semakin kecil nilai Ra, permukaan semakin halus (Ra 1.6 lebih halus daripada Ra 6.3).',
  },
  '第三角法': {
    meaningId: 'Proyeksi sudut ketiga (Standar gambar teknik JIS)',
    usageId: 'Pandangan atas diletakkan di atas pandangan depan; pandangan kanan diletakkan di sebelah kanan.',
  },
  '焼き入れ': {
    meaningId: 'Pengerasan / quenching baja',
    usageId: 'Memanaskan baja hingga suhu tinggi lalu didinginkan cepat untuk meningkatkan kekerasan.',
  },
  '焼き戻し': {
    meaningId: 'Tempering baja',
    usageId: 'Dilakukan setelah quenching untuk mengurangi kegetasan dan menambah ketangguhan (靭性).',
  },
  '不適合品': {
    meaningId: 'Produk tidak sesuai standar / barang NG',
    usageId: 'Pisahkan ke kotak merah (隔離) agar tidak tercampur produk baik, lalu segera lapor (報連相).',
  },
  'ポカヨケ': {
    meaningId: 'Poka-Yoke (mekanisme pencegah kesalahan manusia)',
    usageId: 'Contoh: jig yang dirancang agar benda kerja tidak mungkin dipasang terbalik.',
  },
  '報連相': {
    meaningId: 'Horenso: Lapor (報告) - Hubungi (連絡) - Konsultasi (相談)',
    usageId: 'Segera lakukan Horenso ke atasan begitu terjadi kelainan di lini produksi.',
  },
};

const ID_DRAWING_EXPLANATIONS: Record<
  string,
  { nameId: string; meaningId: string; tipId: string }
> = {
  Ra: {
    nameId: 'Kekasaran Permukaan Rata-rata Aritmetika Ra (µm)',
    meaningId:
      'Standar JIS untuk tingkat kekasaran permukaan dalam mikrometer (µm). Semakin kecil nilai Ra, semakin halus permukaannya (contoh: Ra 12.5 kasar, Ra 3.2 sedang, Ra 1.6 halus, Ra 0.4 gerinda halus).',
    tipId:
      'Hati-hati jebakan ujian: Ra 1.6 LEBIH HALUS daripada Ra 6.3. Tanda lingkaran kecil di dalam simbol (○) berarti dilarang melakukan pemotongan (除去加工しない).',
  },
  'H7/g6': {
    nameId: 'Suaian Toleransi Basis Lubang — Suaian Longgar (はめあい公差)',
    meaningId:
      'Huruf KAPITAL (H7) menunjukkan toleransi LUBANG (穴), huruf kecil (g6) menunjukkan toleransi POROS (軸). Angka 7 & 6 adalah kelas presisi IT (angka lebih kecil = lebih presisi). H7/g6 menghasilkan suaian longgar presisi (すきまばめ).',
    tipId:
      'Cara cepat hafal: KAPITAL = Lubang (H7), huruf kecil = Poros (g6). IT6 lebih presisi daripada IT7.',
  },
  '第三角法': {
    nameId: 'Proyeksi Sudut Ketiga (Third-Angle Projection)',
    meaningId:
      'Standar gambar teknik mesin JIS di Jepang. Pandangan ditempatkan sesuai arah pengamatan: dilihat dari atas digambar di atas (平面図), dilihat dari kanan digambar di kanan (右側面図).',
    tipId: 'Ingat prinsipnya: "Lihat dari sisi mana, gambar di sisi itu."',
  },
  'Ø (φ)': {
    nameId: 'Simbol Diameter',
    meaningId: 'Menunjukkan diameter silinder atau lubang lingkaran, ditulis di depan angka ukuran (misalnya Ø20 = diameter 20 mm).',
    tipId: 'SØ atau SR digunakan khusus untuk diameter/jari-jari bentuk bola (球).',
  },
  R: {
    nameId: 'Simbol Jari-jari (Radius)',
    meaningId: 'Menunjukkan jari-jari busur lingkaran atau sudut lengkung (fillet), misalnya R5 = jari-jari 5 mm.',
    tipId: 'Untuk lingkaran penuh gunakan Ø, sedangkan R hanya untuk busur atau sudut lengkung.',
  },
  C: {
    nameId: 'Simbol Chamfer 45° (面取り)',
    meaningId: 'Menunjukkan pemotongan sudut miring (chamfer) tepat 45° sebesar angka di belakangnya (misalnya C2 = 2 mm × 45°).',
    tipId: 'Simbol C HANYA boleh dipakai untuk sudut 45°. Sudut lain harus ditulis eksplisit seperti 2×30°.',
  },
  M: {
    nameId: 'Simbol Ulir Metrik ISO',
    meaningId: 'Menunjukkan ulir metrik dengan diameter nominal (contoh: M10 ulir kasar P=1.5; M10×1.25 ulir halus P=1.25).',
    tipId: 'Diameter lubang bor awal (下穴径) sebelum tap ≈ Diameter nominal − Pitch (contoh M10×1.5 → bor Ø8.5 mm).',
  },
  '▽▽▽': {
    nameId: 'Simbol Kekasaran JIS Lama (Tanda Segitiga)',
    meaningId: 'Semakin banyak tanda ▽, semakin halus permukaannya: ▽ (~Ra 25), ▽▽ (~Ra 6.3), ▽▽▽ (~Ra 1.6), ▽▽▽▽ (~Ra 0.2).',
    tipId: 'Konversi favorit ujian Tokutei: ▽▽ ≈ Ra 6.3 dan ▽▽▽ ≈ Ra 1.6.',
  },
  '⊥': {
    nameId: 'Ketegaklurusan (Perpendicularity)',
    meaningId: 'Toleransi penyimpangan sudut 90° terhadap bidang atau sumbu referensi (Datum A).',
    tipId: 'Toleransi orientasi (⊥, //) WAJIB memiliki bidang acuan Datum (misalnya A).',
  },
  '//': {
    nameId: 'Kesejajaran (Parallelism)',
    meaningId: 'Toleransi kesejajaran bidang atau sumbu terhadap acuan Datum.',
    tipId: 'Selalu disertai Datum; biasa diukur menggunakan dial gauge di atas meja rata (定盤).',
  },
  '◎': {
    nameId: 'Konsentrisitas / Kesumbuan (Concentricity)',
    meaningId: 'Toleransi penyimpangan pusat lingkaran atau sumbu terhadap sumbu acuan Datum.',
    tipId: 'Wajib memiliki Datum. Bedakan dengan runout (↗ 円周振れ) yang diukur dengan memutar poros.',
  },
  '◯': {
    nameId: 'Kebulatan (Circularity / Roundness)',
    meaningId: 'Toleransi penyimpangan penampang lingkaran dari lingkaran geometris sempurna.',
    tipId: 'Kebulatan (◯) dan Kerataan (⏥) adalah toleransi BENTUK sehingga TIDAK memakai Datum.',
  },
  '⏥': {
    nameId: 'Kerataan (Flatness)',
    meaningId: 'Toleransi kelengkungan maksimum permukaan datar dari bidang rata ideal.',
    tipId: 'Tidak memerlukan Datum karena hanya menilai bentuk permukaan itu sendiri.',
  },
  '↗': {
    nameId: 'Runout Lingkaran / Keolengan (Circular Runout)',
    meaningId: 'Penyimpangan maksimum jarum dial gauge saat benda diputar 1 putaran penuh mengelilingi sumbu Datum.',
    tipId: '1 panah (↗) = runout lingkaran (円周振れ); 2 panah (↗↗) = runout total (全振れ).',
  },
};

const ID_SAFETY_RULES: Record<
  string,
  {
    titleId: string;
    ruleId: string;
    doList: string[];
    dontList: string[];
    examTrapId: string;
  }
> = {
  'gloves-rotating': {
    titleId: 'Larangan Keras Memakai Sarung Tangan Kain pada Mesin Berputar (Bubut, Bor, Frais)',
    ruleId:
      'DILARANG KERAS memakai sarung tangan kain (軍手) saat mengoperasikan mesin bubut (旋盤), mesin bor (ボール盤), atau mesin frais (フライス盤) untuk mencegah kecelakaan terlilit poros berputar (巻き込まれ災害).',
    doList: [
      'Lepas sarung tangan kain, jam tangan, dan cincin; kancingkan ujung lengan baju sebelum menyalakan mesin.',
      'Jepit benda kerja dengan kuat menggunakan ragum (バイス) atau chuck (チャック).',
      'Sarung tangan anti-sayat hanya boleh dipakai saat memindahkan benda tajam ketika mesin BENAR-BENAR BERHENTI.',
    ],
    dontList: [
      'Jangan pernah mendekatkan sarung tangan kain (軍手) ke chuck, mata bor, atau spindel yang berputar.',
      'Jangan menahan benda kerja kecil dengan tangan kosong saat mengebor.',
      'Jangan memakai pakaian kerja longgar atau membiarkan rambut panjang terurai.',
    ],
    examTrapId:
      'Jebakan ujian Tokutei: "Memakai sarung tangan kain saat mengebor agar tidak terkena geram panas → Benar atau Salah?" Jawabannya: SALAH (×), sarung tangan kain dilarang keras pada mesin berputar!',
  },
  'chip-removal': {
    titleId: 'Aturan Keselamatan Pembersihan Geram / Tatal (切りくず)',
    ruleId:
      'Selalu HENTIKAN MESIN sepenuhnya sebelum membersihkan geram memakai sikat (ブラシ) atau pengait (フック). Dilarang menarik geram dengan tangan kosong dan hindari meniup sembarangan dengan angin kompresor (エアブロー).',
    doList: [
      'Pastikan spindel berhenti total sebelum membersihkan geram.',
      'Gunakan sikat geram, pengait khusus, atau penyedot geram.',
      'Pakai kacamata pelindung (保護メガネ) selama proses pemotongan dan pembersihan.',
    ],
    dontList: [
      'Jangan menarik geram panjang dengan tangan kosong (sangat tajam dan panas).',
      'Jangan membersihkan geram saat mesin masih berputar.',
      'Jangan meniup debu/geram di baju dengan pistol udara (air blow).',
    ],
    examTrapId:
      'Soal sering keluar: Bolehkah membersihkan debu di pakaian kerja memakai pistol udara (エアブロー)? Jawabannya: DILARANG (NG), berisiko melukai mata/telinga atau emboli udara.',
  },
  'eye-protection': {
    titleId: 'Aturan Kacamata Pelindung & Keselamatan Mesin Gerinda',
    ruleId:
      'Wajib memakai kacamata pelindung (保護メガネ) saat memotong atau menggerinda. Untuk mesin gerinda, periksa keretakan batu, jaga celah rest ≤ 3 mm, dan lakukan uji jalan tanpa beban.',
    doList: [
      'Pakai kacamata pelindung rapat (保護メガネ) meskipun sudah memakai kacamata minus.',
      'Uji jalan mesin gerinda ≥ 1 menit setiap hari (≥ 3 menit setelah mengganti batu gerinda baru).',
      'Berdiri agak menyamping saat menyalakan mesin gerinda.',
    ],
    dontList: [
      'Jangan menggerinda menggunakan sisi samping (側面) batu gerinda datar standar.',
      'Jangan berdiri tepat di depan garis putaran batu saat baru dinyalakan.',
    ],
    examTrapId:
      'Hafalkan 2 angka wajib mesin gerinda (研削盤): Uji jalan awal shift ≥ 1 menit; setelah ganti batu baru ≥ 3 menit.',
  },
  loto: {
    titleId: 'Aturan Pemutusan Daya & Lockout-Tagout (LOTO) saat Perawatan',
    ruleId:
      'Saat memeriksa, memperbaiki, atau membersihkan bagian dalam mesin, WAJIB matikan sumber listrik utama (主電源OFF), pasang gembok pribadi (Lockout), dan gantung tanda "Sedang Perawatan" (Tagout).',
    doList: [
      'Matikan sakelar utama dan pastikan semua energi (listrik, hidrolik, pneumatik) sudah nol.',
      'Pasang gembok pribadi dan label peringatan 作業中・電源投入禁止.',
      'Uji tombol start untuk memastikan mesin benar-benar tidak dapat menyala.',
    ],
    dontList: [
      'Jangan hanya menekan tombol berhenti sementara lalu memasukkan tangan ke area berbahaya.',
      'Jangan melepas gembok LOTO milik rekan kerja lain.',
    ],
    examTrapId:
      'Menekan tombol emergency stop (非常停止) saja tidak cukup untuk perawatan dalam — wajib memutus daya utama (主電源遮断) dan memasang kunci/label.',
  },
  'crane-slinging': {
    titleId: 'Aturan Keselamatan Crane & Pemasangan Sling (玉掛け)',
    ruleId:
      'Dilarang keras berdiri atau melintas di bawah beban gantung (吊り荷の下立入禁止). Lakukan angkat uji 10–30 cm (地切り - Jigiri) untuk memeriksa keseimbangan dan rem sebelum memindahkan beban.',
    doList: [
      'Hanya pekerja bersertifikat (玉掛け技能講習) yang boleh memasang sling crane ≥ 1 ton.',
      'Periksa kondisi tali baja (wire rope) dari serabut putus atau karat sebelum digunakan.',
      'Jaga sudut bukaan sling idealnya ≤ 60° agar tegangan tali tidak berlebih.',
    ],
    dontList: [
      'Dilarang melintas atau meletakkan tangan/kaki di bawah beban yang terangkat.',
      'Dilarang menarik beban miring (斜め引き) atau melebihi kapasitas beban (定格荷重).',
    ],
    examTrapId:
      'Semakin besar sudut bukaan 2 cabang sling (つり角度), semakin besar gaya tarik pada tali — standar aman adalah ≤ 60°.',
  },
  '5s-kyt': {
    titleId: 'Dasar Gerakan 5S & Latihan Prediksi Bahaya KYT di Pabrik Mekanik',
    ruleId:
      'Terapkan 5S (整理・整頓・清掃・清潔・躾) untuk mencegah terpeleset dan kesalahan kerja, serta lakukan KYT dan Tunjuk-Sebut (指差呼称) sebelum mengoperasikan mesin.',
    doList: [
      '整理 (Seiri / Ringkas): Pisahkan barang perlu dan tidak perlu, singkirkan yang tidak perlu.',
      '整頓 (Seiton / Rapi): Letakkan barang perlu di tempat tetap agar mudah diambil siapa saja.',
      '清掃 (Seisou / Resik): Segera bersihkan geram dan tumpahan oli di lantai agar tidak licin.',
      '清潔 (Seiketsu / Rawat) & 躾 (Shitsuke / Rajin): Pertahankan 3S pertama menjadi kebiasaan disiplin.',
    ],
    dontList: [
      'Jangan meletakkan kabel, selang udara, atau alat di jalur pejalan kaki (通路).',
      'Jangan menyembunyikan insiden nyaris celaka (ヒヤリハット).',
    ],
    examTrapId:
      'Sering keluar di ujian: 整理 = membuang barang tidak perlu; 整頓 = menata barang perlu di tempat tetap agar mudah dicari.',
  },
};

// ============================================================================
// LOCAL ENGINEERING AGENT (Deterministic Intent + Real Tool Execution)
// ============================================================================
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function extractNumber(text: string, patterns: RegExp[]): number | undefined {
  for (const regex of patterns) {
    const m = text.match(regex);
    if (m && m[1]) {
      const val = Number.parseFloat(m[1].replace(',', '.'));
      if (!Number.isNaN(val)) return val;
    }
  }
  return undefined;
}

function detectMachiningCalc(text: string): CalculateMachiningParamsArgs | null {
  const norm = normalize(text);
  const hasCalcSignal =
    /\b(tinh|cong thuc|vong quay|toc do cat|toc do tien|buoc tien|hitung|rumus|putaran|kecepatan potong|kecepatan pemakanan|pemakanan|rpm|m\/min|mm\/min|切削速度|回転数|送り速度)\b/i.test(
      norm
    ) || /(\b[dvnf]\s*=\s*\d)/i.test(text);

  if (!hasCalcSignal) return null;

  const D = extractNumber(text, [
    /\bD\s*[=:]\s*(\d+(?:[.,]\d+)?)/i,
    /(?:duong kinh|đường kính|diameter|直径|phi|ø|φ)\s*[=:]?\s*(\d+(?:[.,]\d+)?)/i,
    /\bD\s+(\d+(?:[.,]\d+)?)\s*(?:mm)?/i,
  ]);
  const V = extractNumber(text, [
    /\bV\s*[=:]\s*(\d+(?:[.,]\d+)?)/i,
    /(?:toc do cat|tốc độ cắt|kecepatan potong|切削速度)\s*[=:]?\s*(\d+(?:[.,]\d+)?)/i,
    /\bV\s+(\d+(?:[.,]\d+)?)\s*(?:m\/min)?/i,
  ]);
  const N = extractNumber(text, [
    /\bN\s*[=:]\s*(\d+(?:[.,]\d+)?)/i,
    /(?:vong quay|vòng quay|putaran|回転数)\s*[=:]?\s*(\d+(?:[.,]\d+)?)/i,
    /(\d+(?:[.,]\d+)?)\s*(?:rpm|min-1|min⁻¹)/i,
  ]);
  const fz = extractNumber(text, [/\bfz\s*[=:]\s*(\d+(?:[.,]\d+)?)/i]);
  const f = extractNumber(text, [
    /\bf\s*[=:]\s*(\d+(?:[.,]\d+)?)/i,
    /(?:luong chay dao|lượng chạy dao|pemakanan|送り)\s*[=:]?\s*(\d+(?:[.,]\d+)?)/i,
  ]);
  const z = extractNumber(text, [
    /\bz\s*[=:]\s*(\d+(?:[.,]\d+)?)/i,
    /(\d+)\s*(?:me cat|me cắt|rang|răng|gigi|mata|刃)/i,
  ]);

  let target: 'V' | 'N' | 'Vf' = 'N';
  if (
    /(?:vf|tien dao|tiến dao|buoc tien|bước tiến|kecepatan pemakanan|feed rate|送り速度)/i.test(
      norm
    ) ||
    (f !== undefined && N !== undefined) ||
    (fz !== undefined && z !== undefined)
  ) {
    target = 'Vf';
  } else if (
    /(?:tinh\s*v\b|hitung\s*v\b|toc do cat|tốc độ cắt|kecepatan potong|切削速度)/i.test(norm) &&
    V === undefined
  ) {
    target = 'V';
  } else if (
    /(?:tinh\s*n\b|hitung\s*n\b|vong quay|vòng quay|putaran|rpm|回転数)/i.test(norm) &&
    N === undefined
  ) {
    target = 'N';
  } else if (D !== undefined && N !== undefined && V === undefined) {
    target = 'V';
  } else if (D !== undefined && V !== undefined && N === undefined) {
    target = 'N';
  }

  return { target, D, N, V, f, fz, z };
}

function detectDrawingSymbols(text: string): string[] {
  const norm = normalize(text);
  const found: string[] = [];

  const symbolChecks: { key: string; regex: RegExp }[] = [
    { key: 'Ra', regex: /(\bra\b|\brz\b|do nham|nham be mat|kekasaran|表面粗さ)/i },
    { key: 'H7/g6', regex: /(\bh7\b|\bg6\b|h7\/g6|lap ghep|dung sai|toleransi|suaian|はめあい)/i },
    { key: '第三角法', regex: /(第三角法|goc chieu|chieu goc|third angle|sudut ketiga|proyeksi)/i },
    { key: '▽▽▽', regex: /(▽|tam giac|segitiga|仕上げ記号)/i },
    { key: 'Ø', regex: /(ø|φ|\bphi\b|ky hieu duong kinh|simbol diameter|直径記号)/i },
    { key: '⊥', regex: /(⊥|vuong goc|tegak lurus|ketegaklurusan|直角度)/i },
    { key: '//', regex: /(\/\/|∥|song song|sejajar|kesejajaran|平行度)/i },
    { key: '◎', regex: /(◎|dong tam|dong truc|konsentris|kesumbuan|同心度|同軸度)/i },
    { key: '◯', regex: /(◯|do tron|kebulatan|真円度)/i },
    { key: '⏥', regex: /(⏥|do phang|kerataan|平面度)/i },
    { key: '↗', regex: /(↗|do dao|runout|keolengan|円周振れ|振れ)/i },
    { key: 'C', regex: /(vat mep|chamfer|\bc\d+\b|面取り記号)/i },
    { key: 'R', regex: /(ban kinh|jari-jari|\br\d+\b|半径記号)/i },
    { key: 'M', regex: /(ren met|ulir metrik|ky hieu m\b|simbol m\b|\bm\d+\b|メートルねじ)/i },
    { key: '□', regex: /(□|hinh vuong|persegi|正方形)/i },
  ];

  for (const item of symbolChecks) {
    if (item.regex.test(text) || item.regex.test(norm)) {
      found.push(item.key);
    }
  }

  return found.slice(0, 3);
}

function detectSafetyIntent(text: string): boolean {
  const norm = normalize(text);
  return /(an toan|gang tay|may tien|may khoan|phoi|kinh bao ho|loto|lockout|cau truc|moc cap|5s|kyt|hiyari|quy tac|nguy hiem|bao tri|keselamatan|k3|sarung tangan|mesin bubut|mesin bor|mesin frais|geram|tatal|kacamata|pelindung|derek|crane|sling|aturan|bahaya|perawatan|手袋|軍手|切りくず|保護メガネ|玉掛け|クレーン|安全|ロックアウト|研削)/i.test(
    norm
  );
}

function enrichSafetyScenario(text: string): string {
  const norm = normalize(text);
  const hints: string[] = [];
  if (/(sarung tangan|mesin bubut|mesin bor|mesin frais|terlilit)/i.test(norm)) {
    hints.push('găng tay máy tiện 軍手');
  }
  if (/(geram|tatal|chip|air blow|angin kompresor)/i.test(norm)) {
    hints.push('phoi 切りくず');
  }
  if (/(kacamata|pelindung mata|gerinda)/i.test(norm)) {
    hints.push('kính bảo hộ mài 保護メガネ');
  }
  if (/(loto|lockout|gembok|perawatan|matikan listrik)/i.test(norm)) {
    hints.push('loto bảo trì ロックアウト');
  }
  if (/(crane|derek|sling|beban gantung)/i.test(norm)) {
    hints.push('cầu trục 玉掛け');
  }
  if (/(5s|kyt|keselamatan|k3|seiri|seiton)/i.test(norm)) {
    hints.push('5s kyt an toàn');
  }
  return hints.length > 0 ? `${text} (${hints.join(' ')})` : text;
}

function detectQuizIntent(
  text: string
): 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc' | 'all' | null {
  const norm = normalize(text);
  const isQuiz =
    /(cau hoi|on thi|de thi|luyen tap|quiz|test|trac nghiem|thi thu|soal|latihan|ujian|kuis|try ?out|pertanyaan|問題|テスト|練習)/i.test(
      norm
    );
  if (!isQuiz) return null;

  if (/(an toan|safety|kyt|5s|keselamatan|k3|安全)/i.test(norm)) return 'safety';
  if (/(ban ve|drawing|jis|dung sai|gambar|toleransi|製図)/i.test(norm)) return 'drawing';
  if (/(do luong|measuring|panme|thuoc cap|alat ukur|mikrometer|jangka sorong|測定)/i.test(norm))
    return 'measuring';
  if (/(gia cong|machining|tien|phay|cnc|pemesinan|bubut|frais|加工)/i.test(norm))
    return 'machining';
  if (/(vat lieu|nhiet luyen|materials|material|baja|logam|perlakuan panas|材料|熱処理)/i.test(norm))
    return 'materials';
  if (/(qc|chat luong|mutu|kualitas|品質)/i.test(norm)) return 'qc';
  return 'all';
}

function extractVocabQuery(text: string): string | null {
  const explicit = text.match(
    /(?:tra từ vựng|tra từ|từ vựng|nghĩa là gì|là gì|dịch từ|tiếng nhật của|cari kosakata|kosakata|arti kata|arti dari|arti|apa itu|bahasa jepang(?:nya)?|meaning of)\s*[:：]?\s*(.+)/i
  );
  if (explicit && explicit[1]) {
    const cleaned = explicit[1].replace(/[?？!！.。]+$/g, '').trim();
    const normCleaned = normalize(cleaned);
    for (const [idAlias, jpTarget] of Object.entries(ID_VOCAB_ALIASES)) {
      if (normCleaned === idAlias || normCleaned.includes(idAlias)) {
        return jpTarget;
      }
    }
    return cleaned;
  }

  // If message contains Japanese Kana/Kanji
  const jpMatch = text.match(
    /[\u3040-\u30ff\u4e00-\u9faf]+(?:[\s・][\u3040-\u30ff\u4e00-\u9faf]+)*/
  );
  if (jpMatch && jpMatch[0]) {
    return jpMatch[0].trim();
  }

  // Check Indonesian alias dictionary
  const norm = normalize(text);
  for (const [idAlias, jpTarget] of Object.entries(ID_VOCAB_ALIASES)) {
    if (norm.includes(idAlias)) {
      return jpTarget;
    }
  }

  return null;
}

function getPreviousQuestionIds(messages: AgentMessage[]): string[] {
  const ids: string[] = [];
  for (const m of messages) {
    if (!m.toolCalls) continue;
    for (const tc of m.toolCalls) {
      if (
        tc.tool === 'generatePracticeQuestion' &&
        tc.output &&
        typeof tc.output === 'object'
      ) {
        const id = (tc.output as { id?: string }).id;
        if (id) ids.push(id);
      }
    }
  }
  return ids;
}

function runLocalEngineeringAgent(
  messages: AgentMessage[],
  lang: AppLanguage
): AgentRunResult {
  const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
  const text = (lastUserMsg?.content || '').trim();
  const toolCalls: AgentToolCall[] = [];
  const sections: string[] = [];

  if (!text) {
    return {
      reply:
        lang === 'id'
          ? 'Halo! Saya **Tokutei Mekanik AI Sensei (特定技能・機械金属加工 AI先生)**. Silakan ajukan pertanyaan tentang rumus pemesinan, simbol gambar teknik JIS, aturan K3 pabrik, kosakata Jepang–Indonesia, atau minta soal latihan ujian!'
          : 'Xin chào! Tôi là **Tokutei Cơ Khí AI Sensei (特定技能・機械金属加工 AI先生)**. Hãy đặt câu hỏi về công thức gia công, ký hiệu bản vẽ JIS, quy tắc an toàn xưởng, tra từ vựng Nhật–Việt hoặc yêu cầu câu hỏi ôn thi nhé!',
      toolCalls: [],
      mode: 'local',
    };
  }

  // 1. Practice Question Intent
  const quizTopic = detectQuizIntent(text);
  if (quizTopic) {
    const excludeIds = getPreviousQuestionIds(messages);
    const input = { topic: quizTopic, excludeIds };
    const output = generatePracticeQuestion(input);
    toolCalls.push({ tool: 'generatePracticeQuestion', input, output });

    if (lang === 'id') {
      const optionLines = output.options
        .map((o) => `- **${o.label}.** ${o.ja}\n  *(Catatan VI: ${o.vi})*`)
        .join('\n');

      sections.push(
        [
          `### 📝 Soal Latihan Ujian Tokutei Mekanik (${output.category.toUpperCase()} · ${output.difficulty})`,
          `**🇯🇵 Bahasa Jepang:** ${output.questionJa}`,
          `**💡 Konteks Soal:** ${output.questionVi}`,
          '',
          optionLines,
          '',
          `---`,
          `**✅ Jawaban Benar: ${output.correctLabel}**`,
          `**📖 Pembahasan:** ${output.explanationVi}`,
          '',
          `*Ingin latihan lagi? Ketik "Berikan 1 soal latihan tentang keselamatan / gambar JIS / alat ukur / pemesinan"!*`,
        ].join('\n')
      );
    } else {
      const optionLines = output.options
        .map((o) => `- **${o.label}.** ${o.ja}\n  *(${o.vi})*`)
        .join('\n');

      sections.push(
        [
          `### 📝 Câu hỏi luyện thi Tokutei Cơ khí (${output.category.toUpperCase()} · ${output.difficulty})`,
          `**🇯🇵 Tiếng Nhật:** ${output.questionJa}`,
          `**🇻🇳 Tiếng Việt:** ${output.questionVi}`,
          '',
          optionLines,
          '',
          `---`,
          `**✅ Đáp án đúng: ${output.correctLabel}**`,
          `**💡 Giải thích:** ${output.explanationVi}`,
          '',
          `*Muốn luyện thêm? Nhắn "Cho tôi thêm 1 câu hỏi về bản vẽ / đo lường / an toàn / gia công"!*`,
        ].join('\n')
      );
    }

    return { reply: sections.join('\n\n'), toolCalls, mode: 'local' };
  }

  // 2. Machining Parameter Calculation Intent
  const calcArgs = detectMachiningCalc(text);
  if (calcArgs) {
    const output = calculateMachiningParams(calcArgs);
    toolCalls.push({
      tool: 'calculateMachiningParams',
      input: calcArgs as unknown as Record<string, unknown>,
      output,
    });

    if (lang === 'id') {
      if (output.ok) {
        const targetNameId =
          output.target === 'N'
            ? 'Putaran Spindel (主軸回転数)'
            : output.target === 'V'
              ? 'Kecepatan Potong (切削速度)'
              : 'Kecepatan Pemakanan (送り速度)';
        const idSteps = (output.steps ?? []).map((s) =>
          s
            .replace('Công thức:', 'Rumus:')
            .replace('Thay số:', 'Substitusi:')
            .replace('Tính toán:', 'Perhitungan:')
            .replace('Kết quả:', 'Hasil:')
        );
        const noteId =
          output.target === 'N'
            ? `Pada mesin konvensional, pilih tingkat putaran terdekat yang tidak melampaui batas aman chuck/pahat (sekitar ${output.result} min⁻¹).`
            : output.target === 'V'
              ? 'Sesuaikan kecepatan potong V dengan material benda kerja dan jenis pahat (HSS atau Karbida / 超硬).'
              : 'Menaikkan feed rate mempercepat pemesinan, tetapi dapat meningkatkan kekasaran permukaan Ra.';

        sections.push(
          [
            `### ⚙️ Hasil Perhitungan: ${targetNameId}`,
            `**Hasil:** \`${output.result} ${output.unit}\``,
            '',
            '**Langkah Perhitungan:**',
            ...idSteps.map((s) => `- ${s}`),
            '',
            `**🔧 Catatan Praktik & Ujian Tokutei:** ${noteId}`,
          ].join('\n')
        );
      } else {
        sections.push(
          [
            `### ⚙️ Rumus Pemesinan Mekanik`,
            `Parameter belum lengkap untuk menghitung \`${calcArgs.target}\`.`,
            `- **Rumus standar:** \`${output.formula}\``,
            `- Contoh pertanyaan: *"Hitung putaran N jika D=50mm, V=100m/min"* atau *"Hitung kecepatan potong V jika D=40mm, N=800rpm"*.`,
          ].join('\n')
        );
      }
    } else if (output.ok) {
      sections.push(
        [
          `### ⚙️ Kết quả tính toán: ${output.nameVi} — ${output.nameJa}`,
          `**Kết quả:** \`${output.result} ${output.unit}\``,
          '',
          '**Các bước tính chi tiết:**',
          ...(output.steps ?? []).map((s) => `- ${s}`),
          '',
          `**🔧 Lưu ý thực tế & thi Tokutei:** ${output.noteVi}`,
        ].join('\n')
      );
    } else {
      sections.push(
        [
          `### ⚙️ Công thức gia công cơ khí`,
          `${output.error}`,
          `- **Công thức chuẩn:** \`${output.formula}\``,
          `- Ví dụ bạn có thể hỏi: *"Tính vòng quay N khi D=50mm, V=100m/min"* hoặc *"Tính tốc độ cắt V khi D=40mm, N=800rpm"*.`,
        ].join('\n')
      );
    }

    return { reply: sections.join('\n\n'), toolCalls, mode: 'local' };
  }

  // 3. Explicit Vocabulary Lookup Intent
  const normText = normalize(text);
  const isExplicitVocab =
    /(tra tu|tu vung|nghia la gi|dich tu|tieng nhat cua|cari kosakata|kosakata|arti kata|arti dari|apa itu|bahasa jepang)/i.test(
      normText
    );

  if (isExplicitVocab) {
    const query = extractVocabQuery(text) || text;
    const input = { query, limit: 4 };
    const output = lookupMechanicalTerm(input);
    toolCalls.push({ tool: 'lookupMechanicalTerm', input, output });

    if (output.found && output.matches.length > 0) {
      sections.push(formatVocabMatches(output.matches, lang));
      return { reply: sections.join('\n\n'), toolCalls, mode: 'local' };
    }
  }

  // 4. JIS Drawing Symbols Intent
  const symbols = detectDrawingSymbols(text);
  if (
    symbols.length > 0 &&
    !/(gang tay|may tien|phoi|loto|cau truc|sarung tangan|mesin bubut|geram|crane)/i.test(
      normText
    )
  ) {
    for (const sym of symbols) {
      const input = { symbol: sym };
      const output = explainDrawingSymbol(input);
      toolCalls.push({ tool: 'explainDrawingSymbol', input, output });

      if (output.found && output.entry) {
        sections.push(formatDrawingEntry(output.entry, lang));
      }
    }
    if (sections.length > 0) {
      return { reply: sections.join('\n\n---\n\n'), toolCalls, mode: 'local' };
    }
  }

  // 5. Safety Rule Check Intent
  if (detectSafetyIntent(text)) {
    const scenario = enrichSafetyScenario(text);
    const input = { scenario };
    const output = checkSafetyRule(input);
    toolCalls.push({ tool: 'checkSafetyRule', input, output });

    if (output.found && output.rule) {
      sections.push(formatSafetyEntry(output.rule, lang));
      return { reply: sections.join('\n\n'), toolCalls, mode: 'local' };
    }
  }

  // 6. General Vocabulary Lookup Fallback
  const vocabQuery = extractVocabQuery(text) || text;
  const vocabInput = { query: vocabQuery, limit: 4 };
  const vocabOutput = lookupMechanicalTerm(vocabInput);
  toolCalls.push({ tool: 'lookupMechanicalTerm', input: vocabInput, output: vocabOutput });

  if (vocabOutput.found && vocabOutput.matches.length > 0) {
    sections.push(formatVocabMatches(vocabOutput.matches, lang));
    return { reply: sections.join('\n\n'), toolCalls, mode: 'local' };
  }

  // 7. Helpful Guided Overview Fallback
  if (lang === 'id') {
    return {
      reply: [
        `Saya **Tokutei Mekanik AI Sensei (特定技能・機械金属加工 AI先生)**. Belum ditemukan kecocokan persis untuk *"${text}"*, namun saya siap membantu dengan 5 alat teknik langsung:`,
        '',
        '- **⚙️ Hitung Parameter Potong:** *"Hitung putaran N jika D=50mm, V=100m/min"* atau *"Hitung Vf jika f=0.2, N=800"*',
        '- **📐 Jelaskan Simbol Gambar JIS:** *"Jelaskan simbol kekasaran Ra dan toleransi H7"* atau *"Apa itu 第三角法?"*',
        '- **🦺 Cek Aturan K3 Pabrik:** *"Aturan sarung tangan saat mengoperasikan mesin bubut"*, *"Aturan pembersihan geram"*, *"Keselamatan crane 玉掛け"*',
        '- **📖 Cari Kosakata Jepang–Indonesia:** *"Cari kosakata: マイクロメータ"*, *"ノギス"*, *"焼き入れ"*',
        '- **📝 Latihan Soal Ujian Tokutei:** *"Berikan saya 1 soal latihan ujian Tokutei"*',
      ].join('\n'),
      toolCalls,
      mode: 'local',
    };
  }

  return {
    reply: [
      `Tôi là **Tokutei Cơ Khí AI Sensei (特定技能・機械金属加工 AI先生)**. Hiện tại tôi chưa tìm thấy khớp chính xác cho *"${text}"*, nhưng tôi có thể hỗ trợ bạn ngay bằng 5 công cụ kỹ thuật chuyên ngành:`,
      '',
      '- **⚙️ Tính chế độ cắt:** *"Tính vòng quay N khi D=50mm, V=100m/min"* hoặc *"Tính Vf khi f=0.2, N=800"*',
      '- **📐 Giải thích ký hiệu bản vẽ JIS:** *"Giải thích ký hiệu độ nhám Ra và dung sai H7"* hoặc *"第三角法 là gì?"*',
      '- **🦺 Kiểm tra quy tắc an toàn xưởng:** *"Quy tắc đeo găng tay khi đứng máy tiện"*, *"Quy tắc dọn phoi"*, *"An toàn cầu trục 玉掛け"*',
      '- **📖 Tra từ vựng Nhật–Việt (45+ thuật ngữ tủ):** *"Tra từ vựng: マイクロメータ"*, *"ノギス"*, *"焼き入れ"*',
      '- **📝 Luyện câu hỏi trắc nghiệm Tokutei:** *"Cho tôi 1 câu hỏi ôn thi Tokutei"*',
    ].join('\n'),
    toolCalls,
    mode: 'local',
  };
}

function formatVocabMatches(matches: MechanicalTermEntry[], lang: AppLanguage): string {
  const blocks = matches.map((m) => {
    if (lang === 'id') {
      const idInfo = ID_TERM_MEANINGS[m.kanji];
      const lines = [
        `### 📖 ${m.kanji}（${m.reading} / *${m.romaji}*）`,
        `- **Arti Bahasa Indonesia:** **${idInfo?.meaningId ?? m.meaningVi}**`,
        `- **Contoh di Pabrik (JP):** ${m.factoryUsageJa}`,
        `- **Penjelasan:** ${idInfo?.usageId ?? m.factoryUsageVi}`,
      ];
      if (idInfo?.tipId || m.examTip) {
        lines.push(`- **🎯 Tips Ujian Tokutei:** ${idInfo?.tipId ?? m.examTip}`);
      }
      return lines.join('\n');
    }

    const lines = [
      `### 📖 ${m.kanji}（${m.reading} / *${m.romaji}*）`,
      `- **Nghĩa tiếng Việt:** **${m.meaningVi}**`,
      `- **Ví dụ nhà máy (JP):** ${m.factoryUsageJa}`,
      `- **Dịch nghĩa (VI):** ${m.factoryUsageVi}`,
    ];
    if (m.examTip) {
      lines.push(`- **🎯 Mẹo thi Tokutei:** ${m.examTip}`);
    }
    return lines.join('\n');
  });
  return blocks.join('\n\n');
}

function formatDrawingEntry(entry: DrawingSymbolEntry, lang: AppLanguage): string {
  if (lang === 'id') {
    const idInfo = ID_DRAWING_EXPLANATIONS[entry.symbol];
    return [
      `### 📐 Simbol \`${entry.symbol}\` — ${idInfo?.nameId ?? entry.nameVi}`,
      `- **Bahasa Jepang:** ${entry.nameJa}（${entry.reading}）`,
      `- **Kategori:** ${entry.category}`,
      `- **Arti & Fungsi:** ${idInfo?.meaningId ?? entry.meaningVi}`,
      `- **Contoh:** ${entry.example}`,
      `- **🎯 Tips Ujian Tokutei:** ${idInfo?.tipId ?? entry.examTip}`,
    ].join('\n');
  }

  return [
    `### 📐 Ký hiệu \`${entry.symbol}\` — ${entry.nameVi}`,
    `- **Tiếng Nhật:** ${entry.nameJa}（${entry.reading}）`,
    `- **Nhóm:** ${entry.category}`,
    `- **Ý nghĩa:** ${entry.meaningVi}`,
    `- **Ví dụ thực tế:** ${entry.example}`,
    `- **🎯 Mẹo thi Tokutei:** ${entry.examTip}`,
  ].join('\n');
}

function formatSafetyEntry(rule: SafetyRuleEntry, lang: AppLanguage): string {
  if (lang === 'id') {
    const idRule = ID_SAFETY_RULES[rule.id];
    const badge =
      rule.riskLevel === 'CRITICAL'
        ? '🔴 TINGKAT BAHAYA: SANGAT TINGGI (CRITICAL)'
        : rule.riskLevel === 'HIGH'
          ? '🟠 TINGKAT BAHAYA: TINGGI (HIGH)'
          : '🟡 ATURAN DASAR KESELAMATAN (STANDARD)';

    return [
      `### 🦺 ${idRule?.titleId ?? rule.titleVi}`,
      `**${badge}**`,
      `- **Bahasa Jepang:** ${rule.titleJa}（${rule.reading}）`,
      `- **Aturan (JP):** ${rule.ruleJa}`,
      `- **Aturan (ID):** ${idRule?.ruleId ?? rule.ruleVi}`,
      '',
      '**✅ WAJIB DILAKUKAN (厳守):**',
      ...(idRule?.doList ?? rule.doList).map((item) => `- ${item}`),
      '',
      '**❌ DILARANG KERAS (禁止):**',
      ...(idRule?.dontList ?? rule.dontList).map((item) => `- ${item}`),
      '',
      `**🎯 Jebakan Soal Ujian Tokutei:** ${idRule?.examTrapId ?? rule.examTrap}`,
    ].join('\n');
  }

  const badge =
    rule.riskLevel === 'CRITICAL'
      ? '🔴 MỨC ĐỘ NGUY HIỂM: RẤT CAO (CRITICAL)'
      : rule.riskLevel === 'HIGH'
        ? '🟠 MỨC ĐỘ NGUY HIỂM: CAO (HIGH)'
        : '🟡 QUY TẮC NỀN TẢNG (STANDARD)';

  return [
    `### 🦺 ${rule.titleVi}`,
    `**${badge}**`,
    `- **Tiếng Nhật:** ${rule.titleJa}（${rule.reading}）`,
    `- **Nguyên tắc (JP):** ${rule.ruleJa}`,
    `- **Nguyên tắc (VI):** ${rule.ruleVi}`,
    '',
    '**✅ PHẢI LÀM (厳守):**',
    ...rule.doList.map((item) => `- ${item}`),
    '',
    '**❌ TUYỆT ĐỐI CẤM (禁止):**',
    ...rule.dontList.map((item) => `- ${item}`),
    '',
    `**🎯 Bẫy đề thi Tokutei:** ${rule.examTrap}`,
  ].join('\n');
}

// ============================================================================
// MAIN ENTRYPOINT
// ============================================================================
export async function runTokuteiAgent(
  messages: AgentMessage[],
  lang: AppLanguage = 'vi'
): Promise<AgentRunResult> {
  const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.OPENAI_API_KEY;

  if (apiKey && apiKey.trim().length > 0) {
    const cloudResult = await runCloudAgent(messages, apiKey.trim(), lang);
    if (cloudResult) {
      return cloudResult;
    }
  }

  return runLocalEngineeringAgent(messages, lang);
}
