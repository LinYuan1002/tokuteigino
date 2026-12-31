'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  Flag,
  History,
  Play,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { CATEGORIES, EXAM_QUESTIONS, EXAM_QUESTIONS_ID_MAP } from '@/data';
import { useStudyProgress } from '@/lib/progress';
import { useLanguage } from '@/components/LanguageProvider';
import { CATEGORY_LABELS_ID, getUiText } from '@/lib/i18n';
import { FadeIn, GlassCard } from '@/components/MotionPrimitives';
import type { AppLanguage, ExamAttempt, ExamQuestion, LessonCategory } from '@/types/tokutei';

type ExamPhase = 'setup' | 'active' | 'result';
type ExamMode = 'mock' | 'practice';
type ReviewFilter = 'all' | 'wrong';

const PASS_THRESHOLD = 65;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function shuffleQuestions(list: ExamQuestion[]): ExamQuestion[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDate(iso: string, lang: AppLanguage): string {
  try {
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function difficultyLabel(
  d: ExamQuestion['difficulty'],
  isId: boolean
): { text: string; className: string } {
  if (d === 'basic') {
    return {
      text: isId ? 'Dasar' : 'Cơ bản',
      className:
        'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30',
    };
  }
  if (d === 'hard') {
    return {
      text: isId ? 'Lanjutan' : 'Nâng cao',
      className:
        'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30',
    };
  }
  return {
    text: isId ? 'Standar' : 'Tiêu chuẩn',
    className:
      'bg-blue-50 text-[#1d4ed8] ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30',
  };
}

export default function ExamPage() {
  const { progress, recordExamAttempt } = useStudyProgress();
  const { lang } = useLanguage();
  const ui = getUiText(lang).exam;
  const isId = lang === 'id';

  const getCategoryTitle = useCallback(
    (catId: LessonCategory, fallbackVi?: string) => {
      if (lang === 'id') {
        return CATEGORY_LABELS_ID[catId]?.titleId ?? fallbackVi ?? catId;
      }
      return fallbackVi ?? catId;
    },
    [lang]
  );

  // Setup state
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [mode, setMode] = useState<ExamMode>('mock');
  const [mockCount, setMockCount] = useState<15 | 20 | 30 | 40 | 50>(20);
  const [practiceCategory, setPracticeCategory] = useState<LessonCategory>(
    CATEGORIES[0]?.id ?? 'safety'
  );
  const [hideTranslation, setHideTranslation] = useState(false);

  // Active exam state
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timeLimitSec, setTimeLimitSec] = useState(0);

  // Result state
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [finalDurationSec, setFinalDurationSec] = useState(0);
  const recordedRef = useRef(false);

  const categoryMap = useMemo(() => {
    const map = new Map<LessonCategory, (typeof CATEGORIES)[number]>();
    for (const c of CATEGORIES) {
      map.set(c.id, c);
    }
    return map;
  }, []);

  const categoryQuestionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of EXAM_QUESTIONS) {
      counts[q.category] = (counts[q.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const finishExam = useCallback(
    (duration: number, currentAnswers: Record<string, number>, currentQuestions: ExamQuestion[]) => {
      if (recordedRef.current) return;
      recordedRef.current = true;

      const score = currentQuestions.reduce((acc, q) => {
        return acc + (currentAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);

      setFinalDurationSec(duration);
      setReviewFilter('all');
      setPhase('result');

      recordExamAttempt({
        mode,
        category: mode === 'mock' ? 'all' : practiceCategory,
        score,
        total: currentQuestions.length,
        durationSec: duration,
      });
    },
    [mode, practiceCategory, recordExamAttempt]
  );

  // Start exam handler
  const handleStartExam = () => {
    let pool: ExamQuestion[];
    if (mode === 'mock') {
      const target = Math.min(mockCount, EXAM_QUESTIONS.length);
      pool = shuffleQuestions(EXAM_QUESTIONS).slice(0, target);
      setTimeLimitSec(target * 60);
    } else {
      const filtered = EXAM_QUESTIONS.filter((q) => q.category === practiceCategory);
      pool = shuffleQuestions(filtered);
      setTimeLimitSec(0);
    }

    if (pool.length === 0) return;

    recordedRef.current = false;
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds([]);
    setElapsedSec(0);
    setFinalDurationSec(0);
    setPhase('active');
  };

  // Timer effect during active exam
  useEffect(() => {
    if (phase !== 'active') return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase]);

  // Auto-submit when countdown hits 0 in mock mode
  useEffect(() => {
    if (phase !== 'active' || mode !== 'mock' || timeLimitSec <= 0) return;
    if (elapsedSec >= timeLimitSec) {
      finishExam(timeLimitSec, answers, questions);
    }
  }, [phase, mode, timeLimitSec, elapsedSec, answers, questions, finishExam]);

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const remainingSec = mode === 'mock' ? Math.max(0, timeLimitSec - elapsedSec) : elapsedSec;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion) return;
    if (mode === 'practice' && answers[currentQuestion.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleToggleFlag = (questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const handleSubmitClick = () => {
    const unanswered = questions.length - answeredCount;
    if (unanswered > 0) {
      const msg = isId
        ? `Masih ada ${unanswered} soal yang belum dijawab. Yakin ingin mengumpulkan jawaban sekarang?`
        : `Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài ngay bây giờ không?`;
      const ok = window.confirm(msg);
      if (!ok) return;
    }
    finishExam(elapsedSec, answers, questions);
  };

  // Result calculations
  const resultSummary = useMemo(() => {
    if (questions.length === 0) {
      return { score: 0, total: 0, percent: 0, passed: false, byCategory: [] };
    }
    let score = 0;
    const catStats = new Map<LessonCategory, { correct: number; total: number }>();

    for (const q of questions) {
      const isCorrect = answers[q.id] === q.correctIndex;
      if (isCorrect) score++;
      const entry = catStats.get(q.category) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (isCorrect) entry.correct += 1;
      catStats.set(q.category, entry);
    }

    const total = questions.length;
    const percent = Math.round((score / total) * 100);
    const passed = percent >= PASS_THRESHOLD;

    const byCategory = CATEGORIES.filter((cat) => catStats.has(cat.id)).map((cat) => {
      const stat = catStats.get(cat.id)!;
      const pct = Math.round((stat.correct / stat.total) * 100);
      return {
        ...cat,
        correct: stat.correct,
        total: stat.total,
        percent: pct,
      };
    });

    return { score, total, percent, passed, byCategory };
  }, [questions, answers]);

  const filteredReviewQuestions = useMemo(() => {
    if (reviewFilter === 'all') return questions;
    return questions.filter((q) => answers[q.id] !== q.correctIndex);
  }, [questions, answers, reviewFilter]);

  const wrongCount = resultSummary.total - resultSummary.score;

  // Helper to get localized question/options/explanation
  const getLocalizedQuestion = (q: ExamQuestion) => {
    const idTrans = isId ? EXAM_QUESTIONS_ID_MAP[q.id] : undefined;
    return {
      text: idTrans?.questionId ?? q.questionVi,
      options: q.options.map((opt, idx) => ({
        ja: opt.ja,
        translated: idTrans?.optionsId?.[idx] ?? opt.vi,
      })),
      explanation: idTrans?.explanationId ?? q.explanationVi,
    };
  };

  const activeLocalized = currentQuestion ? getLocalizedQuestion(currentQuestion) : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* ==================== SETUP SCREEN ==================== */}
      {phase === 'setup' && (
        <FadeIn className="space-y-8">
          <GlassCard className="p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-jp text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400">
                  特定技能1号 評価試験・模擬試験
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                  {ui.title}
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                  {ui.subtitle} ({EXAM_QUESTIONS.length} {isId ? 'soal' : 'câu'})
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-xs font-medium text-[#1d4ed8] ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30">
                <Award className="h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold">{ui.passThresholdNote}</p>
                  <p className="text-blue-700/80 dark:text-blue-300/80">
                    {isId
                      ? 'Simpan riwayat & analisis kelemahan'
                      : 'Lưu lịch sử & phân tích điểm yếu'}
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Mode Selection & Options */}
            <GlassCard className="space-y-5 p-6 lg:col-span-8">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isId ? '1. Pilih mode ujian' : '1. Chọn chế độ làm bài'}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setMode('mock')}
                  className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all ${
                    mode === 'mock'
                      ? 'border-[#1d4ed8] bg-blue-50/60 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:hover:border-blue-500/40'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        mode === 'mock'
                          ? 'bg-[#1d4ed8] text-white'
                          : 'bg-slate-100 text-slate-500 dark:bg-[#17233a] dark:text-slate-400'
                      }`}
                    >
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {ui.modeMock}
                      </p>
                      <p className="font-jp text-[11px] text-slate-500 dark:text-slate-400">
                        本番形式・模擬試験
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {isId
                      ? 'Soal acak dari 6 modul dengan timer hitung mundur, hasil LULUS / BELUM LULUS (≥ 65%) tampil setelah selesai.'
                      : 'Trộn ngẫu nhiên câu hỏi từ cả 6 chuyên đề, bấm giờ đếm ngược, nộp bài xong mới xem đáp án và đánh giá ĐẠT / CHƯA ĐẠT (≥ 65%).'}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all ${
                    mode === 'practice'
                      ? 'border-[#1d4ed8] bg-blue-50/60 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:hover:border-blue-500/40'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        mode === 'practice'
                          ? 'bg-[#1d4ed8] text-white'
                          : 'bg-slate-100 text-slate-500 dark:bg-[#17233a] dark:text-slate-400'
                      }`}
                    >
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {ui.modePractice}
                      </p>
                      <p className="font-jp text-[11px] text-slate-500 dark:text-slate-400">
                        分野別トレーニング
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {isId
                      ? 'Fokus melatih 1 dari 6 modul tanpa batas waktu, jawaban & penjelasan langsung muncul setelah memilih.'
                      : 'Tập trung ôn sâu 1 trong 6 chuyên đề, không áp lực thời gian, hiển thị đáp án và giải thích chi tiết ngay sau khi chọn.'}
                  </p>
                </button>
              </div>

              {/* Sub-options depending on mode */}
              <div className="border-t border-slate-100 pt-5 dark:border-[#1e2f4d]">
                {mode === 'mock' ? (
                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isId ? '2. Pilih jumlah soal' : '2. Chọn số lượng câu hỏi'}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                      {([15, 20, 30, 40, 50] as const).map((count) => {
                        const actual = Math.min(count, EXAM_QUESTIONS.length);
                        const selected = mockCount === count;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setMockCount(count)}
                            className={`rounded-xl border px-3 py-3 text-center transition-all ${
                              selected
                                ? 'border-[#1d4ed8] bg-blue-50 text-[#1d4ed8] ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/20'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:text-slate-200 dark:hover:bg-[#17233a]'
                            }`}
                          >
                            <p className="text-lg font-bold">
                              {actual} {isId ? 'soal' : 'câu'}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {actual} {isId ? 'menit' : 'phút'}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isId ? '2. Pilih modul latihan' : '2. Chọn chuyên đề muốn luyện'}
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {CATEGORIES.map((cat) => {
                        const selected = practiceCategory === cat.id;
                        const count = categoryQuestionCounts[cat.id] ?? 0;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setPracticeCategory(cat.id)}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                              selected
                                ? 'border-[#1d4ed8] bg-blue-50/70 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/20'
                                : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:hover:bg-[#17233a]'
                            }`}
                          >
                            <div className="min-w-0 pr-2">
                              <p
                                className={`truncate text-sm font-bold ${
                                  selected
                                    ? 'text-[#1d4ed8] dark:text-blue-400'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {getCategoryTitle(cat.id, cat.titleVi)}
                              </p>
                              <p className="font-jp truncate text-xs text-slate-500 dark:text-slate-400">
                                {cat.titleJa}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
                              {count} {isId ? 'soal' : 'câu'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Japanese-only toggle */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-[#1e2f4d] dark:bg-[#0b1220]/70">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-slate-600 dark:text-slate-400">
                    {hideTranslation ? (
                      <EyeOff className="h-5 w-5 text-[#1d4ed8] dark:text-blue-400" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isId
                        ? 'Sembunyikan terjemahan Indonesia (Hanya Bahasa Jepang)'
                        : ui.hideTranslation}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isId
                        ? 'Hanya tampilkan soal & 4 pilihan dalam Bahasa Jepang seperti ujian asli. Terjemahan tetap muncul di pembahasan.'
                        : 'Chỉ hiển thị câu hỏi và 4 đáp án bằng tiếng Nhật như phòng thi thật. Bản dịch sẽ hiện đầy đủ khi xem giải thích.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hideTranslation}
                  onClick={() => setHideTranslation((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    hideTranslation ? 'bg-[#1d4ed8]' : 'bg-slate-300 dark:bg-[#1e2f4d]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      hideTranslation ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleStartExam}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d4ed8] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Play className="h-5 w-5" />
                {ui.startExam} (
                {mode === 'mock'
                  ? `${Math.min(mockCount, EXAM_QUESTIONS.length)} ${isId ? 'soal' : 'câu'}`
                  : `${categoryQuestionCounts[practiceCategory] ?? 0} ${isId ? 'soal' : 'câu'}`}
                )
              </button>
            </GlassCard>

            {/* Quick Summary / Tips Card */}
            <div className="space-y-4 lg:col-span-4">
              <GlassCard className="p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <Target className="h-4 w-4 text-[#1d4ed8] dark:text-blue-400" />
                  {isId ? 'Struktur Ujian Tokutei Mekanik' : 'Cấu trúc đề thi Tokutei Cơ khí'}
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8] dark:bg-blue-400" />
                    <span>
                      {isId ? (
                        <>
                          <strong>Keselamatan Kerja &amp; 5S / KYT:</strong> porsi terbesar, banyak
                          kasus mesin bubut, frais, dan gerinda.
                        </>
                      ) : (
                        <>
                          <strong>An toàn lao động &amp; 5S / KYT:</strong> chiếm tỉ trọng cao nhất,
                          nhiều câu hỏi tình huống máy tiện, phay, mài.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8] dark:bg-blue-400" />
                    <span>
                      {isId ? (
                        <>
                          <strong>Gambar Teknik (JIS) &amp; Alat Ukur:</strong> proyeksi sudut ke-3,
                          simbol kekasaran Ra, toleransi, baca jangka sorong &amp; mikrometer.
                        </>
                      ) : (
                        <>
                          <strong>Bản vẽ kỹ thuật (JIS) &amp; Đo lường:</strong> góc chiếu thứ 3, ký
                          hiệu độ nhám Ra, dung sai, đọc thước cặp &amp; panme.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8] dark:bg-blue-400" />
                    <span>
                      {isId ? (
                        <>
                          <strong>Tips lulus ≥ 65%:</strong> gunakan tombol <em>Tandai</em> untuk
                          soal ragu dan aktifkan mode <em>Hanya Bahasa Jepang</em> 1 minggu sebelum
                          ujian.
                        </>
                      ) : (
                        <>
                          <strong>Mẹo đạt ≥ 65%:</strong> dùng nút <em>Đánh dấu</em> cho câu phân
                          vân và bật chế độ <em>Đề Nhật thuần</em> trước ngày thi 1 tuần.
                        </>
                      )}
                    </span>
                  </li>
                </ul>
              </GlassCard>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
                <p className="text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                  {isId ? 'Statistik Pribadi' : 'Thống kê cá nhân'}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white p-3 ring-1 ring-amber-200/70 dark:bg-[#111b2e] dark:ring-amber-500/25">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isId ? 'Total try out' : 'Số lần đã thi'}
                    </p>
                    <p className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                      {progress.examHistory.length}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 ring-1 ring-amber-200/70 dark:bg-[#111b2e] dark:ring-amber-500/25">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isId ? 'Skor tertinggi' : 'Điểm cao nhất'}
                    </p>
                    <p className="mt-0.5 text-xl font-bold text-[#1d4ed8] dark:text-blue-400">
                      {progress.examHistory.length > 0
                        ? `${Math.max(
                            ...progress.examHistory.map((h) =>
                              h.total > 0 ? Math.round((h.score / h.total) * 100) : 0
                            )
                          )}%`
                        : '—'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Exam History Table */}
          <ExamHistoryTable history={progress.examHistory} categoryMap={categoryMap} lang={lang} />
        </FadeIn>
      )}

      {/* ==================== ACTIVE EXAM SCREEN ==================== */}
      {phase === 'active' && currentQuestion && activeLocalized && (
        <FadeIn className="space-y-5">
          {/* Top sticky status bar */}
          <GlassCard className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8] ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30">
                {mode === 'mock' ? ui.modeMock : ui.modePractice}
              </span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {isId ? 'Soal' : 'Câu'} {currentIdx + 1} / {questions.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ({isId ? 'Terjawab:' : 'Đã trả lời:'} <strong>{answeredCount}</strong>/
                {questions.length})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setHideTranslation((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  hideTranslation
                    ? 'border-blue-300 bg-blue-50 text-[#1d4ed8] dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300 dark:hover:bg-[#1e2f4d]'
                }`}
              >
                {hideTranslation ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                {hideTranslation
                  ? isId
                    ? 'Hanya Bahasa Jepang'
                    : 'Đang ẩn tiếng Việt'
                  : isId
                    ? 'Mode Bilingual'
                    : 'Đang hiện song ngữ'}
              </button>

              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ring-1 ${
                  mode === 'mock' && remainingSec <= 120
                    ? 'animate-pulse bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30'
                    : 'bg-slate-100 text-slate-800 ring-slate-200 dark:bg-[#0b1220] dark:text-slate-100 dark:ring-[#1e2f4d]'
                }`}
                title={ui.timeLeft}
              >
                <Clock className="h-4 w-4" />
                {formatTime(remainingSec)}
              </div>

              <button
                type="button"
                onClick={handleSubmitClick}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1d4ed8] px-4 py-1.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                <ClipboardCheck className="h-4 w-4" />
                {ui.submitExam}
              </button>
            </div>
          </GlassCard>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Main Question Card */}
            <div className="space-y-5 lg:col-span-8">
              <GlassCard className="p-6">
                {/* Question meta row */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
                      {getCategoryTitle(
                        currentQuestion.category,
                        categoryMap.get(currentQuestion.category)?.titleVi
                      )}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                        difficultyLabel(currentQuestion.difficulty, isId).className
                      }`}
                    >
                      {difficultyLabel(currentQuestion.difficulty, isId).text}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleFlag(currentQuestion.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition ${
                      flaggedIds.includes(currentQuestion.id)
                        ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:text-slate-300 dark:hover:bg-[#17233a]'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    {flaggedIds.includes(currentQuestion.id)
                      ? isId
                        ? 'Ditandai'
                        : 'Đã đánh dấu'
                      : ui.flagQuestion}
                  </button>
                </div>

                {/* Question Text */}
                <div className="space-y-2 border-b border-slate-100 pb-5 dark:border-[#1e2f4d]">
                  <p className="font-jp text-lg font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                    {currentQuestion.questionJa}
                  </p>
                  {(!hideTranslation ||
                    (mode === 'practice' && answers[currentQuestion.id] !== undefined)) && (
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeLocalized.text}
                    </p>
                  )}
                </div>

                {/* 4 Options */}
                <div className="mt-5 space-y-3">
                  {activeLocalized.options.map((opt, optIdx) => {
                    const selectedIdx = answers[currentQuestion.id];
                    const isSelected = selectedIdx === optIdx;
                    const practiceRevealed = mode === 'practice' && selectedIdx !== undefined;
                    const isCorrectOpt = optIdx === currentQuestion.correctIndex;

                    let style =
                      'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40 dark:border-[#1e2f4d] dark:bg-[#0b1220]/50 dark:hover:border-blue-500/50 dark:hover:bg-[#17233a]';
                    if (practiceRevealed) {
                      if (isCorrectOpt) {
                        style =
                          'border-emerald-400 bg-emerald-50/80 ring-1 ring-emerald-200 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:ring-emerald-500/30';
                      } else if (isSelected && !isCorrectOpt) {
                        style =
                          'border-rose-400 bg-rose-50/80 ring-1 ring-rose-200 dark:border-rose-500/50 dark:bg-rose-500/15 dark:ring-rose-500/30';
                      } else {
                        style =
                          'border-slate-200 bg-slate-50/50 opacity-75 dark:border-[#1e2f4d] dark:bg-[#0b1220]/30';
                      }
                    } else if (isSelected) {
                      style =
                        'border-[#1d4ed8] bg-blue-50/70 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/20';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(optIdx)}
                        className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${style}`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                            practiceRevealed && isCorrectOpt
                              ? 'bg-emerald-600 text-white'
                              : practiceRevealed && isSelected && !isCorrectOpt
                                ? 'bg-rose-600 text-white'
                                : isSelected
                                  ? 'bg-[#1d4ed8] text-white'
                                  : 'bg-slate-100 text-slate-700 dark:bg-[#17233a] dark:text-slate-300'
                          }`}
                        >
                          {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                        </span>
                        <div className="flex-1 space-y-0.5">
                          <p className="font-jp text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {opt.ja}
                          </p>
                          {(!hideTranslation || practiceRevealed) && (
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              {opt.translated}
                            </p>
                          )}
                        </div>
                        {practiceRevealed && isCorrectOpt && (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {practiceRevealed && isSelected && !isCorrectOpt && (
                          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Explanation in Practice Mode */}
                {mode === 'practice' && answers[currentQuestion.id] !== undefined && (
                  <div
                    className={`mt-5 rounded-xl border p-4 ${
                      answers[currentQuestion.id] === currentQuestion.correctIndex
                        ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                        : 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10'
                    }`}
                  >
                    <p
                      className={`text-sm font-bold ${
                        answers[currentQuestion.id] === currentQuestion.correctIndex
                          ? 'text-emerald-900 dark:text-emerald-300'
                          : 'text-rose-900 dark:text-rose-300'
                      }`}
                    >
                      {answers[currentQuestion.id] === currentQuestion.correctIndex
                        ? isId
                          ? 'Benar!'
                          : 'Chính xác!'
                        : isId
                          ? `Kurang tepat — Jawaban yang benar adalah ${OPTION_LETTERS[currentQuestion.correctIndex]}`
                          : `Chưa đúng — Đáp án đúng là ${OPTION_LETTERS[currentQuestion.correctIndex]}`}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeLocalized.explanation}
                    </p>
                  </div>
                )}

                {/* Navigation footer */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-[#1e2f4d]">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {isId ? 'Soal sebelumnya' : 'Câu trước'}
                  </button>

                  {currentIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      {isId ? 'Soal berikutnya' : 'Câu tiếp theo'}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmitClick}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1d4ed8] px-5 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      {isId ? 'Selesai & Kumpulkan' : 'Hoàn thành & Nộp bài'}
                    </button>
                  )}
                </div>
              </GlassCard>
            </div>

            {/* Question Navigator Grid */}
            <div className="lg:col-span-4">
              <GlassCard className="sticky top-24 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ui.questionNav}
                  </h3>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {answeredCount}/{questions.length} {isId ? 'terjawab' : 'đã làm'}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
                  {questions.map((q, idx) => {
                    const isCurrent = idx === currentIdx;
                    const ans = answers[q.id];
                    const isAnswered = ans !== undefined;
                    const isFlagged = flaggedIds.includes(q.id);

                    let btnClass =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220]/70 dark:text-slate-300 dark:hover:bg-[#17233a]';
                    if (mode === 'practice' && isAnswered) {
                      btnClass =
                        ans === q.correctIndex
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-bold dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'border-rose-300 bg-rose-50 text-rose-800 font-bold dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300';
                    } else if (isAnswered) {
                      btnClass =
                        'border-blue-300 bg-blue-50 text-[#1d4ed8] font-bold dark:border-blue-500/40 dark:bg-blue-500/20 dark:text-blue-300';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`relative flex h-10 items-center justify-center rounded-lg border text-xs transition ${btnClass} ${
                          isCurrent
                            ? 'ring-2 ring-[#1d4ed8] ring-offset-1 dark:ring-blue-400 dark:ring-offset-[#111b2e]'
                            : ''
                        }`}
                      >
                        {idx + 1}
                        {isFlagged && (
                          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-[#1e2f4d] dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded border border-blue-300 bg-blue-50 dark:border-blue-500/40 dark:bg-blue-500/20" />
                    <span>{isId ? 'Sudah dijawab' : 'Đã trả lời'}</span>
                    <span className="ml-3 h-3 w-3 rounded border border-slate-200 bg-white dark:border-[#1e2f4d] dark:bg-[#0b1220]" />
                    <span>{isId ? 'Belum dijawab' : 'Chưa trả lời'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span>
                      {isId ? 'Ditandai ragu-ragu' : 'Đánh dấu xem lại'} ({flaggedIds.length})
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </FadeIn>
      )}

      {/* ==================== RESULT SCREEN ==================== */}
      {phase === 'result' && (
        <FadeIn className="space-y-6">
          {/* Hero Score Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
            <div
              className={`px-6 py-5 ${
                resultSummary.passed
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                  : 'bg-gradient-to-r from-rose-600 to-amber-600 text-white'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                    {resultSummary.passed ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> {ui.resultPass} (≥ {PASS_THRESHOLD}%)
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> {ui.resultFail} (&lt; {PASS_THRESHOLD}%)
                      </>
                    )}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {isId
                      ? `Hasil: ${resultSummary.score} / ${resultSummary.total} benar (${resultSummary.percent}%)`
                      : `Kết quả: ${resultSummary.score} / ${resultSummary.total} câu đúng (${resultSummary.percent}%)`}
                  </h2>
                  <p className="mt-1 text-sm text-white/90">
                    {isId ? 'Durasi:' : 'Thời gian làm bài:'} {formatTime(finalDurationSec)} ·{' '}
                    {mode === 'mock'
                      ? ui.modeMock
                      : `${ui.modePractice}: ${getCategoryTitle(
                          practiceCategory,
                          categoryMap.get(practiceCategory)?.titleVi
                        )}`}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleStartExam}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-slate-100"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {ui.retryExam}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhase('setup')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
                  >
                    {isId ? 'Kembali ke Pengaturan' : 'Về màn hình thiết lập'}
                  </button>
                </div>
              </div>
            </div>

            {/* Category Breakdown Bar Chart */}
            <div className="p-6">
              <h3 className="mb-4 text-sm font-bold text-slate-900 dark:text-slate-100">
                {ui.categoryBreakdown} (分野別正答率)
              </h3>
              <div className="space-y-3.5">
                {resultSummary.byCategory.map((cat) => {
                  const isGood = cat.percent >= PASS_THRESHOLD;
                  return (
                    <div key={cat.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {getCategoryTitle(cat.id, cat.titleVi)}{' '}
                          <span className="font-jp font-normal text-slate-500 dark:text-slate-400">
                            ({cat.titleJa})
                          </span>
                        </span>
                        <span
                          className={`font-mono font-bold ${
                            isGood
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {cat.correct}/{cat.total} ({cat.percent}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#0b1220]">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isGood ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${cat.percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Full Question Review */}
          <GlassCard className="p-6">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {isId ? 'Pembahasan Detail Soal & Jawaban' : 'Xem lại chi tiết câu hỏi & giải thích'}
              </h3>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-[#1e2f4d] dark:bg-[#0b1220]">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    reviewFilter === 'all'
                      ? 'bg-white text-[#1d4ed8] shadow-sm dark:bg-[#17233a] dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {ui.reviewAll} ({resultSummary.total})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('wrong')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    reviewFilter === 'wrong'
                      ? 'bg-white text-rose-700 shadow-sm dark:bg-[#17233a] dark:text-rose-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {ui.reviewWrong} ({wrongCount})
                </button>
              </div>
            </div>

            {filteredReviewQuestions.length === 0 ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center text-sm font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                {isId
                  ? 'Luar biasa! Tidak ada jawaban salah pada ujian ini.'
                  : 'Xuất sắc! Bạn không làm sai câu nào trong bài thi này.'}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReviewQuestions.map((q) => {
                  const originalIdx = questions.findIndex((item) => item.id === q.id);
                  const userAns = answers[q.id];
                  const isCorrect = userAns === q.correctIndex;
                  const localized = getLocalizedQuestion(q);
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-500/30 dark:bg-emerald-500/5'
                          : 'border-rose-200 bg-rose-50/30 dark:border-rose-500/30 dark:bg-rose-500/5'
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white dark:bg-blue-600">
                            {isId ? 'Soal' : 'Câu'} {originalIdx + 1}
                          </span>
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {getCategoryTitle(q.category, categoryMap.get(q.category)?.titleVi)}
                          </span>
                        </div>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" /> {isId ? 'Benar' : 'Đúng'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
                            <XCircle className="h-3.5 w-3.5" />{' '}
                            {userAns === undefined
                              ? isId
                                ? 'Tidak dijawab'
                                : 'Chưa trả lời'
                              : isId
                                ? 'Salah'
                                : 'Sai'}
                          </span>
                        )}
                      </div>

                      <p className="font-jp text-sm font-bold text-slate-900 dark:text-slate-100">
                        {q.questionJa}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {localized.text}
                      </p>

                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {localized.options.map((opt, idx) => {
                          const isRight = idx === q.correctIndex;
                          const isPicked = idx === userAns;
                          return (
                            <div
                              key={idx}
                              className={`rounded-lg border px-3 py-2 text-xs ${
                                isRight
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200'
                                  : isPicked
                                    ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200'
                                    : 'border-slate-200 bg-white text-slate-600 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:text-slate-300'
                              }`}
                            >
                              <span className="font-bold">
                                {OPTION_LETTERS[idx] ?? idx + 1}.{' '}
                              </span>
                              <span className="font-jp font-medium">{opt.ja}</span>
                              <span className="block text-[11px] opacity-80">
                                {opt.translated}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-3 rounded-lg bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200 dark:bg-[#0b1220]/80 dark:text-slate-200 dark:ring-[#1e2f4d]">
                        <strong className="text-[#1d4ed8] dark:text-blue-400">
                          {isId ? 'Pembahasan: ' : 'Giải thích: '}
                        </strong>
                        {localized.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </GlassCard>

          {/* Updated History Table */}
          <ExamHistoryTable history={progress.examHistory} categoryMap={categoryMap} lang={lang} />
        </FadeIn>
      )}
    </div>
  );
}

function ExamHistoryTable({
  history,
  categoryMap,
  lang,
}: {
  history: ExamAttempt[];
  categoryMap: Map<LessonCategory, (typeof CATEGORIES)[number]>;
  lang: AppLanguage;
}) {
  const ui = getUiText(lang).exam;
  const isId = lang === 'id';
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-[#1e2f4d]">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <History className="h-4 w-4 text-[#1d4ed8] dark:text-blue-400" />
          {ui.historyTitle} ({history.length})
        </h3>
      </div>

      {history.length === 0 ? (
        <div className="px-6 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {isId
            ? 'Belum ada riwayat ujian. Mulai try out pertama Anda untuk memantau progres belajar!'
            : 'Chưa có lịch sử làm bài. Hãy bắt đầu bài thi đầu tiên để theo dõi tiến độ của bạn!'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-[#0b1220]/70 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3">{isId ? 'Waktu' : 'Thời gian'}</th>
                <th className="px-6 py-3">{isId ? 'Mode' : 'Chế độ'}</th>
                <th className="px-6 py-3">{isId ? 'Modul' : 'Chuyên đề'}</th>
                <th className="px-6 py-3">{isId ? 'Skor' : 'Điểm số'}</th>
                <th className="px-6 py-3">{isId ? 'Durasi' : 'Thời lượng'}</th>
                <th className="px-6 py-3">{isId ? 'Hasil' : 'Kết quả'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1e2f4d]">
              {history.map((item) => {
                const pct = item.total > 0 ? Math.round((item.score / item.total) * 100) : 0;
                const passed = pct >= PASS_THRESHOLD;
                const catLabel =
                  item.category === 'all'
                    ? isId
                      ? 'Semua 6 Modul'
                      : 'Tất cả 6 chuyên đề'
                    : isId
                      ? (CATEGORY_LABELS_ID[item.category]?.titleId ?? item.category)
                      : (categoryMap.get(item.category)?.titleVi ?? item.category);
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-[#17233a]/60"
                  >
                    <td className="whitespace-nowrap px-6 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {formatDate(item.date, lang)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3 text-xs font-medium text-slate-800 dark:text-slate-200">
                      {item.mode === 'mock' ? ui.modeMock : ui.modePractice}
                    </td>
                    <td className="px-6 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {catLabel}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                      {item.score}/{item.total} ({pct}%)
                    </td>
                    <td className="whitespace-nowrap px-6 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                      {formatTime(item.durationSec)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          passed
                            ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30'
                            : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30'
                        }`}
                      >
                        {passed
                          ? isId
                            ? 'LULUS'
                            : 'ĐẠT'
                          : isId
                            ? 'BELUM LULUS'
                            : 'CHƯA ĐẠT'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
