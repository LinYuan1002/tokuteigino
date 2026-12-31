'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Send,
  Wrench,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Cpu,
  Cloud,
  Calculator,
  Compass,
  ShieldAlert,
  BookOpen,
  HelpCircle,
  GraduationCap,
  Code2,
  Ruler,
  Languages,
  Loader2,
  User,
} from 'lucide-react';
import type { AgentMessage, AgentToolCall, AppLanguage } from '@/types/tokutei';
import { FadeIn, GlassCard, PRECISION_SPRING } from '@/components/MotionPrimitives';
import { useLanguage } from '@/components/LanguageProvider';
import { getUiText } from '@/lib/i18n';

interface QuickStarter {
  label: string;
  prompt: string;
  icon: React.ComponentType<{ className?: string }>;
}

const QUICK_STARTERS_BY_LANG: Record<AppLanguage, QuickStarter[]> = {
  vi: [
    {
      label: 'Tính vòng quay N (D=50, V=100)',
      prompt: 'Tính vòng quay N khi D=50mm, V=100m/min',
      icon: Calculator,
    },
    {
      label: 'Ký hiệu độ nhám Ra & dung sai H7',
      prompt: 'Giải thích ký hiệu độ nhám Ra và dung sai H7',
      icon: Compass,
    },
    {
      label: 'Quy tắc găng tay máy tiện',
      prompt: 'Quy tắc đeo găng tay khi đứng máy tiện',
      icon: ShieldAlert,
    },
    {
      label: 'Cách đọc Thước cặp & Panme',
      prompt: 'Cách đọc thước cặp và panme',
      icon: Ruler,
    },
    {
      label: 'Giải thích mã CNC G00/G01',
      prompt: 'Giải thích mã lệnh CNC G00 và G01',
      icon: Code2,
    },
    {
      label: 'Tra từ: 巻き込まれ / Kaigo',
      prompt: 'Tra từ vựng: 巻き込まれ',
      icon: BookOpen,
    },
    {
      label: '1 câu hỏi ôn thi Tokutei',
      prompt: 'Cho tôi 1 câu hỏi ôn thi Tokutei',
      icon: HelpCircle,
    },
  ],
  id: [
    {
      label: 'Hitung putaran N (D=50, V=100)',
      prompt: 'Hitung putaran N jika D=50mm, V=100m/min',
      icon: Calculator,
    },
    {
      label: 'Simbol Ra & toleransi H7',
      prompt: 'Jelaskan simbol kekasaran Ra dan toleransi H7',
      icon: Compass,
    },
    {
      label: 'Aturan sarung tangan mesin bubut',
      prompt: 'Aturan sarung tangan saat mengoperasikan mesin bubut',
      icon: ShieldAlert,
    },
    {
      label: 'Cara baca Jangka Sorong & Mikrometer',
      prompt: 'Cara baca Jangka Sorong dan Mikrometer',
      icon: Ruler,
    },
    {
      label: 'Jelaskan kode G00/G01 CNC',
      prompt: 'Jelaskan kode G00 dan G01 pada CNC',
      icon: Code2,
    },
    {
      label: 'Perlakuan panas & baja SS400/S45C',
      prompt: 'Jelaskan baja SS400, S45C, SUS304 dan perlakuan panas',
      icon: GraduationCap,
    },
    {
      label: 'Cari kosakata: 巻き込まれ',
      prompt: 'Cari kosakata: 巻き込まれ',
      icon: BookOpen,
    },
    {
      label: '1 soal latihan ujian Tokutei',
      prompt: 'Berikan saya 1 soal latihan ujian Tokutei',
      icon: HelpCircle,
    },
  ],
};

const TOOL_LABELS: Record<string, { color: string }> = {
  calculateMachiningParams: {
    color:
      'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
  },
  explainDrawingSymbol: {
    color:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  },
  explainTokuteiLesson: {
    color:
      'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
  },
  checkSafetyRule: {
    color:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  },
  lookupMechanicalTerm: {
    color:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  },
  generatePracticeQuestion: {
    color:
      'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30',
  },
};

const WELCOME_CONTENT_BY_LANG: Record<AppLanguage, string> = {
  vi: [
    '### Xin chào! Tôi là Tokutei Cơ Khí AI Sensei (特定技能・機械金属加工 AI先生)',
    'Tôi kết nối trực tiếp toàn bộ kho kiến thức **12 bài học, 4 tình huống KYT, 84 câu thi thử & 1.500 từ vựng 16 ngành Tokutei** qua 6 công cụ kỹ thuật:',
    '- **⚙️ Tính chế độ cắt:** Vòng quay trục chính `N`, tốc độ cắt `V`, tốc độ tiến dao `Vf` kèm từng bước công thức.',
    '- **📐 Giải thích ký hiệu bản vẽ JIS:** `第三角法`, `Ra`, `H7/g6`, `Ø`, `R`, `C`, `M`, dung sai hình học `⊥`, `//`, `◎`, `◯`.',
    '- **📚 Giải thích bài học & CNC:** Cách đọc thước cặp/panme, mã lệnh CNC `G00/G01/M03`, thép `SS400/S45C/SUS304`, nhiệt luyện, 7 công cụ QC.',
    '- **🦺 Kiểm tra an toàn xưởng (5S / KYT):** Máy tiện, máy khoan, dọn phoi, kính bảo hộ, LOTO, cầu trục `玉掛け`.',
    '- **📖 Tra từ vựng 16 ngành (1.500 từ):** Kanji, cách đọc, Romaji, ví dụ thực tế cho Cơ khí & 15 ngành Tokutei khác.',
    '- **📝 Tạo câu hỏi trắc nghiệm (84 câu):** Có đáp án và giải thích chi tiết bẫy đề thi.',
    '',
    'Hãy chọn một gợi ý nhanh bên dưới hoặc nhập câu hỏi của bạn!',
  ].join('\n'),
  id: [
    '### Halo! Saya Tokutei AI Sensei — Tutor Ujian Tokutei Ginou Jepang (特定技能 AI先生)',
    'Saya terhubung langsung ke seluruh basis data **12 materi inti, 4 skenario KYT, 84 soal ujian & 1.500 kosakata 16 bidang Tokutei** dengan 6 alat teknik:',
    '- **⚙️ Hitung Parameter Potong:** Putaran spindel `N`, kecepatan potong `V`, dan feed rate `Vf` lengkap dengan langkah rumus.',
    '- **📐 Jelaskan Simbol Gambar JIS:** `第三角法`, `Ra`, `H7/g6`, `Ø`, `R`, `C`, `M`, serta toleransi geometris `⊥`, `//`, `◎`, `◯`.',
    '- **📚 Materi Pelajaran & CNC:** Cara baca jangka sorong/mikrometer, kode CNC `G00/G01/M03`, baja `SS400/S45C/SUS304`, perlakuan panas, 7 alat QC & Horenso.',
    '- **🦺 Cek Aturan K3 Pabrik (5S / KYT):** Mesin bubut, bor, pembersihan geram, kacamata pelindung, LOTO, crane `玉掛け`.',
    '- **📖 Kamus 16 Bidang Tokutei (1.500 Istilah):** Kanji, furigana, romaji, contoh kerja untuk Mekanik & 15 bidang Tokutei lainnya (Kaigo, Makanan, Konstruksi, dll).',
    '- **📝 Latihan Soal (Bank 84 Soal):** Lengkap dengan kunci jawaban dan pembahasan jebakan ujian.',
    '',
    'Pilih salah satu pertanyaan cepat di bawah atau ketik pertanyaan Anda dalam Bahasa Indonesia atau Jepang!',
  ].join('\n'),
};

const WELCOME_MESSAGE: AgentMessage = {
  id: 'welcome-sensei',
  role: 'assistant',
  content: WELCOME_CONTENT_BY_LANG.vi,
  timestamp: 0,
};

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-blue-800 dark:border-[#1e2f4d] dark:bg-[#0b1220] dark:text-blue-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-600 dark:text-slate-400">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessageContent({ content }: { content: string }) {
  const lines = content.split('\n');
  return (
    <div className="space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200 font-jp">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={i} className="h-1" />;
        }
        if (trimmed === '---') {
          return <hr key={i} className="my-2 border-slate-200 dark:border-[#1e2f4d]" />;
        }
        if (trimmed.startsWith('### ')) {
          return (
            <h3
              key={i}
              className="pt-1 text-base font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {renderInlineMarkdown(trimmed.slice(4))}
            </h3>
          );
        }
        if (trimmed.startsWith('- ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
              <div className="flex-1">{renderInlineMarkdown(trimmed.slice(2))}</div>
            </div>
          );
        }
        return <p key={i}>{renderInlineMarkdown(trimmed)}</p>;
      })}
    </div>
  );
}

function summarizeToolCall(tc: AgentToolCall, lang: AppLanguage): string {
  const inputEntries = Object.entries(tc.input || {})
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}=${typeof v === 'object' ? JSON.stringify(v) : String(v)}`);

  const inputStr = inputEntries.length > 0 ? inputEntries.join(', ') : 'default';

  if (tc.output && typeof tc.output === 'object') {
    const out = tc.output as Record<string, unknown>;
    if (tc.tool === 'calculateMachiningParams' && out.ok) {
      return `${inputStr} → ${out.result} ${out.unit}`;
    }
    if (tc.tool === 'explainDrawingSymbol' && out.found && out.entry) {
      const entry = out.entry as { symbol?: string; nameJa?: string };
      return `${entry.symbol ?? inputStr} → ${entry.nameJa ?? 'JIS'}`;
    }
    if (tc.tool === 'explainTokuteiLesson' && out.found && out.match) {
      const match = out.match as { title?: string; titleJa?: string };
      return `${match.title ?? match.titleJa ?? inputStr}`;
    }
    if (tc.tool === 'checkSafetyRule' && out.found && out.rule) {
      const rule = out.rule as { riskLevel?: string; titleJa?: string };
      return `[${rule.riskLevel ?? 'SAFETY'}] ${rule.titleJa ?? ''}`;
    }
    if (tc.tool === 'lookupMechanicalTerm') {
      const matches = Array.isArray(out.matches) ? out.matches.length : 0;
      const total = typeof out.totalDictionarySize === 'number' ? out.totalDictionarySize : 1500;
      return `${inputStr} → ${matches}/${total} ${lang === 'id' ? 'istilah' : 'từ'}`;
    }
    if (tc.tool === 'generatePracticeQuestion') {
      return `topic=${String(out.category ?? 'all')} · id=${String(out.id ?? '')}`;
    }
  }
  return inputStr;
}

function ToolCallPill({
  toolCall,
  lang,
}: {
  toolCall: AgentToolCall;
  lang: AppLanguage;
}) {
  const [expanded, setExpanded] = useState(false);
  const meta = TOOL_LABELS[toolCall.tool] ?? {
    color:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#17233a] dark:text-slate-300 dark:border-[#1e2f4d]',
  };
  const summary = summarizeToolCall(toolCall, lang);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/90 text-xs transition-colors dark:border-[#1e2f4d] dark:bg-[#0b1220]/85">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-slate-100/80 dark:hover:bg-[#17233a]/80"
      >
        <div className="flex min-w-0 items-center gap-2">
          <Wrench className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
          <span
            className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-medium ${meta.color}`}
          >
            {toolCall.tool}
          </span>
          <span className="truncate text-slate-600 dark:text-slate-300">{summary}</span>
        </div>
        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="grid gap-2.5 border-t border-slate-200 bg-white p-3 dark:border-[#1e2f4d] dark:bg-[#111b2e] sm:grid-cols-2">
              <div>
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Input
                </div>
                <pre className="max-h-40 overflow-auto rounded-lg border border-slate-800/80 bg-slate-950 p-2.5 font-mono text-[11px] text-slate-100">
                  {JSON.stringify(toolCall.input, null, 2)}
                </pre>
              </div>
              <div>
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Output
                </div>
                <pre className="max-h-40 overflow-auto rounded-lg border border-slate-800/80 bg-slate-950 p-2.5 font-mono text-[11px] text-emerald-300">
                  {JSON.stringify(toolCall.output, null, 2)}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AiSenseiPage() {
  const { lang, setLang } = useLanguage();
  const ui = getUiText(lang).aiSensei;
  const quickStarters = QUICK_STARTERS_BY_LANG[lang];

  const [messages, setMessages] = useState<AgentMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [agentMode, setAgentMode] = useState<'local' | 'cloud'>('local');
  const [error, setError] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  async function sendMessage(textToSend?: string) {
    const content = (textToSend ?? input).trim();
    if (!content || isLoading) return;

    setError(null);
    const userMessage: AgentMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.filter((m) => m.id !== 'welcome-sensei'),
          lang,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        toolCalls?: AgentToolCall[];
        mode?: 'cloud' | 'local';
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            (lang === 'id'
              ? 'Tidak menerima respons dari AI Sensei.'
              : 'Không nhận được phản hồi từ AI Sensei.')
        );
      }

      if (data.mode === 'cloud' || data.mode === 'local') {
        setAgentMode(data.mode);
      }

      const assistantMessage: AgentMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        toolCalls: data.toolCalls ?? [],
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === 'id'
            ? 'Terjadi kesalahan koneksi. Silakan coba lagi.'
            : 'Đã xảy ra lỗi kết nối. Vui lòng thử lại.'
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  }

  function handleReset() {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setInput('');
    inputRef.current?.focus();
  }

  return (
    <div className="cad-grid min-h-[calc(100vh-8rem)] py-6 transition-colors duration-300 sm:py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Banner */}
        <FadeIn y={12} className="mb-5">
          <GlassCard className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-cad-glow">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {ui.title}
                    </h1>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 font-jp dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
                      特定技能 AI先生 · {lang === 'id' ? 'ID-JP' : 'VI-JP'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {ui.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                {/* Inline 1-Click Language Toggle (ID-JP / VI-JP) */}
                <div
                  role="group"
                  aria-label={
                    lang === 'id'
                      ? 'Pilih bahasa AI Sensei'
                      : 'Chọn ngôn ngữ AI Sensei'
                  }
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 text-xs font-semibold dark:border-[#1e2f4d] dark:bg-[#0b1220]"
                >
                  <span className="px-1.5 text-slate-400 dark:text-slate-500">
                    <Languages className="h-3.5 w-3.5" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setLang('id')}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      lang === 'id'
                        ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    ID-JP
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      lang === 'vi'
                        ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    VI-JP
                  </button>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                    agentMode === 'cloud'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
                  }`}
                  title={
                    agentMode === 'cloud'
                      ? lang === 'id'
                        ? 'Terhubung ke Cloud AI Gateway dengan Tool Calling'
                        : 'Đang kết nối Cloud AI Gateway kèm Tool Calling'
                      : lang === 'id'
                        ? 'Berjalan dengan Local Engineering Tool-Calling Agent (gratis, tanpa API key)'
                        : 'Đang chạy Local Engineering Tool-Calling Agent (miễn phí, không cần API key)'
                  }
                >
                  {agentMode === 'cloud' ? (
                    <>
                      <Cloud className="h-3.5 w-3.5" />
                      {ui.modeCloud}
                    </>
                  ) : (
                    <>
                      <Cpu className="h-3.5 w-3.5" />
                      {ui.modeLocal}
                    </>
                  )}
                </span>

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {lang === 'id' ? 'Reset' : 'Làm mới'}
                </motion.button>
              </div>
            </div>

            {/* Quick-ask starter chips */}
            <div className="mt-4 border-t border-slate-100 pt-3.5 dark:border-[#1e2f4d]">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                {ui.quickPrompts}
              </div>
              <div className="flex flex-wrap gap-2">
                {quickStarters.map((starter) => {
                  const Icon = starter.icon;
                  return (
                    <motion.button
                      key={starter.prompt}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendMessage(starter.prompt)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 disabled:opacity-50 dark:border-[#1e2f4d] dark:bg-[#17233a]/90 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:bg-blue-500/15 dark:hover:text-blue-200"
                    >
                      <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      <span>{starter.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </FadeIn>

        {/* Chat Container */}
        <FadeIn delay={0.08} y={16}>
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-glass-light backdrop-blur-md transition-colors dark:border-[#1e2f4d] dark:bg-[#111b2e]/90 dark:shadow-glass-dark">
            {/* Messages Scroll Area */}
            <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6 min-h-[420px] max-h-[60vh]">
              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const displayContent =
                    msg.id === 'welcome-sensei'
                      ? WELCOME_CONTENT_BY_LANG[lang]
                      : msg.content;

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 12, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={PRECISION_SPRING}
                      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isUser
                            ? 'border-blue-700 bg-blue-700 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600'
                            : 'border-slate-200 bg-slate-100 text-blue-700 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-blue-400'
                        }`}
                      >
                        {isUser ? (
                          <User className="h-4 w-4" />
                        ) : (
                          <Bot className="h-4 w-4" />
                        )}
                      </div>

                      <div
                        className={`flex max-w-[88%] flex-col gap-2 sm:max-w-[80%] ${
                          isUser ? 'items-end' : 'items-start'
                        }`}
                      >
                        {/* Collapsible Tool-Call Inspection Pills */}
                        {!isUser && msg.toolCalls && msg.toolCalls.length > 0 && (
                          <div className="w-full space-y-1.5">
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              {ui.toolTrace}
                            </div>
                            {msg.toolCalls.map((tc, idx) => (
                              <ToolCallPill
                                key={`${msg.id}-tool-${idx}`}
                                toolCall={tc}
                                lang={lang}
                              />
                            ))}
                          </div>
                        )}

                        {/* Message Bubble */}
                        <div
                          className={`rounded-2xl px-4 py-3 transition-colors ${
                            isUser
                              ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-sm dark:from-blue-600 dark:to-blue-700 dark:shadow-cad-glow'
                              : 'border border-slate-200/90 bg-slate-50/75 text-slate-800 dark:border-[#1e2f4d] dark:bg-[#17233a]/85 dark:text-slate-100'
                          }`}
                        >
                          {isUser ? (
                            <p className="whitespace-pre-wrap text-sm leading-relaxed font-jp">
                              {displayContent}
                            </p>
                          ) : (
                            <FormattedMessageContent content={displayContent} />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={PRECISION_SPRING}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-blue-700 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-blue-400">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600 dark:border-[#1e2f4d] dark:bg-[#17233a]/90 dark:text-slate-300">
                      <Loader2 className="h-4 w-4 animate-spin text-blue-600 dark:text-blue-400" />
                      <span>
                        {lang === 'id'
                          ? 'AI Sensei sedang memanggil alat teknik & menyusun jawaban...'
                          : 'AI Sensei đang gọi công cụ kỹ thuật & tổng hợp câu trả lời...'}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                >
                  ⚠️ {error}
                </motion.div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input Bar */}
            <div className="border-t border-slate-200 bg-slate-50/85 p-3 transition-colors dark:border-[#1e2f4d] dark:bg-[#0b1220]/85 sm:p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage();
                }}
                className="flex items-end gap-2.5"
              >
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={ui.placeholder}
                  className="max-h-32 min-h-[44px] flex-1 resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 font-jp dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-500 dark:focus:ring-blue-500/20"
                />
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">{ui.send}</span>
                </motion.button>
              </form>
              <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">
                {lang === 'id' ? (
                  <>
                    Tekan{' '}
                    <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 font-mono text-[10px] text-slate-600 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300">
                      Enter
                    </kbd>{' '}
                    untuk mengirim · Klik bilah alat di atas jawaban untuk melihat detail Input/Output Agent.
                  </>
                ) : (
                  <>
                    Nhấn{' '}
                    <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 font-mono text-[10px] text-slate-600 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300">
                      Enter
                    </kbd>{' '}
                    để gửi · Nhấn vào thanh công cụ phía trên câu trả lời để xem chi tiết Input/Output của Agent.
                  </>
                )}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
