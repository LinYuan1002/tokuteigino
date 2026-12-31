'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Box, Gauge, Ruler, ShieldAlert } from 'lucide-react';
import { FadeIn, GlassCard } from '@/components/MotionPrimitives';
import { useLanguage } from '@/components/LanguageProvider';
import { getUiText } from '@/lib/i18n';
import { VernierCaliperSim } from '@/components/simulators/VernierCaliperSim';
import { MicrometerSim } from '@/components/simulators/MicrometerSim';
import { KytPractice } from '@/components/simulators/KytPractice';

const MechanicalViewer3D = dynamic(
  () => import('@/components/three/MechanicalViewer3D'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[460px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-100/80 text-sm font-medium text-slate-500 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-400">
        Loading 3D WebGL...
      </div>
    ),
  }
);

type SimulatorTab = 'caliper' | 'micrometer' | 'kyt' | '3d';

export default function SimulatorsPage() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).simulators;
  const isId = lang === 'id';
  const [activeTab, setActiveTab] = useState<SimulatorTab>('caliper');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (tab === 'caliper' || tab === 'micrometer' || tab === 'kyt' || tab === '3d') {
      setActiveTab(tab);
    }
  }, []);

  const handleSelectTab = (tab: SimulatorTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', tab);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const tabs: {
    id: SimulatorTab;
    label: string;
    labelJa: string;
    sub: string;
    icon: typeof Ruler;
  }[] = [
    {
      id: 'caliper',
      label: ui.tabCaliper,
      labelJa: 'ノギス',
      sub: isId ? 'Ukur & latihan baca skala nonius' : 'Đo kích thước & Luyện đọc du xích',
      icon: Ruler,
    },
    {
      id: 'micrometer',
      label: ui.tabMicrometer,
      labelJa: 'マイクロメータ',
      sub: isId ? 'Skala 0.5mm & bidal putar 0.01mm' : 'Đọc vạch 0.5mm & Thước phụ xoay',
      icon: Gauge,
    },
    {
      id: 'kyt',
      label: ui.tabKyt,
      labelJa: '危険予知訓練',
      sub: isId ? 'Identifikasi bahaya & pencegahan' : 'Nhận diện nguy hiểm & Đối ứng',
      icon: ShieldAlert,
    },
    {
      id: '3d',
      label: ui.tab3d,
      labelJa: '3D機械モデル',
      sub: isId ? 'Roda gigi · Poros bertingkat · Blok CNC' : 'Bánh răng · Trục bậc · Khối CNC',
      icon: Box,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <FadeIn>
        <GlassCard className="mb-6 p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-jp text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400">
                測定器シミュレーター・危険予知訓練 (KYT)・3D CAD
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                {ui.title}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                {ui.subtitle}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-600 ring-1 ring-slate-200 dark:bg-[#0b1220]/80 dark:text-slate-300 dark:ring-[#1e2f4d]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span>
                {isId
                  ? 'Interaktif langsung · Penilaian otomatis'
                  : 'Tương tác trực tiếp · Chấm điểm tự động'}
              </span>
            </div>
          </div>

          {/* 4 Clean Tabs */}
          <div
            className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label={isId ? 'Pilih alat simulasi' : 'Chọn công cụ mô phỏng'}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    isActive
                      ? 'border-[#1d4ed8] bg-blue-50/70 shadow-sm ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/15 dark:ring-blue-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#0b1220]/60 dark:hover:border-blue-500/40 dark:hover:bg-[#17233a]'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? 'bg-[#1d4ed8] text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-[#17233a] dark:text-slate-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-sm font-bold ${
                          isActive
                            ? 'text-[#1d4ed8] dark:text-blue-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {tab.label}
                      </span>
                      <span className="font-jp text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {tab.labelJa}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{tab.sub}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </GlassCard>
      </FadeIn>

      {/* Active Simulator Panel */}
      <FadeIn key={activeTab} delay={0.04} y={10}>
        {activeTab === 'caliper' && <VernierCaliperSim />}
        {activeTab === 'micrometer' && <MicrometerSim />}
        {activeTab === 'kyt' && <KytPractice />}
        {activeTab === '3d' && <MechanicalViewer3D initialPart="gear" compact={false} />}
      </FadeIn>
    </div>
  );
}
