'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Gauge,
  GraduationCap,
  Languages,
  Layers,
  PenTool,
  RotateCcw,
  Ruler,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import {
  CATEGORIES,
  EXAM_QUESTIONS,
  KYT_SCENARIOS,
  LESSONS,
  OTHER_INDUSTRIES,
  VOCABULARY,
} from '@/data';
import { useLanguage } from '@/components/LanguageProvider';
import {
  FadeIn,
  GlassCard,
  StaggerContainer,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { CATEGORY_LABELS_ID, getUiText } from '@/lib/i18n';
import { useStudyProgress } from '@/lib/progress';
import type { LessonCategory } from '@/types/tokutei';

const MechanicalViewer3D = dynamic(
  () => import('@/components/three/MechanicalViewer3D'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-100/80 text-slate-500 dark:border-[#1e2f4d] dark:bg-[#0f192d]/90 dark:text-slate-400 sm:h-[420px]">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-blue-500/20" />
          <Cog className="h-7 w-7 animate-spin text-[#1d4ed8] dark:text-blue-400" />
        </div>
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            CAD 3D WebGL...
          </p>
          <p className="font-jp mt-0.5 text-[11px] text-slate-400">
            Three.js · 平歯車モデル
          </p>
        </div>
      </div>
    ),
  }
);

const CATEGORY_STYLE: Record<
  LessonCategory,
  {
    icon: typeof ShieldAlert;
    iconBox: string;
    barColor: string;
    borderHover: string;
  }
> = {
  safety: {
    icon: ShieldAlert,
    iconBox:
      'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    barColor: 'bg-amber-500',
    borderHover: 'hover:border-amber-300 dark:hover:border-amber-500/50',
  },
  drawing: {
    icon: PenTool,
    iconBox: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    barColor: 'bg-blue-600 dark:bg-blue-500',
    borderHover: 'hover:border-blue-300 dark:hover:border-blue-500/50',
  },
  measuring: {
    icon: Ruler,
    iconBox:
      'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400',
    barColor: 'bg-indigo-600 dark:bg-indigo-500',
    borderHover: 'hover:border-indigo-300 dark:hover:border-indigo-500/50',
  },
  machining: {
    icon: Cog,
    iconBox: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400',
    barColor: 'bg-sky-600 dark:bg-sky-500',
    borderHover: 'hover:border-sky-300 dark:hover:border-sky-500/50',
  },
  materials: {
    icon: Layers,
    iconBox: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
    barColor: 'bg-rose-600 dark:bg-rose-500',
    borderHover: 'hover:border-rose-300 dark:hover:border-rose-500/50',
  },
  qc: {
    icon: BarChart3,
    iconBox:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
    barColor: 'bg-emerald-600 dark:bg-emerald-500',
    borderHover: 'hover:border-emerald-300 dark:hover:border-emerald-500/50',
  },
};

function calcPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((done / total) * 100));
}

export default function HomePage() {
  const { lang } = useLanguage();
  const t = getUiText(lang);
  const { progress, isLoaded, resetProgress } = useStudyProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => {
    const lessonIds = new Set(LESSONS.map((l) => l.id));
    const vocabIds = new Set(VOCABULARY.map((v) => v.id));
    const kytIds = new Set(KYT_SCENARIOS.map((k) => k.id));

    const lessonsDone = progress.completedLessons.filter((id) =>
      lessonIds.has(id)
    ).length;
    const vocabDone = progress.masteredVocab.filter((id) =>
      vocabIds.has(id)
    ).length;
    const kytDone = progress.completedKyt.filter((id) => kytIds.has(id)).length;

    const lessonPct = calcPercent(lessonsDone, LESSONS.length);
    const vocabPct = calcPercent(vocabDone, VOCABULARY.length);
    const kytPct = calcPercent(kytDone, KYT_SCENARIOS.length);

    const validExams = progress.examHistory.filter((a) => a.total > 0);
    const latestExam = validExams[0] ?? null;
    const latestScorePct = latestExam
      ? Math.round((latestExam.score / latestExam.total) * 100)
      : null;

    let bestScorePct: number | null = null;
    for (const attempt of validExams) {
      const pct = Math.round((attempt.score / attempt.total) * 100);
      if (bestScorePct === null || pct > bestScorePct) {
        bestScorePct = pct;
      }
    }

    const overallPct = Math.round((lessonPct + vocabPct + kytPct) / 3);

    return {
      lessonsDone,
      vocabDone,
      kytDone,
      lessonPct,
      vocabPct,
      kytPct,
      latestExam,
      latestScorePct,
      bestScorePct,
      examCount: validExams.length,
      overallPct,
    };
  }, [progress]);

  const categoryProgress = useMemo(() => {
    const completedSet = new Set(progress.completedLessons);
    return CATEGORIES.map((cat, index) => {
      const catLessons = LESSONS.filter((l) => l.category === cat.id);
      const completed = catLessons.filter((l) => completedSet.has(l.id)).length;
      const vocabCount = VOCABULARY.filter((v) => v.category === cat.id).length;
      const pct = calcPercent(completed, catLessons.length);
      return {
        cat,
        index: index + 1,
        totalLessons: catLessons.length,
        completedLessons: completed,
        vocabCount,
        pct,
      };
    });
  }, [progress.completedLessons]);

  const totalIndustries = 1 + OTHER_INDUSTRIES.length;

  return (
    <div className="pb-16">
      {/* Bold 2-Column Industrial-Precision Hero with Live Three.js 3D Showcase */}
      <section className="cad-grid relative overflow-hidden border-b border-slate-200/90 bg-white/95 dark:border-[#1e2f4d] dark:bg-[#0b1220]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/10"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Headline, Key Metrics, CTAs */}
            <FadeIn className="lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200/90 bg-blue-50/90 px-3.5 py-1.5 text-xs font-semibold text-[#1d4ed8] shadow-sm backdrop-blur dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
                <GraduationCap className="h-4 w-4" />
                <span className="font-jp">{t.home.badge}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
                {t.home.heroTitle}
                <span className="font-jp mt-1.5 block text-lg font-bold text-slate-600 dark:text-slate-300 sm:text-2xl">
                  特定技能 工業製品製造業 — 機械金属加工
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.home.heroSubtitle}
              </p>

              {/* Key Exam Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3 py-2.5 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                  <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                    {t.home.examPassValue}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-900/80 dark:text-emerald-200/80">
                    {t.home.examPassTitle}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-200/80 bg-blue-50/70 px-3 py-2.5 dark:border-blue-500/25 dark:bg-blue-500/10">
                  <p className="text-lg font-extrabold text-[#1d4ed8] dark:text-blue-400">
                    {LESSONS.length} {lang === 'id' ? 'Materi' : 'Bài'}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {t.home.examModulesValue}
                  </p>
                </div>
                <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-3 py-2.5 dark:border-indigo-500/25 dark:bg-indigo-500/10">
                  <p className="text-lg font-extrabold text-indigo-700 dark:text-indigo-400">
                    {totalIndustries} {lang === 'id' ? 'Bidang' : 'Ngành'}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {lang === 'id' ? 'Kosakata Tokutei' : 'Từ vựng Tokutei'}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 py-2.5 dark:border-amber-500/25 dark:bg-amber-500/10">
                  <p className="text-lg font-extrabold text-amber-700 dark:text-amber-400">
                    {EXAM_QUESTIONS.length} {lang === 'id' ? 'Soal' : 'Câu'}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {lang === 'id' ? 'Try Out Bilingual' : 'Thi thử song ngữ'}
                  </p>
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/lessons"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-white shadow-cad-glow transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus:ring-offset-[#0b1220]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{t.home.ctaStartLessons}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/simulators?tab=3d"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur transition hover:border-blue-400 hover:bg-blue-50/60 hover:text-[#1d4ed8] dark:border-[#1e2f4d] dark:bg-[#111b2e]/90 dark:text-slate-100 dark:hover:border-blue-500/60 dark:hover:bg-[#17233a] dark:hover:text-blue-300"
                >
                  <Box className="h-4 w-4 text-[#d97706] dark:text-amber-400" />
                  <span>{t.home.ctaSimulators}</span>
                </Link>
              </div>
            </FadeIn>

            {/* Right Column: Live Interactive Three.js 3D Mechanical Showcase */}
            <FadeIn delay={0.1} className="lg:col-span-6">
              <GlassCard className="overflow-hidden p-2.5 sm:p-3">
                <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold tracking-wide text-slate-700 dark:text-slate-200">
                      CAD 3D INTERACTIVE · THREE.JS
                    </span>
                  </div>
                  <Link
                    href="/simulators?tab=3d"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d4ed8] hover:underline dark:text-blue-400"
                  >
                    <span>
                      {lang === 'id' ? 'Buka layar penuh' : 'Mở toàn màn hình'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="overflow-hidden rounded-xl">
                  <MechanicalViewer3D initialPart="gear" compact={true} />
                </div>
              </GlassCard>
            </FadeIn>
          </div>

          {/* Compact Exam Overview Strip */}
          <StaggerContainer
            delayChildren={0.12}
            className="mt-8 grid gap-3.5 md:grid-cols-3"
          >
            <StaggerItem>
              <GlassCard className="flex h-full items-start gap-3.5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {t.home.examPassTitle}
                    </span>
                    <span className="font-jp text-xs text-slate-400 dark:text-slate-500">
                      合格基準
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {t.home.examPassValue}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {t.home.examPassDesc}
                  </p>
                </div>
              </GlassCard>
            </StaggerItem>

            <StaggerItem>
              <GlassCard className="flex h-full items-start gap-3.5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-400">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {t.home.examFormatTitle}
                    </span>
                    <span className="font-jp text-xs text-slate-400 dark:text-slate-500">
                      試験形式
                    </span>
                  </div>
                  <p className="font-jp mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
                    {t.home.examFormatValue}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {t.home.examFormatDesc}
                  </p>
                </div>
              </GlassCard>
            </StaggerItem>

            <StaggerItem>
              <GlassCard className="flex h-full items-start gap-3.5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#d97706] dark:bg-amber-500/15 dark:text-amber-400">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {t.home.examModulesTitle}
                    </span>
                    <span className="font-jp text-xs text-slate-400 dark:text-slate-500">
                      出題範囲
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
                    {t.home.examModulesValue} · {LESSONS.length}{' '}
                    {lang === 'id' ? 'pelajaran' : 'bài học'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {t.home.examModulesDesc}
                  </p>
                </div>
              </GlassCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Live Study Progress Dashboard */}
        <section aria-labelledby="progress-heading">
          <FadeIn>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="progress-heading"
                  className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
                >
                  {t.home.progressTitle}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {lang === 'id'
                    ? 'Progres disimpan otomatis di browser Anda. Selesaikan semua target agar siap ujian.'
                    : 'Dữ liệu được lưu tự động trên trình duyệt. Hoàn thành đều các mục để sẵn sàng đi thi.'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-blue-200 bg-blue-50/90 px-3.5 py-2 text-right dark:border-blue-500/30 dark:bg-blue-500/10">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">
                    {lang === 'id' ? 'Kesiapan Ujian' : 'Mức độ sẵn sàng'}
                  </p>
                  <p className="text-lg font-extrabold text-[#1d4ed8] dark:text-blue-400">
                    {isLoaded ? `${stats.overallPct}%` : '—'}
                  </p>
                </div>

                {isLoaded &&
                  (stats.lessonsDone > 0 ||
                    stats.vocabDone > 0 ||
                    stats.kytDone > 0 ||
                    stats.examCount > 0) && (
                    <div>
                      {confirmReset ? (
                        <div className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs dark:border-rose-500/30 dark:bg-rose-950/60">
                          <span className="font-medium text-rose-800 dark:text-rose-200">
                            {lang === 'id' ? 'Hapus progres?' : 'Xóa tiến độ?'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              resetProgress();
                              setConfirmReset(false);
                            }}
                            className="rounded-md bg-rose-600 px-2 py-1 font-semibold text-white hover:bg-rose-700"
                          >
                            {lang === 'id' ? 'Ya' : 'Xác nhận'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="rounded-md bg-white px-2 py-1 font-medium text-slate-600 hover:bg-slate-100 dark:bg-[#17233a] dark:text-slate-300 dark:hover:bg-[#1e2f4d]"
                          >
                            {lang === 'id' ? 'Batal' : 'Hủy'}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmReset(true)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
                          title={t.home.progressReset}
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>{t.home.progressReset}</span>
                        </button>
                      )}
                    </div>
                  )}
              </div>
            </div>
          </FadeIn>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Lessons Completed */}
            <StaggerItem>
              <GlassCard hover className="h-full p-5">
                <Link href="/lessons" className="group flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-400">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-300">
                      {isLoaded ? `${stats.lessonPct}%` : '—'}
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {t.home.progressLessons}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {isLoaded ? stats.lessonsDone : 0}{' '}
                    <span className="text-base font-medium text-slate-400 dark:text-slate-500">
                      / {LESSONS.length}
                    </span>
                  </p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#17233a]">
                    <div
                      className="h-full rounded-full bg-[#1d4ed8] transition-all duration-500 dark:bg-blue-500"
                      style={{ width: `${isLoaded ? stats.lessonPct : 0}%` }}
                    />
                  </div>
                  <p className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-[#1d4ed8] group-hover:underline dark:text-blue-400">
                    <span>{t.home.ctaStartLessons}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </Link>
              </GlassCard>
            </StaggerItem>

            {/* Vocab Mastered (strictly Mechanical VOCABULARY IDs) */}
            <StaggerItem>
              <GlassCard hover className="h-full p-5">
                <Link href="/vocabulary" className="group flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400">
                      <Languages className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {isLoaded ? `${stats.vocabPct}%` : '—'}
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {t.home.progressVocab}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {isLoaded ? stats.vocabDone : 0}{' '}
                    <span className="text-base font-medium text-slate-400 dark:text-slate-500">
                      / {VOCABULARY.length}
                    </span>
                  </p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#17233a]">
                    <div
                      className="h-full rounded-full bg-indigo-600 transition-all duration-500 dark:bg-indigo-500"
                      style={{ width: `${isLoaded ? stats.vocabPct : 0}%` }}
                    />
                  </div>
                  <p className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-indigo-700 group-hover:underline dark:text-indigo-400">
                    <span>
                      {lang === 'id'
                        ? 'Latihan Flashcard Kosakata'
                        : 'Ôn Flashcards từ vựng'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </Link>
              </GlassCard>
            </StaggerItem>

            {/* KYT Completed */}
            <StaggerItem>
              <GlassCard hover className="h-full p-5">
                <Link href="/simulators" className="group flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#d97706] dark:bg-amber-500/15 dark:text-amber-400">
                      <ShieldAlert className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                      {isLoaded ? `${stats.kytPct}%` : '—'}
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {t.home.progressKyt}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {isLoaded ? stats.kytDone : 0}{' '}
                    <span className="text-base font-medium text-slate-400 dark:text-slate-500">
                      / {KYT_SCENARIOS.length}
                    </span>
                  </p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#17233a]">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all duration-500"
                      style={{ width: `${isLoaded ? stats.kytPct : 0}%` }}
                    />
                  </div>
                  <p className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-amber-700 group-hover:underline dark:text-amber-400">
                    <span>{t.home.ctaSimulators}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </Link>
              </GlassCard>
            </StaggerItem>

            {/* Mock Exam Score */}
            <StaggerItem>
              <GlassCard hover className="h-full p-5">
                <Link href="/exam" className="group flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <Trophy className="h-5 w-5" />
                    </span>
                    {isLoaded && stats.bestScorePct !== null ? (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          stats.bestScorePct >= 65
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        {stats.bestScorePct >= 65
                          ? lang === 'id'
                            ? 'Lulus ≥65%'
                            : 'Đạt ≥65%'
                          : lang === 'id'
                            ? 'Perlu latihan'
                            : 'Cần ôn thêm'}
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500 dark:bg-[#17233a] dark:text-slate-400">
                        {t.home.progressNoExam}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {t.home.progressExam}
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {isLoaded && stats.bestScorePct !== null
                        ? `${stats.bestScorePct}%`
                        : '—'}
                    </p>
                    {isLoaded && stats.latestScorePct !== null && (
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        / {lang === 'id' ? 'Terakhir' : 'Gần nhất'}:{' '}
                        {stats.latestScorePct}%
                      </span>
                    )}
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#17233a]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        (stats.bestScorePct ?? 0) >= 65
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : 'bg-amber-500'
                      }`}
                      style={{
                        width: `${isLoaded ? (stats.bestScorePct ?? 0) : 0}%`,
                      }}
                    />
                  </div>
                  <p className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-emerald-700 group-hover:underline dark:text-emerald-400">
                    <span>{t.home.ctaMockExam}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </Link>
              </GlassCard>
            </StaggerItem>
          </StaggerContainer>
        </section>

        {/* 6-Module Learning Roadmap */}
        <section aria-labelledby="roadmap-heading">
          <FadeIn>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="roadmap-heading"
                  className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
                >
                  {t.home.roadmapTitle}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {t.home.roadmapSubtitle}
                </p>
              </div>
              <Link
                href="/lessons"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:underline dark:text-blue-400"
              >
                <span>
                  {lang === 'id'
                    ? 'Lihat semua materi'
                    : 'Xem toàn bộ giáo trình'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categoryProgress.map(
              ({
                cat,
                index,
                totalLessons,
                completedLessons,
                vocabCount,
                pct,
              }) => {
                const style = CATEGORY_STYLE[cat.id];
                const Icon = style.icon;
                const isDone =
                  totalLessons > 0 && completedLessons === totalLessons;
                const title =
                  lang === 'id'
                    ? CATEGORY_LABELS_ID[cat.id].titleId
                    : cat.titleVi;
                const desc =
                  lang === 'id'
                    ? CATEGORY_LABELS_ID[cat.id].descriptionId
                    : cat.descriptionVi;

                return (
                  <StaggerItem key={cat.id}>
                    <GlassCard
                      hover
                      className={`h-full p-5 transition ${style.borderHover}`}
                    >
                      <Link
                        href={`/lessons?category=${cat.id}`}
                        className="group flex h-full flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBox}`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                  {lang === 'id' ? 'Modul' : 'Chuyên đề'} 0
                                  {index}
                                </span>
                                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1d4ed8] dark:text-white dark:group-hover:text-blue-400">
                                  {title}
                                </h3>
                              </div>
                            </div>

                            {isDone && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>{lang === 'id' ? 'Selesai' : 'Xong'}</span>
                              </span>
                            )}
                          </div>

                          <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-2 dark:border-[#1e2f4d] dark:bg-[#17233a]/80">
                            <p className="font-jp text-sm font-semibold text-slate-800 dark:text-slate-100">
                              {cat.titleJa}
                            </p>
                            <p className="font-jp text-xs text-slate-500 dark:text-slate-400">
                              {cat.reading}
                            </p>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {desc}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-[#1e2f4d]">
                          <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                            <span>
                              {isLoaded ? completedLessons : 0}/{totalLessons}{' '}
                              {lang === 'id' ? 'materi' : 'bài học'} ·{' '}
                              {vocabCount} {lang === 'id' ? 'kata' : 'từ vựng'}
                            </span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">
                              {isLoaded ? `${pct}%` : '0%'}
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#17233a]">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${style.barColor}`}
                              style={{ width: `${isLoaded ? pct : 0}%` }}
                            />
                          </div>
                          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#1d4ed8] dark:text-blue-400">
                            <span>{t.home.roadmapCta}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </Link>
                    </GlassCard>
                  </StaggerItem>
                );
              }
            )}
          </StaggerContainer>
        </section>

        {/* Quick Action Cards */}
        <section aria-labelledby="actions-heading">
          <FadeIn>
            <div className="mb-4">
              <h2
                id="actions-heading"
                className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
              >
                {t.home.quickActionsTitle}
              </h2>
            </div>
          </FadeIn>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem>
              <GlassCard
                hover
                className="h-full p-5 hover:border-amber-300 dark:hover:border-amber-500/50"
              >
                <Link
                  href="/simulators"
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400">
                      <Gauge className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                      {t.simulators.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {t.simulators.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                    <span>{t.home.ctaSimulators}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </GlassCard>
            </StaggerItem>

            <StaggerItem>
              <GlassCard
                hover
                className="h-full p-5 hover:border-blue-300 dark:hover:border-blue-500/50"
              >
                <Link
                  href="/exam"
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-400">
                      <ClipboardCheck className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-[#1d4ed8] dark:text-white dark:group-hover:text-blue-400">
                      {t.exam.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {t.exam.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] dark:text-blue-400">
                    <span>{t.home.ctaMockExam}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </GlassCard>
            </StaggerItem>

            <StaggerItem>
              <GlassCard
                hover
                className="h-full p-5 hover:border-indigo-300 dark:hover:border-indigo-500/50"
              >
                <Link
                  href="/vocabulary"
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400">
                      <Languages className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-400">
                      {t.vocabulary.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {t.vocabulary.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                    <span>
                      {lang === 'id'
                        ? 'Buka 16 Bidang Kosakata'
                        : 'Mở 16 ngành từ vựng'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </GlassCard>
            </StaggerItem>

            <StaggerItem>
              <GlassCard
                hover
                className="h-full border-blue-900/40 bg-gradient-to-br from-slate-900 via-[#111b2e] to-blue-950 p-5 text-white dark:border-blue-500/30"
              >
                <Link
                  href="/ai-sensei"
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/15">
                        <Bot className="h-5 w-5" />
                      </div>
                      <Sparkles className="h-4 w-4 text-blue-300/80" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">
                      {t.aiSensei.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      {t.aiSensei.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                    <span>
                      {lang === 'id'
                        ? 'Tanya AI Sensei sekarang'
                        : 'Trò chuyện với AI Sensei'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </GlassCard>
            </StaggerItem>
          </StaggerContainer>
        </section>
      </div>
    </div>
  );
}
