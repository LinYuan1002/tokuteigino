'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { KYT_SCENARIOS, KYT_SCENARIOS_ID_MAP } from '@/data';
import { useStudyProgress } from '@/lib/progress';
import { useLanguage } from '@/components/LanguageProvider';
import { getUiText } from '@/lib/i18n';

export function KytPractice() {
  const { progress, markKytComplete } = useStudyProgress();
  const { lang } = useLanguage();
  const ui = getUiText(lang).simulators;
  const isId = lang === 'id';
  const [selectedId, setSelectedId] = useState<string>(KYT_SCENARIOS[0]?.id ?? '');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const scenario = useMemo(
    () => KYT_SCENARIOS.find((s) => s.id === selectedId) ?? KYT_SCENARIOS[0],
    [selectedId]
  );

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setCheckedIds([]);
    setSubmitted(false);
  };

  const toggleHazard = (hazardId: string) => {
    if (submitted) return;
    setCheckedIds((prev) =>
      prev.includes(hazardId) ? prev.filter((id) => id !== hazardId) : [...prev, hazardId]
    );
  };

  const handleSubmit = () => {
    if (!scenario) return;
    setSubmitted(true);
    markKytComplete(scenario.id);
  };

  const handleReset = () => {
    setCheckedIds([]);
    setSubmitted(false);
  };

  const evaluation = useMemo(() => {
    if (!scenario) {
      return {
        correctDecisions: 0,
        realFound: 0,
        realTotal: 0,
        falsePositives: 0,
        total: 0,
        accuracy: 0,
      };
    }
    let correctDecisions = 0;
    let realFound = 0;
    let realTotal = 0;
    let falsePositives = 0;

    for (const h of scenario.hazards) {
      const picked = checkedIds.includes(h.id);
      if (h.isRealHazard) {
        realTotal++;
        if (picked) {
          realFound++;
          correctDecisions++;
        }
      } else {
        if (!picked) {
          correctDecisions++;
        } else {
          falsePositives++;
        }
      }
    }

    const total = scenario.hazards.length;
    const accuracy = total > 0 ? Math.round((correctDecisions / total) * 100) : 0;
    return { correctDecisions, realFound, realTotal, falsePositives, total, accuracy };
  }, [scenario, checkedIds]);

  if (!scenario) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-400">
        {isId ? 'Belum ada skenario KYT yang tersedia.' : 'Chưa có tình huống KYT nào trong dữ liệu.'}
      </div>
    );
  }

  const activeIdTrans = isId ? KYT_SCENARIOS_ID_MAP[scenario.id] : undefined;
  const scenarioTitle = activeIdTrans?.titleId ?? scenario.titleVi;
  const scenarioMachine = activeIdTrans?.machineOrAreaId ?? scenario.machineOrArea;
  const scenarioDescription = activeIdTrans?.descriptionId ?? scenario.descriptionVi;
  const scenarioCountermeasures = activeIdTrans?.countermeasuresId ?? scenario.countermeasuresVi;

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-500/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white shadow-sm">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {isId
                ? 'Latihan KYT — Identifikasi Bahaya di Pabrik'
                : 'Thực hành KYT — Nhận diện nguy hiểm tại xưởng'}{' '}
              <span className="font-jp text-sm font-medium text-amber-800 dark:text-amber-300">
                (危険予知訓練)
              </span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isId ? (
                <>
                  Baca situasi kerja dengan cermat, centang <strong>semua</strong> potensi bahaya
                  nyata dan abaikan tindakan yang sudah sesuai standar aman.
                </>
              ) : (
                <>
                  Đọc kỹ tình huống sản xuất, tick chọn <strong>tất cả</strong> các nguy cơ mất an
                  toàn thực sự và bỏ qua các thao tác đúng chuẩn.
                </>
              )}
            </p>
          </div>
        </div>
        <div className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-amber-200 dark:bg-[#111b2e] dark:text-slate-200 dark:ring-amber-500/30">
          {isId ? 'Selesai:' : 'Đã hoàn thành:'}{' '}
          <span className="text-[#1d4ed8] dark:text-blue-400">
            {progress.completedKyt.length}/{KYT_SCENARIOS.length}
          </span>{' '}
          {isId ? 'skenario' : 'tình huống'}
        </div>
      </div>

      {/* Scenario Selector Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {KYT_SCENARIOS.map((item, idx) => {
          const isSelected = item.id === scenario.id;
          const isCompleted = progress.completedKyt.includes(item.id);
          const itemIdTrans = isId ? KYT_SCENARIOS_ID_MAP[item.id] : undefined;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectScenario(item.id)}
              className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? 'border-[#1d4ed8] bg-blue-50/50 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:hover:border-blue-500/40 dark:hover:bg-[#17233a]'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-[#17233a] dark:text-slate-300">
                  <Factory className="h-3 w-3" />
                  {isId ? `Skenario ${idx + 1}` : `Tình huống ${idx + 1}`}
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                    <CheckCircle2 className="h-3 w-3" /> {isId ? 'Selesai' : 'Đã xong'}
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {itemIdTrans?.titleId ?? item.titleVi}
              </p>
              <p className="font-jp text-xs text-slate-500 dark:text-slate-400">{item.titleJa}</p>
              <p className="text-[11px] font-medium text-[#1d4ed8] dark:text-blue-400">
                {itemIdTrans?.machineOrAreaId ?? item.machineOrArea}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Scenario Workspace */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-glass-light dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:shadow-glass-dark">
        <div className="border-b border-slate-200 bg-slate-50/90 px-5 py-4 dark:border-[#1e2f4d] dark:bg-[#0b1220]/70">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-[#1d4ed8] dark:bg-blue-500/20 dark:text-blue-300">
              <Factory className="h-3.5 w-3.5" />
              {scenarioMachine}
            </span>
            <span className="font-jp text-xs font-medium text-slate-500 dark:text-slate-400">
              {scenario.titleJa}
            </span>
          </div>
          <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
            {scenarioTitle}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {scenarioDescription}
          </p>
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isId
                ? 'Pilih semua potensi bahaya keselamatan yang dapat terjadi (bisa pilih lebih dari satu):'
                : 'Chọn các nguy cơ mất an toàn có thể xảy ra (có thể chọn nhiều):'}
            </h4>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isId ? 'Dipilih:' : 'Đã chọn:'} <strong>{checkedIds.length}</strong> /{' '}
              {scenario.hazards.length}
            </span>
          </div>

          <div className="space-y-3">
            {scenario.hazards.map((hazard) => {
              const checked = checkedIds.includes(hazard.id);
              const hazardIdTrans = activeIdTrans?.hazards?.[hazard.id];
              const hazardLabel = hazardIdTrans?.labelId ?? hazard.labelVi;
              const hazardExplanation = hazardIdTrans?.explanationId ?? hazard.explanationVi;

              let cardClass =
                'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/30 dark:border-[#1e2f4d] dark:bg-[#0b1220]/50 dark:hover:border-blue-500/50 dark:hover:bg-[#17233a]';
              let badge: React.ReactNode = null;

              if (!submitted && checked) {
                cardClass =
                  'border-[#1d4ed8] bg-blue-50/60 ring-1 ring-blue-200 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/30';
              } else if (submitted) {
                if (hazard.isRealHazard && checked) {
                  cardClass =
                    'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10';
                  badge = (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />{' '}
                      {isId ? 'Teridentifikasi benar' : 'Nhận diện đúng'}
                    </span>
                  );
                } else if (hazard.isRealHazard && !checked) {
                  cardClass =
                    'border-amber-300 bg-amber-50/80 dark:border-amber-500/40 dark:bg-amber-500/10';
                  badge = (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" />{' '}
                      {isId ? 'Bahaya terlewat' : 'Bỏ sót nguy hiểm'}
                    </span>
                  );
                } else if (!hazard.isRealHazard && checked) {
                  cardClass =
                    'border-rose-300 bg-rose-50/70 dark:border-rose-500/40 dark:bg-rose-500/10';
                  badge = (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
                      <XCircle className="h-3.5 w-3.5" />{' '}
                      {isId ? 'Salah pilih (Aman)' : 'Chọn nhầm (An toàn)'}
                    </span>
                  );
                } else {
                  cardClass =
                    'border-slate-200 bg-slate-50/70 dark:border-[#1e2f4d] dark:bg-[#0b1220]/40';
                  badge = (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
                      {isId ? 'Disingkirkan dengan benar' : 'Đã loại trừ đúng'}
                    </span>
                  );
                }
              }

              return (
                <label
                  key={hazard.id}
                  className={`block cursor-pointer rounded-xl border p-4 transition-all ${cardClass} ${
                    submitted ? 'cursor-default' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={submitted}
                      onChange={() => toggleHazard(hazard.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1d4ed8] focus:ring-[#1d4ed8] dark:border-[#1e2f4d] dark:bg-[#0b1220]"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {hazardLabel}
                        </span>
                        {badge}
                      </div>
                      <p className="font-jp text-xs text-slate-500 dark:text-slate-400">
                        {hazard.labelJa}
                      </p>
                      {submitted && (
                        <p className="mt-2 rounded-lg bg-white/85 px-3 py-2 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200/70 dark:bg-[#0b1220]/80 dark:text-slate-300 dark:ring-[#1e2f4d]">
                          <strong>{isId ? 'Penjelasan:' : 'Giải thích:'}</strong>{' '}
                          {hazardExplanation}
                        </p>
                      )}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={checkedIds.length === 0}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ClipboardCheck className="h-4 w-4" />
                {ui.submitKyt}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:bg-[#1e2f4d]"
              >
                <RotateCcw className="h-4 w-4" />
                {isId ? 'Ulangi skenario ini' : 'Làm lại tình huống này'}
              </button>
            )}
          </div>

          {/* Result Summary + Countermeasures */}
          {submitted && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-[#1e2f4d]">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-blue-50 p-4 ring-1 ring-blue-100 dark:bg-blue-500/10 dark:ring-blue-500/25">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {isId ? 'Akurasi keseluruhan' : 'Độ chính xác tổng thể'}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#1d4ed8] dark:text-blue-400">
                    {evaluation.accuracy}%
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {evaluation.correctDecisions}/{evaluation.total}{' '}
                    {isId ? 'penilaian tepat' : 'nhận định đúng'}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-100 dark:bg-emerald-500/10 dark:ring-emerald-500/25">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {isId ? 'Bahaya nyata ditemukan' : 'Nguy cơ thực sự phát hiện'}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    {evaluation.realFound}/{evaluation.realTotal}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {evaluation.realFound === evaluation.realTotal
                      ? isId
                        ? 'Tidak ada bahaya yang terlewat!'
                        : 'Không bỏ sót nguy hiểm nào!'
                      : isId
                        ? `Masih terlewat ${evaluation.realTotal - evaluation.realFound} bahaya`
                        : `Còn bỏ sót ${evaluation.realTotal - evaluation.realFound} nguy hiểm`}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-[#0b1220]/70 dark:ring-[#1e2f4d]">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {isId ? 'Salah pilih tindakan aman' : 'Chọn nhầm thao tác an toàn'}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-800 dark:text-slate-100">
                    {evaluation.falsePositives}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {evaluation.falsePositives === 0
                      ? isId
                        ? 'Pemilahan sangat tepat!'
                        : 'Phân biệt rất chuẩn!'
                      : isId
                        ? 'Lihat penjelasan di atas untuk memahami lebih jelas'
                        : 'Xem giải thích bên trên để nắm rõ'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                <div className="mb-3 flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <h4 className="text-sm font-bold">
                    {ui.countermeasures}{' '}
                    <span className="font-jp font-medium">(安全対策・指差呼称)</span>
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {scenarioCountermeasures.map((measure, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span>{measure}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
