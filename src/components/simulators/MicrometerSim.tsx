'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Flame,
  Gauge,
  GraduationCap,
  HelpCircle,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { getUiText } from '@/lib/i18n';

type SimMode = 'learn' | 'quiz';

const MAX_STEPS = 2500; // 25.00 mm in 0.01 mm steps
const STEP_MM = 0.01;

function randomQuizSteps(): number {
  // Range: 0.50 mm to 24.50 mm (steps 50..2450)
  return 50 + Math.floor(Math.random() * 2401);
}

function parseReadingInput(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.');
  if (!normalized) return null;
  const val = Number(normalized);
  if (!Number.isFinite(val)) return null;
  return val;
}

export function MicrometerSim() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).simulators;
  const isId = lang === 'id';
  const [mode, setMode] = useState<SimMode>('learn');
  const [steps, setSteps] = useState<number>(873); // 8.73 mm (includes 0.5mm tick!)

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
  const halfSteps = Math.floor(activeSteps / 50); // number of 0.50 mm increments
  const sleeveMm = halfSteps * 0.5;
  const integerMm = Math.floor(sleeveMm);
  const hasHalfMm = halfSteps % 2 === 1;
  const thimbleDiv = activeSteps % 50; // 0..49
  const thimbleMm = thimbleDiv * STEP_MM;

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

  // Sleeve & Thimble SVG metrics
  // Left side shows the U-frame & measuring gap; right side shows zoomed sleeve & rotating thimble
  const datumY = 148;
  const sleeveStartX = 330;
  const pxPerMm = 11.2; // 25mm = 280px
  const thimbleEdgeX = sleeveStartX + valueMm * pxPerMm;

  // Gap visualization between anvil and spindle
  const anvilRightX = 118;
  const gapPxPerMm = 3.2; // 25mm = 80px
  const spindleLeftX = anvilRightX + valueMm * gapPxPerMm;

  const upperTicks = useMemo(() => Array.from({ length: 26 }, (_, i) => i), []);
  const lowerTicks = useMemo(() => Array.from({ length: 25 }, (_, i) => i + 0.5), []);

  // Thimble rotating ticks around thimbleDiv (offsets -11..+11)
  // On a real metric micrometer, numbers increase going DOWNWARD on the front face
  // (as you unscrew counter-clockwise, front face moves UP, bringing larger numbers up to datum line)
  const thimbleOffsets = useMemo(
    () => Array.from({ length: 23 }, (_, i) => i - 11),
    []
  );

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-glass-light backdrop-blur-sm dark:border-[#1e2f4d] dark:bg-[#111b2e]/90 dark:shadow-glass-dark sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-400">
            <Gauge className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {isId ? 'Mikrometer Luar 0.01 mm' : 'Panme đo ngoài 0.01 mm'}{' '}
              <span className="font-jp text-sm font-medium text-slate-500 dark:text-slate-400">
                (外側マイクロメータ・最小読取値 0.01mm)
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isId
                ? '1 putaran bidal = 0.50 mm (50 skala) · Rentang ukur 0.00 – 25.00 mm'
                : '1 vòng thước phụ = 0.50 mm (50 vạch chia) · Dải đo 0.00 – 25.00 mm'}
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

      {/* Interactive Micrometer SVG */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5 dark:border-[#1e2f4d] dark:bg-[#0b1220]/70">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isId
              ? 'Skala Utama (Sleeve 0.5mm) & Skala Putar (Thimble 0.01mm)'
              : 'Thước chính (Sleeve 0.5mm) & Thước phụ xoay (Thimble 0.01mm)'}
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
          <svg
            viewBox="0 0 920 300"
            className="h-auto w-full select-none"
            role="img"
            aria-label={isId ? 'Simulasi mikrometer luar 0.01mm' : 'Mô phỏng Panme đo ngoài 0.01mm'}
          >
            <defs>
              <linearGradient id="microFrame" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="sleeveCylinder" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="22%" stopColor="#f8fafc" />
                <stop offset="55%" stopColor="#f1f5f9" />
                <stop offset="85%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id="thimbleCylinder" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="20%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="80%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient id="knurlGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="75%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
            </defs>

            {/* C-Frame (left side) */}
            <path
              d="
                M 90 120
                C 30 120, 26 268, 165 268
                C 255 268, 286 218, 294 176
                L 252 176
                C 242 208, 214 232, 165 232
                C 82 232, 74 174, 96 174
                L 106 174
                L 106 120
                Z
              "
              fill="url(#microFrame)"
              stroke="#0f172a"
              strokeWidth={1.5}
            />
            <text
              x={165}
              y={254}
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[10px] font-semibold"
            >
              0–25mm · 0.01mm
            </text>

            {/* Anvil (Đe cố định) */}
            <rect
              x={98}
              y={132}
              width={20}
              height={32}
              rx={2}
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth={1.3}
            />

            {/* Measured workpiece between anvil and spindle */}
            {valueMm > 0.2 && (
              <rect
                x={anvilRightX}
                y={128}
                width={valueMm * gapPxPerMm}
                height={40}
                rx={2}
                fill="#2563eb"
                fillOpacity={0.22}
                stroke="#1d4ed8"
                strokeWidth={1.3}
                strokeDasharray="3 2"
              />
            )}

            {/* Spindle (Trục đo di động) */}
            <rect
              x={spindleLeftX}
              y={135}
              width={300 - spindleLeftX}
              height={26}
              fill="url(#sleeveCylinder)"
              stroke="#475569"
              strokeWidth={1.2}
            />

            {/* Lock collar */}
            <rect
              x={260}
              y={114}
              width={52}
              height={68}
              rx={4}
              fill="#e2e8f0"
              stroke="#475569"
              strokeWidth={1.4}
            />
            <text
              x={286}
              y={104}
              textAnchor="middle"
              className="fill-slate-500 text-[10px] font-medium"
            >
              {isId ? 'Kunci poros' : 'Khóa trục'}
            </text>

            {/* Sleeve body (Thước chính) */}
            <rect
              x={312}
              y={96}
              width={315}
              height={104}
              rx={3}
              fill="url(#sleeveCylinder)"
              stroke="#475569"
              strokeWidth={1.5}
            />

            {/* Horizontal Datum Line (基線) */}
            <line
              x1={322}
              y1={datumY}
              x2={626}
              y2={datumY}
              stroke="#0f172a"
              strokeWidth={1.8}
            />

            {/* Upper 1.0mm ticks on sleeve (only visible left of thimbleEdgeX) */}
            {upperTicks.map((mm) => {
              const x = sleeveStartX + mm * pxPerMm;
              if (x > thimbleEdgeX + 0.5) return null;
              const isFive = mm % 5 === 0;
              const isLastInt = showAnswerOverlay && mm === integerMm;
              return (
                <g key={`u-${mm}`}>
                  <line
                    x1={x}
                    y1={datumY}
                    x2={x}
                    y2={datumY - (isFive ? 26 : 16)}
                    stroke={isLastInt ? '#1d4ed8' : '#0f172a'}
                    strokeWidth={isLastInt ? 2.4 : isFive ? 1.6 : 1.1}
                  />
                  {isFive && (
                    <text
                      x={x}
                      y={datumY - 31}
                      textAnchor="middle"
                      className={`font-mono text-[12px] font-bold ${
                        isLastInt ? 'fill-[#1d4ed8]' : 'fill-slate-800'
                      }`}
                    >
                      {mm}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Lower 0.5mm ticks on sleeve */}
            {lowerTicks.map((halfMm) => {
              const x = sleeveStartX + halfMm * pxPerMm;
              if (x > thimbleEdgeX + 0.5) return null;
              const isActiveHalf =
                showAnswerOverlay && hasHalfMm && Math.abs(halfMm - sleeveMm) < 0.01;
              return (
                <line
                  key={`l-${halfMm}`}
                  x1={x}
                  y1={datumY}
                  x2={x}
                  y2={datumY + 18}
                  stroke={isActiveHalf ? '#d97706' : '#0f172a'}
                  strokeWidth={isActiveHalf ? 2.5 : 1.1}
                />
              );
            })}

            {/* Rotating Thimble (Thước phụ) */}
            <g>
              {/* Beveled cone edge */}
              <polygon
                points={`
                  ${thimbleEdgeX},${datumY - 52}
                  ${thimbleEdgeX + 36},${datumY - 68}
                  ${thimbleEdgeX + 36},${datumY + 68}
                  ${thimbleEdgeX},${datumY + 52}
                `}
                fill="url(#thimbleCylinder)"
                stroke="#334155"
                strokeWidth={1.5}
              />

              {/* Cylindrical barrel of thimble */}
              <rect
                x={thimbleEdgeX + 36}
                y={datumY - 68}
                width={150}
                height={136}
                fill="url(#thimbleCylinder)"
                stroke="#334155"
                strokeWidth={1.5}
              />

              {/* Knurled grip */}
              <rect
                x={thimbleEdgeX + 112}
                y={datumY - 68}
                width={74}
                height={136}
                fill="url(#knurlGrad)"
                stroke="#334155"
                strokeWidth={1.3}
              />
              {Array.from({ length: 14 }, (_, i) => (
                <line
                  key={i}
                  x1={thimbleEdgeX + 112}
                  y1={datumY - 62 + i * 9.5}
                  x2={thimbleEdgeX + 186}
                  y2={datumY - 62 + i * 9.5}
                  stroke="#475569"
                  strokeOpacity={0.35}
                  strokeWidth={1}
                />
              ))}

              {/* Ratchet stop (Cóc hãm lực đo) */}
              <rect
                x={thimbleEdgeX + 186}
                y={datumY - 34}
                width={42}
                height={68}
                rx={4}
                fill="url(#knurlGrad)"
                stroke="#334155"
                strokeWidth={1.4}
              />

              {/* Thimble graduation ticks (0..49) */}
              {thimbleOffsets.map((offset) => {
                const div = (((thimbleDiv + offset) % 50) + 50) % 50;
                const angle = (offset / 50) * Math.PI * 2;
                const y = datumY + Math.sin(angle) * 66;
                const cosFactor = Math.cos(angle);
                if (cosFactor < 0.15) return null;

                const isFive = div % 5 === 0;
                const isExact = offset === 0;
                const tickLen = isFive ? 30 : 18;
                return (
                  <g key={`t-${offset}`} opacity={Math.min(1, cosFactor + 0.15)}>
                    <line
                      x1={thimbleEdgeX + 2}
                      y1={y}
                      x2={thimbleEdgeX + 2 + tickLen}
                      y2={y}
                      stroke={isExact && showAnswerOverlay ? '#d97706' : '#0f172a'}
                      strokeWidth={isExact && showAnswerOverlay ? 2.6 : isFive ? 1.6 : 1.05}
                    />
                    {isFive && (
                      <text
                        x={thimbleEdgeX + 42}
                        y={y + 4}
                        className={`font-mono text-[12px] font-bold ${
                          isExact && showAnswerOverlay ? 'fill-amber-600' : 'fill-slate-800'
                        }`}
                      >
                        {div}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Small red/amber pointer triangle at datum line */}
              {showAnswerOverlay && (
                <polygon
                  points={`${thimbleEdgeX - 8},${datumY - 4} ${thimbleEdgeX - 1},${datumY} ${thimbleEdgeX - 8},${datumY + 4}`}
                  fill="#d97706"
                />
              )}
            </g>

            {/* Annotations */}
            <text
              x={365}
              y={74}
              className="fill-slate-500 text-[11px] font-semibold"
            >
              {isId ? 'Garis atas: 1.0 mm' : 'Vạch trên: 1.0 mm'}
            </text>
            <text
              x={365}
              y={222}
              className="fill-slate-500 text-[11px] font-semibold"
            >
              {isId ? 'Garis bawah: 0.5 mm' : 'Vạch dưới: 0.5 mm'}
            </text>
            <text
              x={thimbleEdgeX + 85}
              y={58}
              textAnchor="middle"
              className="fill-slate-500 text-[11px] font-semibold"
            >
              {isId ? 'Skala putar (0.01 mm)' : 'Thước phụ (0.01 mm)'}
            </text>
          </svg>
        </div>
      </div>

      {/* Controls & Breakdown / Quiz Panel */}
      {mode === 'learn' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark lg:col-span-7">
            <div className="flex items-center justify-between">
              <label htmlFor="micro-slider" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isId ? 'Putar skala thimble (0.00 – 25.00 mm)' : 'Xoay thước phụ (0.00 – 25.00 mm)'}
              </label>
              <span className="font-mono text-lg font-bold text-[#1d4ed8] dark:text-blue-400">
                {valueMm.toFixed(2)} mm
              </span>
            </div>

            <input
              id="micro-slider"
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
                onClick={() => adjustSteps(-50)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Minus className="h-3.5 w-3.5" /> 0.50 mm
              </button>
              <button
                type="button"
                onClick={() => adjustSteps(-1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Minus className="h-3.5 w-3.5" /> 0.01 mm
              </button>
              <button
                type="button"
                onClick={() => adjustSteps(1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Plus className="h-3.5 w-3.5" /> 0.01 mm
              </button>
              <button
                type="button"
                onClick={() => adjustSteps(50)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <Plus className="h-3.5 w-3.5" /> 0.50 mm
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
                {isId ? 'Contoh jebakan yang sering muncul di ujian:' : 'Ví dụ hay bẫy trong đề thi:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {[5.24, 5.74, 12.08, 12.58, 19.95].map((preset) => (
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

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark lg:col-span-5">
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
              {isId ? 'Langkah Membaca Skala (読取手順)' : 'Cách đọc từng bước (読取手順)'}
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-blue-50/70 px-3.5 py-2.5 ring-1 ring-blue-100 dark:bg-blue-500/10 dark:ring-blue-500/25">
                <div>
                  <p className="font-semibold text-[#1d4ed8] dark:text-blue-400">
                    {isId ? '1. Skala Utama (スリーブ)' : '1. Thước chính (スリーブ)'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isId ? (
                      <>
                        Garis atas <strong>{integerMm}.00 mm</strong>
                        {hasHalfMm ? ' + terlihat garis bawah 0.50 mm' : ' (garis bawah 0.50 mm belum terlihat)'}
                      </>
                    ) : (
                      <>
                        Vạch trên <strong>{integerMm}.00 mm</strong>
                        {hasHalfMm ? ' + thấy vạch dưới 0.50 mm' : ' (chưa lộ vạch dưới 0.50 mm)'}
                      </>
                    )}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-[#1d4ed8] dark:text-blue-300">
                  {sleeveMm.toFixed(2)} mm
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-amber-50/80 px-3.5 py-2.5 ring-1 ring-amber-200/80 dark:bg-amber-500/10 dark:ring-amber-500/25">
                <div>
                  <p className="font-semibold text-amber-800 dark:text-amber-300">
                    {isId ? '2. Skala Putar (シンブル)' : '2. Thước phụ (シンブル)'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isId
                      ? `Garis ${thimbleDiv} sejajar garis acuan (${thimbleDiv} × 0.01)`
                      : `Vạch ${thimbleDiv} trùng đường chuẩn (${thimbleDiv} × 0.01)`}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-amber-700 dark:text-amber-300">
                  + {thimbleMm.toFixed(2)} mm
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

              {hasHalfMm && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>
                    {isId ? (
                      <>
                        Perhatian jebakan ujian: Garis bawah <strong>0.5 mm</strong> setelah angka{' '}
                        {integerMm} sudah terlihat, jangan lupa tambahkan <strong>0.50 mm</strong>!
                      </>
                    ) : (
                      <>
                        Lưu ý bẫy thi: Vạch dưới <strong>0.5 mm</strong> sau vạch {integerMm} đã lộ
                        ra, đừng quên cộng thêm <strong>0.50 mm</strong>!
                      </>
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1d4ed8] dark:text-blue-400">
                <HelpCircle className="h-4 w-4" />
                {isId ? 'Latihan Membaca Mikrometer 0.01 mm' : 'Bài tập đọc Panme 0.01 mm'}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {isId
                  ? 'Baca garis atas (1.0 mm) dan periksa apakah garis bawah (0.5 mm) sudah terlihat, lalu tambahkan angka skala putar yang sejajar garis acuan (0.01 mm/garis).'
                  : 'Đọc vạch trên (1.0 mm) và kiểm tra xem vạch dưới (0.5 mm) đã lộ ra chưa, sau đó cộng với vạch trùng đường chuẩn ngang trên thước phụ (0.01 mm/vạch).'}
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
                    placeholder={isId ? 'Contoh: 12.73' : 'VD: 12.73'}
                    className="w-40 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-11 font-mono text-sm font-semibold text-slate-900 focus:border-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220] dark:text-slate-100 dark:focus:ring-blue-500/20 dark:disabled:bg-[#17233a]"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    mm
                  </span>
                </div>

                {quizChecked === null && (
                  <button
                    key="micro-submit-btn"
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
                  key="micro-next-btn"
                  type="button"
                  onClick={handleNextQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <RefreshCw className="h-4 w-4" />
                  {isId ? 'Soal Berikutnya' : 'Câu tiếp theo'}
                </button>
              ) : (
                <button
                  key="micro-skip-btn"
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
                        Penjelasan: Skala utama terbaca <strong>{sleeveMm.toFixed(2)} mm</strong> (
                        {integerMm} mm
                        {hasHalfMm ? ' + 0.50 mm garis bawah' : ', garis 0.50 mm belum terlihat'}) +
                        skala putar <strong>{thimbleDiv}</strong> garis (
                        <strong>+{thimbleMm.toFixed(2)} mm</strong>) ={' '}
                        <strong className="font-mono text-[#1d4ed8] dark:text-blue-400">
                          {valueMm.toFixed(2)} mm
                        </strong>
                        .
                      </>
                    ) : (
                      <>
                        Giải thích: Thước chính đọc được <strong>{sleeveMm.toFixed(2)} mm</strong> (
                        {integerMm} mm
                        {hasHalfMm ? ' + 0.50 mm vạch dưới' : ', chưa lộ vạch 0.50 mm'}) + thước phụ{' '}
                        <strong>{thimbleDiv}</strong> vạch (
                        <strong>+{thimbleMm.toFixed(2)} mm</strong>) ={' '}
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
