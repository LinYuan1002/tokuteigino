'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cog,
  HelpCircle,
  Layers,
  Lightbulb,
  PenTool,
  RotateCcw,
  Ruler,
  ShieldAlert,
  X,
} from 'lucide-react';
import { CATEGORIES, LESSONS, LESSONS_ID_MAP } from '@/data';
import { useLanguage } from '@/components/LanguageProvider';
import {
  FadeIn,
  GlassCard,
  PRECISION_SPRING,
} from '@/components/MotionPrimitives';
import { CATEGORY_LABELS_ID, getUiText } from '@/lib/i18n';
import { useStudyProgress } from '@/lib/progress';
import type { Lesson, LessonCategory } from '@/types/tokutei';

const VALID_CATEGORIES = new Set<LessonCategory>([
  'safety',
  'drawing',
  'measuring',
  'machining',
  'materials',
  'qc',
]);

const CATEGORY_META: Record<
  LessonCategory,
  {
    icon: typeof ShieldAlert;
    pillActive: string;
    badge: string;
  }
> = {
  safety: {
    icon: ShieldAlert,
    pillActive:
      'bg-amber-600 text-white border-amber-600 dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500',
    badge:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  },
  drawing: {
    icon: PenTool,
    pillActive:
      'bg-[#1d4ed8] text-white border-[#1d4ed8] dark:bg-blue-600 dark:border-blue-500',
    badge:
      'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
  },
  measuring: {
    icon: Ruler,
    pillActive:
      'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-400',
    badge:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  },
  machining: {
    icon: Cog,
    pillActive:
      'bg-sky-700 text-white border-sky-700 dark:bg-sky-600 dark:border-sky-500',
    badge:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  },
  materials: {
    icon: Layers,
    pillActive:
      'bg-rose-600 text-white border-rose-600 dark:bg-rose-600 dark:border-rose-500',
    badge:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  },
  qc: {
    icon: BarChart3,
    pillActive:
      'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-600 dark:border-emerald-500',
    badge:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  },
};

function LessonsContent() {
  const searchParams = useSearchParams();
  const { lang } = useLanguage();
  const t = getUiText(lang);
  const { progress, isLoaded, toggleLessonComplete } = useStudyProgress();

  const initialCatParam = searchParams.get('category');
  const resolvedInitialCategory: LessonCategory | 'all' =
    initialCatParam && VALID_CATEGORIES.has(initialCatParam as LessonCategory)
      ? (initialCatParam as LessonCategory)
      : 'all';

  const [selectedCategory, setSelectedCategory] = useState<
    LessonCategory | 'all'
  >(resolvedInitialCategory);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const readerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && VALID_CATEGORIES.has(param as LessonCategory)) {
      setSelectedCategory(param as LessonCategory);
    } else if (!param) {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  const sortedLessons = useMemo(
    () => [...LESSONS].sort((a, b) => a.order - b.order),
    []
  );

  const filteredLessons = useMemo(() => {
    if (selectedCategory === 'all') return sortedLessons;
    return sortedLessons.filter((l) => l.category === selectedCategory);
  }, [sortedLessons, selectedCategory]);

  const activeLesson: Lesson | null = useMemo(() => {
    if (filteredLessons.length === 0) return null;
    const found = filteredLessons.find((l) => l.id === selectedLessonId);
    return found ?? filteredLessons[0];
  }, [filteredLessons, selectedLessonId]);

  const activeLessonIdTrans = useMemo(() => {
    if (!activeLesson || lang !== 'id') return null;
    return LESSONS_ID_MAP[activeLesson.id] ?? null;
  }, [activeLesson, lang]);

  const activeIndex = useMemo(() => {
    if (!activeLesson) return -1;
    return filteredLessons.findIndex((l) => l.id === activeLesson.id);
  }, [filteredLessons, activeLesson]);

  // Reset mini-quiz selections when changing lesson
  useEffect(() => {
    setQuizAnswers({});
  }, [activeLesson?.id]);

  const completedSet = useMemo(
    () => new Set(progress.completedLessons),
    [progress.completedLessons]
  );

  const totalCompleted = useMemo(
    () => LESSONS.filter((l) => completedSet.has(l.id)).length,
    [completedSet]
  );

  const overallPercent =
    LESSONS.length > 0 ? Math.round((totalCompleted / LESSONS.length) * 100) : 0;

  const categoryMap = useMemo(
    () => new Map(CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const getCategoryTitle = (catId: LessonCategory) =>
    lang === 'id'
      ? CATEGORY_LABELS_ID[catId].titleId
      : (categoryMap.get(catId)?.titleVi ?? catId);

  const handleSelectLesson = (lessonId: string, scrollToReader = false) => {
    setSelectedLessonId(lessonId);
    if (scrollToReader && readerRef.current) {
      readerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectQuizOption = (questionIndex: number, optionIndex: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const isLessonCompleted = activeLesson
    ? completedSet.has(activeLesson.id)
    : false;

  const activeQuickCheck = activeLesson?.quickCheck ?? [];
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = activeQuickCheck.reduce((acc, q, idx) => {
    return acc + (quizAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header & Overall Reading Progress */}
      <FadeIn>
        <GlassCard className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#1d4ed8] dark:text-blue-400">
                <BookOpen className="h-4 w-4" />
                <span>
                  {lang === 'id'
                    ? 'Kurikulum Teori Standar Tokutei'
                    : 'Giáo trình lý thuyết chuẩn Tokutei'}
                </span>
                <span className="font-jp text-slate-400 dark:text-slate-500">
                  学科テキスト
                </span>
              </div>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {t.lessons.title}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {t.lessons.subtitle}
              </p>
            </div>

            <div className="w-full rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 dark:border-[#1e2f4d] dark:bg-[#17233a]/80 md:w-72">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span>
                  {lang === 'id' ? 'Progres Membaca' : 'Tiến độ đọc giáo trình'}
                </span>
                <span className="text-[#1d4ed8] dark:text-blue-400">
                  {isLoaded ? totalCompleted : 0} / {LESSONS.length} (
                  {isLoaded ? overallPercent : 0}%)
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#0b1220]">
                <div
                  className="h-full rounded-full bg-[#1d4ed8] transition-all duration-500 dark:bg-blue-500"
                  style={{ width: `${isLoaded ? overallPercent : 0}%` }}
                />
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-[#1e2f4d]"
            role="tablist"
            aria-label={t.lessons.allCategories}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedCategory === 'all'
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]'
              }`}
            >
              <span>{t.lessons.allCategories}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  selectedCategory === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-[#0b1220] dark:text-slate-300'
                }`}
              >
                {LESSONS.length}
              </span>
            </button>

            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const meta = CATEGORY_META[cat.id];
              const Icon = meta.icon;
              const catTotal = LESSONS.filter(
                (l) => l.category === cat.id
              ).length;
              const catDone = LESSONS.filter(
                (l) => l.category === cat.id && completedSet.has(l.id)
              ).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? `${meta.pillActive} shadow-sm`
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{getCategoryTitle(cat.id)}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                      active
                        ? 'bg-black/15 text-current'
                        : 'bg-slate-100 text-slate-600 dark:bg-[#0b1220] dark:text-slate-300'
                    }`}
                  >
                    {isLoaded ? `${catDone}/${catTotal}` : catTotal}
                  </span>
                </button>
              );
            })}
          </div>
        </GlassCard>
      </FadeIn>

      {/* Master-Detail Layout */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
        {/* Left List (Master) */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <GlassCard className="p-4">
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'id' ? 'Daftar Materi' : 'Danh sách bài học'} (
                {filteredLessons.length})
              </h2>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-semibold text-[#1d4ed8] hover:underline dark:text-blue-400"
                >
                  {lang === 'id' ? 'Lihat semua' : 'Xem tất cả'}
                </button>
              )}
            </div>

            {filteredLessons.length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500 dark:bg-[#17233a] dark:text-slate-400">
                {lang === 'id'
                  ? 'Belum ada materi di modul ini.'
                  : 'Chưa có bài học trong chuyên đề này.'}
              </p>
            ) : (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0.6, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={PRECISION_SPRING}
                className="max-h-[420px] space-y-2 overflow-y-auto pr-1 lg:max-h-[calc(100vh-14rem)]"
              >
                {filteredLessons.map((lesson) => {
                  const isActive = activeLesson?.id === lesson.id;
                  const done = isLoaded && completedSet.has(lesson.id);

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(lesson.id, true)}
                      className={`w-full rounded-xl border p-3.5 text-left transition ${
                        isActive
                          ? 'border-[#1d4ed8] bg-blue-50/80 ring-1 ring-[#1d4ed8]/20 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/30'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:hover:border-blue-500/40 dark:hover:bg-[#17233a]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex h-6 min-w-[24px] items-center justify-center rounded-md px-1.5 text-xs font-bold ${
                              isActive
                                ? 'bg-[#1d4ed8] text-white dark:bg-blue-500'
                                : 'bg-slate-100 text-slate-600 dark:bg-[#17233a] dark:text-slate-300'
                            }`}
                          >
                            {String(lesson.order).padStart(2, '0')}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {getCategoryTitle(lesson.category)}
                          </span>
                        </div>
                        {done ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-label={t.lessons.completed}
                          />
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
                            <Clock className="h-3 w-3" />
                            {lesson.estimatedMinutes}m
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-2 text-sm font-bold leading-snug ${
                          isActive
                            ? 'text-[#1d4ed8] dark:text-blue-300'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {lang === 'id'
                          ? (LESSONS_ID_MAP[lesson.id]?.titleId ?? lesson.titleVi)
                          : lesson.titleVi}
                      </p>
                      <p className="font-jp mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {lesson.titleJa}
                      </p>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </GlassCard>
        </aside>

        {/* Right Reader (Detail) */}
        <article ref={readerRef} className="scroll-mt-24 lg:col-span-8">
          {!activeLesson ? (
            <GlassCard className="p-10 text-center text-slate-500 dark:text-slate-400">
              {lang === 'id'
                ? 'Pilih salah satu materi untuk mulai membaca.'
                : 'Chọn một bài học để bắt đầu đọc.'}
            </GlassCard>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLesson.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={PRECISION_SPRING}
                className="space-y-6"
              >
                {/* Lesson Hero Card */}
                <GlassCard className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                          CATEGORY_META[activeLesson.category].badge
                        }`}
                      >
                        {lang === 'id' ? 'Materi' : 'Bài'}{' '}
                        {String(activeLesson.order).padStart(2, '0')} ·{' '}
                        {getCategoryTitle(activeLesson.category)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-[#17233a] dark:text-slate-300">
                        <Clock className="h-3.5 w-3.5" />~
                        {activeLesson.estimatedMinutes} {t.lessons.minutes}
                      </span>
                    </div>

                    {isLoaded && isLessonCompleted && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{t.lessons.completed}</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="font-jp text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeLesson.reading}
                    </p>
                    <h2 className="font-jp mt-0.5 text-xl font-bold text-[#1d4ed8] dark:text-blue-400 sm:text-2xl">
                      {activeLesson.titleJa}
                    </h2>
                    <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                      {activeLessonIdTrans?.titleId ?? activeLesson.titleVi}
                    </h3>
                  </div>

                  <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50/90 p-4 text-sm leading-relaxed text-slate-700 dark:border-[#1e2f4d] dark:bg-[#17233a]/80 dark:text-slate-200">
                    {activeLessonIdTrans?.summaryId ?? activeLesson.summary}
                  </p>

                  {/* Sections */}
                  <div className="mt-8 space-y-8">
                    {activeLesson.sections.map((section, sIdx) => {
                      const secId = activeLessonIdTrans?.sections[sIdx];
                      const headingText = secId?.headingId ?? section.heading;
                      const contentText = secId?.contentId ?? section.content;
                      const keyPointsList =
                        secId?.keyPointsId ?? section.keyPoints;
                      const tableData = secId?.tableId ?? section.table;
                      const warningText = secId?.warningId ?? section.warning;
                      const tipText = secId?.tipId ?? section.tip;

                      return (
                      <section
                        key={`${activeLesson.id}-sec-${sIdx}`}
                        className="border-t border-slate-100 pt-6 first:border-t-0 first:pt-0 dark:border-[#1e2f4d]"
                      >
                        <h4 className="flex items-start gap-2.5 text-lg font-bold text-slate-900 dark:text-white">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-extrabold text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-400">
                            {sIdx + 1}
                          </span>
                          <span>{headingText}</span>
                        </h4>

                        <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                          {contentText}
                        </p>

                        {/* Key Points Checklist */}
                        {keyPointsList && keyPointsList.length > 0 && (
                          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#1e2f4d] dark:bg-[#17233a]/60">
                            <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                              {t.lessons.keyPoints}
                            </p>
                            <ul className="space-y-2">
                              {keyPointsList.map((point, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200"
                                >
                                  <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[#1d4ed8] dark:bg-blue-500/20 dark:text-blue-300">
                                    <Check className="h-3 w-3 stroke-[3]" />
                                  </span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Responsive Comparison / Formula Table */}
                        {tableData &&
                          tableData.headers.length > 0 &&
                          tableData.rows.length > 0 && (
                            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1e2f4d]">
                              <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-[#1e2f4d]">
                                <thead className="bg-slate-100/90 dark:bg-[#17233a]">
                                  <tr>
                                    {tableData.headers.map(
                                      (header, hIdx) => (
                                        <th
                                          key={hIdx}
                                          scope="col"
                                          className="whitespace-nowrap px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200"
                                        >
                                          {header}
                                        </th>
                                      )
                                    )}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 bg-white dark:divide-[#1e2f4d] dark:bg-[#111b2e]">
                                  {tableData.rows.map((row, rIdx) => (
                                    <tr
                                      key={rIdx}
                                      className="odd:bg-white even:bg-slate-50/50 dark:odd:bg-[#111b2e] dark:even:bg-[#152238]"
                                    >
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className={`px-4 py-2.5 align-top text-slate-700 dark:text-slate-300 ${
                                            cIdx === 0
                                              ? 'font-semibold text-slate-900 dark:text-white'
                                              : ''
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                        {/* Safety Warning Callout */}
                        {warningText && (
                          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100">
                            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                            <div className="text-sm leading-relaxed">
                              <p className="font-bold text-amber-900 dark:text-amber-300">
                                {t.lessons.warning}{' '}
                                <span className="font-jp font-semibold text-amber-700 dark:text-amber-400/90">
                                  · 安全注意
                                </span>
                              </p>
                              <p className="mt-1">{warningText}</p>
                            </div>
                          </div>
                        )}

                        {/* Exam Tip Callout */}
                        {tipText && (
                          <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-950 dark:border-blue-500/35 dark:bg-blue-950/40 dark:text-blue-100">
                            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8] dark:text-blue-400" />
                            <div className="text-sm leading-relaxed">
                              <p className="font-bold text-[#1d4ed8] dark:text-blue-300">
                                {t.lessons.examTip}{' '}
                                <span className="font-jp font-semibold text-blue-700/80 dark:text-blue-400/80">
                                  · 試験ポイント
                                </span>
                              </p>
                              <p className="mt-1">{tipText}</p>
                            </div>
                          </div>
                        )}
                      </section>
                      );
                    })}
                  </div>
                </GlassCard>

                {/* Interactive Quick Check Mini-Quiz */}
                {activeQuickCheck.length > 0 && (
                  <GlassCard className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400">
                          <HelpCircle className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {t.lessons.quickCheckTitle}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {lang === 'id'
                              ? 'Pilih jawaban untuk melihat pembahasan langsung.'
                              : 'Chọn đáp án đúng để xem giải thích ngay lập tức.'}
                          </p>
                        </div>
                      </div>

                      {answeredCount > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-[#17233a] dark:text-slate-200">
                            {lang === 'id' ? 'Benar' : 'Đúng'} {correctCount}/
                            {activeQuickCheck.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuizAnswers({})}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-[#1e2f4d] dark:text-slate-300 dark:hover:bg-[#17233a]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>{lang === 'id' ? 'Ulangi' : 'Làm lại'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 space-y-5">
                      {activeQuickCheck.map((item, qIdx) => {
                        const qcId = activeLessonIdTrans?.quickCheck[qIdx];
                        const questionText = qcId?.questionId ?? item.question;
                        const optionsList = qcId?.optionsId ?? item.options;
                        const explanationText =
                          qcId?.explanationId ?? item.explanation;
                        const picked = quizAnswers[qIdx];
                        const hasAnswered = picked !== undefined;
                        const isCorrect = picked === item.correctIndex;

                        return (
                          <div
                            key={`${activeLesson.id}-qc-${qIdx}`}
                            className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-[#1e2f4d] dark:bg-[#17233a]/60"
                          >
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                              {lang === 'id' ? 'Soal' : 'Câu'} {qIdx + 1}:{' '}
                              {questionText}
                            </p>

                            <div className="mt-3 grid gap-2">
                              {optionsList.map((opt, oIdx) => {
                                const isSelected = picked === oIdx;
                                const isRightOption =
                                  oIdx === item.correctIndex;

                                let btnStyle =
                                  'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:bg-[#17233a]';
                                if (hasAnswered) {
                                  if (isRightOption) {
                                    btnStyle =
                                      'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold dark:border-emerald-500/70 dark:bg-emerald-950/50 dark:text-emerald-200';
                                  } else if (isSelected && !isRightOption) {
                                    btnStyle =
                                      'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500/60 dark:bg-rose-950/45 dark:text-rose-200';
                                  } else {
                                    btnStyle =
                                      'border-slate-200 bg-white/60 text-slate-500 dark:border-[#1e2f4d] dark:bg-[#0f182a]/60 dark:text-slate-500';
                                  }
                                }

                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    onClick={() =>
                                      handleSelectQuizOption(qIdx, oIdx)
                                    }
                                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${btnStyle}`}
                                  >
                                    <span className="flex items-start gap-2.5">
                                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                                        {String.fromCharCode(65 + oIdx)}
                                      </span>
                                      <span>{opt}</span>
                                    </span>

                                    {hasAnswered && isRightOption && (
                                      <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                    )}
                                    {hasAnswered &&
                                      isSelected &&
                                      !isRightOption && (
                                        <X className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                                      )}
                                  </button>
                                );
                              })}
                            </div>

                            {hasAnswered && (
                              <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={PRECISION_SPRING}
                                className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                                  isCorrect
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/35 dark:bg-emerald-950/45 dark:text-emerald-200'
                                    : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/45 dark:text-amber-200'
                                }`}
                              >
                                <span className="font-bold">
                                  {isCorrect
                                    ? `${t.lessons.correct} `
                                    : `${t.lessons.incorrect}: `}
                                </span>
                                {explanationText}
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </GlassCard>
                )}

                {/* Completion Action + Prev/Next Navigation */}
                <GlassCard className="flex flex-col items-stretch justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-sm transition ${
                      isLessonCompleted
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25'
                        : 'bg-[#1d4ed8] text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <span>
                      {isLessonCompleted
                        ? t.lessons.unmarkComplete
                        : t.lessons.markComplete}
                    </span>
                  </button>

                  <div className="flex items-center justify-between gap-2 sm:justify-end">
                    <button
                      type="button"
                      disabled={activeIndex <= 0}
                      onClick={() => {
                        if (activeIndex > 0) {
                          handleSelectLesson(
                            filteredLessons[activeIndex - 1].id,
                            true
                          );
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t.lessons.prevLesson}</span>
                    </button>

                    <button
                      type="button"
                      disabled={
                        activeIndex < 0 ||
                        activeIndex >= filteredLessons.length - 1
                      }
                      onClick={() => {
                        if (
                          activeIndex >= 0 &&
                          activeIndex < filteredLessons.length - 1
                        ) {
                          handleSelectLesson(
                            filteredLessons[activeIndex + 1].id,
                            true
                          );
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
                    >
                      <span>{t.lessons.nextLesson}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          )}
        </article>
      </div>
    </div>
  );
}

export default function LessonsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
          Loading...
        </div>
      }
    >
      <LessonsContent />
    </Suspense>
  );
}
