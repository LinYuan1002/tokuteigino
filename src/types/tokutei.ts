export type AppLanguage = 'vi' | 'id';

export type LessonCategory =
  | 'safety'
  | 'drawing'
  | 'measuring'
  | 'machining'
  | 'materials'
  | 'qc';

export interface LessonSection {
  heading: string;
  content: string;
  keyPoints?: string[];
  warning?: string;
  tip?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LessonQuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  category: LessonCategory;
  order: number;
  titleVi: string;
  titleJa: string;
  reading: string;
  estimatedMinutes: number;
  summary: string;
  sections: LessonSection[];
  quickCheck: LessonQuickCheck[];
}

export interface VocabItem {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaningVi: string;
  meaningId?: string;
  category: LessonCategory;
  exampleJa: string;
  exampleVi: string;
  exampleId?: string;
  examTip?: string;
  examTipId?: string;
}

export interface ExamOption {
  ja: string;
  vi: string;
}

export interface ExamQuestion {
  id: string;
  category: LessonCategory;
  difficulty: 'basic' | 'standard' | 'hard';
  questionJa: string;
  questionVi: string;
  options: ExamOption[];
  correctIndex: number;
  explanationVi: string;
}

export interface KytHazard {
  id: string;
  labelVi: string;
  labelJa: string;
  isRealHazard: boolean;
  explanationVi: string;
}

export interface KytScenario {
  id: string;
  titleVi: string;
  titleJa: string;
  machineOrArea: string;
  descriptionVi: string;
  hazards: KytHazard[];
  countermeasuresVi: string[];
}

export interface ExamAttempt {
  id: string;
  date: string;
  mode: 'mock' | 'practice';
  category: LessonCategory | 'all';
  score: number;
  total: number;
  durationSec: number;
}

export interface StudyProgress {
  completedLessons: string[];
  masteredVocab: string[];
  completedKyt: string[];
  examHistory: ExamAttempt[];
}

export interface AgentToolCall {
  tool: string;
  input: Record<string, unknown>;
  output: unknown;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  toolCalls?: AgentToolCall[];
  timestamp: number;
}

export type OtherIndustryId =
  | 'food'
  | 'restaurant'
  | 'nursing'
  | 'construction'
  | 'agriculture'
  | 'building_cleaning'
  | 'shipbuilding'
  | 'auto_maintenance'
  | 'aviation'
  | 'accommodation'
  | 'fishery'
  | 'road_transport'
  | 'railway'
  | 'forestry'
  | 'wood_industry';

export interface OtherIndustryMeta {
  id: OtherIndustryId;
  titleVi: string;
  titleId?: string;
  titleJa: string;
  reading: string;
  descriptionVi: string;
  descriptionId?: string;
  accentColor: string;
  topics: string[];
  topicsId?: string[];
}

export interface OtherIndustryVocabItem {
  id: string;
  industry: OtherIndustryId;
  topicVi: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaningVi: string;
  meaningId?: string;
  exampleJa: string;
  exampleVi: string;
  exampleId?: string;
  examTip?: string;
  examTipId?: string;
}

export interface VocabTranslation {
  meaningId: string;
  exampleId?: string;
  examTipId?: string;
}
