'use client';

import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Flame,
  GraduationCap,
  HelpCircle,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Ruler,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { getUiText } from '@/lib/i18n';

type SimMode = 'learn' | 'quiz';

const MAX_STEPS = 1200; // 60.00 mm in 0.05 mm increments
const STEP_MM = 0.05;
const VERNIER_DIVISIONS = 20;
const VERNIER_PITCH_MM = 1.95; // 20 divisions = 39 mm on main scale -> 0.05 mm resolution

function randomQuizSteps(): number {
  // Range: 2.00 mm to 54.95 mm (steps 40..1099)
  return 40 + Math.floor(Math.random() * 1060);
}

function parseReadingInput(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.');
  if (!normalized) return null;
  const val = Number(normalized);
  if (!Number.isFinite(val)) return null;
  return val;
}

export function VernierCaliperSim() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).simulators;
  const isId = lang === 'id';
  const [mode, setMode] = useState<SimMode>('learn');
  const [steps, setSteps] = useState<number>(247); // 12.35 mm default

  // Quiz state
  const [quizSteps, setQuizSteps] = useState<number>(() => randomQuizSteps());
  const [quizInput, setQuizInput] = useState('');
  const [quizChecked, setQuizChecked] = useState<null | {
    isCorrect: boolean;
    userValue: number | null;
  }>(null);
  const [streak, setStreak] = useState(0);
  const [quizStats, setQuizStats] = useState({ correct: 0, total: 0 });

  const activeSteps = mode === 'learn' ? steps : quizSteps;
  const valueMm = activeSteps * STEP_MM;
  const mainIntegerMm = Math.floor(activeSteps / 20);
  const vernierIndex = activeSteps % 20; // 0..19
  const vernierMm = vernierIndex * STEP_MM;
  const alignedMainMm = mainIntegerMm + vernierIndex * 2; // x = I + 2k

  const showAnswerOverlay = mode === 'learn' || quizChecked !== null;

  const adjustSteps = (delta: number) => {
    setSteps((prev) => Math.max(0, Math.min(MAX_STEPS, prev + delta)));
  };

  const handleModeSwitch = (nextMode: SimMode) => {
    setMode(nextMode);
    if (nextMode === 'quiz') {
      setQuizSteps(randomQuizSteps());
      setQuizInput('');
      setQuizChecked(null);
    }
  };

  const handleCheckQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (quizChecked !== null) return;
    if (!quizInput.trim()) return;
    const parsed = parseReadingInput(quizInput);
    if (parsed === null) return;
    const isCorrect = Math.abs(parsed - valueMm) < 0.001;
    setQuizChecked({ isCorrect, userValue: parsed });
    setQuizStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
    setStreak((prev) => (isCorrect ? prev + 1 : 0));
  };

  const handleNextQuiz = () => {
    setQuizSteps((prev) => {
      let next = randomQuizSteps();
      while (next === prev) {
        next = randomQuizSteps();
      }
      return next;
    });
    setQuizInput('');
    setQuizChecked(null);
  };

  // Full caliper SVG layout metrics
  const fullPxPerMm = 7.4;
  const jawOriginX = 118;
  const beamY = 96;
  const beamH = 44;
  const vernierOriginX = jawOriginX + valueMm * fullPxPerMm;

  // Magnified loupe SVG layout metrics (window of 45 mm centered around vernier)
  const zoomWindowStartMm = useMemo(() => {
    const start = Math.max(0, mainIntegerMm - 3);
    return Math.min(start, 60);
  }, [mainIntegerMm]);
  const zoomWindowSpanMm = 45;
  const zoomPxPerMm = 18.8;
  const zoomOriginX = 28;

  const mainTicksFull = useMemo(() => Array.from({ length: 106 }, (_, i) => i), []);
  const vernierTicks = useMemo(
    () => Array.from({ length: VERNIER_DIVISIONS + 1 }, (_, i) => i),
    []
  );

  const zoomMainTicks = useMemo(() => {
    const list: number[] = [];
    const end = Math.min(105, zoomWindowStartMm + zoomWindowSpanMm);
    for (let mm = zoomWindowStartMm; mm <= end; mm++) {
      list.push(mm);
    }
    return list;
  }, [zoomWindowStartMm]);

  return (
    <div className="space-y-6">
      {/* Mode bar & quick info */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-glass-light backdrop-blur-sm dark:border-[#1e2f4d] dark:bg-[#111b2e]/90 dark:shadow-glass-dark sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-400">
            <Ruler className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {isId ? 'Jangka Sorong Mekanik 0.05 mm' : 'Thước cặp cơ khí 0.05 mm'}{' '}
              <span className="font-jp text-sm font-medium text-slate-500 dark:text-slate-400">
                (ノギス・最小読取値 0.05mm)
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isId
                ? 'Skala nonius 20 garis pada panjang 39 mm · Rentang ukur 0.00 – 60.00 mm'
                : 'Thước phụ 20 vạch chia trên chiều dài 39 mm · Dải đo 0.00 – 60.00 mm'}
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-[#1e2f4d] dark:bg-[#0b1220]">
          <button
            type="button"
            onClick={() => handleModeSwitch('learn')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === 'learn'
                ? 'bg-white text-[#1d4ed8] shadow-sm dark:bg-[#17233a] dark:text-blue-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Eye className="h-4 w-4" />
            {ui.modeStudy}
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('quiz')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === 'quiz'
                ? 'bg-white text-[#1d4ed8] shadow-sm dark:bg-[#17233a] dark:text-blue-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            {ui.modeQuiz}
          </button>
        </div>
      </div>

      {/* Main Caliper SVG Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5 dark:border-[#1e2f4d] dark:bg-[#0b1220]/70">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isId
              ? 'Model jangka sorong presisi (Skala akurat)'
              : 'Mô hình thước cặp thực tế (Tỉ lệ chính xác)'}
          </span>
          {mode === 'learn' ? (
            <span className="rounded-full bg-blue-50 px-3 py-0.5 font-mono text-sm font-bold text-[#1d4ed8] ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30">
              {valueMm.toFixed(2)} mm
            </span>
          ) : (
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30">
                <Flame className="h-3.5 w-3.5" />
                {isId ? 'Beruntun:' : 'Chuỗi đúng:'} <strong>{streak}</strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {isId ? 'Benar:' : 'Đúng:'}{' '}
                <strong className="text-slate-800 dark:text-slate-100">{quizStats.correct}</strong>/
                {quizStats.total}
              </span>
            </div>
          )}
        </div>

        <div className="blueprint-grid p-4">
          {/* Full Vernier Caliper SVG */}
          <svg
            viewBox="0 0 940 275"
            className="h-auto w-full select-none"
            role="img"
            aria-label={isId ? 'Simulasi jangka sorong mekanik 0.05mm' : 'Mô phỏng thước cặp cơ khí 0.05mm'}
          >
            <defs>
              <linearGradient id="steelBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient id="steelSlider" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id="workpieceGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#2563eb" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.22" />
              </linearGradient>
            </defs>

            {/* Measured workpiece block between jaws (when value > 0) */}
            {valueMm > 0.2 && (
              <g>
                <rect
                  x={jawOriginX}
                  y={162}
                  width={valueMm * fullPxPerMm}
                  height={76}
                  rx={3}
                  fill="url(#workpieceGrad)"
                  stroke="#1d4ed8"
                  strokeWidth={1.5}
                  strokeDasharray="4 2"
                />
                {showAnswerOverlay && valueMm >= 6 && (
                  <text
                    x={jawOriginX + (valueMm * fullPxPerMm) / 2}
                    y={205}
                    textAnchor="middle"
                    className="fill-[#1d4ed8] font-mono text-[12px] font-bold"
                  >
                    {valueMm.toFixed(2)} mm
                  </text>
                )}
              </g>
            )}

            {/* Fixed Jaw + Main Beam */}
            <path
              d={`
                M ${jawOriginX - 36} 34
                L ${jawOriginX - 18} 34
                L ${jawOriginX} 74
                L ${jawOriginX} ${beamY}
                L 915 ${beamY}
                L 915 ${beamY + beamH}
                L ${jawOriginX} ${beamY + beamH}
                L ${jawOriginX} 252
                L ${jawOriginX - 24} 236
                L ${jawOriginX - 36} 182
                Z
              `}
              fill="url(#steelBeam)"
              stroke="#475569"
              strokeWidth={1.5}
            />

            {/* Main Scale Ticks (0..105 mm) */}
            {mainTicksFull.map((mm) => {
              const x = jawOriginX + mm * fullPxPerMm;
              const isTen = mm % 10 === 0;
              const isFive = mm % 5 === 0 && !isTen;
              const tickLen = isTen ? 18 : isFive ? 13 : 8;
              return (
                <g key={mm}>
                  <line
                    x1={x}
                    y1={beamY + beamH}
                    x2={x}
                    y2={beamY + beamH - tickLen}
                    stroke="#0f172a"
                    strokeWidth={isTen ? 1.3 : 0.9}
                  />
                  {isTen && (
                    <text
                      x={x}
                      y={beamY + beamH - 22}
                      textAnchor="middle"
                      className="fill-slate-800 font-mono text-[10px] font-semibold"
                    >
                      {mm / 10}
                    </text>
                  )}
                </g>
              );
            })}
            <text
              x={914}
              y={beamY - 8}
              textAnchor="end"
              className="fill-slate-500 font-mono text-[9.5px] font-semibold dark:fill-slate-400"
            >
              {isId ? 'Satuan: cm (10mm)' : 'Đơn vị: cm (10mm)'}
            </text>

            {/* Sliding Jaw & Vernier Carriage */}
            <g transform={`translate(${vernierOriginX - jawOriginX}, 0)`}>
              {/* Upper internal jaw + lower external jaw + slider frame */}
              <path
                d={`
                  M ${jawOriginX} 74
                  L ${jawOriginX + 18} 34
                  L ${jawOriginX + 36} 34
                  L ${jawOriginX + 36} ${beamY - 12}
                  L ${jawOriginX + 312} ${beamY - 12}
                  L ${jawOriginX + 312} ${beamY}
                  L ${jawOriginX} ${beamY}
                  Z
                `}
                fill="url(#steelSlider)"
                stroke="#334155"
                strokeWidth={1.4}
              />

              {/* Locking screw on top */}
              <rect
                x={jawOriginX + 145}
                y={beamY - 26}
                width={20}
                height={14}
                rx={2}
                fill="#94a3b8"
                stroke="#334155"
                strokeWidth={1.2}
              />
              <rect
                x={jawOriginX + 139}
                y={beamY - 32}
                width={32}
                height={7}
                rx={2}
                fill="#cbd5e1"
                stroke="#334155"
                strokeWidth={1.2}
              />

              {/* Lower sliding jaw + Vernier scale plate */}
              <path
                d={`
                  M ${jawOriginX} ${beamY + beamH}
                  L ${jawOriginX + 312} ${beamY + beamH}
                  L ${jawOriginX + 312} ${beamY + beamH + 40}
                  L ${jawOriginX + 36} ${beamY + beamH + 40}
                  L ${jawOriginX + 36} 182
                  L ${jawOriginX + 24} 236
                  L ${jawOriginX} 252
                  Z
                `}
                fill="url(#steelSlider)"
                stroke="#334155"
                strokeWidth={1.5}
              />

              {/* Thumb roller */}
              <circle
                cx={jawOriginX + 296}
                cy={beamY + beamH + 44}
                r={10}
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth={1.3}
              />

              {/* Vernier scale ticks (20 divisions spanning 39 mm) */}
              {vernierTicks.map((idx) => {
                const vx = jawOriginX + idx * VERNIER_PITCH_MM * fullPxPerMm;
                const isMajor = idx % 2 === 0;
                const tickLen = isMajor ? 15 : 10;
                const isZero = idx === 0;
                const isMatch = showAnswerOverlay && idx === vernierIndex;
                return (
                  <g key={idx}>
                    <line
                      x1={vx}
                      y1={beamY + beamH}
                      x2={vx}
                      y2={beamY + beamH + tickLen}
                      stroke={
                        isMatch ? '#d97706' : isZero && showAnswerOverlay ? '#1d4ed8' : '#0f172a'
                      }
                      strokeWidth={isMatch || (isZero && showAnswerOverlay) ? 1.8 : isMajor ? 1.2 : 0.85}
                    />
                    {isMajor && (
                      <text
                        x={vx}
                        y={beamY + beamH + 28}
                        textAnchor="middle"
                        className={`font-mono text-[9.5px] font-semibold ${
                          isMatch ? 'fill-amber-600' : 'fill-slate-700'
                        }`}
                      >
                        {idx === 20 ? 0 : idx / 2}
                      </text>
                    )}
                  </g>
                );
              })}

              <text
                x={jawOriginX + 305}
                y={beamY + beamH + 34}
                textAnchor="end"
                className="fill-slate-500 font-mono text-[8.5px]"
              >
                0.05mm
              </text>
            </g>
          </svg>

          {/* Magnified Zoom Loupe SVG */}
          <div className="mt-4 rounded-xl border-2 border-blue-200/80 bg-white p-3 shadow-inner dark:border-blue-500/35 dark:bg-[#0b1220]">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] dark:text-blue-400">
                {isId
                  ? '🔍 Kaca pembesar skala (4×) — Baca garis yang sejajar'
                  : '🔍 Kính lúp phóng đại vạch chia (4×) — Đọc trực tiếp vạch trùng'}
              </span>
              {showAnswerOverlay && (
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium">
                  <span className="inline-flex items-center gap-1 text-[#1d4ed8] dark:text-blue-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1d4ed8] dark:bg-blue-400" />
                    {isId ? `Garis 0 nonius (${mainIntegerMm} mm)` : `Vạch 0 du xích (${mainIntegerMm} mm)`}
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    {isId ? 'Garis sejajar' : 'Vạch trùng số'}{' '}
                    {(vernierIndex * 0.5).toFixed(vernierIndex % 2 === 0 ? 0 : 1)} (+
                    {vernierMm.toFixed(2)} mm)
                  </span>
                </div>
              )}
            </div>

            <svg
              viewBox="0 0 900 132"
              className="h-auto w-full select-none"
              role="img"
              aria-label={
                isId
                  ? 'Kaca pembesar skala utama dan skala nonius'
                  : 'Kính lúp phóng đại thước chính và du xích'
              }
            >
              {/* Main scale background */}
              <rect x={0} y={8} width={900} height={54} rx={4} fill="#f8fafc" stroke="#cbd5e1" />
              {/* Vernier scale background */}
              <rect x={0} y={62} width={900} height={60} rx={4} fill="#eff6ff" stroke="#bfdbfe" />
              {/* Divider hairline */}
              <line x1={0} y1={62} x2={900} y2={62} stroke="#334155" strokeWidth={1.6} />

              {/* Main scale ticks in zoom window */}
              {zoomMainTicks.map((mm) => {
                const x = zoomOriginX + (mm - zoomWindowStartMm) * zoomPxPerMm;
                if (x < 4 || x > 896) return null;
                const isTen = mm % 10 === 0;
                const isFive = mm % 5 === 0 && !isTen;
                const tickLen = isTen ? 26 : isFive ? 19 : 13;
                const isIntHighlight = showAnswerOverlay && mm === mainIntegerMm;
                const isAlignHighlight = showAnswerOverlay && mm === alignedMainMm;
                return (
                  <g key={mm}>
                    <line
                      x1={x}
                      y1={62}
                      x2={x}
                      y2={62 - tickLen}
                      stroke={
                        isAlignHighlight
                          ? '#d97706'
                          : isIntHighlight
                            ? '#1d4ed8'
                            : '#0f172a'
                      }
                      strokeWidth={isAlignHighlight || isIntHighlight ? 2.6 : isTen ? 1.8 : 1.2}
                    />
                    {(isTen || isFive) && (
                      <text
                        x={x}
                        y={28}
                        textAnchor="middle"
                        className={`font-mono text-[12px] font-bold ${
                          isAlignHighlight
                            ? 'fill-amber-600'
                            : isIntHighlight
                              ? 'fill-[#1d4ed8]'
                              : 'fill-slate-700'
                        }`}
                      >
                        {mm}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Vernier ticks in zoom window */}
              {vernierTicks.map((idx) => {
                const mmPos = valueMm + idx * VERNIER_PITCH_MM;
                const x = zoomOriginX + (mmPos - zoomWindowStartMm) * zoomPxPerMm;
                if (x < 4 || x > 896) return null;
                const isMajor = idx % 2 === 0;
                const tickLen = isMajor ? 24 : 15;
                const isZero = idx === 0;
                const isMatch = showAnswerOverlay && idx === vernierIndex;
                return (
                  <g key={idx}>
                    {isMatch && (
                      <rect
                        x={x - 6}
                        y={12}
                        width={12}
                        height={104}
                        rx={3}
                        fill="#f59e0b"
                        fillOpacity={0.18}
                      />
                    )}
                    <line
                      x1={x}
                      y1={62}
                      x2={x}
                      y2={62 + tickLen}
                      stroke={
                        isMatch ? '#d97706' : isZero && showAnswerOverlay ? '#1d4ed8' : '#0f172a'
                      }
                      strokeWidth={isMatch || (isZero && showAnswerOverlay) ? 2.6 : isMajor ? 1.7 : 1.1}
                    />
                    {isMajor && (
                      <text
                        x={x}
                        y={104}
                        textAnchor="middle"
                        className={`font-mono text-[12px] font-bold ${
                          isMatch
                            ? 'fill-amber-600'
                            : isZero && showAnswerOverlay
                              ? 'fill-[#1d4ed8]'
                              : 'fill-slate-800'
                        }`}
                      >
                        {idx === 20 ? 0 : idx / 2}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Controls & Breakdown / Quiz Panel */}
      {mode === 'learn' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Slider & fine controls */}
          <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark lg:col-span-7">
            <div className="flex items-center justify-between">
              <label htmlFor="caliper-slider" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isId ? 'Geser rahang ukur (0.00 – 60.00 mm)' : 'Kéo hàm đo (0.00 – 60.00 mm)'}
              </label>
              <span className="font-mono text-lg font-bold text-[#1d4ed8] dark:text-blue-400">
                {valueMm.toFixed(2)} mm
              </span>
            </div>

            <input
              id="caliper-slider"
              type="range"
              min={0}
              max={MAX_STEPS}
              step={1}
              value={steps}
              onChange={(e) => setSteps(Number(e.target.value))}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#1d4ed8] dark:bg-[#1e2f4d]"
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => adjustSteps(-20)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Minus className="h-3.5 w-3.5" /> 1.00 mm
              </button>
              <button
                type="button"
                onClick={() => adjustSteps(-1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Minus className="h-3.5 w-3.5" /> 0.05 mm
              </button>
              <button
                type="button"
                onClick={() => adjustSteps(1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Plus className="h-3.5 w-3.5" /> 0.05 mm
              </button>
              <button
                type="button"
                onClick={() => adjustSteps(20)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Plus className="h-3.5 w-3.5" /> 1.00 mm
              </button>
              <button
                type="button"
                onClick={() => setSteps(0)}
                className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-[#1e2f4d] dark:text-slate-300 dark:hover:bg-[#17233a]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {isId ? 'Reset 0' : 'Về 0'}
              </button>
            </div>

            <div className="border-t border-slate-100 pt-3 dark:border-[#1e2f4d]">
              <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                {isId ? 'Contoh yang sering keluar di ujian:' : 'Ví dụ hay gặp trong đề thi:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {[0, 12.35, 25.8, 37.05, 48.65].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSteps(Math.round(preset / STEP_MM))}
                    className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-[#1d4ed8] transition hover:bg-blue-100 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25"
                  >
                    {preset.toFixed(2)} mm
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Step-by-Step Breakdown */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark lg:col-span-5">
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
              {isId ? 'Langkah Membaca Skala (読取手順)' : 'Cách đọc từng bước (読取手順)'}
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-blue-50/70 px-3.5 py-2.5 ring-1 ring-blue-100 dark:bg-blue-500/10 dark:ring-blue-500/25">
                <div>
                  <p className="font-semibold text-[#1d4ed8] dark:text-blue-400">
                    {isId ? '1. Skala Utama (本尺)' : '1. Thước chính (本尺)'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isId
                      ? 'Garis mm tepat di kiri angka 0 skala nonius'
                      : 'Vạch mm nguyên ngay bên trái vạch 0 du xích'}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-[#1d4ed8] dark:text-blue-300">
                  {mainIntegerMm.toFixed(2)} mm
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-amber-50/80 px-3.5 py-2.5 ring-1 ring-amber-200/80 dark:bg-amber-500/10 dark:ring-amber-500/25">
                <div>
                  <p className="font-semibold text-amber-800 dark:text-amber-300">
                    {isId ? '2. Skala Nonius (副尺)' : '2. Du xích (副尺)'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isId
                      ? `Garis ke-${vernierIndex} sejajar skala utama (${vernierIndex} × 0.05)`
                      : `Vạch thứ ${vernierIndex} trùng thước chính (${vernierIndex} × 0.05)`}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-amber-700 dark:text-amber-300">
                  + {vernierMm.toFixed(2)} mm
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3.5 py-3 text-white dark:bg-[#0b1220] dark:ring-1 dark:ring-[#1e2f4d]">
                <span className="font-semibold">
                  {isId ? 'Hasil Ukur (測定値)' : 'Kết quả đo (測定値)'}
                </span>
                <span className="font-mono text-lg font-bold text-amber-300">
                  = {valueMm.toFixed(2)} mm
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Mode Panel */
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1d4ed8] dark:text-blue-400">
                <HelpCircle className="h-4 w-4" />
                {isId ? 'Latihan Membaca Jangka Sorong 0.05 mm' : 'Bài tập đọc thước cặp 0.05 mm'}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {isId ? (
                  <>
                    Amati <strong>Kaca pembesar 4×</strong> di atas: baca angka mm bulat di kiri
                    garis 0 skala nonius, lalu cari garis yang paling sejajar antara skala utama dan
                    nonius (tiap garis = 0.05 mm).
                  </>
                ) : (
                  <>
                    Quan sát <strong>Kính lúp 4×</strong> ở trên: đọc số mm nguyên ngay bên trái
                    vạch 0 của du xích, sau đó tìm vạch trùng nhau nhất giữa thước chính và du xích
                    (mỗi vạch = 0.05 mm).
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <form onSubmit={handleCheckQuiz} className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={quizInput}
                    onChange={(e) => setQuizInput(e.target.value)}
                    disabled={quizChecked !== null}
                    placeholder={isId ? 'Contoh: 24.35' : 'VD: 24.35'}
                    className="w-40 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-11 font-mono text-sm font-semibold text-slate-900 focus:border-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220] dark:text-slate-100 dark:focus:ring-blue-500/20 dark:disabled:bg-[#17233a]"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    mm
                  </span>
                </div>

                {quizChecked === null && (
                  <button
                    key="caliper-submit-btn"
                    type="submit"
                    disabled={!quizInput.trim()}
                    className="rounded-lg bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {ui.checkAnswer}
                  </button>
                )}
              </form>

              {quizChecked !== null ? (
                <button
                  key="caliper-next-btn"
                  type="button"
                  onClick={handleNextQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <RefreshCw className="h-4 w-4" />
                  {isId ? 'Soal Berikutnya' : 'Câu tiếp theo'}
                </button>
              ) : (
                <button
                  key="caliper-skip-btn"
                  type="button"
                  onClick={handleNextQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300 dark:hover:bg-[#1e2f4d]"
                >
                  <RefreshCw className="h-4 w-4" />
                  {ui.newQuestion}
                </button>
              )}
            </div>
          </div>

          {quizChecked && (
            <div
              className={`mt-4 rounded-xl border p-4 ${
                quizChecked.isCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10'
              }`}
            >
              <div className="flex items-start gap-3">
                {quizChecked.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <div className="space-y-1 text-sm">
                  <p
                    className={`font-bold ${
                      quizChecked.isCorrect
                        ? 'text-emerald-900 dark:text-emerald-300'
                        : 'text-rose-900 dark:text-rose-300'
                    }`}
                  >
                    {quizChecked.isCorrect
                      ? isId
                        ? `Benar! Hasil pengukuran adalah ${valueMm.toFixed(2)} mm.`
                        : `Chính xác! Kết quả là ${valueMm.toFixed(2)} mm.`
                      : isId
                        ? `Kurang tepat. Jawaban yang benar adalah ${valueMm.toFixed(2)} mm${
                            quizChecked.userValue !== null
                              ? ` (jawaban Anda ${quizChecked.userValue.toFixed(2)} mm)`
                              : ''
                          }.`
                        : `Chưa chính xác. Đáp án đúng là ${valueMm.toFixed(2)} mm${
                            quizChecked.userValue !== null
                              ? ` (bạn nhập ${quizChecked.userValue.toFixed(2)} mm)`
                              : ''
                          }.`}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    {isId ? (
                      <>
                        Penjelasan: Skala utama terbaca <strong>{mainIntegerMm}.00 mm</strong> (di
                        kiri garis 0 nonius) + garis sejajar pada nonius ke-
                        <strong>{vernierIndex}</strong> (<strong>+{vernierMm.toFixed(2)} mm</strong>
                        ) ={' '}
                        <strong className="font-mono text-[#1d4ed8] dark:text-blue-400">
                          {valueMm.toFixed(2)} mm
                        </strong>
                        .
                      </>
                    ) : (
                      <>
                        Giải thích: Thước chính đọc được <strong>{mainIntegerMm}.00 mm</strong> (bên
                        trái vạch 0 du xích) + vạch trùng trên du xích ở vạch thứ{' '}
                        <strong>{vernierIndex}</strong> (<strong>+{vernierMm.toFixed(2)} mm</strong>
                        ) ={' '}
                        <strong className="font-mono text-[#1d4ed8] dark:text-blue-400">
                          {valueMm.toFixed(2)} mm
                        </strong>
                        .
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
