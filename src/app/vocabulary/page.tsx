'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Anchor,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cog,
  Copy,
  Fish,
  Hammer,
  HardHat,
  HeartPulse,
  Info,
  Languages,
  Layers,
  Lightbulb,
  List,
  Package,
  Plane,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Sprout,
  TrainFront,
  Trees,
  Truck,
  UtensilsCrossed,
  Wrench,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  OTHER_INDUSTRIES,
  OTHER_INDUSTRY_VOCAB,
  VOCABULARY,
  VOCAB_ID_MAP,
} from '@/data';
import { useLanguage } from '@/components/LanguageProvider';
import {
  FadeIn,
  GlassCard,
  PRECISION_SPRING,
} from '@/components/MotionPrimitives';
import { CATEGORY_LABELS_ID, getUiText } from '@/lib/i18n';
import { useStudyProgress } from '@/lib/progress';
import type { LessonCategory, OtherIndustryId } from '@/types/tokutei';

type IndustryKey = 'mechanical' | OtherIndustryId;
type ViewMode = 'flashcard' | 'list';
type MasteryFilter = 'all' | 'unmastered' | 'mastered';

interface NormalizedVocabItem {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaningDisplay: string;
  meaningVi: string;
  meaningId: string;
  exampleJa: string;
  exampleDisplay: string;
  exampleVi: string;
  exampleId: string;
  examTipDisplay?: string;
  groupKey: string;
  groupLabel: string;
  badgeClass: string;
}

const VALID_INDUSTRIES = new Set<IndustryKey>([
  'mechanical',
  'food',
  'restaurant',
  'nursing',
  'construction',
  'agriculture',
  'building_cleaning',
  'shipbuilding',
  'auto_maintenance',
  'aviation',
  'accommodation',
  'fishery',
  'road_transport',
  'railway',
  'forestry',
  'wood_industry',
]);

const PRIMARY_OTHER_IDS = new Set<OtherIndustryId>([
  'food',
  'restaurant',
  'nursing',
  'construction',
  'agriculture',
]);

const CATEGORY_BADGE: Record<LessonCategory, string> = {
  safety:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  drawing:
    'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
  measuring:
    'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  machining:
    'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  materials:
    'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  qc: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
};

const INDUSTRY_STYLE: Record<
  OtherIndustryId,
  {
    icon: typeof Package;
    shortLabelVi: string;
    shortLabelId: string;
    activeTab: string;
    banner: string;
    badge: string;
    bar: string;
    accentText: string;
  }
> = {
  food: {
    icon: Package,
    shortLabelVi: 'Thực phẩm',
    shortLabelId: 'Makanan',
    activeTab:
      'border-orange-600 bg-orange-600 text-white shadow-sm dark:border-orange-500 dark:bg-orange-600',
    banner:
      'border-orange-200 bg-orange-50/85 text-orange-950 dark:border-orange-500/35 dark:bg-orange-950/30 dark:text-orange-100',
    badge:
      'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30',
    bar: 'bg-orange-600 dark:bg-orange-500',
    accentText: 'text-orange-700 dark:text-orange-400',
  },
  restaurant: {
    icon: UtensilsCrossed,
    shortLabelVi: 'Nhà hàng',
    shortLabelId: 'Restoran',
    activeTab:
      'border-rose-600 bg-rose-600 text-white shadow-sm dark:border-rose-500 dark:bg-rose-600',
    banner:
      'border-rose-200 bg-rose-50/85 text-rose-950 dark:border-rose-500/35 dark:bg-rose-950/30 dark:text-rose-100',
    badge:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
    bar: 'bg-rose-600 dark:bg-rose-500',
    accentText: 'text-rose-700 dark:text-rose-400',
  },
  nursing: {
    icon: HeartPulse,
    shortLabelVi: 'Điều dưỡng',
    shortLabelId: 'Kaigo',
    activeTab:
      'border-teal-600 bg-teal-600 text-white shadow-sm dark:border-teal-500 dark:bg-teal-600',
    banner:
      'border-teal-200 bg-teal-50/85 text-teal-950 dark:border-teal-500/35 dark:bg-teal-950/30 dark:text-teal-100',
    badge:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
    bar: 'bg-teal-600 dark:bg-teal-500',
    accentText: 'text-teal-700 dark:text-teal-400',
  },
  construction: {
    icon: HardHat,
    shortLabelVi: 'Xây dựng',
    shortLabelId: 'Konstruksi',
    activeTab:
      'border-amber-600 bg-amber-600 text-white shadow-sm dark:border-amber-500 dark:bg-amber-600',
    banner:
      'border-amber-200 bg-amber-50/85 text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/30 dark:text-amber-100',
    badge:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    bar: 'bg-amber-600 dark:bg-amber-500',
    accentText: 'text-amber-700 dark:text-amber-400',
  },
  agriculture: {
    icon: Sprout,
    shortLabelVi: 'Nông nghiệp',
    shortLabelId: 'Pertanian',
    activeTab:
      'border-emerald-600 bg-emerald-600 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-600',
    banner:
      'border-emerald-200 bg-emerald-50/85 text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-950/30 dark:text-emerald-100',
    badge:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    bar: 'bg-emerald-600 dark:bg-emerald-500',
    accentText: 'text-emerald-700 dark:text-emerald-400',
  },
  building_cleaning: {
    icon: Sparkles,
    shortLabelVi: 'Vệ sinh tòa nhà',
    shortLabelId: 'Kebersihan Gedung',
    activeTab:
      'border-cyan-600 bg-cyan-600 text-white shadow-sm dark:border-cyan-500 dark:bg-cyan-600',
    banner:
      'border-cyan-200 bg-cyan-50/85 text-cyan-950 dark:border-cyan-500/35 dark:bg-cyan-950/30 dark:text-cyan-100',
    badge:
      'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30',
    bar: 'bg-cyan-600 dark:bg-cyan-500',
    accentText: 'text-cyan-700 dark:text-cyan-400',
  },
  shipbuilding: {
    icon: Anchor,
    shortLabelVi: 'Đóng tàu',
    shortLabelId: 'Galangan Kapal',
    activeTab:
      'border-sky-700 bg-sky-700 text-white shadow-sm dark:border-sky-500 dark:bg-sky-600',
    banner:
      'border-sky-200 bg-sky-50/85 text-sky-950 dark:border-sky-500/35 dark:bg-sky-950/30 dark:text-sky-100',
    badge:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    bar: 'bg-sky-600 dark:bg-sky-500',
    accentText: 'text-sky-700 dark:text-sky-400',
  },
  auto_maintenance: {
    icon: Wrench,
    shortLabelVi: 'Bảo dưỡng ô tô',
    shortLabelId: 'Servis Mobil',
    activeTab:
      'border-slate-700 bg-slate-700 text-white shadow-sm dark:border-slate-500 dark:bg-slate-600',
    banner:
      'border-slate-300 bg-slate-100/90 text-slate-900 dark:border-slate-500/40 dark:bg-slate-800/50 dark:text-slate-100',
    badge:
      'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-500/20 dark:text-slate-200 dark:border-slate-500/40',
    bar: 'bg-slate-700 dark:bg-slate-400',
    accentText: 'text-slate-700 dark:text-slate-300',
  },
  aviation: {
    icon: Plane,
    shortLabelVi: 'Hàng không',
    shortLabelId: 'Penerbangan',
    activeTab:
      'border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-500 dark:bg-indigo-600',
    banner:
      'border-indigo-200 bg-indigo-50/85 text-indigo-950 dark:border-indigo-500/35 dark:bg-indigo-950/30 dark:text-indigo-100',
    badge:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    bar: 'bg-indigo-600 dark:bg-indigo-500',
    accentText: 'text-indigo-700 dark:text-indigo-400',
  },
  accommodation: {
    icon: Building2,
    shortLabelVi: 'Khách sạn',
    shortLabelId: 'Perhotelan',
    activeTab:
      'border-violet-600 bg-violet-600 text-white shadow-sm dark:border-violet-500 dark:bg-violet-600',
    banner:
      'border-violet-200 bg-violet-50/85 text-violet-950 dark:border-violet-500/35 dark:bg-violet-950/30 dark:text-violet-100',
    badge:
      'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
    bar: 'bg-violet-600 dark:bg-violet-500',
    accentText: 'text-violet-700 dark:text-violet-400',
  },
  fishery: {
    icon: Fish,
    shortLabelVi: 'Ngư nghiệp',
    shortLabelId: 'Perikanan',
    activeTab:
      'border-blue-600 bg-blue-600 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600',
    banner:
      'border-blue-200 bg-blue-50/85 text-blue-950 dark:border-blue-500/35 dark:bg-blue-950/30 dark:text-blue-100',
    badge:
      'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
    bar: 'bg-blue-600 dark:bg-blue-500',
    accentText: 'text-blue-700 dark:text-blue-400',
  },
  road_transport: {
    icon: Truck,
    shortLabelVi: 'Vận tải ô tô',
    shortLabelId: 'Transportasi Darat',
    activeTab:
      'border-orange-700 bg-orange-700 text-white shadow-sm dark:border-orange-500 dark:bg-orange-600',
    banner:
      'border-orange-200 bg-orange-50/85 text-orange-950 dark:border-orange-500/35 dark:bg-orange-950/30 dark:text-orange-100',
    badge:
      'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30',
    bar: 'bg-orange-600 dark:bg-orange-500',
    accentText: 'text-orange-700 dark:text-orange-400',
  },
  railway: {
    icon: TrainFront,
    shortLabelVi: 'Đường sắt',
    shortLabelId: 'Kereta Api',
    activeTab:
      'border-blue-700 bg-blue-700 text-white shadow-sm dark:border-blue-500 dark:bg-blue-600',
    banner:
      'border-blue-200 bg-blue-50/85 text-blue-950 dark:border-blue-500/35 dark:bg-blue-950/30 dark:text-blue-100',
    badge:
      'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
    bar: 'bg-blue-700 dark:bg-blue-500',
    accentText: 'text-blue-700 dark:text-blue-400',
  },
  forestry: {
    icon: Trees,
    shortLabelVi: 'Lâm nghiệp',
    shortLabelId: 'Kehutanan',
    activeTab:
      'border-green-700 bg-green-700 text-white shadow-sm dark:border-green-500 dark:bg-green-600',
    banner:
      'border-green-200 bg-green-50/85 text-green-950 dark:border-green-500/35 dark:bg-green-950/30 dark:text-green-100',
    badge:
      'bg-green-50 text-green-800 border-green-200 dark:bg-green-500/15 dark:text-green-300 dark:border-green-500/30',
    bar: 'bg-green-700 dark:bg-green-500',
    accentText: 'text-green-700 dark:text-green-400',
  },
  wood_industry: {
    icon: Hammer,
    shortLabelVi: 'Công nghiệp gỗ',
    shortLabelId: 'Industri Kayu',
    activeTab:
      'border-amber-700 bg-amber-700 text-white shadow-sm dark:border-amber-500 dark:bg-amber-600',
    banner:
      'border-amber-200 bg-amber-50/85 text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/30 dark:text-amber-100',
    badge:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    bar: 'bg-amber-700 dark:bg-amber-500',
    accentText: 'text-amber-700 dark:text-amber-400',
  },
};

function VocabularyContent() {
  const searchParams = useSearchParams();
  const { lang } = useLanguage();
  const t = getUiText(lang);
  const { progress, isLoaded, toggleMasteredVocab } = useStudyProgress();

  const initialIndustryParam = searchParams.get('industry');
  const resolvedInitialIndustry: IndustryKey =
    initialIndustryParam &&
    VALID_INDUSTRIES.has(initialIndustryParam as IndustryKey)
      ? (initialIndustryParam as IndustryKey)
      : 'mechanical';

  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>(
    resolvedInitialIndustry
  );
  const [showAllIndustries, setShowAllIndustries] = useState<boolean>(
    resolvedInitialIndustry !== 'mechanical' &&
      !PRIMARY_OTHER_IDS.has(resolvedInitialIndustry as OtherIndustryId)
  );
  const [viewMode, setViewMode] = useState<ViewMode>('flashcard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const param = searchParams.get('industry');
    if (param && VALID_INDUSTRIES.has(param as IndustryKey)) {
      const next = param as IndustryKey;
      setSelectedIndustry(next);
      if (next !== 'mechanical' && !PRIMARY_OTHER_IDS.has(next)) {
        setShowAllIndustries(true);
      }
      setSelectedGroup('all');
      setSearchQuery('');
      setMasteryFilter('all');
      setShuffledIds(null);
      setCardIndex(0);
      setIsFlipped(false);
    }
  }, [searchParams]);

  const handleSelectIndustry = (industry: IndustryKey) => {
    if (industry === selectedIndustry) return;
    setSelectedIndustry(industry);
    setSelectedGroup('all');
    setSearchQuery('');
    setMasteryFilter('all');
    setShuffledIds(null);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const masteredSet = useMemo(
    () => new Set(progress.masteredVocab),
    [progress.masteredVocab]
  );

  const categoryMap = useMemo(
    () => new Map(CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const otherIndustryMeta = useMemo(() => {
    if (selectedIndustry === 'mechanical') return null;
    return OTHER_INDUSTRIES.find((ind) => ind.id === selectedIndustry) ?? null;
  }, [selectedIndustry]);

  const otherIndustryCounts = useMemo(() => {
    const counts = new Map<OtherIndustryId, number>();
    for (const item of OTHER_INDUSTRY_VOCAB) {
      counts.set(item.industry, (counts.get(item.industry) ?? 0) + 1);
    }
    return counts;
  }, []);

  const visibleOtherIndustries = useMemo(() => {
    if (showAllIndustries) return OTHER_INDUSTRIES;
    return OTHER_INDUSTRIES.filter(
      (ind) => PRIMARY_OTHER_IDS.has(ind.id) || ind.id === selectedIndustry
    );
  }, [showAllIndustries, selectedIndustry]);

  // Isolated deck for the currently selected industry, localized by `lang`
  const activeDeck: NormalizedVocabItem[] = useMemo(() => {
    if (selectedIndustry === 'mechanical') {
      return VOCABULARY.map((v) => {
        const mapped = VOCAB_ID_MAP[v.id];
        const meaningId = v.meaningId ?? mapped?.meaningId ?? v.meaningVi;
        const exampleId = v.exampleId ?? mapped?.exampleId ?? v.exampleVi;
        const examTipId = v.examTipId ?? mapped?.examTipId ?? v.examTip;
        const groupLabel =
          lang === 'id'
            ? CATEGORY_LABELS_ID[v.category].titleId
            : (categoryMap.get(v.category)?.titleVi ?? v.category);

        return {
          id: v.id,
          kanji: v.kanji,
          reading: v.reading,
          romaji: v.romaji,
          meaningDisplay: lang === 'id' ? meaningId : v.meaningVi,
          meaningVi: v.meaningVi,
          meaningId,
          exampleJa: v.exampleJa,
          exampleDisplay: lang === 'id' ? exampleId : v.exampleVi,
          exampleVi: v.exampleVi,
          exampleId,
          examTipDisplay: lang === 'id' ? examTipId : v.examTip,
          groupKey: v.category,
          groupLabel,
          badgeClass: CATEGORY_BADGE[v.category],
        };
      });
    }

    const badge = INDUSTRY_STYLE[selectedIndustry].badge;
    const topicsVi = otherIndustryMeta?.topics ?? [];
    const topicsId = otherIndustryMeta?.topicsId ?? [];

    return OTHER_INDUSTRY_VOCAB.filter(
      (v) => v.industry === selectedIndustry
    ).map((v) => {
      const mapped = VOCAB_ID_MAP[v.id];
      const meaningId = v.meaningId ?? mapped?.meaningId ?? v.meaningVi;
      const exampleId = v.exampleId ?? mapped?.exampleId ?? v.exampleVi;
      const examTipId = v.examTipId ?? mapped?.examTipId ?? v.examTip;
      const topicIdx = topicsVi.indexOf(v.topicVi);
      const groupLabel =
        lang === 'id' && topicIdx >= 0 && topicsId[topicIdx]
          ? topicsId[topicIdx]
          : v.topicVi;

      return {
        id: v.id,
        kanji: v.kanji,
        reading: v.reading,
        romaji: v.romaji,
        meaningDisplay: lang === 'id' ? meaningId : v.meaningVi,
        meaningVi: v.meaningVi,
        meaningId,
        exampleJa: v.exampleJa,
        exampleDisplay: lang === 'id' ? exampleId : v.exampleVi,
        exampleVi: v.exampleVi,
        exampleId,
        examTipDisplay: lang === 'id' ? examTipId : v.examTip,
        groupKey: v.topicVi,
        groupLabel,
        badgeClass: badge,
      };
    });
  }, [selectedIndustry, lang, categoryMap, otherIndustryMeta]);

  // Sub-group filter options (6 mechanical categories OR industry topics)
  const groupOptions = useMemo(() => {
    if (selectedIndustry === 'mechanical') {
      return CATEGORIES.map((c) => ({
        key: c.id,
        label: lang === 'id' ? CATEGORY_LABELS_ID[c.id].titleId : c.titleVi,
      }));
    }
    const topicsVi = otherIndustryMeta?.topics ?? [];
    const topicsId = otherIndustryMeta?.topicsId ?? [];
    return topicsVi.map((topic, idx) => ({
      key: topic,
      label: lang === 'id' && topicsId[idx] ? topicsId[idx] : topic,
    }));
  }, [selectedIndustry, lang, otherIndustryMeta]);

  // Independent mastery count for the active industry ONLY
  const totalMasteredInDeck = useMemo(
    () => activeDeck.filter((v) => masteredSet.has(v.id)).length,
    [activeDeck, masteredSet]
  );

  const masteryPct =
    activeDeck.length > 0
      ? Math.round((totalMasteredInDeck / activeDeck.length) * 100)
      : 0;

  const filteredVocab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const base = activeDeck.filter((item) => {
      if (selectedGroup !== 'all' && item.groupKey !== selectedGroup) {
        return false;
      }
      if (masteryFilter === 'mastered' && !masteredSet.has(item.id)) {
        return false;
      }
      if (masteryFilter === 'unmastered' && masteredSet.has(item.id)) {
        return false;
      }
      if (!q) return true;
      return (
        item.kanji.toLowerCase().includes(q) ||
        item.reading.toLowerCase().includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.meaningVi.toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.exampleJa.toLowerCase().includes(q) ||
        item.exampleVi.toLowerCase().includes(q) ||
        item.exampleId.toLowerCase().includes(q)
      );
    });

    if (!shuffledIds) return base;

    const orderMap = new Map(shuffledIds.map((id, idx) => [id, idx]));
    return [...base].sort(
      (a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999)
    );
  }, [
    activeDeck,
    searchQuery,
    selectedGroup,
    masteryFilter,
    masteredSet,
    shuffledIds,
  ]);

  // Keep cardIndex in bounds whenever filters change
  useEffect(() => {
    setCardIndex((prev) => {
      if (filteredVocab.length === 0) return 0;
      return Math.min(prev, filteredVocab.length - 1);
    });
    setIsFlipped(false);
  }, [filteredVocab.length, selectedGroup, masteryFilter, searchQuery]);

  const currentCard: NormalizedVocabItem | null =
    filteredVocab.length > 0
      ? filteredVocab[Math.min(cardIndex, filteredVocab.length - 1)]
      : null;

  const handlePrev = useCallback(() => {
    if (filteredVocab.length === 0) return;
    setSlideDir(-1);
    setIsFlipped(false);
    setCardIndex(
      (prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length
    );
  }, [filteredVocab.length]);

  const handleNext = useCallback(() => {
    if (filteredVocab.length === 0) return;
    setSlideDir(1);
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % filteredVocab.length);
  }, [filteredVocab.length]);

  const handleShuffle = () => {
    const ids = activeDeck.map((v) => v.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleCopy = async (item: NormalizedVocabItem) => {
    const text = `${item.kanji} (${item.reading} / ${item.romaji}) — ${item.meaningDisplay}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard may be unavailable in insecure contexts
    }
  };

  // Keyboard shortcuts for Flashcard mode
  useEffect(() => {
    if (viewMode !== 'flashcard') return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, handleNext, handlePrev]);

  const activeBarColor =
    selectedIndustry === 'mechanical'
      ? 'bg-indigo-600 dark:bg-indigo-500'
      : INDUSTRY_STYLE[selectedIndustry].bar;

  const activeAccentText =
    selectedIndustry === 'mechanical'
      ? 'text-indigo-700 dark:text-indigo-400'
      : INDUSTRY_STYLE[selectedIndustry].accentText;

  const currentIndustryShortLabel =
    selectedIndustry === 'mechanical'
      ? t.vocabulary.mechanicalTab
      : lang === 'id'
        ? INDUSTRY_STYLE[selectedIndustry].shortLabelId
        : INDUSTRY_STYLE[selectedIndustry].shortLabelVi;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header + 16-Industry Switcher + Search/Filters */}
      <FadeIn>
        <GlassCard className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                <Languages className="h-4 w-4" />
                <span>{t.vocabulary.industrySwitcherLabel}</span>
                <span className="font-jp text-slate-400 dark:text-slate-500">
                  専門用語集 · 全16分野
                </span>
              </div>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {t.vocabulary.title}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {t.vocabulary.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-full rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-2.5 dark:border-[#1e2f4d] dark:bg-[#17233a]/80 sm:w-64">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <span className="truncate pr-2">
                    {t.vocabulary.mastered} ({currentIndustryShortLabel})
                  </span>
                  <span className={`shrink-0 ${activeAccentText}`}>
                    {isLoaded ? totalMasteredInDeck : 0}/{activeDeck.length} (
                    {isLoaded ? masteryPct : 0}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#0b1220]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${activeBarColor}`}
                    style={{ width: `${isLoaded ? masteryPct : 0}%` }}
                  />
                </div>
              </div>

              {/* Mode Switcher */}
              <div
                className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-[#1e2f4d] dark:bg-[#0b1220]"
                role="group"
                aria-label={lang === 'id' ? 'Mode tampilan' : 'Chế độ hiển thị'}
              >
                <button
                  type="button"
                  onClick={() => setViewMode('flashcard')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition sm:flex-none sm:text-sm ${
                    viewMode === 'flashcard'
                      ? 'bg-white text-[#1d4ed8] shadow-sm dark:bg-[#17233a] dark:text-blue-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Layers className="h-4 w-4" />
                  <span>{t.vocabulary.modeFlashcard}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition sm:flex-none sm:text-sm ${
                    viewMode === 'list'
                      ? 'bg-white text-[#1d4ed8] shadow-sm dark:bg-[#17233a] dark:text-blue-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <List className="h-4 w-4" />
                  <span>{t.vocabulary.modeList}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Top-Level 16-Industry Switcher (Primary Mechanical vs 15 Other Tokutei Industries) */}
          <div className="mt-5 rounded-2xl border border-slate-200/90 bg-slate-50/75 p-3.5 dark:border-[#1e2f4d] dark:bg-[#0d1627]/80">
            <div className="flex flex-col gap-3.5 lg:flex-row lg:items-start">
              {/* Primary Industry: Mechanical */}
              <div className="shrink-0">
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.vocabulary.primaryIndustryBadge}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectIndustry('mechanical')}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition lg:w-auto ${
                    selectedIndustry === 'mechanical'
                      ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white shadow-cad-glow dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-200 dark:hover:border-blue-500/50'
                  }`}
                >
                  <Cog className="h-4 w-4" />
                  <span>
                    {t.vocabulary.mechanicalTab} ({t.vocabulary.primaryIndustryBadge})
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      selectedIndustry === 'mechanical'
                        ? 'bg-white/20 text-white'
                        : 'bg-blue-50 text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-300'
                    }`}
                  >
                    {VOCABULARY.length}
                  </span>
                </button>
              </div>

              {/* Visual Divider */}
              <div className="h-px w-full bg-slate-200 dark:bg-[#1e2f4d] lg:mt-4 lg:h-12 lg:w-px" />

              {/* 15 Other Tokutei Industries */}
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.vocabulary.otherIndustriesHeading} ({OTHER_INDUSTRY_VOCAB.length}{' '}
                    {lang === 'id' ? 'istilah' : 'từ'})
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAllIndustries((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1d4ed8] hover:underline dark:text-blue-400"
                  >
                    <span>
                      {showAllIndustries
                        ? lang === 'id'
                          ? 'Ringkas daftar'
                          : 'Thu gọn danh sách'
                        : lang === 'id'
                          ? `Lihat semua ${OTHER_INDUSTRIES.length} bidang`
                          : `Xem tất cả ${OTHER_INDUSTRIES.length} ngành`}
                    </span>
                    {showAllIndustries ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {visibleOtherIndustries.map((ind) => {
                    const style = INDUSTRY_STYLE[ind.id];
                    const Icon = style.icon;
                    const active = selectedIndustry === ind.id;
                    const count = otherIndustryCounts.get(ind.id) ?? 0;
                    const label =
                      lang === 'id' ? style.shortLabelId : style.shortLabelVi;

                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => handleSelectIndustry(ind.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                          active
                            ? style.activeTab
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-300 dark:hover:bg-[#17233a]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{label}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                            active
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 text-slate-600 dark:bg-[#0b1220] dark:text-slate-400'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Color-Coded Banner when Viewing Another Industry */}
          <AnimatePresence mode="wait">
            {otherIndustryMeta && selectedIndustry !== 'mechanical' && (
              <motion.div
                key={otherIndustryMeta.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={PRECISION_SPRING}
                className={`mt-4 rounded-2xl border p-4 ${
                  INDUSTRY_STYLE[selectedIndustry].banner
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 shadow-sm dark:bg-[#0b1220]/70 dark:text-slate-200">
                      <Info className="h-3.5 w-3.5" />
                      <span>{t.vocabulary.otherIndustryBannerNotice}</span>
                    </div>
                    <h2 className="mt-2 text-lg font-extrabold">
                      {lang === 'id'
                        ? (otherIndustryMeta.titleId ?? otherIndustryMeta.titleVi)
                        : otherIndustryMeta.titleVi}{' '}
                      <span className="font-jp text-base font-bold opacity-85">
                        ({otherIndustryMeta.titleJa})
                      </span>
                    </h2>
                    <p className="font-jp text-xs opacity-75">
                      {otherIndustryMeta.reading}
                    </p>
                    <p className="mt-1.5 text-sm opacity-90">
                      {lang === 'id'
                        ? (otherIndustryMeta.descriptionId ??
                          otherIndustryMeta.descriptionVi)
                        : otherIndustryMeta.descriptionVi}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectIndustry('mechanical')}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-current/20 bg-white/85 px-3.5 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-white dark:bg-[#0b1220]/80 dark:text-slate-100 dark:hover:bg-[#0b1220]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>
                      {lang === 'id'
                        ? 'Kembali ke Mekanik'
                        : 'Quay lại Cơ khí'}
                    </span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Search & Filters */}
          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-[#1e2f4d]">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.vocabulary.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-[#1e2f4d] dark:bg-[#0b1220] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#17233a] dark:hover:text-slate-200"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Mastery Status Filter */}
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-[#1e2f4d] dark:bg-[#0b1220]">
                {(
                  [
                    { id: 'all', label: t.vocabulary.filterAll },
                    { id: 'unmastered', label: t.vocabulary.filterUnmastered },
                    { id: 'mastered', label: t.vocabulary.filterMastered },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMasteryFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      masteryFilter === tab.id
                        ? 'bg-[#1d4ed8] text-white shadow-sm dark:bg-blue-600'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category / Sub-topic Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedGroup('all')}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  selectedGroup === 'all'
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300 dark:hover:bg-[#1e2f4d]'
                }`}
              >
                {t.vocabulary.allTopics}
              </button>
              {groupOptions.map((opt) => {
                const active = selectedGroup === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedGroup(opt.key)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300 dark:hover:bg-[#1e2f4d]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}

              <span className="ml-auto text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'id' ? 'Menampilkan' : 'Hiển thị'}{' '}
                <strong className="text-slate-800 dark:text-slate-100">
                  {filteredVocab.length}
                </strong>{' '}
                / {activeDeck.length} {lang === 'id' ? 'kata' : 'từ'}
              </span>
            </div>
          </div>
        </GlassCard>
      </FadeIn>

      {/* Empty State */}
      {filteredVocab.length === 0 ? (
        <GlassCard className="mt-8 border-dashed p-12 text-center">
          <p className="text-base font-bold text-slate-800 dark:text-white">
            {t.vocabulary.emptyState}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedGroup('all');
              setMasteryFilter('all');
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{lang === 'id' ? 'Reset Filter' : 'Đặt lại bộ lọc'}</span>
          </button>
        </GlassCard>
      ) : viewMode === 'flashcard' && currentCard ? (
        /* Mode 1: 3D Spring Flashcard Mode */
        <div className="mx-auto mt-8 max-w-2xl">
          {/* Card Counter & Shuffle */}
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>
              {lang === 'id' ? 'Kartu' : 'Thẻ'}{' '}
              <strong className="text-slate-900 dark:text-white">
                {Math.min(cardIndex + 1, filteredVocab.length)}
              </strong>{' '}
              / {filteredVocab.length}
            </span>
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-200 dark:hover:bg-[#17233a]"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>{t.vocabulary.shuffle}</span>
              </motion.button>
              {shuffledIds && (
                <button
                  type="button"
                  onClick={() => {
                    setShuffledIds(null);
                    setCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-400 dark:hover:bg-[#17233a]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{lang === 'id' ? 'Urutan awal' : 'Thứ tự gốc'}</span>
                </button>
              )}
            </div>
          </div>

          {/* 3D Interactive Flip Card */}
          <div style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentCard.id}
                initial={{ opacity: 0, x: slideDir * 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -slideDir * 24, scale: 0.98 }}
                transition={PRECISION_SPRING}
              >
                <motion.div
                  role="button"
                  tabIndex={0}
                  onClick={() => setIsFlipped((prev) => !prev)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsFlipped((prev) => !prev);
                    }
                  }}
                  aria-label={t.vocabulary.tapToFlip}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                  }}
                  whileHover={{ y: -2 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative min-h-[360px] cursor-pointer select-none sm:min-h-[400px]"
                >
                  {/* Front Face */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="cad-grid absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white/95 p-6 shadow-glass-light transition-colors hover:border-blue-300 dark:border-[#1e2f4d] dark:bg-[#111b2e]/95 dark:shadow-glass-dark dark:hover:border-blue-500/50 sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${currentCard.badgeClass}`}
                      >
                        {currentCard.groupLabel}
                      </span>

                      <div className="flex items-center gap-2">
                        {isLoaded && masteredSet.has(currentCard.id) && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                            <Check className="h-3.5 w-3.5" />
                            <span>{t.vocabulary.mastered}</span>
                          </span>
                        )}
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500 dark:bg-[#17233a] dark:text-slate-400">
                          {lang === 'id'
                            ? 'Depan · Jepang'
                            : 'Mặt trước · Tiếng Nhật'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                      <p className="font-jp text-lg font-medium text-[#1d4ed8] dark:text-blue-400 sm:text-xl">
                        {currentCard.reading}
                      </p>
                      <h2 className="font-jp mt-2 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                        {currentCard.kanji}
                      </h2>
                      <p className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-300">
                        {t.vocabulary.tapToFlip}
                      </p>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-3xl border-2 border-blue-300/90 bg-white p-6 shadow-cad-glow dark:border-blue-500/50 dark:bg-[#111b2e] dark:shadow-glass-dark sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${currentCard.badgeClass}`}
                        >
                          {currentCard.groupLabel}
                        </span>
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#1d4ed8] dark:bg-blue-500/15 dark:text-blue-300">
                          {lang === 'id'
                            ? 'Belakang · Arti & Contoh'
                            : 'Mặt sau · Nghĩa & Ví dụ'}
                        </span>
                      </div>

                      <div className="mt-4 border-b border-slate-100 pb-4 dark:border-[#1e2f4d]">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-jp text-xl font-bold text-slate-900 dark:text-white">
                            {currentCard.kanji}
                          </span>
                          <span className="font-jp text-sm text-slate-500 dark:text-slate-400">
                            {currentCard.reading}
                          </span>
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
                            {currentCard.romaji}
                          </span>
                        </div>
                        <p className="mt-2 text-2xl font-extrabold text-[#1d4ed8] dark:text-blue-400 sm:text-3xl">
                          {currentCard.meaningDisplay}
                        </p>
                      </div>

                      {/* Workplace Example */}
                      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-[#1e2f4d] dark:bg-[#17233a]/80">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {t.vocabulary.exampleLabel}
                        </p>
                        <p className="font-jp mt-1.5 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100 sm:text-base">
                          {currentCard.exampleJa}
                        </p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {currentCard.exampleDisplay}
                        </p>
                      </div>

                      {/* Optional Exam Tip */}
                      {currentCard.examTipDisplay && (
                        <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/40 dark:text-amber-100 sm:text-sm">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          <div>
                            <span className="font-bold text-amber-900 dark:text-amber-300">
                              {t.vocabulary.examTipLabel}:{' '}
                            </span>
                            {currentCard.examTipDisplay}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Flashcard Controls */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-200 dark:hover:bg-[#17233a]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{t.vocabulary.prev}</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsFlipped((prev) => !prev)}
                className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-[#1d4ed8] transition hover:bg-blue-100 dark:border-blue-500/35 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25"
              >
                {lang === 'id' ? 'Balik Kartu' : 'Lật thẻ'}
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-[#1e2f4d] dark:bg-[#111b2e] dark:text-slate-200 dark:hover:bg-[#17233a]"
              >
                <span>{t.vocabulary.next}</span>
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => toggleMasteredVocab(currentCard.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition ${
                isLoaded && masteredSet.has(currentCard.id)
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25'
                  : 'bg-[#1d4ed8] text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
              }`}
            >
              {isLoaded && masteredSet.has(currentCard.id) ? (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  <span>{t.vocabulary.mastered}</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" />
                  <span>{t.vocabulary.markMastered}</span>
                </>
              )}
            </motion.button>
          </div>

          <p className="mt-4 hidden text-center text-xs text-slate-400 dark:text-slate-500 sm:block">
            {lang === 'id' ? 'Pintasan:' : 'Phím tắt:'}{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
              ←
            </kbd>{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
              →
            </kbd>{' '}
            {lang === 'id' ? 'pindah kartu ·' : 'chuyển thẻ ·'}{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-700 dark:bg-[#17233a] dark:text-slate-300">
              Space
            </kbd>{' '}
            {lang === 'id' ? 'balik kartu' : 'lật thẻ'}
          </p>
        </div>
      ) : (
        /* Mode 2: Scannable Lookup List */
        <motion.div
          key={`${selectedIndustry}-${lang}-list`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={PRECISION_SPRING}
          className="mt-6 space-y-3"
        >
          {filteredVocab.map((item) => {
            const isMastered = isLoaded && masteredSet.has(item.id);
            const isCopied = copiedId === item.id;

            return (
              <GlassCard
                key={item.id}
                hover
                className={`p-4 sm:p-5 ${
                  isMastered
                    ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-500/35 dark:bg-emerald-950/20'
                    : ''
                }`}
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-jp text-xl font-extrabold text-slate-900 dark:text-white">
                        {item.kanji}
                      </span>
                      <span className="font-jp text-sm font-medium text-[#1d4ed8] dark:text-blue-400">
                        {item.reading}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-[#17233a] dark:text-slate-300">
                        {item.romaji}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.badgeClass}`}
                      >
                        {item.groupLabel}
                      </span>
                    </div>

                    <p className="mt-1.5 text-base font-bold text-slate-900 dark:text-slate-100">
                      {item.meaningDisplay}
                    </p>

                    <div className="mt-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-[#17233a]/80 sm:text-sm">
                      <p className="font-jp font-medium text-slate-800 dark:text-slate-100">
                        {item.exampleJa}
                      </p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {item.exampleDisplay}
                      </p>
                    </div>

                    {item.examTipDisplay && (
                      <p className="mt-2 flex items-start gap-1.5 text-xs text-amber-800 dark:text-amber-300">
                        <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>
                          <strong>{t.vocabulary.examTipLabel}:</strong>{' '}
                          {item.examTipDisplay}
                        </span>
                      </p>
                    )}
                  </div>

                  {/* Row Actions */}
                  <div className="flex shrink-0 items-center gap-2 md:flex-col md:items-end">
                    <button
                      type="button"
                      onClick={() => toggleMasteredVocab(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        isMastered
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-[#1d4ed8] dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-blue-300'
                      }`}
                    >
                      {isMastered ? (
                        <>
                          <BookmarkCheck className="h-4 w-4" />
                          <span>{t.vocabulary.mastered}</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-4 w-4" />
                          <span>{t.vocabulary.filterUnmastered}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-[#1e2f4d] dark:bg-[#17233a] dark:text-slate-300 dark:hover:bg-[#1e2f4d] dark:hover:text-white"
                      title={t.vocabulary.copy}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-300">
                            {t.vocabulary.copied}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.vocabulary.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

export default function VocabularyPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
          Loading...
        </div>
      }
    >
      <VocabularyContent />
    </Suspense>
  );
}
