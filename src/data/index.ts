export { CATEGORIES } from './categories';
export type { CategoryMeta } from './categories';
export { LESSONS } from './lessons';
export { LESSONS_ID_MAP } from './lessonsIndonesian';
export type {
  LessonIdTranslation,
  LessonQuickCheckIdTranslation,
  LessonSectionIdTranslation,
} from './lessonsIndonesian';
export { EXAM_QUESTIONS } from './examQuestions';
export { EXAM_QUESTIONS_ID_MAP } from './examQuestionsIndonesian';
export type { ExamQuestionIdTranslation } from './examQuestionsIndonesian';
export { KYT_SCENARIOS } from './kytScenarios';
export { KYT_SCENARIOS_ID_MAP } from './kytScenariosIndonesian';
export type { KytScenarioIdTranslation } from './kytScenariosIndonesian';
export { VOCAB_ID_MAP } from './vocabIndonesian';

import type {
  OtherIndustryMeta,
  OtherIndustryVocabItem,
  VocabItem,
} from '../types/tokutei';
import { VOCABULARY as BASE_VOCABULARY } from './vocabulary';
import { VOCAB_MECH_EXTRA_1 } from './vocabMechExtra1';
import { VOCAB_MECH_EXTRA_2 } from './vocabMechExtra2';
import {
  OTHER_INDUSTRIES as BASE_OTHER_INDUSTRIES,
  OTHER_INDUSTRY_VOCAB as BASE_OTHER_INDUSTRY_VOCAB,
} from './otherIndustriesVocab';
import { MORE_INDUSTRIES, MORE_INDUSTRY_VOCAB } from './moreIndustriesVocab';
import { EXPAND_BATCH_1_VOCAB } from './expandBatch1Vocab';
import { EXPAND_BATCH_2_VOCAB } from './expandBatch2Vocab';
import { EXPAND_BATCH_3_VOCAB } from './expandBatch3Vocab';
import { EXPAND_EXTRA_1_VOCAB } from './expandExtra1Vocab';
import { EXPAND_EXTRA_2_VOCAB } from './expandExtra2Vocab';
import { EXPAND_EXTRA_3_VOCAB } from './expandExtra3Vocab';

export const VOCABULARY: VocabItem[] = [
  ...BASE_VOCABULARY,
  ...VOCAB_MECH_EXTRA_1,
  ...VOCAB_MECH_EXTRA_2,
];

export const OTHER_INDUSTRIES: OtherIndustryMeta[] = [
  ...BASE_OTHER_INDUSTRIES,
  ...MORE_INDUSTRIES,
];

export const OTHER_INDUSTRY_VOCAB: OtherIndustryVocabItem[] = [
  ...BASE_OTHER_INDUSTRY_VOCAB,
  ...MORE_INDUSTRY_VOCAB,
  ...EXPAND_BATCH_1_VOCAB,
  ...EXPAND_BATCH_2_VOCAB,
  ...EXPAND_BATCH_3_VOCAB,
  ...EXPAND_EXTRA_1_VOCAB,
  ...EXPAND_EXTRA_2_VOCAB,
  ...EXPAND_EXTRA_3_VOCAB,
];
