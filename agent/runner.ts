import fs from 'fs';
import path from 'path';
import type { AgentMessage, AgentToolCall, AppLanguage, LessonCategory } from '@/types/tokutei';
import {
  TOOL_DEFINITIONS,
  executeTool,
  calculateMachiningParams,
  checkSafetyRule,
  explainDrawingSymbol,
  explainTokuteiLesson,
  generatePracticeQuestion,
  lookupMechanicalTerm,
  type CalculateMachiningParamsArgs,
  type LocalizedDrawingSymbol,
  type LocalizedLessonMatch,
  type LocalizedMechanicalTerm,
  type LocalizedSafetyRule,
} from './tools';

export interface AgentRunResult {
  reply: string;
  toolCalls: AgentToolCall[];
  mode: 'cloud' | 'local';
  lang: AppLanguage;
}

const DEFAULT_INSTRUCTIONS =
  'You are Tokutei AI Sensei, a bilingual mechanical engineering tutor for 特定技能「工業製品製造業」(機械金属加工) and all 16 Tokutei Ginou industries. Use your engineering tools accurately.';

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
// LANGUAGE AUTO-DETECTION (when caller does not explicitly pass `lang`)
// ============================================================================
const VIETNAMESE_DIACRITIC_REGEX =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

const INDONESIAN_SIGNAL_REGEX =
  /\b(hitung|jelaskan|apa itu|cara baca|aturan|sarung tangan|mesin bubut|mesin bor|mesin frais|jangka sorong|mikrometer|kekasaran|toleransi|kosakata|cari kosakata|arti kata|soal|latihan|ujian|berikan saya|keselamatan|perlakuan panas|kecepatan potong|putaran|terjemahkan|bahasa jepang|kamus)\b/i;

export function resolveAgentLanguage(
  messages: AgentMessage[],
  explicitLang?: AppLanguage
): AppLanguage {
  if (explicitLang === 'id' || explicitLang === 'vi') {
    return explicitLang;
  }
  const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
  const text = (lastUserMsg?.content || '').trim();
  if (text && !VIETNAMESE_DIACRITIC_REGEX.test(text) && INDONESIAN_SIGNAL_REGEX.test(text)) {
    return 'id';
  }
  return 'vi';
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
      ? '\n\n## Active Output Language\nThe learner selected **Indonesian–Japanese (ID-JP)** mode. Respond 100% in **Bahasa Indonesia** paired with accurate **Japanese technical terms** (`漢字 (ひらがな / romaji)` or `カタカナ`). NEVER include Vietnamese words.'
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

          const output = executeTool(call.function.name, parsedArgs, lang);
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
          lang,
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
// INDONESIAN VOCABULARY ALIASES (for natural Bahasa Indonesia lookup queries)
// ============================================================================
const ID_VOCAB_ALIASES: Record<string, string> = {
  mikrometer: 'マイクロメータ',
  'jangka sorong': 'ノギス',
  'dial gauge': 'ダイヤルゲージ',
  'cylinder gauge': 'シリンダゲージ',
  'limit gauge': '限界ゲージ',
  'height gauge': 'ハイトゲージ',
  'feeler gauge': 'すきまゲージ',
  'meja rata': '定盤',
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
  tatal: '切りくず',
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
  quenching: '焼き入れ',
  tempering: '焼き戻し',
  annealing: '焼きなまし',
  stainless: 'ステンレス鋼',
  'baja karbon': '炭素鋼',
  'produk ng': '不適合品',
  'poka yoke': 'ポカヨケ',
  horenso: '報連相',
};

// ============================================================================
// LOCAL ENGINEERING AGENT (Deterministic Intent + Real 6-Tool Execution)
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
    /\b(tinh|cong thuc|vong quay|toc do cat|toc do tien|buoc tien|hitung|rumus|putaran|kecepatan potong|kecepatan pemakanan|pemakanan|feed|rpm|m\/min|mm\/min|切削速度|回転数|送り速度)\b/i.test(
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

function detectLessonIntent(text: string): { query: string; category?: LessonCategory } | null {
  const norm = normalize(text);

  // Explicit lesson / concept / how-to signals
  const hasExplainVerb =
    /(jelaskan|apa itu|cara baca|cara kerja|bagaimana|materi|pelajaran|teori|giai thich|cach doc|bai hoc|ly thuyet|la gi)/i.test(
      norm
    );

  // Strong curriculum topic keywords (CNC G/M codes, materials, heat treatment, QC tools, measuring how-to, 5S/KYT theory)
  const hasLessonTopic =
    /(g00|g01|g02|g03|m03|m05|m08|g-code|m-code|kode g|kode m|\bcnc\b|ss400|s45c|sus304|a5052|c3604|fc200|fcd|heat treatment|perlakuan panas|nhiet luyen|quenching|tempering|annealing|normalizing|7 alat qc|7 cong cu qc|pareto|fishbone|histogram|pdca|horenso|4m|jangka sorong|mikrometer|thuoc cap|panme|dial gauge|limit gauge|cara baca|cach doc|5s|kyt|hiyari|焼入れ|焼き入れ|焼戻し|焼き戻し|焼なまし|焼きなまし|報連相)/i.test(
      norm
    );

  if (!hasLessonTopic) return null;

  // Avoid stealing explicit vocab lookups ("cari kosakata: マイクロメータ", "tra từ: ...")
  if (/(cari kosakata|kosakata|kamus|tra tu|tu vung|terjemahkan|bahasa jepang)/i.test(norm)) {
    return null;
  }

  // Avoid stealing specific workshop K3 safety rule checks (gloves, LOTO, crane, chips)
  if (
    /(sarung tangan|gang tay|loto|lockout|crane|cau truc|tamakake|玉掛け|geram|phoi|kacamata|kinh bao ho)/i.test(
      norm
    )
  ) {
    return null;
  }

  // Only route single-word measuring tool names to lesson if asked with "cara baca / jelaskan / cách đọc"
  const isOnlyToolName = /^(jangka sorong|mikrometer|thuoc cap|panme|ノギス|マイクロメータ)$/i.test(
    norm.trim()
  );
  if (isOnlyToolName && !hasExplainVerb) {
    return null;
  }

  let category: LessonCategory | undefined;
  if (/(g00|g01|g02|g03|m03|m05|m08|g-code|m-code|kode g|kode m|\bcnc\b|bubut|frais|bor|gerinda)/i.test(norm)) {
    category = 'machining';
  } else if (/(ss400|s45c|sus304|a5052|c3604|heat treatment|perlakuan panas|nhiet luyen|quenching|tempering|annealing|焼入れ|焼き入れ|焼戻し|焼き戻し)/i.test(norm)) {
    category = 'materials';
  } else if (/(jangka sorong|mikrometer|thuoc cap|panme|dial gauge|limit gauge)/i.test(norm)) {
    category = 'measuring';
  } else if (/(7 alat qc|7 cong cu qc|pareto|fishbone|histogram|pdca|horenso|4m|報連相)/i.test(norm)) {
    category = 'qc';
  } else if (/(5s|kyt|hiyari)/i.test(norm)) {
    category = 'safety';
  }

  return { query: text, category };
}

function detectSafetyIntent(text: string): boolean {
  const norm = normalize(text);
  return /(an toan|gang tay|may tien|may khoan|phoi|kinh bao ho|loto|lockout|cau truc|moc cap|5s|kyt|hiyari|quy tac|nguy hiem|bao tri|keselamatan|k3|aman|sarung tangan|mesin bubut|mesin bor|mesin frais|geram|tatal|kacamata|pelindung|derek|crane|sling|aturan|bahaya|perawatan|手袋|軍手|切りくず|保護メガネ|玉掛け|クレーン|安全|ロックアウト|研削)/i.test(
    norm
  );
}

function detectQuizIntent(
  text: string
): 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc' | 'all' | null {
  const norm = normalize(text);
  const isQuiz =
    /(cau hoi|cau tiep theo|cau moi|on thi|de thi|luyen tap|quiz|test|trac nghiem|thi thu|soal|soal berikutnya|latihan|ujian|kuis|tes\b|try ?out|pertanyaan|問題|テスト|練習)/i.test(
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
    /(?:tra từ vựng|tra từ|từ vựng|nghĩa là gì|là gì|dịch từ|tiếng nhật của|cari kosakata|kosakata|kamus|terjemahkan|arti kata|arti dari|arti|apa itu|bahasa jepang(?:nya)?|meaning of)\s*[:：]?\s*(.+)/i
  );
  if (explicit && explicit[1]) {
    const cleaned = explicit[1].replace(/[?？!！.。]+$/g, '').trim();
    const normCleaned = normalize(cleaned);
    for (const [idAlias, jpTarget] of Object.entries(ID_VOCAB_ALIASES)) {
      if (normCleaned === idAlias) {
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

interface PendingPracticeQuestion {
  id: string;
  category: string;
  difficulty: string;
  questionJa: string;
  question: string;
  options: { label: string; ja: string; translation: string }[];
  correctLabel: string;
  correctIndex: number;
  explanation: string;
}

function getPendingPracticeQuestion(
  messages: AgentMessage[]
): PendingPracticeQuestion | null {
  // Check the most recent assistant message before the latest user message
  const lastUserIdx = [...messages].map((m) => m.role).lastIndexOf('user');
  if (lastUserIdx <= 0) return null;

  const prevAssistant = [...messages.slice(0, lastUserIdx)]
    .reverse()
    .find((m) => m.role === 'assistant');

  if (!prevAssistant?.toolCalls) return null;

  const quizCall = prevAssistant.toolCalls.find(
    (tc) => tc.tool === 'generatePracticeQuestion' && tc.output && typeof tc.output === 'object'
  );
  if (!quizCall) return null;

  const out = quizCall.output as Partial<PendingPracticeQuestion>;
  if (
    typeof out.correctLabel === 'string' &&
    Array.isArray(out.options) &&
    typeof out.explanation === 'string'
  ) {
    return out as PendingPracticeQuestion;
  }
  return null;
}

function parseQuizAnswerIntent(
  text: string
): { type: 'choice'; letter: 'A' | 'B' | 'C' | 'D' } | { type: 'reveal' } | null {
  const trimmed = text.trim();
  const norm = normalize(trimmed);

  // Reveal answer request
  if (
    /^(?:xem dap an|dap an|giai thich|tra loi|lihat jawaban|jawaban|pembahasan|buka jawaban|reveal|show answer|answer)$/i.test(
      norm
    ) ||
    /(?:xem dap an|cho xem dap an|xem loi giai|lihat jawaban|buka jawaban|tampilkan jawaban|reveal answer)/i.test(
      norm
    )
  ) {
    return { type: 'reveal' };
  }

  // Direct letter choice: "A", "b.", "(C)", "đáp án B", "chọn C", "jawaban D", "pilih A"
  const choiceMatch = norm.match(
    /^(?:(?:dap an|chon|cau|phuong an|jawaban|pilih|opsi|option|answer)\s*(?:la|adalah|:)?\s*)?\(?([abcd])\)?[\s.!?,]*$/i
  );
  if (choiceMatch && choiceMatch[1]) {
    return {
      type: 'choice',
      letter: choiceMatch[1].toUpperCase() as 'A' | 'B' | 'C' | 'D',
    };
  }

  return null;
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
          ? 'Halo! Saya **Tokutei AI Sensei — Tutor Ujian Tokutei Ginou Jepang (特定技能 AI先生)**. Silakan tanya tentang rumus pemesinan, simbol gambar JIS, aturan K3 pabrik, materi pelajaran & CNC, kosakata 16 bidang (1.500 istilah), atau minta soal latihan dari bank 84 soal!'
          : 'Xin chào! Tôi là **Tokutei Cơ Khí AI Sensei (特定技能 AI先生)**. Hãy đặt câu hỏi về công thức gia công, ký hiệu bản vẽ JIS, quy tắc an toàn xưởng, bài học lý thuyết & CNC, tra từ vựng 16 ngành (1.500 từ) hoặc yêu cầu câu hỏi ôn thi nhé!',
      toolCalls: [],
      mode: 'local',
      lang,
    };
  }

  // 0. Check if user is answering or revealing an active pending practice question
  const pendingQuiz = getPendingPracticeQuestion(messages);
  if (pendingQuiz) {
    const answerIntent = parseQuizAnswerIntent(text);
    if (answerIntent) {
      const correctOption = pendingQuiz.options.find(
        (o) => o.label === pendingQuiz.correctLabel
      );
      const correctLine = correctOption
        ? `**${correctOption.label}.** ${correctOption.ja} *(${correctOption.translation})*`
        : `**${pendingQuiz.correctLabel}**`;

      if (answerIntent.type === 'reveal') {
        const reply =
          lang === 'id'
            ? [
                `### 💡 Kunci Jawaban & Pembahasan`,
                `**✅ Jawaban Benar:** ${correctLine}`,
                '',
                `**📖 Pembahasan:** ${pendingQuiz.explanation}`,
                '',
                `*Siap lanjut? Ketik "Soal berikutnya" atau pilih topik (keselamatan / gambar JIS / alat ukur / pemesinan / material / QC)!*`,
              ].join('\n')
            : [
                `### 💡 Đáp án & Giải thích chi tiết`,
                `**✅ Đáp án đúng:** ${correctLine}`,
                '',
                `**📖 Giải thích:** ${pendingQuiz.explanation}`,
                '',
                `*Sẵn sàng câu tiếp theo? Nhắn "Câu tiếp theo" hoặc chọn chuyên đề (an toàn / bản vẽ / đo lường / gia công / vật liệu / QC)!*`,
              ].join('\n');

        return { reply, toolCalls: [], mode: 'local', lang };
      }

      const isCorrect = answerIntent.letter === pendingQuiz.correctLabel;
      const chosenOption = pendingQuiz.options.find(
        (o) => o.label === answerIntent.letter
      );

      if (lang === 'id') {
        const reply = isCorrect
          ? [
              `### 🎉 Benar! Jawaban Anda \`${answerIntent.letter}\` tepat sekali!`,
              `**✅ Jawaban Benar:** ${correctLine}`,
              '',
              `**💡 Pembahasan:** ${pendingQuiz.explanation}`,
              '',
              `*Mantap! Ketik "Soal berikutnya" untuk lanjut latihan.*`,
            ].join('\n')
          : [
              `### ❌ Belum tepat! Anda memilih \`${answerIntent.letter}\`${chosenOption ? ` (${chosenOption.translation})` : ''}.`,
              `**✅ Jawaban Benar:** ${correctLine}`,
              '',
              `**💡 Pembahasan:** ${pendingQuiz.explanation}`,
              '',
              `*Jangan menyerah! Ketik "Soal berikutnya" untuk mencoba soal lain.*`,
            ].join('\n');
        return { reply, toolCalls: [], mode: 'local', lang };
      }

      const reply = isCorrect
        ? [
            `### 🎉 Chính xác! Bạn chọn \`${answerIntent.letter}\` rất chuẩn!`,
            `**✅ Đáp án đúng:** ${correctLine}`,
            '',
            `**💡 Giải thích:** ${pendingQuiz.explanation}`,
            '',
            `*Tuyệt vời! Nhắn "Câu tiếp theo" để luyện tiếp nhé.*`,
          ].join('\n')
        : [
            `### ❌ Chưa đúng! Bạn vừa chọn \`${answerIntent.letter}\`${chosenOption ? ` (${chosenOption.translation})` : ''}.`,
            `**✅ Đáp án đúng:** ${correctLine}`,
            '',
            `**💡 Giải thích:** ${pendingQuiz.explanation}`,
            '',
            `*Cố gắng lên! Nhắn "Câu tiếp theo" để thử sức câu mới nhé.*`,
          ].join('\n');

      return { reply, toolCalls: [], mode: 'local', lang };
    }
  }

  // 1. Practice Question Intent (draws from ALL 84 exam questions — NEVER spoil answer!)
  const quizTopic = detectQuizIntent(text);
  if (quizTopic) {
    const excludeIds = getPreviousQuestionIds(messages);
    const input = { topic: quizTopic, excludeIds };
    const output = generatePracticeQuestion(input, lang);
    toolCalls.push({ tool: 'generatePracticeQuestion', input, output });

    const optionLines = output.options
      .map((o) => `- **${o.label}.** ${o.ja}\n  *(${o.translation})*`)
      .join('\n');

    if (lang === 'id') {
      sections.push(
        [
          `### 📝 Soal Latihan Ujian Tokutei Mekanik (${output.category.toUpperCase()} · ${output.difficulty} · Bank ${output.totalBankSize} Soal)`,
          `**🇯🇵 Bahasa Jepang:** ${output.questionJa}`,
          `**🇮🇩 Bahasa Indonesia:** ${output.question}`,
          '',
          optionLines,
          '',
          `---`,
          `*Silakan pilih jawaban **A**, **B**, **C**, atau **D** (klik tombol di bawah atau ketik huruf jawaban Anda). Anda juga bisa klik **Lihat jawaban** untuk membuka pembahasan.*`,
        ].join('\n')
      );
    } else {
      sections.push(
        [
          `### 📝 Câu hỏi luyện thi Tokutei Cơ khí (${output.category.toUpperCase()} · ${output.difficulty} · Ngân hàng ${output.totalBankSize} câu)`,
          `**🇯🇵 Tiếng Nhật:** ${output.questionJa}`,
          `**🇻🇳 Tiếng Việt:** ${output.question}`,
          '',
          optionLines,
          '',
          `---`,
          `*Hãy chọn đáp án **A**, **B**, **C**, hoặc **D** (nhấn nút bên dưới hoặc gõ chữ cái đáp án). Bạn cũng có thể nhấn **Xem đáp án** nếu muốn xem ngay lời giải.*`,
        ].join('\n')
      );
    }

    return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
  }

  // 2. Machining Parameter Calculation Intent
  const calcArgs = detectMachiningCalc(text);
  if (calcArgs) {
    const output = calculateMachiningParams(calcArgs, lang);
    toolCalls.push({
      tool: 'calculateMachiningParams',
      input: calcArgs as unknown as Record<string, unknown>,
      output,
    });

    if (lang === 'id') {
      if (output.ok) {
        sections.push(
          [
            `### ⚙️ Hasil Perhitungan: ${output.name} — ${output.nameJa}`,
            `**Hasil:** \`${output.result} ${output.unit}\``,
            '',
            '**Langkah Perhitungan:**',
            ...(output.steps ?? []).map((s) => `- ${s}`),
            '',
            `**🔧 Catatan Praktik & Ujian Tokutei:** ${output.note}`,
          ].join('\n')
        );
      } else {
        sections.push(
          [
            `### ⚙️ Rumus Pemesinan Mekanik`,
            `${output.error}`,
            `- **Rumus standar:** \`${output.formula}\``,
            `- Contoh pertanyaan: *"Hitung putaran N jika D=50mm, V=100m/min"* atau *"Hitung kecepatan potong V jika D=40mm, N=800rpm"*.`,
          ].join('\n')
        );
      }
    } else if (output.ok) {
      sections.push(
        [
          `### ⚙️ Kết quả tính toán: ${output.name} — ${output.nameJa}`,
          `**Kết quả:** \`${output.result} ${output.unit}\``,
          '',
          '**Các bước tính chi tiết:**',
          ...(output.steps ?? []).map((s) => `- ${s}`),
          '',
          `**🔧 Lưu ý thực tế & thi Tokutei:** ${output.note}`,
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

    return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
  }

  // 3. Explicit Vocabulary Lookup Intent (all 1,500 terms across 16 industries)
  const normText = normalize(text);
  const isExplicitVocab =
    /(tra tu|tu vung|nghia la gi|dich tu|tieng nhat cua|cari kosakata|kosakata|kamus|terjemahkan|arti kata|arti dari|bahasa jepang)/i.test(
      normText
    );

  if (isExplicitVocab) {
    const query = extractVocabQuery(text) || text;
    const input = { query, limit: 5 };
    const output = lookupMechanicalTerm(input, lang);
    toolCalls.push({ tool: 'lookupMechanicalTerm', input, output });

    if (output.found && output.matches.length > 0) {
      sections.push(formatVocabMatches(output.matches, lang));
      return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
    }
  }

  // 4. Lesson & Theory Explanation Intent (12 Lessons + 4 KYT Scenarios)
  const lessonIntent = detectLessonIntent(text);
  if (lessonIntent) {
    const output = explainTokuteiLesson(lessonIntent, lang);
    toolCalls.push({
      tool: 'explainTokuteiLesson',
      input: lessonIntent as unknown as Record<string, unknown>,
      output,
    });

    if (output.found && output.match) {
      sections.push(formatLessonMatch(output.match, lang));
      return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
    }
  }

  // 5. JIS Drawing Symbols Intent
  const symbols = detectDrawingSymbols(text);
  if (
    symbols.length > 0 &&
    !/(gang tay|may tien|phoi|loto|cau truc|sarung tangan|mesin bubut|geram|crane)/i.test(
      normText
    )
  ) {
    for (const sym of symbols) {
      const input = { symbol: sym };
      const output = explainDrawingSymbol(input, lang);
      toolCalls.push({ tool: 'explainDrawingSymbol', input, output });

      if (output.found && output.entry) {
        sections.push(formatDrawingEntry(output.entry, lang));
      }
    }
    if (sections.length > 0) {
      return { reply: sections.join('\n\n---\n\n'), toolCalls, mode: 'local', lang };
    }
  }

  // 6. Safety Rule Check Intent
  if (detectSafetyIntent(text)) {
    const input = { scenario: text };
    const output = checkSafetyRule(input, lang);
    toolCalls.push({ tool: 'checkSafetyRule', input, output });

    if (output.found && output.rule) {
      sections.push(formatSafetyEntry(output.rule, lang));
      return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
    }
  }

  // 7. General Vocabulary Lookup Fallback (1,500 terms / 16 industries)
  const vocabQuery = extractVocabQuery(text) || text;
  const vocabInput = { query: vocabQuery, limit: 5 };
  const vocabOutput = lookupMechanicalTerm(vocabInput, lang);
  toolCalls.push({ tool: 'lookupMechanicalTerm', input: vocabInput, output: vocabOutput });

  if (vocabOutput.found && vocabOutput.matches.length > 0) {
    sections.push(formatVocabMatches(vocabOutput.matches, lang));
    return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
  }

  // 8. Lesson Search Fallback before giving up
  const fallbackLesson = explainTokuteiLesson({ query: text }, lang);
  if (fallbackLesson.found && fallbackLesson.match) {
    toolCalls.push({
      tool: 'explainTokuteiLesson',
      input: { query: text },
      output: fallbackLesson,
    });
    sections.push(formatLessonMatch(fallbackLesson.match, lang));
    return { reply: sections.join('\n\n'), toolCalls, mode: 'local', lang };
  }

  // 9. Helpful Guided Overview Fallback
  if (lang === 'id') {
    return {
      reply: [
        `Saya **Tokutei AI Sensei — Tutor Ujian Tokutei Ginou Jepang (特定技能 AI先生)**. Belum ditemukan kecocokan persis untuk *"${text}"*, namun saya siap membantu dengan 6 alat teknik terhubung ke seluruh basis data:`,
        '',
        '- **⚙️ Hitung Parameter Potong:** *"Hitung putaran N jika D=50mm, V=100m/min"* atau *"Hitung Vf jika f=0.2, N=800"*',
        '- **📐 Jelaskan Simbol Gambar JIS:** *"Jelaskan simbol kekasaran Ra dan toleransi H7"* atau *"Apa itu 第三角法?"*',
        '- **📚 Materi Pelajaran & CNC (12 Modul + 4 KYT):** *"Cara baca Jangka Sorong & Mikrometer"*, *"Jelaskan kode G00/G01 CNC"*, *"Perbedaan SS400, S45C, SUS304"*',
        '- **🦺 Cek Aturan K3 Pabrik:** *"Aturan sarung tangan saat mengoperasikan mesin bubut"*, *"Aturan pembersihan geram"*, *"Keselamatan crane 玉掛け"*',
        '- **📖 Kamus 16 Bidang Tokutei (1.500 Istilah):** *"Cari kosakata: 巻き込まれ"*, *"Kosakata Kaigo"*, *"マイクロメータ"*',
        '- **📝 Latihan Soal (Bank 84 Soal):** *"Berikan saya 1 soal latihan ujian Tokutei"*',
      ].join('\n'),
      toolCalls,
      mode: 'local',
      lang,
    };
  }

  return {
    reply: [
      `Tôi là **Tokutei Cơ Khí AI Sensei (特定技能 AI先生)**. Hiện tại tôi chưa tìm thấy khớp chính xác cho *"${text}"*, nhưng tôi có thể hỗ trợ bạn ngay bằng 6 công cụ kỹ thuật kết nối toàn bộ kho kiến thức:`,
      '',
      '- **⚙️ Tính chế độ cắt:** *"Tính vòng quay N khi D=50mm, V=100m/min"* hoặc *"Tính Vf khi f=0.2, N=800"*',
      '- **📐 Giải thích ký hiệu bản vẽ JIS:** *"Giải thích ký hiệu độ nhám Ra và dung sai H7"* hoặc *"第三角法 là gì?"*',
      '- **📚 Giải thích bài học & CNC (12 bài + 4 KYT):** *"Cách đọc thước cặp & panme"*, *"Giải thích mã lệnh CNC G00/G01"*, *"Phân biệt SS400, S45C, SUS304"*',
      '- **🦺 Kiểm tra quy tắc an toàn xưởng:** *"Quy tắc đeo găng tay khi đứng máy tiện"*, *"Quy tắc dọn phoi"*, *"An toàn cầu trục 玉掛け"*',
      '- **📖 Từ điển 16 ngành Tokutei (1.500 thuật ngữ):** *"Tra từ vựng: マイクロメータ"*, *"巻き込まれ"*, *"Kaigo"*',
      '- **📝 Luyện câu hỏi trắc nghiệm (84 câu):** *"Cho tôi 1 câu hỏi ôn thi Tokutei"*',
    ].join('\n'),
    toolCalls,
    mode: 'local',
    lang,
  };
}

function formatVocabMatches(matches: LocalizedMechanicalTerm[], lang: AppLanguage): string {
  const blocks = matches.map((m) => {
    if (lang === 'id') {
      const lines = [
        `### 📖 ${m.kanji}（${m.reading} / *${m.romaji}*）`,
        `- **Bidang:** ${m.industryName}`,
        `- **Arti Bahasa Indonesia:** **${m.meaning}**`,
        `- **Contoh di Tempat Kerja (JP):** ${m.factoryUsageJa}`,
        `- **Terjemahan (ID):** ${m.factoryUsage}`,
      ];
      if (m.examTip) {
        lines.push(`- **🎯 Tips Ujian Tokutei:** ${m.examTip}`);
      }
      return lines.join('\n');
    }

    const lines = [
      `### 📖 ${m.kanji}（${m.reading} / *${m.romaji}*）`,
      `- **Ngành:** ${m.industryName}`,
      `- **Nghĩa tiếng Việt:** **${m.meaning}**`,
      `- **Ví dụ nhà máy (JP):** ${m.factoryUsageJa}`,
      `- **Dịch nghĩa (VI):** ${m.factoryUsage}`,
    ];
    if (m.examTip) {
      lines.push(`- **🎯 Mẹo thi Tokutei:** ${m.examTip}`);
    }
    return lines.join('\n');
  });
  return blocks.join('\n\n');
}

function formatLessonMatch(match: LocalizedLessonMatch, lang: AppLanguage): string {
  const lines: string[] = [];

  if (lang === 'id') {
    lines.push(
      `### 📚 ${match.title}`,
      `- **Bahasa Jepang:** ${match.titleJa}${match.reading ? `（${match.reading}）` : ''}`,
      `- **Ringkasan:** ${match.summary}`
    );
    for (const sec of match.sections) {
      lines.push('', `**▸ ${sec.heading}**`, sec.content);
      if (sec.keyPoints && sec.keyPoints.length > 0) {
        for (const pt of sec.keyPoints.slice(0, 5)) {
          lines.push(`- ${pt}`);
        }
      }
      if (sec.warning) {
        lines.push(`- **⚠️ Peringatan Keselamatan:** ${sec.warning}`);
      }
      if (sec.tip) {
        lines.push(`- **🎯 Tips Ujian Tokutei:** ${sec.tip}`);
      }
    }
    if (match.countermeasures && match.countermeasures.length > 0) {
      lines.push('', '**✅ Tindakan Pencegahan Standar Pabrik Jepang:**');
      for (const cm of match.countermeasures) {
        lines.push(`- ${cm}`);
      }
    }
    return lines.join('\n');
  }

  lines.push(
    `### 📚 ${match.title}`,
    `- **Tiếng Nhật:** ${match.titleJa}${match.reading ? `（${match.reading}）` : ''}`,
    `- **Tóm tắt:** ${match.summary}`
  );
  for (const sec of match.sections) {
    lines.push('', `**▸ ${sec.heading}**`, sec.content);
    if (sec.keyPoints && sec.keyPoints.length > 0) {
      for (const pt of sec.keyPoints.slice(0, 5)) {
        lines.push(`- ${pt}`);
      }
    }
    if (sec.warning) {
      lines.push(`- **⚠️ Cảnh báo an toàn:** ${sec.warning}`);
    }
    if (sec.tip) {
      lines.push(`- **🎯 Mẹo thi Tokutei:** ${sec.tip}`);
    }
  }
  if (match.countermeasures && match.countermeasures.length > 0) {
    lines.push('', '**✅ Biện pháp phòng tránh chuẩn xưởng Nhật:**');
    for (const cm of match.countermeasures) {
      lines.push(`- ${cm}`);
    }
  }
  return lines.join('\n');
}

function formatDrawingEntry(entry: LocalizedDrawingSymbol, lang: AppLanguage): string {
  if (lang === 'id') {
    return [
      `### 📐 Simbol \`${entry.symbol}\` — ${entry.name}`,
      `- **Bahasa Jepang:** ${entry.nameJa}（${entry.reading}）`,
      `- **Kategori:** ${entry.category}`,
      `- **Arti & Fungsi:** ${entry.meaning}`,
      `- **Contoh:** ${entry.example}`,
      `- **🎯 Tips Ujian Tokutei:** ${entry.examTip}`,
    ].join('\n');
  }

  return [
    `### 📐 Ký hiệu \`${entry.symbol}\` — ${entry.name}`,
    `- **Tiếng Nhật:** ${entry.nameJa}（${entry.reading}）`,
    `- **Nhóm:** ${entry.category}`,
    `- **Ý nghĩa:** ${entry.meaning}`,
    `- **Ví dụ thực tế:** ${entry.example}`,
    `- **🎯 Mẹo thi Tokutei:** ${entry.examTip}`,
  ].join('\n');
}

function formatSafetyEntry(rule: LocalizedSafetyRule, lang: AppLanguage): string {
  if (lang === 'id') {
    const badge =
      rule.riskLevel === 'CRITICAL'
        ? '🔴 TINGKAT BAHAYA: SANGAT TINGGI (CRITICAL)'
        : rule.riskLevel === 'HIGH'
          ? '🟠 TINGKAT BAHAYA: TINGGI (HIGH)'
          : '🟡 ATURAN DASAR KESELAMATAN (STANDARD)';

    return [
      `### 🦺 ${rule.title}`,
      `**${badge}**`,
      `- **Bahasa Jepang:** ${rule.titleJa}（${rule.reading}）`,
      `- **Aturan (JP):** ${rule.ruleJa}`,
      `- **Aturan (ID):** ${rule.rule}`,
      '',
      '**✅ WAJIB DILAKUKAN (厳守):**',
      ...rule.doList.map((item) => `- ${item}`),
      '',
      '**❌ DILARANG KERAS (禁止):**',
      ...rule.dontList.map((item) => `- ${item}`),
      '',
      `**🎯 Jebakan Soal Ujian Tokutei:** ${rule.examTrap}`,
    ].join('\n');
  }

  const badge =
    rule.riskLevel === 'CRITICAL'
      ? '🔴 MỨC ĐỘ NGUY HIỂM: RẤT CAO (CRITICAL)'
      : rule.riskLevel === 'HIGH'
        ? '🟠 MỨC ĐỘ NGUY HIỂM: CAO (HIGH)'
        : '🟡 QUY TẮC NỀN TẢNG (STANDARD)';

  return [
    `### 🦺 ${rule.title}`,
    `**${badge}**`,
    `- **Tiếng Nhật:** ${rule.titleJa}（${rule.reading}）`,
    `- **Nguyên tắc (JP):** ${rule.ruleJa}`,
    `- **Nguyên tắc (VI):** ${rule.rule}`,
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
  lang?: AppLanguage
): Promise<AgentRunResult> {
  const resolvedLang = resolveAgentLanguage(messages, lang);
  const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.OPENAI_API_KEY;

  if (apiKey && apiKey.trim().length > 0) {
    const cloudResult = await runCloudAgent(messages, apiKey.trim(), resolvedLang);
    if (cloudResult) {
      return cloudResult;
    }
  }

  return runLocalEngineeringAgent(messages, resolvedLang);
}
