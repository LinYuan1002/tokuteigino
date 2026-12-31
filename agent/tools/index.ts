import type { AppLanguage, LessonCategory } from '@/types/tokutei';
import {
  VOCABULARY,
  OTHER_INDUSTRY_VOCAB,
  OTHER_INDUSTRIES,
  VOCAB_ID_MAP,
  EXAM_QUESTIONS,
  EXAM_QUESTIONS_ID_MAP,
  LESSONS,
  LESSONS_ID_MAP,
  KYT_SCENARIOS,
  KYT_SCENARIOS_ID_MAP,
} from '@/data';

export interface ToolDefinition {
  type: 'function';
  function: {
    name: string;
    description: string;
    parameters: {
      type: 'object';
      properties: Record<string, unknown>;
      required?: string[];
    };
  };
}

export interface LocalizedMechanicalTerm {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaning: string;
  category: string;
  industryId: string;
  industryName: string;
  factoryUsageJa: string;
  factoryUsage: string;
  examTip?: string;
}

export interface DrawingSymbolEntry {
  symbol: string;
  aliases: string[];
  nameJa: string;
  reading: string;
  nameVi: string;
  category: string;
  meaningVi: string;
  example: string;
  examTip: string;
}

export interface LocalizedDrawingSymbol {
  symbol: string;
  nameJa: string;
  reading: string;
  name: string;
  category: string;
  meaning: string;
  example: string;
  examTip: string;
}

export interface SafetyRuleEntry {
  id: string;
  keywords: string[];
  titleJa: string;
  reading: string;
  titleVi: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  ruleJa: string;
  ruleVi: string;
  doList: string[];
  dontList: string[];
  examTrap: string;
}

export interface LocalizedSafetyRule {
  id: string;
  titleJa: string;
  reading: string;
  title: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  ruleJa: string;
  rule: string;
  doList: string[];
  dontList: string[];
  examTrap: string;
}

export interface LocalizedLessonMatch {
  type: 'lesson' | 'kyt';
  id: string;
  category: string;
  titleJa: string;
  reading?: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    content: string;
    keyPoints?: string[];
    warning?: string;
    tip?: string;
  }[];
  countermeasures?: string[];
}

// ============================================================================
// UTILITY: Accent-insensitive normalization for Vietnamese & Indonesian search
// ============================================================================
function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

const OTHER_INDUSTRY_META_MAP = new Map(
  OTHER_INDUSTRIES.map((ind) => [ind.id, ind])
);

const INDUSTRY_KEYWORDS: Record<string, string[]> = {
  mechanical: ['co khi', 'mekanik', 'manufaktur', 'mesin', '機械'],
  food: ['thuc pham', 'makanan', 'minuman', '飲食料品', '食品'],
  restaurant: ['nha hang', 'restoran', 'kuliner', '外食'],
  nursing: ['kaigo', 'dieu duong', 'perawat', 'lansia', '介護'],
  construction: ['xay dung', 'konstruksi', '建設'],
  agriculture: ['nong nghiep', 'pertanian', '農業'],
  building_cleaning: ['ve sinh', 'cleaning', 'gedung', 'ビルクリーニング'],
  shipbuilding: ['dong tau', 'perkapalan', 'kapal', '造船'],
  auto_maintenance: ['o to', 'otomotif', 'bengkel', '自動車整備'],
  aviation: ['hang khong', 'penerbangan', 'bandara', '航空'],
  accommodation: ['khach san', 'perhotelan', 'hotel', '宿泊'],
  fishery: ['ngu nghiep', 'perikanan', 'laut', '漁業'],
  road_transport: ['van tai', 'transportasi', 'sopir', 'truk', '自動車運送'],
  railway: ['duong sat', 'kereta', '鉄道'],
  forestry: ['lam nghiep', 'kehutanan', 'hutan', '林業'],
  wood_industry: ['nganh go', 'kayu', '木材'],
};

// ============================================================================
// 1. UNIFIED 1,500-TERM VOCABULARY LOOKUP (ALL 16 TOKUTEI INDUSTRIES)
// ============================================================================
export function lookupMechanicalTerm(
  args: { query: string; limit?: number; industry?: string },
  lang: AppLanguage = 'vi'
) {
  const rawQuery = (args.query || '').trim();
  const limit = Math.min(Math.max(args.limit ?? 5, 1), 10);
  const totalDictionarySize = VOCABULARY.length + OTHER_INDUSTRY_VOCAB.length;

  if (!rawQuery) {
    return {
      found: false,
      query: rawQuery,
      totalDictionarySize,
      matches: [] as LocalizedMechanicalTerm[],
      message:
        lang === 'id'
          ? 'Silakan masukkan kata kunci Bahasa Jepang (Kanji/Kana/Romaji), Bahasa Indonesia, atau nama bidang Tokutei (misalnya: マイクロメータ, 巻き込まれ, Kaigo, HACCP).'
          : 'Vui lòng nhập từ khóa tiếng Nhật (Kanji/Kana/Romaji) hoặc tiếng Việt cần tra.',
    };
  }

  const normQuery = normalizeText(rawQuery);
  const tokens = normQuery
    .split(/[\s,、・/()（）]+/)
    .filter((t) => t.length >= 2);

  // Detect optional industry filter mentioned in query or args
  let preferredIndustry = args.industry ? normalizeText(args.industry) : '';
  if (!preferredIndustry) {
    for (const [indId, kws] of Object.entries(INDUSTRY_KEYWORDS)) {
      if (kws.some((kw) => normQuery.includes(normalizeText(kw)))) {
        preferredIndustry = indId;
        break;
      }
    }
  }

  interface ScoredCandidate {
    score: number;
    entry: LocalizedMechanicalTerm;
  }

  const candidates: ScoredCandidate[] = [];

  // Search Mechanical Vocabulary (300 terms)
  for (const item of VOCABULARY) {
    const idMap = VOCAB_ID_MAP[item.id];
    const meaningId = item.meaningId ?? idMap?.meaningId ?? item.romaji;
    const exampleId = item.exampleId ?? idMap?.exampleId ?? item.exampleJa;
    const examTipId = item.examTipId ?? idMap?.examTipId;

    const normKanji = normalizeText(item.kanji);
    const normReading = normalizeText(item.reading);
    const normRomaji = normalizeText(item.romaji);
    const normVi = normalizeText(item.meaningVi);
    const normId = normalizeText(meaningId);
    const normExId = normalizeText(exampleId);

    let score = 0;
    if (normKanji === normQuery || normReading === normQuery || normRomaji === normQuery) {
      score += 120;
    } else if (
      normKanji.includes(normQuery) ||
      normReading.includes(normQuery) ||
      normRomaji.includes(normQuery)
    ) {
      score += 85;
    } else if (normId === normQuery || normVi === normQuery) {
      score += 95;
    } else if (normId.includes(normQuery) || normVi.includes(normQuery)) {
      score += 70;
    } else if (normQuery.includes(normKanji) && normKanji.length >= 2) {
      score += 75;
    } else if (normQuery.includes(normRomaji) && normRomaji.length >= 3) {
      score += 65;
    } else if (tokens.length > 0) {
      const haystacks = [normKanji, normReading, normRomaji, normId, normVi, normExId];
      for (const tok of tokens) {
        if (haystacks.some((h) => h.includes(tok))) {
          score += 22;
        }
      }
    }

    if (score > 0) {
      // Slight priority boost for mechanical unless another industry was explicitly named
      if (!preferredIndustry || preferredIndustry === 'mechanical') {
        score += 8;
      }
      candidates.push({
        score,
        entry: {
          id: item.id,
          kanji: item.kanji,
          reading: item.reading,
          romaji: item.romaji,
          meaning: lang === 'id' ? meaningId : item.meaningVi,
          category: item.category,
          industryId: 'mechanical',
          industryName:
            lang === 'id'
              ? 'Manufaktur & Mesin (機械金属加工)'
              : 'Cơ khí & Gia công kim loại (機械金属加工)',
          factoryUsageJa: item.exampleJa,
          factoryUsage: lang === 'id' ? exampleId : item.exampleVi,
          examTip: lang === 'id' ? examTipId : item.examTip,
        },
      });
    }
  }

  // Search 15 Other Tokutei Industries Vocabulary (1,200 terms)
  for (const item of OTHER_INDUSTRY_VOCAB) {
    const idMap = VOCAB_ID_MAP[item.id];
    const meta = OTHER_INDUSTRY_META_MAP.get(item.industry);
    const meaningId = item.meaningId ?? idMap?.meaningId ?? item.romaji;
    const exampleId = item.exampleId ?? idMap?.exampleId ?? item.exampleJa;
    const examTipId = item.examTipId ?? idMap?.examTipId;
    const indTitleId = meta?.titleId ?? item.industry;
    const indTitleVi = meta?.titleVi ?? item.industry;
    const indTitleJa = meta?.titleJa ?? '';

    const normKanji = normalizeText(item.kanji);
    const normReading = normalizeText(item.reading);
    const normRomaji = normalizeText(item.romaji);
    const normVi = normalizeText(item.meaningVi);
    const normId = normalizeText(meaningId);
    const normInd = normalizeText(`${indTitleId} ${indTitleVi} ${indTitleJa} ${item.industry}`);

    let score = 0;
    if (normKanji === normQuery || normReading === normQuery || normRomaji === normQuery) {
      score += 118;
    } else if (
      normKanji.includes(normQuery) ||
      normReading.includes(normQuery) ||
      normRomaji.includes(normQuery)
    ) {
      score += 82;
    } else if (normId === normQuery || normVi === normQuery) {
      score += 92;
    } else if (normId.includes(normQuery) || normVi.includes(normQuery)) {
      score += 68;
    } else if (normQuery.includes(normKanji) && normKanji.length >= 2) {
      score += 72;
    } else if (normQuery.includes(normRomaji) && normRomaji.length >= 3) {
      score += 62;
    } else if (tokens.length > 0) {
      const haystacks = [normKanji, normReading, normRomaji, normId, normVi, normInd];
      let matchedTokens = 0;
      for (const tok of tokens) {
        if (haystacks.some((h) => h.includes(tok))) {
          matchedTokens++;
          score += 20;
        }
      }
      // If only the industry keyword matched (e.g., "Kaigo"), still allow top terms from that industry
      if (matchedTokens === 0 && preferredIndustry === item.industry) {
        score += 15;
      }
    }

    if (preferredIndustry && preferredIndustry === item.industry && score > 0) {
      score += 25;
    }

    if (score > 0) {
      candidates.push({
        score,
        entry: {
          id: item.id,
          kanji: item.kanji,
          reading: item.reading,
          romaji: item.romaji,
          meaning: lang === 'id' ? meaningId : item.meaningVi,
          category: item.industry,
          industryId: item.industry,
          industryName:
            lang === 'id'
              ? `${indTitleId} (${indTitleJa})`
              : `${indTitleVi} (${indTitleJa})`,
          factoryUsageJa: item.exampleJa,
          factoryUsage: lang === 'id' ? exampleId : item.exampleVi,
          examTip: lang === 'id' ? examTipId : item.examTip,
        },
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  // Deduplicate by kanji+industry
  const seen = new Set<string>();
  const matches: LocalizedMechanicalTerm[] = [];
  for (const c of candidates) {
    const key = `${c.entry.kanji}::${c.entry.industryId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    matches.push(c.entry);
    if (matches.length >= limit) break;
  }

  return {
    found: matches.length > 0,
    query: rawQuery,
    totalDictionarySize,
    industriesCovered: 16,
    matches,
  };
}

// ============================================================================
// 2. EXPLAIN TOKUTEI LESSON & KYT SCENARIO (12 LESSONS + 4 KYT SCENARIOS)
// ============================================================================
export function explainTokuteiLesson(
  args: { query: string; category?: LessonCategory },
  lang: AppLanguage = 'vi'
) {
  const rawQuery = (args.query || '').trim();
  const normQuery = normalizeText(rawQuery);
  const tokens = normQuery
    .split(/[\s,、・/()（）?!]+/)
    .filter((t) => t.length >= 2);

  if (!rawQuery && !args.category) {
    return {
      found: false,
      query: rawQuery,
      totalLessons: LESSONS.length,
      totalKytScenarios: KYT_SCENARIOS.length,
      message:
        lang === 'id'
          ? 'Masukkan topik materi yang ingin dipelajari (contoh: 5S, KYT, jangka sorong, mikrometer, proyeksi sudut ketiga, CNC G00/G01, SS400/S45C, perlakuan panas, 7 alat QC, Horenso).'
          : 'Vui lòng nhập chủ đề bài học muốn giải thích (ví dụ: 5S, KYT, thước cặp, panme, CNC G00/G01, SS400/S45C, nhiệt luyện, 7 công cụ QC).',
    };
  }

  interface LessonCandidate {
    score: number;
    match: LocalizedLessonMatch;
  }

  const candidates: LessonCandidate[] = [];

  // Score all 12 lessons
  for (const lesson of LESSONS) {
    if (args.category && lesson.category !== args.category) continue;

    const idTrans = LESSONS_ID_MAP[lesson.id];
    const title = lang === 'id' ? (idTrans?.titleId ?? lesson.titleJa) : lesson.titleVi;
    const summary = lang === 'id' ? (idTrans?.summaryId ?? lesson.titleJa) : lesson.summary;

    const localizedSections = lesson.sections.map((sec, idx) => {
      const idSec = idTrans?.sections[idx];
      if (lang === 'id' && idSec) {
        return {
          heading: idSec.headingId,
          content: idSec.contentId,
          keyPoints: idSec.keyPointsId,
          warning: idSec.warningId,
          tip: idSec.tipId,
        };
      }
      return {
        heading: sec.heading,
        content: sec.content,
        keyPoints: sec.keyPoints,
        warning: sec.warning,
        tip: sec.tip,
      };
    });

    const searchableTitle = normalizeText(
      `${lesson.titleJa} ${lesson.reading} ${lesson.titleVi} ${idTrans?.titleId ?? ''} ${lesson.category}`
    );
    const searchableBody = normalizeText(
      `${lesson.summary} ${idTrans?.summaryId ?? ''} ${localizedSections
        .map((s) => `${s.heading} ${s.content} ${(s.keyPoints ?? []).join(' ')}`)
        .join(' ')}`
    );

    let score = 0;
    if (args.category && lesson.category === args.category) score += 15;
    if (normQuery && searchableTitle.includes(normQuery)) score += 90;
    if (normQuery && searchableBody.includes(normQuery)) score += 50;

    for (const tok of tokens) {
      if (searchableTitle.includes(tok)) score += 30;
      else if (searchableBody.includes(tok)) score += 12;
    }

    // Score individual sections to surface the most relevant 2 sections
    const scoredSections = localizedSections
      .map((sec, idx) => {
        const sText = normalizeText(
          `${sec.heading} ${sec.content} ${(sec.keyPoints ?? []).join(' ')}`
        );
        let sScore = 0;
        if (normQuery && sText.includes(normQuery)) sScore += 40;
        for (const tok of tokens) {
          if (normalizeText(sec.heading).includes(tok)) sScore += 25;
          else if (sText.includes(tok)) sScore += 10;
        }
        return { sec, sScore, idx };
      })
      .sort((a, b) => b.sScore - a.sScore || a.idx - b.idx);

    const bestSections = scoredSections.slice(0, 2).map((s) => s.sec);
    score += Math.min(scoredSections[0]?.sScore ?? 0, 50);

    if (score > 0) {
      candidates.push({
        score,
        match: {
          type: 'lesson',
          id: lesson.id,
          category: lesson.category,
          titleJa: lesson.titleJa,
          reading: lesson.reading,
          title,
          summary,
          sections: bestSections,
        },
      });
    }
  }

  // Score all 4 KYT scenarios when query mentions KYT or hazard
  const kytBoost = /(kyt|bahaya|nguy hiem|skenario|tinh huong|危険予知)/i.test(normQuery) ? 20 : 0;
  for (const scenario of KYT_SCENARIOS) {
    const idTrans = KYT_SCENARIOS_ID_MAP[scenario.id];
    const title = lang === 'id' ? (idTrans?.titleId ?? scenario.titleJa) : scenario.titleVi;
    const desc =
      lang === 'id' ? (idTrans?.descriptionId ?? scenario.titleJa) : scenario.descriptionVi;
    const area =
      lang === 'id' ? (idTrans?.machineOrAreaId ?? scenario.machineOrArea) : scenario.machineOrArea;
    const countermeasures =
      lang === 'id'
        ? (idTrans?.countermeasuresId ?? [])
        : scenario.countermeasuresVi;

    const realHazards = scenario.hazards
      .filter((h) => h.isRealHazard)
      .map((h) => {
        const idH = idTrans?.hazards[h.id];
        return lang === 'id'
          ? `${idH?.labelId ?? h.labelJa} (${h.labelJa}): ${idH?.explanationId ?? ''}`
          : `${h.labelVi} (${h.labelJa}): ${h.explanationVi}`;
      });

    const searchable = normalizeText(
      `${scenario.titleJa} ${scenario.titleVi} ${idTrans?.titleId ?? ''} ${area} ${desc}`
    );

    let score = kytBoost;
    if (normQuery && searchable.includes(normQuery)) score += 60;
    for (const tok of tokens) {
      if (searchable.includes(tok)) score += 18;
    }

    if (score >= 30) {
      candidates.push({
        score,
        match: {
          type: 'kyt',
          id: scenario.id,
          category: 'safety',
          titleJa: scenario.titleJa,
          title,
          summary: `${area} — ${desc}`,
          sections: [
            {
              heading:
                lang === 'id'
                  ? 'Potensi Bahaya Utama yang Harus Diwaspadai'
                  : 'Các mối nguy chính cần nhận diện',
              content: desc,
              keyPoints: realHazards,
            },
          ],
          countermeasures,
        },
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  if (candidates.length === 0) {
    return {
      found: false,
      query: rawQuery,
      totalLessons: LESSONS.length,
      totalKytScenarios: KYT_SCENARIOS.length,
      message:
        lang === 'id'
          ? `Belum ditemukan materi pelajaran yang cocok untuk "${rawQuery}".`
          : `Chưa tìm thấy bài học phù hợp cho "${rawQuery}".`,
    };
  }

  return {
    found: true,
    query: rawQuery,
    totalLessons: LESSONS.length,
    totalKytScenarios: KYT_SCENARIOS.length,
    match: candidates[0].match,
    relatedTitles: candidates.slice(1, 3).map((c) => ({
      id: c.match.id,
      title: c.match.title,
      titleJa: c.match.titleJa,
    })),
  };
}

// ============================================================================
// 3. JIS DRAWING SYMBOLS DICTIONARY (16 SYMBOLS)
// ============================================================================
const DRAWING_SYMBOLS: DrawingSymbolEntry[] = [
  {
    symbol: '第三角法',
    aliases: ['third angle', 'góc chiếu thứ 3', 'góc chiếu thứ ba', 'daisankakuhou', 'chiếu góc 3', 'proyeksi sudut ketiga', 'sudut ketiga'],
    nameJa: '第三角法',
    reading: 'だいさんかくほう',
    nameVi: 'Phương pháp chiếu góc thứ ba',
    category: 'Phương pháp chiếu (投影法)',
    meaningVi:
      'Tiêu chuẩn vẽ bản vẽ cơ khí JIS tại Nhật. Hình chiếu đặt cùng phía với hướng nhìn: nhìn từ trên vẽ phía trên (平面図), nhìn từ phải vẽ bên phải (右側面図).',
    example: 'Ký hiệu biểu tượng: hai vòng tròn đồng tâm nằm bên trái, hình nón cụt (đáy nhỏ hướng về vòng tròn) nằm bên phải.',
    examTip: 'Nhớ mẹo: "Nhìn phía nào đặt phía đó". Khác với góc chiếu thứ nhất (第一角法 - châu Âu).',
  },
  {
    symbol: 'Ø (φ)',
    aliases: ['ø', 'φ', 'phi', 'đường kính', 'duong kinh', 'diameter', 'まる'],
    nameJa: '直径記号（まる・ファイ）',
    reading: 'ちょっけいきごう',
    nameVi: 'Ký hiệu đường kính',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị đường kính của mặt trụ tròn hoặc lỗ tròn, đặt trước con số kích thước.',
    example: 'Ø20 = Đường kính 20 mm; 4-Ø8 = 4 lỗ đường kính 8 mm.',
    examTip: 'SØ (hoặc SR) là đường kính (bán kính) hình cầu (球の直径・半径).',
  },
  {
    symbol: 'R',
    aliases: ['r', 'bán kính', 'ban kinh', 'radius', 'bo góc', 'jari-jari'],
    nameJa: '半径記号（アール）',
    reading: 'はんけいきごう',
    nameVi: 'Ký hiệu bán kính',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị bán kính của cung tròn hoặc góc bo tròn, đặt trước giá trị số.',
    example: 'R5 = Bo tròn bán kính 5 mm; CR5 = Bán kính được kiểm soát chặt.',
    examTip: 'Khi vẽ cung tròn hoàn chỉnh (cả vòng tròn) phải ghi Ø, chỉ ghi R cho cung tròn không khép kín hoặc góc bo.',
  },
  {
    symbol: 'C',
    aliases: ['c', 'chamfer', 'vát mép', 'vat mep', '面取り'],
    nameJa: '45度面取り記号（シー）',
    reading: 'めんとりきごう',
    nameVi: 'Ký hiệu vát mép 45°',
    category: 'Gia công mép (面取り)',
    meaningVi: 'Biểu thị vát mép góc 45 độ với chiều rộng cạnh vát bằng con số theo sau.',
    example: 'C2 = Vát mép 2 mm × 45°. Nếu góc khác 45° phải ghi rõ, ví dụ 2×30°.',
    examTip: 'Ký hiệu C CHỈ dùng cho góc 45 độ. Không dùng C cho góc 30° hay 60°.',
  },
  {
    symbol: 'M',
    aliases: ['m', 'ren', 'metric', 'ulir', 'ねじ', 'thread', 'm8', 'm10'],
    nameJa: 'メートルねじ記号',
    reading: 'めーとるねじきごう',
    nameVi: 'Ký hiệu ren hệ mét (ISO Metric Thread)',
    category: 'Ren (ねじ)',
    meaningVi: 'Biểu thị ren hệ mét với đường kính danh nghĩa theo sau. Nếu là ren bước mịn (細目ねじ) sẽ ghi thêm × bước ren.',
    example: 'M10 = Ren mét đường kính 10 mm bước thô (P=1.5); M10×1.25 = Ren bước mịn P=1.25 mm.',
    examTip: 'Lỗ khoan dẫn (下穴径) trước khi ta-rô tính xấp xỉ: Đường kính danh nghĩa - Bước ren (ví dụ M8×1.25 -> khoan Ø6.8 mm).',
  },
  {
    symbol: 'Ra',
    aliases: ['ra', 'rz', 'độ nhám', 'do nham', 'nhám', 'kekasaran', 'roughness', '表面粗さ'],
    nameJa: '算術平均粗さ（表面性状）',
    reading: 'さんじゅつへいきんあらさ',
    nameVi: 'Độ nhám trung bình số học Ra (µm)',
    category: 'Độ nhám bề mặt (表面粗さ)',
    meaningVi:
      'Chỉ số tiêu chuẩn JIS biểu thị độ nhám bề mặt theo đơn vị micromet (µm). Giá trị Ra càng nhỏ thì bề mặt càng mịn và yêu cầu gia công tinh (tiện tinh, mài) càng cao.',
    example: 'Ra 12.5 (gia công thô), Ra 3.2 (gia công trung bình), Ra 1.6 (gia công tinh), Ra 0.4 (mài tinh).',
    examTip: 'Cẩn thận bẫy thi: Ra 1.6 MỊN HƠN Ra 6.3. Nếu có vòng tròn nhỏ trong dấu căn (○) nghĩa là KHÔNG được cắt gọt (除去加工しない).',
  },
  {
    symbol: '▽▽▽',
    aliases: ['▽', '▽▽', '▽▽▽', 'tam giác', 'tam giac', 'segitiga', 'sankaku', '仕上げ記号'],
    nameJa: '旧仕上げ記号（三角記号）',
    reading: 'きゅうしあげきごう',
    nameVi: 'Ký hiệu độ nhám cũ (hình tam giác)',
    category: 'Độ nhám bề mặt (旧JIS)',
    meaningVi:
      'Ký hiệu JIS cũ vẫn gặp trên nhiều bản vẽ nhà máy Nhật: ▽ (thô ~Ra 25), ▽▽ (bán tinh ~Ra 6.3), ▽▽▽ (tinh ~Ra 1.6), ▽▽▽▽ (siêu tinh ~Ra 0.2).',
    example: 'Nhiều dấu ▽ hơn = bề mặt mịn hơn.',
    examTip: 'Đề thi Tokutei rất hay quy đổi: ▽▽ ≈ Ra 6.3, ▽▽▽ ≈ Ra 1.6.',
  },
  {
    symbol: 'H7/g6',
    aliases: ['h7', 'g6', 'h7/g6', 'dung sai', 'lắp ghép', 'lap ghep', 'toleransi', 'suaian', 'はめあい', 'fit', 'tolerance'],
    nameJa: 'はめあい公差（穴基準すきまばめ）',
    reading: 'はめあいこうさ',
    nameVi: 'Dung sai lắp ghép theo hệ thống lỗ (lắp lỏng)',
    category: 'Dung sai & Lắp ghép (公差・はめあい)',
    meaningVi:
      'Chữ IN HOA (H7) biểu thị dung sai LỖ (穴), chữ THƯỜNG (g6) biểu thị dung sai TRỤC (軸). Số 7, 6 là cấp chính xác IT (số càng nhỏ càng chính xác). H7/g6 là lắp lỏng chính xác (すきまばめ).',
    example: 'Ø20 H7/g6: Lỗ 20 (+0.021 / 0), Trục 20 (-0.007 / -0.020) -> luôn có khe hở nhỏ để trượt êm.',
    examTip: 'Mẹo nhớ cực nhanh: HOA = Lỗ (H7), thường = Trục (g6). Số IT càng nhỏ dung sai càng hẹp (IT6 chính xác hơn IT7).',
  },
  {
    symbol: '⊥',
    aliases: ['⊥', 'vuông góc', 'vuong goc', 'tegak lurus', 'ketegaklurusan', 'perpendicularity', '直角度'],
    nameJa: '直角度',
    reading: 'ちょっかくど',
    nameVi: 'Độ vuông góc (Perpendicularity)',
    category: 'Dung sai hình học — Định hướng (姿勢公差)',
    meaningVi: 'Quy định sai lệch cho phép về góc 90° của một mặt hoặc đường tâm so với chuẩn (Datum A).',
    example: '[ ⊥ | 0.02 | A ] = Mặt này phải vuông góc với chuẩn A trong phạm vi 0.02 mm.',
    examTip: 'Độ vuông góc BẮT BUỘC phải có mặt chuẩn (データム - Datum như A, B).',
  },
  {
    symbol: '//',
    aliases: ['//', '∥', 'song song', 'sejajar', 'kesejajaran', 'parallelism', '平行度'],
    nameJa: '平行度',
    reading: 'へいこうど',
    nameVi: 'Độ song song (Parallelism)',
    category: 'Dung sai hình học — Định hướng (姿勢公差)',
    meaningVi: 'Quy định sai lệch song song cho phép giữa bề mặt hoặc trục được chỉ định với chuẩn Datum.',
    example: '[ // | 0.05 | A ] = Bề mặt phải nằm giữa hai mặt phẳng song song với chuẩn A cách nhau 0.05 mm.',
    examTip: 'Luôn đi kèm Datum (chuẩn). Đo kiểm thường dùng đồng hồ so (ダイヤルゲージ) trên bàn rà phẳng.',
  },
  {
    symbol: '◎',
    aliases: ['◎', 'đồng tâm', 'dong tam', 'konsentris', 'kesumbuan', 'concentricity', '同軸度', '同心度'],
    nameJa: '同心度・同軸度',
    reading: 'どうしんど・どうじくど',
    nameVi: 'Độ đồng tâm / Độ đồng trục',
    category: 'Dung sai hình học — Vị trí (位置公差)',
    meaningVi: 'Quy định độ lệch cho phép giữa tâm đường tròn (hoặc đường trục) so với trục chuẩn Datum.',
    example: '[ ◎ | Ø0.03 | A ] = Trục bậc nhỏ phải đồng trục với trục chuẩn A trong hình trụ đường kính 0.03 mm.',
    examTip: 'Luôn cần Datum. Phân biệt với độ đảo tròn (↗ 円周振れ) vốn đo dễ hơn bằng đồng hồ so khi quay trục.',
  },
  {
    symbol: '◯',
    aliases: ['◯', '○', 'độ tròn', 'do tron', 'kebulatan', 'roundness', 'circularity', '真円度'],
    nameJa: '真円度',
    reading: 'しんえんど',
    nameVi: 'Độ tròn (Circularity / Roundness)',
    category: 'Dung sai hình học — Hình dạng (形状公差)',
    meaningVi: 'Quy định mức độ sai lệch của mặt cắt ngang hình tròn so với đường tròn hình học lý tưởng.',
    example: '[ ◯ | 0.01 ] = Mặt cắt tròn phải nằm giữa 2 đường tròn đồng tâm cách nhau 0.01 mm.',
    examTip: 'Độ tròn (◯) và Độ phẳng (⏥) là dung sai HÌNH DẠNG nên KHÔNG có Datum chuẩn.',
  },
  {
    symbol: '⏥',
    aliases: ['⏥', 'độ phẳng', 'do phang', 'kerataan', 'flatness', '平面度'],
    nameJa: '平面度',
    reading: 'へいめんど',
    nameVi: 'Độ phẳng (Flatness)',
    category: 'Dung sai hình học — Hình dạng (形状公差)',
    meaningVi: 'Quy định độ lồi lõm tối đa cho phép của một bề mặt phẳng so với mặt phẳng lý tưởng.',
    example: '[ ⏥ | 0.02 ] = Toàn bộ bề mặt nằm giữa 2 mặt phẳng song song cách nhau 0.02 mm.',
    examTip: 'Không cần Datum vì chỉ đánh giá hình dạng của chính bề mặt đó.',
  },
  {
    symbol: '↗',
    aliases: ['↗', 'độ đảo', 'do dao', 'runout', 'keolengan', '振れ', '円周振れ'],
    nameJa: '円周振れ',
    reading: 'えんしゅうぶれ',
    nameVi: 'Độ đảo hướng kính / độ đảo tròn (Circular Runout)',
    category: 'Dung sai hình học — Độ đảo (振れ公差)',
    meaningVi: 'Sai lệch dao động tối đa trên đồng hồ so khi quay chi tiết 1 vòng quanh trục chuẩn Datum.',
    example: '[ ↗ | 0.03 | A ] = Khi quay quanh trục A, kim đồng hồ so dao động tối đa 0.03 mm.',
    examTip: 'Ký hiệu 1 mũi tên (↗) là độ đảo tròn (円周振れ); 2 mũi tên (↗↗) là độ đảo toàn phần (全振れ).',
  },
  {
    symbol: '□',
    aliases: ['□', 'hình vuông', 'hinh vuong', 'persegi', 'square', '正方形'],
    nameJa: '正方形の辺記号',
    reading: 'せいほうけいのへんきごう',
    nameVi: 'Ký hiệu cạnh hình vuông',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị mặt cắt là hình vuông có chiều dài mỗi cạnh bằng số phía sau.',
    example: '□20 = Mặt cắt vuông 20 mm × 20 mm.',
    examTip: 'Giúp giảm bớt một hình chiếu khi thể hiện thanh vuông hoặc đầu trục vuông.',
  },
  {
    symbol: 't',
    aliases: ['t', 'độ dày', 'do day', 'ketebalan', 'thickness', '板厚'],
    nameJa: '板厚記号（ティー）',
    reading: 'いたあつきごう',
    nameVi: 'Ký hiệu độ dày tấm (Thickness)',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị chiều dày của chi tiết dạng tấm phẳng.',
    example: 't=3.2 hoặc t3.2 = Tấm kim loại dày 3.2 mm.',
    examTip: 'Thường ghi bên cạnh hình chiếu chính hoặc trong khung chú thích để không cần vẽ thêm hình chiếu cạnh.',
  },
];

const DRAWING_SYMBOLS_ID: Record<
  string,
  { nameId: string; categoryId: string; meaningId: string; exampleId: string; examTipId: string }
> = {
  '第三角法': {
    nameId: 'Proyeksi Sudut Ketiga (Third-Angle Projection)',
    categoryId: 'Metode Proyeksi (投影法)',
    meaningId:
      'Standar gambar teknik mesin JIS di Jepang. Pandangan ditempatkan sesuai sisi arah pengamatan: dilihat dari atas digambar di atas (平面図), dilihat dari kanan digambar di kanan (右側面図).',
    exampleId: 'Simbol standar: dua lingkaran konsentris di sebelah kiri, kerucut terpancung (sisi kecil menghadap lingkaran) di sebelah kanan.',
    examTipId: 'Ingat prinsip: "Lihat dari sisi mana, tempatkan di sisi itu." Berbeda dengan proyeksi sudut pertama (第一角法 - Eropa).',
  },
  'Ø (φ)': {
    nameId: 'Simbol Diameter',
    categoryId: 'Dimensi Geometris (寸法記号)',
    meaningId: 'Menunjukkan diameter permukaan silinder atau lubang lingkaran, ditulis di depan angka ukuran.',
    exampleId: 'Ø20 = Diameter 20 mm; 4-Ø8 = 4 lubang berdiameter 8 mm.',
    examTipId: 'SØ (atau SR) menunjukkan diameter (atau jari-jari) bentuk bola (球の直径・半径).',
  },
  R: {
    nameId: 'Simbol Jari-jari (Radius)',
    categoryId: 'Dimensi Geometris (寸法記号)',
    meaningId: 'Menunjukkan jari-jari busur lingkaran atau sudut lengkung (fillet), ditulis di depan angka nilai.',
    exampleId: 'R5 = Radius lengkung 5 mm; CR5 = Radius yang dikontrol ketat.',
    examTipId: 'Untuk lingkaran penuh gunakan Ø; R hanya digunakan untuk busur tidak penuh atau sudut fillet.',
  },
  C: {
    nameId: 'Simbol Chamfer 45° (面取り)',
    categoryId: 'Pemesinan Tepi (面取り)',
    meaningId: 'Menunjukkan pemotongan sudut miring (chamfer) 45° dengan lebar sisi sesuai angka di belakangnya.',
    exampleId: 'C2 = Chamfer 2 mm × 45°. Jika sudut bukan 45°, wajib ditulis jelas misalnya 2×30°.',
    examTipId: 'Simbol C HANYA dipakai untuk sudut 45°. Jangan gunakan C untuk sudut 30° atau 60°.',
  },
  M: {
    nameId: 'Simbol Ulir Metrik ISO (ISO Metric Thread)',
    categoryId: 'Ulir (ねじ)',
    meaningId: 'Menunjukkan ulir metrik dengan diameter nominal. Jika ulir halus (細目ねじ), ditambahkan × pitch.',
    exampleId: 'M10 = Ulir metrik Ø10 mm ulir kasar (P=1.5); M10×1.25 = Ulir halus P=1.25 mm.',
    examTipId: 'Lubang bor awal (下穴径) sebelum tap ≈ Diameter nominal − Pitch (contoh: M8×1.25 → bor Ø6.8 mm).',
  },
  Ra: {
    nameId: 'Kekasaran Permukaan Rata-rata Aritmetika Ra (µm)',
    categoryId: 'Kekasaran Permukaan (表面粗さ)',
    meaningId:
      'Indeks standar JIS untuk tingkat kekasaran permukaan dalam mikrometer (µm). Semakin kecil nilai Ra, permukaan semakin halus dan menuntut proses finishing lebih tinggi.',
    exampleId: 'Ra 12.5 (pemotongan kasar), Ra 3.2 (sedang), Ra 1.6 (halus), Ra 0.4 (gerinda halus).',
    examTipId: 'Jebakan ujian: Ra 1.6 LEBIH HALUS daripada Ra 6.3. Lingkaran kecil di dalam tanda akar (○) berarti DILARANG dipotong (除去加工しない).',
  },
  '▽▽▽': {
    nameId: 'Simbol Kekasaran JIS Lama (Tanda Segitiga)',
    categoryId: 'Kekasaran Permukaan (旧JIS)',
    meaningId:
      'Simbol JIS lama yang masih ditemui di gambar pabrik Jepang: ▽ (kasar ~Ra 25), ▽▽ (semi-halus ~Ra 6.3), ▽▽▽ (halus ~Ra 1.6), ▽▽▽▽ (sangat halus ~Ra 0.2).',
    exampleId: 'Semakin banyak tanda ▽ = permukaan semakin halus.',
    examTipId: 'Konversi favorit ujian Tokutei: ▽▽ ≈ Ra 6.3 dan ▽▽▽ ≈ Ra 1.6.',
  },
  'H7/g6': {
    nameId: 'Toleransi Suaian Basis Lubang (Suaian Longgar)',
    categoryId: 'Toleransi & Suaian (公差・はめあい)',
    meaningId:
      'Huruf KAPITAL (H7) menunjukkan toleransi LUBANG (穴), huruf kecil (g6) menunjukkan toleransi POROS (軸). Angka 7 & 6 adalah kelas presisi IT (semakin kecil semakin presisi). H7/g6 menghasilkan suaian longgar presisi (すきまばめ).',
    exampleId: 'Ø20 H7/g6: Lubang 20 (+0.021 / 0), Poros 20 (−0.007 / −0.020) → selalu ada celah kecil agar meluncur halus.',
    examTipId: 'Tips cepat: KAPITAL = Lubang (H7), huruf kecil = Poros (g6). Kelas IT6 lebih presisi daripada IT7.',
  },
  '⊥': {
    nameId: 'Ketegaklurusan (Perpendicularity)',
    categoryId: 'Toleransi Geometris — Orientasi (姿勢公差)',
    meaningId: 'Menentukan batas penyimpangan sudut 90° suatu bidang atau sumbu terhadap acuan Datum A.',
    exampleId: '[ ⊥ | 0.02 | A ] = Bidang ini harus tegak lurus terhadap Datum A dalam batas 0.02 mm.',
    examTipId: 'Ketegaklurusan WAJIB memiliki bidang acuan Datum (データム seperti A, B).',
  },
  '//': {
    nameId: 'Kesejajaran (Parallelism)',
    categoryId: 'Toleransi Geometris — Orientasi (姿勢公差)',
    meaningId: 'Menentukan batas penyimpangan kesejajaran bidang atau sumbu terhadap acuan Datum.',
    exampleId: '[ // | 0.05 | A ] = Permukaan harus berada di antara dua bidang sejajar Datum A berjarak 0.05 mm.',
    examTipId: 'Selalu disertai Datum; umumnya diukur dengan dial gauge (ダイヤルゲージ) di atas meja rata.',
  },
  '◎': {
    nameId: 'Konsentrisitas / Kesumbuan (Concentricity)',
    categoryId: 'Toleransi Geometris — Posisi (位置公差)',
    meaningId: 'Menentukan batas penyimpangan pusat lingkaran atau sumbu terhadap sumbu acuan Datum.',
    exampleId: '[ ◎ | Ø0.03 | A ] = Poros bertingkat harus sesumbu dengan Datum A dalam silinder berdiameter 0.03 mm.',
    examTipId: 'Selalu memerlukan Datum. Bedakan dengan runout lingkaran (↗ 円周振れ) yang lebih mudah diukur saat poros diputar.',
  },
  '◯': {
    nameId: 'Kebulatan (Circularity / Roundness)',
    categoryId: 'Toleransi Geometris — Bentuk (形状公差)',
    meaningId: 'Menentukan batas penyimpangan penampang lingkaran terhadap lingkaran geometris ideal.',
    exampleId: '[ ◯ | 0.01 ] = Penampang lingkaran harus berada di antara 2 lingkaran konsentris berjarak 0.01 mm.',
    examTipId: 'Kebulatan (◯) dan Kerataan (⏥) adalah toleransi BENTUK sehingga TIDAK memerlukan Datum.',
  },
  '⏥': {
    nameId: 'Kerataan (Flatness)',
    categoryId: 'Toleransi Geometris — Bentuk (形状公差)',
    meaningId: 'Menentukan batas maksimum ketidakrataan permukaan datar terhadap bidang datar ideal.',
    exampleId: '[ ⏥ | 0.02 ] = Seluruh permukaan berada di antara 2 bidang sejajar berjarak 0.02 mm.',
    examTipId: 'Tidak memerlukan Datum karena hanya menilai bentuk permukaan itu sendiri.',
  },
  '↗': {
    nameId: 'Runout Lingkaran / Keolengan (Circular Runout)',
    categoryId: 'Toleransi Geometris — Runout (振れ公差)',
    meaningId: 'Simpangan maksimum jarum dial gauge saat benda kerja diputar 1 putaran penuh mengelilingi sumbu Datum.',
    exampleId: '[ ↗ | 0.03 | A ] = Saat diputar mengelilingi sumbu A, jarum dial gauge menyimpang maksimal 0.03 mm.',
    examTipId: '1 panah (↗) adalah runout lingkaran (円周振れ); 2 panah (↗↗) adalah runout total (全振れ).',
  },
  '□': {
    nameId: 'Simbol Sisi Persegi (Square)',
    categoryId: 'Dimensi Geometris (寸法記号)',
    meaningId: 'Menunjukkan penampang berbentuk persegi dengan panjang setiap sisi sesuai angka di belakangnya.',
    exampleId: '□20 = Penampang persegi 20 mm × 20 mm.',
    examTipId: 'Menghemat satu pandangan gambar saat menggambarkan batang atau ujung poros persegi.',
  },
  t: {
    nameId: 'Simbol Ketebalan Pelat (Thickness)',
    categoryId: 'Dimensi Geometris (寸法記号)',
    meaningId: 'Menunjukkan ketebalan komponen berbentuk pelat datar.',
    exampleId: 't=3.2 atau t3.2 = Pelat logam setebal 3.2 mm.',
    examTipId: 'Biasanya ditulis di samping pandangan utama agar tidak perlu menggambar pandangan samping tambahan.',
  },
};

function toLocalizedDrawing(
  entry: DrawingSymbolEntry,
  lang: AppLanguage
): LocalizedDrawingSymbol {
  if (lang === 'id') {
    const idData = DRAWING_SYMBOLS_ID[entry.symbol];
    return {
      symbol: entry.symbol,
      nameJa: entry.nameJa,
      reading: entry.reading,
      name: idData?.nameId ?? entry.nameJa,
      category: idData?.categoryId ?? entry.nameJa,
      meaning: idData?.meaningId ?? entry.nameJa,
      example: idData?.exampleId ?? entry.symbol,
      examTip: idData?.examTipId ?? '',
    };
  }
  return {
    symbol: entry.symbol,
    nameJa: entry.nameJa,
    reading: entry.reading,
    name: entry.nameVi,
    category: entry.category,
    meaning: entry.meaningVi,
    example: entry.example,
    examTip: entry.examTip,
  };
}

export function explainDrawingSymbol(args: { symbol: string }, lang: AppLanguage = 'vi') {
  const raw = (args.symbol || '').trim();
  const norm = normalizeText(raw);

  if (!raw) {
    return {
      found: false,
      symbol: raw,
      availableSymbols: DRAWING_SYMBOLS.map((s) => s.symbol),
      message:
        lang === 'id'
          ? 'Silakan masukkan simbol gambar teknik JIS (contoh: Ra, H7/g6, Ø, R, C, M, ⊥, //, ◎, ◯, 第三角法).'
          : 'Vui lòng cung cấp ký hiệu bản vẽ JIS (ví dụ: Ra, H7/g6, Ø, R, C, M, ⊥, //, ◎, ◯, 第三角法).',
    };
  }

  const exact = DRAWING_SYMBOLS.find(
    (entry) =>
      normalizeText(entry.symbol) === norm ||
      entry.aliases.some((a) => normalizeText(a) === norm)
  );

  if (exact) {
    return { found: true, symbol: raw, entry: toLocalizedDrawing(exact, lang) };
  }

  const partial = DRAWING_SYMBOLS.filter((entry) => {
    const idName = DRAWING_SYMBOLS_ID[entry.symbol]?.nameId ?? '';
    return (
      normalizeText(entry.symbol).includes(norm) ||
      norm.includes(normalizeText(entry.symbol)) ||
      entry.aliases.some((a) => {
        const na = normalizeText(a);
        return na.length >= 2 && (norm.includes(na) || na.includes(norm));
      }) ||
      normalizeText(entry.nameVi).includes(norm) ||
      normalizeText(idName).includes(norm) ||
      normalizeText(entry.nameJa).includes(norm)
    );
  });

  if (partial.length > 0) {
    return {
      found: true,
      symbol: raw,
      entry: toLocalizedDrawing(partial[0], lang),
      related: partial.slice(1, 3).map((e) => toLocalizedDrawing(e, lang)),
    };
  }

  return {
    found: false,
    symbol: raw,
    availableSymbols: DRAWING_SYMBOLS.map((s) => s.symbol),
    message:
      lang === 'id'
        ? `Simbol "${raw}" belum ditemukan dalam daftar standar JIS dasar.`
        : `Chưa tìm thấy ký hiệu "${raw}" trong danh mục JIS cơ bản.`,
  };
}

// ============================================================================
// 4. MACHINING PARAMETERS CALCULATOR (V, N, Vf)
// ============================================================================
export interface CalculateMachiningParamsArgs {
  target: 'V' | 'N' | 'Vf';
  D?: number;
  N?: number;
  V?: number;
  f?: number;
  fz?: number;
  z?: number;
}

export function calculateMachiningParams(
  args: CalculateMachiningParamsArgs,
  lang: AppLanguage = 'vi'
) {
  const { target, D, N, V, f, fz, z } = args;
  const PI = Math.PI;
  const isId = lang === 'id';

  if (target === 'V') {
    if (!D || D <= 0 || !N || N <= 0) {
      return {
        ok: false,
        target,
        error: isId
          ? 'Untuk menghitung kecepatan potong V (m/min), masukkan diameter D > 0 (mm) dan putaran N > 0 (rpm).'
          : 'Để tính tốc độ cắt V (m/min), cần cung cấp đường kính D > 0 (mm) và số vòng quay N > 0 (rpm).',
        formula: 'V = (π × D × N) / 1000',
      };
    }
    const result = (PI * D * N) / 1000;
    const rounded = Math.round(result * 100) / 100;
    return {
      ok: true,
      target: 'V',
      nameJa: '切削速度 (せっさくそくど)',
      name: isId ? 'Kecepatan potong' : 'Tốc độ cắt',
      result: rounded,
      unit: 'm/min',
      formula: 'V = (π × D × N) / 1000',
      steps: isId
        ? [
            'Rumus: V = (π × D × N) / 1000',
            `Substitusi: V = (3.1416 × ${D} × ${N}) / 1000`,
            `Perhitungan: V = ${(PI * D * N).toFixed(2)} / 1000 = ${rounded} m/min`,
          ]
        : [
            'Công thức: V = (π × D × N) / 1000',
            `Thay số: V = (3.1416 × ${D} × ${N}) / 1000`,
            `Tính toán: V = ${(PI * D * N).toFixed(2)} / 1000 = ${rounded} m/min`,
          ],
      note: isId
        ? rounded > 250
          ? 'Kecepatan potong cukup tinggi — cocok untuk pahat karbida (超硬) atau aluminium; periksa aliran coolant.'
          : 'Kecepatan potong berada dalam rentang umum untuk pemesinan baja dengan pahat karbida atau HSS.'
        : rounded > 250
          ? 'Tốc độ cắt khá cao — phù hợp dao hợp kim cứng (超硬) hoặc gia công nhôm; kiểm tra chế độ tưới nguội.'
          : 'Tốc độ cắt nằm trong dải phổ biến cho gia công thép bằng dao hợp kim cứng hoặc thép gió (HSS).',
    };
  }

  if (target === 'N') {
    if (!D || D <= 0 || !V || V <= 0) {
      return {
        ok: false,
        target,
        error: isId
          ? 'Untuk menghitung putaran spindel N (rpm), masukkan kecepatan potong V > 0 (m/min) dan diameter D > 0 (mm).'
          : 'Để tính số vòng quay N (rpm), cần cung cấp tốc độ cắt V > 0 (m/min) và đường kính D > 0 (mm).',
        formula: 'N = (1000 × V) / (π × D)',
      };
    }
    const result = (1000 * V) / (PI * D);
    const rounded = Math.round(result);
    return {
      ok: true,
      target: 'N',
      nameJa: '主軸回転数 (しゅじくかいてんすう)',
      name: isId ? 'Putaran spindel' : 'Số vòng quay trục chính',
      result: rounded,
      exactResult: Math.round(result * 100) / 100,
      unit: 'rpm (min⁻¹)',
      formula: 'N = (1000 × V) / (π × D)',
      steps: isId
        ? [
            'Rumus: N = (1000 × V) / (π × D)',
            `Substitusi: N = (1000 × ${V}) / (3.1416 × ${D})`,
            `Perhitungan: N = ${1000 * V} / ${(PI * D).toFixed(2)} ≈ ${rounded} rpm`,
          ]
        : [
            'Công thức: N = (1000 × V) / (π × D)',
            `Thay số: N = (1000 × ${V}) / (3.1416 × ${D})`,
            `Tính toán: N = ${1000 * V} / ${(PI * D).toFixed(2)} ≈ ${rounded} rpm`,
          ],
      note: isId
        ? `Pada mesin konvensional, pilih tingkat putaran terdekat yang tidak melampaui batas aman chuck/pahat (sekitar ${rounded} min⁻¹).`
        : `Trên máy cơ, chọn cấp tốc độ gần nhất không vượt quá giới hạn an toàn của mâm cặp/dao cắt (khoảng ${rounded} min⁻¹).`,
    };
  }

  if (target === 'Vf') {
    if (!N || N <= 0) {
      return {
        ok: false,
        target,
        error: isId
          ? 'Untuk menghitung kecepatan pemakanan Vf (mm/min), masukkan putaran N > 0 (rpm) dan pemakanan per putaran f (mm/rev) atau (fz & z).'
          : 'Để tính tốc độ tiến dao Vf (mm/min), cần cung cấp số vòng quay N > 0 (rpm) và lượng chạy dao f (mm/rev) hoặc (fz & z).',
        formula: isId ? 'Vf = f × N (atau Vf = fz × z × N)' : 'Vf = f × N (hoặc Vf = fz × z × N)',
      };
    }
    if (f && f > 0) {
      const result = f * N;
      const rounded = Math.round(result * 100) / 100;
      return {
        ok: true,
        target: 'Vf',
        nameJa: '送り速度 (おくりそくど)',
        name: isId ? 'Kecepatan pemakanan' : 'Tốc độ tiến dao',
        result: rounded,
        unit: 'mm/min',
        formula: 'Vf = f × N',
        steps: isId
          ? [`Rumus: Vf = f × N`, `Substitusi: Vf = ${f} × ${N}`, `Hasil: Vf = ${rounded} mm/min`]
          : [`Công thức: Vf = f × N`, `Thay số: Vf = ${f} × ${N}`, `Kết quả: Vf = ${rounded} mm/min`],
        note: isId
          ? 'Menaikkan pemakanan f mempercepat waktu pemesinan tetapi meningkatkan kekasaran permukaan Ra.'
          : 'Tăng lượng chạy dao f giúp giảm thời gian gia công nhưng sẽ làm tăng độ nhám bề mặt Ra.',
      };
    }
    if (fz && fz > 0 && z && z > 0) {
      const result = fz * z * N;
      const rounded = Math.round(result * 100) / 100;
      return {
        ok: true,
        target: 'Vf',
        nameJa: '送り速度 (おくりそくど・フライス加工)',
        name: isId ? 'Kecepatan pemakanan frais' : 'Tốc độ tiến dao phay',
        result: rounded,
        unit: 'mm/min',
        formula: 'Vf = fz × z × N',
        steps: isId
          ? [
              'Rumus: Vf = fz × z × N',
              `Substitusi: Vf = ${fz} × ${z} × ${N}`,
              `Hasil: Vf = ${rounded} mm/min`,
            ]
          : [
              'Công thức: Vf = fz × z × N',
              `Thay số: Vf = ${fz} × ${z} × ${N}`,
              `Kết quả: Vf = ${rounded} mm/min`,
            ],
        note: isId
          ? `Untuk pisau frais ${z} mata potong dengan pemakanan per gigi fz = ${fz} mm/tooth.`
          : `Với dao phay ${z} me cắt và lượng tiến mỗi răng fz = ${fz} mm/tooth.`,
      };
    }
    return {
      ok: false,
      target,
      error: isId
        ? 'Masukkan pemakanan per putaran f (mm/rev) atau pemakanan per gigi fz dan jumlah gigi z.'
        : 'Cần cung cấp lượng chạy dao mỗi vòng f (mm/rev) hoặc lượng chạy dao mỗi răng fz và số răng z.',
      formula: isId ? 'Vf = f × N (atau Vf = fz × z × N)' : 'Vf = f × N (hoặc Vf = fz × z × N)',
    };
  }

  return {
    ok: false,
    target,
    error: isId
      ? 'Target tidak valid. Hanya mendukung "V", "N", atau "Vf".'
      : 'Target không hợp lệ. Chỉ hỗ trợ "V", "N", hoặc "Vf".',
  };
}

// ============================================================================
// 5. WORKSHOP SAFETY RULES DATABASE (6 SCENARIOS)
// ============================================================================
const SAFETY_RULES: SafetyRuleEntry[] = [
  {
    id: 'gloves-rotating',
    keywords: ['găng tay', 'gang tay', 'máy tiện', 'may tien', 'máy khoan', 'may khoan', 'quay', 'cuốn', 'sarung tangan', 'mesin bubut', 'mesin bor', 'mesin frais', 'terlilit', '手袋', '軍手', '旋盤', 'ボール盤', '回転'],
    titleJa: '回転機械での手袋（軍手）使用禁止',
    reading: 'かいてんきかいでのてぶくろ（ぐんて）しようきんし',
    titleVi: 'Quy tắc CẤM đeo găng tay vải khi vận hành máy quay (máy tiện, máy khoan, máy phay)',
    riskLevel: 'CRITICAL',
    ruleJa: '旋盤・ボール盤・フライス盤などの回転機械を操作するときは、巻き込まれ防止のため軍手・手袋を絶対に着用してはいけません。',
    ruleVi:
      'Tuyệt đối KHÔNG đeo găng tay vải (軍手) khi đứng máy tiện, máy khoan bàn, máy phay hoặc các thiết bị có trục quay để tránh tai nạn bị cuốn tay (巻き込まれ災害).',
    doList: [
      'Tháo bỏ găng tay vải, đồng hồ, nhẫn; cài gọn cổ tay áo trước khi bật máy.',
      'Kẹp chặt phôi bằng ê-tô (バイス) hoặc mâm cặp (チャック) chắc chắn.',
      'Chỉ đeo găng tay chống cắt khi vận chuyển phôi sắc hoặc lúc máy ĐÃ DỪNG HOÀN TOÀN.',
    ],
    dontList: [
      'Không đeo găng tay vải (軍手) chạm gần mâm cặp, mũi khoan, trục chính đang quay.',
      'Không dùng tay trần giữ phôi nhỏ khi khoan trên máy khoan bàn.',
      'Không mặc quần áo bảo hộ rộng thùng thình hoặc để tóc dài xõa.',
    ],
    examTrap: 'Đề thi Tokutei hay đánh bẫy: "Đeo găng tay vải khi khoan để tránh phoi nóng làm bỏng tay -> ĐÚNG hay SAI?" => Đáp án: SAI (×), tuyệt đối cấm đeo găng tay vải với máy quay!',
  },
  {
    id: 'chip-removal',
    keywords: ['phoi', 'mạt', 'mạt sắt', 'thổi khí', 'khí nén', 'geram', 'tatal', 'air blow', '切りくず', 'エアブロー', 'ブラシ'],
    titleJa: '切りくず除去の安全ルール',
    reading: 'きりくずじょきょのあんぜんるーる',
    titleVi: 'Quy tắc an toàn khi dọn phoi cắt (切りくず)',
    riskLevel: 'HIGH',
    ruleJa: '切りくずは必ず機械を停止してから、ブラシや専用フックで除去します。素手やエアブローでの清掃は禁止です。',
    ruleVi:
      'Luôn DỪNG MÁY hoàn toàn rồi mới dọn phoi bằng chổi (ブラシ) hoặc móc kéo phoi (フック). Cấm dùng tay trần bốc phoi và hạn chế/cấm dùng súng khí nén (エアブロー) thổi phoi.',
    doList: [
      'Dừng trục chính hoàn toàn trước khi dọn phoi.',
      'Dùng chổi quét phoi, móc sắt chuyên dụng hoặc máy hút phoi.',
      'Đeo kính bảo hộ (保護メガネ) xuyên suốt quá trình gia công và vệ sinh.',
    ],
    dontList: [
      'Không dùng tay trần kéo phoi dài (phoi rất sắc và nóng, dễ cắt sâu vào tay).',
      'Không dọn phoi khi máy đang chạy.',
      'Không thổi khí nén vào người, quần áo hoặc làm phoi bắn vào mắt người khác và băng máy.',
    ],
    examTrap: 'Câu hỏi hay gặp: Dùng súng hơi (エアブロー) thổi bụi trên quần áo bảo hộ có được không? => CẤM (NG), khí nén có thể gây tổn thương mắt, tai hoặc lọt khí vào mạch máu qua vết xước.',
  },
  {
    id: 'eye-protection',
    keywords: ['kính', 'mắt', 'bảo hộ', 'kacamata', 'pelindung', 'gerinda', '保護メガネ', 'めがね', 'bụi', 'mài', 'grinding', '研削'],
    titleJa: '保護メガネの着用と研削盤の安全',
    reading: 'ほごめがねのちゃくようとけんさくばんのあんぜん',
    titleVi: 'Quy tắc đeo kính bảo hộ & an toàn máy mài',
    riskLevel: 'HIGH',
    ruleJa: '切削・研削・エア作業では必ず保護メガネを着用し、研削盤は起動前に砥石の点検と試運転を行います。',
    ruleVi:
      'Bắt buộc đeo kính bảo hộ (保護メガネ) khi cắt gọt, mài, đánh ba-via. Với máy mài, phải kiểm tra vết nứt đá (打音検査), giữ khe hở giá đỡ phôi ≤ 3 mm và chạy thử trước khi dùng.',
    doList: [
      'Đeo kính bảo hộ ôm sát (保護メガネ) ngay cả khi đã đeo kính cận thông thường.',
      'Kiểm tra đá mài và chạy thử không tải ≥ 1 phút mỗi ngày (≥ 3 phút khi thay đá mới).',
      'Đứng lệch sang một bên khi nhấn nút khởi động máy mài.',
    ],
    dontList: [
      'Không dùng mặt bên (側面) của đá mài phẳng thông thường để mài phôi.',
      'Không đứng trực diện trước đá mài khi vừa khởi động.',
      'Không sử dụng đá mài đã quá hạn hoặc có tiếng kêu rè khi gõ kiểm tra.',
    ],
    examTrap: 'Nhớ 2 con số vàng của máy mài (研削盤): Chạy thử đầu ca ≥ 1 phút; chạy thử sau khi thay đá mới ≥ 3 phút.',
  },
  {
    id: 'loto',
    keywords: ['loto', 'lockout', 'bảo trì', 'sửa chữa', 'ngắt điện', 'khóa nguồn', 'perawatan', 'gembok', 'matikan listrik', 'ロックアウト', '電源', '点検', '清掃'],
    titleJa: '点検・清掃時の電源遮断とロックアウト（LOTO）',
    reading: 'てんけん・せいそうじのでんげんしゃだんとろっくあうと',
    titleVi: 'Quy tắc Ngắt nguồn & Khóa thẻ an toàn (LOTO) khi kiểm tra/bảo trì máy',
    riskLevel: 'CRITICAL',
    ruleJa: '機械の点検・修理・調整・内部清掃を行う際は、必ず主電源を切り、施錠（ロックアウト）と「作業中」の表示（タグアウト）を行います。',
    ruleVi:
      'Khi kiểm tra, sửa chữa, gỡ kẹt phôi hoặc vệ sinh bên trong máy, bắt buộc tắt nguồn chính (主電源OFF), khóa ổ khóa cá nhân (Lockout) và treo thẻ cảnh báo "Đang bảo trì - Cấm bật nguồn" (Tagout).',
    doList: [
      'Tắt máy, ngắt cầu dao chính và chờ mọi bộ phận dừng hẳn (kể cả khí nén, thủy lực).',
      'Gắn khóa cá nhân và treo biển 作業中・電源投入禁止.',
      'Thử nhấn nút khởi động (Zero-energy check) để xác nhận máy không thể chạy.',
    ],
    dontList: [
      'Không chỉ nhấn nút dừng tạm thời rồi thò tay vào vùng nguy hiểm.',
      'Không nhờ người khác giữ công tắc thay cho việc khóa LOTO.',
      'Không tự ý mở khóa của đồng nghiệp khác.',
    ],
    examTrap: 'Nhấn nút dừng khẩn cấp (非常停止) chưa đủ an toàn cho bảo trì sâu — bắt buộc phải ngắt nguồn chính (主電源遮断) và treo thẻ/khóa.',
  },
  {
    id: 'crane-slinging',
    keywords: ['cầu trục', 'cẩu', 'móc cáp', 'treo', 'nâng hạ', 'crane', 'derek', 'sling', '玉掛け', 'クレーン', '吊り荷'],
    titleJa: 'クレーン・玉掛け作業の安全ルール',
    reading: 'くれーん・たまかけさぎょうのあんぜんるーる',
    titleVi: 'Quy tắc an toàn Cầu trục & Móc cáp (玉掛け)',
    riskLevel: 'CRITICAL',
    ruleJa: '吊り荷の下には絶対に入らない。地切り（じぎり）で安全を確認してから移動する。有資格者以外は玉掛け作業を行わない。',
    ruleVi:
      'Tuyệt đối không đứng hoặc đi qua dưới vật đang cẩu (吊り荷の下立入禁止). Phải nhấc thử cách mặt đất 10–30 cm (地切り - Jigiri) để kiểm tra cân bằng và phanh trước khi di chuyển.',
    doList: [
      'Chỉ người có chứng chỉ (玉掛け技能講習) mới được móc cáp cho cầu trục ≥ 1 tấn.',
      'Kiểm tra dây cáp (ワイヤロープ) không bị đứt sợi, xoắn, gỉ sét trước khi dùng.',
      'Thực hiện nhấc thử (地切り) dừng lại xác nhận trọng tâm và góc cáp (lý tưởng ≤ 60°).',
    ],
    dontList: [
      'Cấm đi qua hoặc đưa tay/chân vào dưới vật đang treo.',
      'Cấm cẩu xiên (斜め引き) hoặc vượt tải trọng định mức (定格荷重).',
      'Cấm vừa cẩu vừa dùng tay trần đỡ trực tiếp dưới đáy kiện hàng.',
    ],
    examTrap: 'Góc mở giữa 2 nhánh cáp (つり角度) càng lớn thì lực căng lên dây cáp càng tăng mạnh — tiêu chuẩn an toàn nên giữ ≤ 60°.',
  },
  {
    id: '5s-kyt',
    keywords: ['5s', 'kyt', 'sắp xếp', 'sàng lọc', 'an toàn', 'hiyari', 'keselamatan', 'k3', '整理', '整頓', '清掃', '清潔', '躾', '安全'],
    titleJa: '5S活動とKYT（危険予知トレーニング）の基本',
    reading: 'ごえすかつどうとけいわいてぃーのきほん',
    titleVi: 'Quy tắc nền tảng 5S & Dự đoán nguy hiểm KYT trong xưởng cơ khí',
    riskLevel: 'MEDIUM',
    ruleJa: '5S（整理・整頓・清掃・清潔・躾）を徹底し、作業前にはKYTと指差呼称（しさこしょう）で安全確認を行います。',
    ruleVi:
      'Duy trì nghiêm ngặt 5S để loại bỏ nguy cơ trượt ngã, va chạm và nhầm lẫn; thực hiện KYT + Chỉ tay gọi tên (指差呼称) trước khi thao tác.',
    doList: [
      '整理 (Sàng lọc): Phân loại đồ cần và không cần, loại bỏ đồ không cần.',
      '整頓 (Sắp xếp): Đặt đồ cần thiết đúng vị trí quy định (定位置・定品・定量) để ai cũng lấy được ngay.',
      '清掃 (Sạch sẽ): Quét dọn phoi, lau sạch dầu cắt gọt đổ ra sàn ngay lập tức để tránh trượt ngã.',
      '清潔 (Săn sóc) & 躾 (Kỷ luật): Duy trì 3S đầu và biến thành thói quen tuân thủ nội quy.',
    ],
    dontList: [
      'Không để dây điện, ống hơi, dụng cụ vương vãi trên lối đi an toàn (通路).',
      'Không bỏ qua vết dầu loang trên sàn xưởng.',
      'Không giấu giếm sự cố suýt tai nạn (ヒヤリハット).',
    ],
    examTrap: 'Rất hay hỏi định nghĩa 整理 vs 整頓: 整理 = bỏ đồ không cần; 整頓 = sắp đồ cần gọn gàng đúng chỗ dễ tìm.',
  },
];

const SAFETY_RULES_ID: Record<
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
      'Jangan pernah mendekatkan sarung tangan kain (軍手) ke chuck, mata bor, atau spindel yang sedang berputar.',
      'Jangan menahan benda kerja kecil dengan tangan kosong saat mengebor.',
      'Jangan memakai pakaian kerja longgar atau membiarkan rambut panjang terurai.',
    ],
    examTrapId:
      'Jebakan ujian Tokutei: "Memakai sarung tangan kain saat mengebor agar tidak terkena geram panas → Benar atau Salah?" Jawabannya: SALAH (×), sarung tangan kain dilarang keras pada mesin berputar!',
  },
  'chip-removal': {
    titleId: 'Aturan Keselamatan Pembersihan Geram / Tatal (切りくず)',
    ruleId:
      'Selalu HENTIKAN MESIN sepenuhnya sebelum membersihkan geram memakai sikat (ブラシ) atau pengait (フック). Dilarang menarik geram dengan tangan kosong dan dilarang meniup sembarangan dengan pistol angin (エアブロー).',
    doList: [
      'Pastikan spindel berhenti total sebelum membersihkan geram.',
      'Gunakan sikat geram, pengait khusus, atau penyedot geram.',
      'Pakai kacamata pelindung (保護メガネ) selama proses pemotongan dan pembersihan.',
    ],
    dontList: [
      'Jangan menarik geram panjang dengan tangan kosong (sangat tajam dan panas).',
      'Jangan membersihkan geram saat mesin masih menyala.',
      'Jangan meniup debu/geram di baju dengan pistol udara (air blow).',
    ],
    examTrapId:
      'Soal sering keluar: Bolehkah membersihkan debu di pakaian kerja memakai pistol udara (エアブロー)? Jawabannya: DILARANG (NG), berisiko melukai mata/telinga atau menyebabkan emboli udara.',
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
      'Jangan memakai batu gerinda kedaluwarsa atau yang berbunyi retak saat diketuk.',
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
      'Uji tombol start (Zero-energy check) untuk memastikan mesin benar-benar tidak dapat menyala.',
    ],
    dontList: [
      'Jangan hanya menekan tombol berhenti sementara lalu memasukkan tangan ke area berbahaya.',
      'Jangan meminta rekan kerja menjaga sakelar sebagai pengganti kunci LOTO.',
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
      'Dilarang menopang bagian bawah beban dengan tangan kosong saat diangkat.',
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
      '整頓 (Seiton / Rapi): Letakkan barang perlu di tempat tetap (定位置・定品・定量) agar mudah diambil siapa saja.',
      '清掃 (Seisou / Resik): Segera bersihkan geram dan tumpahan oli di lantai agar tidak licin.',
      '清潔 (Seiketsu / Rawat) & 躾 (Shitsuke / Rajin): Pertahankan 3S pertama menjadi kebiasaan disiplin.',
    ],
    dontList: [
      'Jangan meletakkan kabel, selang udara, atau alat di jalur pejalan kaki (通路).',
      'Jangan membiarkan tumpahan oli di lantai pabrik.',
      'Jangan menyembunyikan insiden nyaris celaka (ヒヤリハット).',
    ],
    examTrapId:
      'Sering keluar di ujian: 整理 = membuang barang tidak perlu; 整頓 = menata barang perlu di tempat tetap agar mudah dicari.',
  },
};

function toLocalizedSafety(rule: SafetyRuleEntry, lang: AppLanguage): LocalizedSafetyRule {
  if (lang === 'id') {
    const idData = SAFETY_RULES_ID[rule.id];
    return {
      id: rule.id,
      titleJa: rule.titleJa,
      reading: rule.reading,
      title: idData?.titleId ?? rule.titleJa,
      riskLevel: rule.riskLevel,
      ruleJa: rule.ruleJa,
      rule: idData?.ruleId ?? rule.ruleJa,
      doList: idData?.doList ?? [],
      dontList: idData?.dontList ?? [],
      examTrap: idData?.examTrapId ?? '',
    };
  }
  return {
    id: rule.id,
    titleJa: rule.titleJa,
    reading: rule.reading,
    title: rule.titleVi,
    riskLevel: rule.riskLevel,
    ruleJa: rule.ruleJa,
    rule: rule.ruleVi,
    doList: rule.doList,
    dontList: rule.dontList,
    examTrap: rule.examTrap,
  };
}

export function checkSafetyRule(args: { scenario: string }, lang: AppLanguage = 'vi') {
  const raw = (args.scenario || '').trim();
  const norm = normalizeText(raw);

  if (!raw) {
    return {
      found: false,
      scenario: raw,
      availableTopics: SAFETY_RULES.map((r) => toLocalizedSafety(r, lang).title),
    };
  }

  const scored = SAFETY_RULES.map((rule) => {
    let score = 0;
    for (const kw of rule.keywords) {
      if (norm.includes(normalizeText(kw))) {
        score += 25;
      }
    }
    const idTitle = SAFETY_RULES_ID[rule.id]?.titleId ?? '';
    if (normalizeText(rule.titleVi).includes(norm) || normalizeText(idTitle).includes(norm)) {
      score += 30;
    }
    return { rule, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return {
      found: true,
      scenario: raw,
      rule: toLocalizedSafety(scored[0].rule, lang),
      relatedRules: scored.slice(1, 2).map((x) => ({
        id: x.rule.id,
        title: toLocalizedSafety(x.rule, lang).title,
        titleJa: x.rule.titleJa,
      })),
    };
  }

  return {
    found: true,
    scenario: raw,
    rule: toLocalizedSafety(SAFETY_RULES[SAFETY_RULES.length - 1], lang),
    note:
      lang === 'id'
        ? 'Menampilkan aturan dasar keselamatan 5S & KYT yang berlaku umum di pabrik mekanik.'
        : 'Hiển thị quy tắc an toàn nền tảng 5S & KYT áp dụng chung cho xưởng cơ khí.',
  };
}

// ============================================================================
// 6. FULL 84-QUESTION PRACTICE BANK (EXAM_QUESTIONS + EXAM_QUESTIONS_ID_MAP)
// ============================================================================
export function generatePracticeQuestion(
  args: {
    topic?: 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc' | 'all' | 'any';
    excludeIds?: string[];
  },
  lang: AppLanguage = 'vi'
) {
  const topic = args.topic === 'any' || !args.topic ? 'all' : args.topic;
  const excludeSet = new Set(args.excludeIds || []);

  let pool =
    topic === 'all'
      ? EXAM_QUESTIONS
      : EXAM_QUESTIONS.filter((q) => q.category === topic);

  const filtered = pool.filter((q) => !excludeSet.has(q.id));
  if (filtered.length > 0) {
    pool = filtered;
  }
  if (pool.length === 0) {
    pool = EXAM_QUESTIONS;
  }

  const picked = pool[Math.floor(Math.random() * pool.length)];
  const labels = ['A', 'B', 'C', 'D'];
  const idData = EXAM_QUESTIONS_ID_MAP[picked.id];

  if (lang === 'id') {
    return {
      id: picked.id,
      totalBankSize: EXAM_QUESTIONS.length,
      category: picked.category,
      difficulty: picked.difficulty,
      questionJa: picked.questionJa,
      question: idData?.questionId ?? picked.questionJa,
      options: picked.options.map((opt, idx) => ({
        label: labels[idx],
        ja: opt.ja,
        translation: idData?.optionsId[idx] ?? opt.ja,
      })),
      correctLabel: labels[picked.correctIndex],
      correctIndex: picked.correctIndex,
      explanation: idData?.explanationId ?? '',
    };
  }

  return {
    id: picked.id,
    totalBankSize: EXAM_QUESTIONS.length,
    category: picked.category,
    difficulty: picked.difficulty,
    questionJa: picked.questionJa,
    question: picked.questionVi,
    options: picked.options.map((opt, idx) => ({
      label: labels[idx],
      ja: opt.ja,
      translation: opt.vi,
    })),
    correctLabel: labels[picked.correctIndex],
    correctIndex: picked.correctIndex,
    explanation: picked.explanationVi,
  };
}

// ============================================================================
// TOOL SCHEMAS FOR OPENAI-COMPATIBLE FUNCTION CALLING (ALL 6 TOOLS)
// ============================================================================
export const TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    type: 'function',
    function: {
      name: 'lookupMechanicalTerm',
      description:
        'Search all 1,500 Japanese/Vietnamese/Indonesian terms across all 16 Tokutei Ginou industries (Mechanical 300 + 15 other industries 1,200) for kanji, reading, romaji, meaning, factory usage, and exam tips.',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description:
              'Japanese (kanji/kana/romaji), Indonesian, or Vietnamese term or industry keyword to look up.',
          },
          limit: {
            type: 'number',
            description: 'Maximum number of matching terms to return (default 5).',
          },
          industry: {
            type: 'string',
            description: 'Optional industry filter (e.g. mechanical, nursing, food, construction).',
          },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'explainTokuteiLesson',
      description:
        'Search all 12 core Tokutei Mechanical lessons and 4 KYT workshop scenarios (5S, KYT, Vernier caliper, Micrometer, JIS drawing, Lathe/Milling/Drilling, CNC G00/G01/M03, SS400/S45C/SUS304, heat treatment, 7 QC tools, Horenso/PDCA) and return structured bilingual explanations, key points, warnings, and exam tips.',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Topic or concept to explain (e.g. "cara baca jangka sorong", "G00 G01 CNC", "SS400 S45C", "5S", "7 alat QC").',
          },
          category: {
            type: 'string',
            enum: ['safety', 'drawing', 'measuring', 'machining', 'materials', 'qc'],
            description: 'Optional lesson category filter.',
          },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'explainDrawingSymbol',
      description:
        'Explain JIS mechanical engineering drawing symbols, tolerances, surface roughness, and GD&T (e.g. 第三角法, Ø, R, C, M, Ra, ⊥, //, ◎, ◯, H7/g6, ▽▽▽).',
      parameters: {
        type: 'object',
        properties: {
          symbol: {
            type: 'string',
            description: 'The symbol or name to explain (e.g. "Ra", "H7/g6", "Ø", "第三角法", "⊥").',
          },
        },
        required: ['symbol'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'calculateMachiningParams',
      description:
        'Calculate machining cutting parameters: cutting speed V = (π*D*N)/1000 (m/min), spindle speed N = (1000*V)/(π*D) (rpm), or feed speed Vf = f*N (mm/min).',
      parameters: {
        type: 'object',
        properties: {
          target: {
            type: 'string',
            enum: ['V', 'N', 'Vf'],
            description: 'Parameter to calculate: V (cutting speed), N (spindle speed), or Vf (feed speed).',
          },
          D: { type: 'number', description: 'Workpiece or tool diameter in mm.' },
          N: { type: 'number', description: 'Spindle speed in rpm (min^-1).' },
          V: { type: 'number', description: 'Cutting speed in m/min.' },
          f: { type: 'number', description: 'Feed per revolution in mm/rev.' },
          fz: { type: 'number', description: 'Feed per tooth in mm/tooth (for milling).' },
          z: { type: 'number', description: 'Number of teeth/flutes (for milling).' },
        },
        required: ['target'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'checkSafetyRule',
      description:
        'Check mechanical workshop safety rules for specific scenarios (gloves on rotating machines, chip removal, eye protection, LOTO, crane/slinging, 5S/KYT).',
      parameters: {
        type: 'object',
        properties: {
          scenario: {
            type: 'string',
            description: 'Description of the workshop safety scenario in Indonesian, Vietnamese, or Japanese.',
          },
        },
        required: ['scenario'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'generatePracticeQuestion',
      description:
        'Generate a Tokutei Ginou Mechanical Engineering practice multiple-choice question from the full 84-question bank with bilingual options and explanation.',
      parameters: {
        type: 'object',
        properties: {
          topic: {
            type: 'string',
            enum: ['safety', 'drawing', 'measuring', 'machining', 'materials', 'qc', 'all', 'any'],
            description: 'Optional topic filter for the practice question.',
          },
          excludeIds: {
            type: 'array',
            items: { type: 'string' },
            description: 'Optional list of question IDs to avoid repeating.',
          },
        },
      },
    },
  },
];

// ============================================================================
// UNIFIED TOOL EXECUTOR
// ============================================================================
export function executeTool(
  name: string,
  input: Record<string, unknown>,
  lang: AppLanguage = 'vi'
): unknown {
  switch (name) {
    case 'lookupMechanicalTerm':
      return lookupMechanicalTerm(
        {
          query: String(input.query ?? ''),
          limit: typeof input.limit === 'number' ? input.limit : undefined,
          industry: typeof input.industry === 'string' ? input.industry : undefined,
        },
        lang
      );
    case 'explainTokuteiLesson':
      return explainTokuteiLesson(
        {
          query: String(input.query ?? ''),
          category:
            typeof input.category === 'string'
              ? (input.category as LessonCategory)
              : undefined,
        },
        lang
      );
    case 'explainDrawingSymbol':
      return explainDrawingSymbol(
        {
          symbol: String(input.symbol ?? ''),
        },
        lang
      );
    case 'calculateMachiningParams':
      return calculateMachiningParams(
        {
          target: (input.target as 'V' | 'N' | 'Vf') ?? 'N',
          D: typeof input.D === 'number' ? input.D : undefined,
          N: typeof input.N === 'number' ? input.N : undefined,
          V: typeof input.V === 'number' ? input.V : undefined,
          f: typeof input.f === 'number' ? input.f : undefined,
          fz: typeof input.fz === 'number' ? input.fz : undefined,
          z: typeof input.z === 'number' ? input.z : undefined,
        },
        lang
      );
    case 'checkSafetyRule':
      return checkSafetyRule(
        {
          scenario: String(input.scenario ?? ''),
        },
        lang
      );
    case 'generatePracticeQuestion':
      return generatePracticeQuestion(
        {
          topic:
            (input.topic as
              | 'safety'
              | 'drawing'
              | 'measuring'
              | 'machining'
              | 'materials'
              | 'qc'
              | 'all'
              | 'any') ?? 'all',
          excludeIds: Array.isArray(input.excludeIds)
            ? input.excludeIds.map(String)
            : undefined,
        },
        lang
      );
    default:
      return { error: `Unknown tool: ${name}` };
  }
}
