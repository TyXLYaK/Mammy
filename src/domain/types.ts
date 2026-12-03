export type SubjectId = 'math' | 'russian' | 'belarusian' | 'english' | 'world';

export type HeroId = 'gigabyte' | 'kesha' | 'fox' | 'buslik' | 'bear' | 'owl';

export type GradeTier = '1-4' | '5-7' | '8-11';

export type EngineType =
  | 'cpa-blocks'
  | 'cpa-remainder'
  | 'cpa-fractions'
  | 'cpa-paletka'
  | 'two-baskets'
  | 'morpheme-builder'
  | 'checker-trap'
  | 'contrastive-pair'
  | 'phrase-forge'
  | 'phonics-houses'
  | 'poe-simulator';

export interface HeroCharacter {
  id: HeroId;
  name: string;
  genitiveName: string;
  tagline: string;
  bio: string;
  imagePath: string;
  accentHex: string;
  surfaceClass: string;
  subjectTips: Record<SubjectId, string>;
  errorSupportLines: string[];
  successStrategyLines: string[];
}

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  hoursPerYear: number;
  methodology: string;
  shortGoal: string;
  accentColor: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  defaultHero: HeroId;
}

export interface SkillNode {
  id: string;
  subject: SubjectId;
  grade: number;
  title: string;
  ktpCode: string;
  prerequisites: string[];
  engineType: EngineType;
  discoveryTitle: string;
  discoveryRule: string;
  discoveryExample: string;
}

export interface CpaBlocksExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-blocks';
  title: string;
  prompt: string;
  targetNumber: number;
  maxHundreds: number;
  strategyHint: string;
  explanation: string;
}

export interface CpaRemainderExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-remainder';
  title: string;
  prompt: string;
  totalItems: number;
  divisor: number;
  itemLabel: string;
  strategyHint: string;
  explanation: string;
}

export interface CpaFractionsExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-fractions';
  title: string;
  prompt: string;
  wholeValue: number;
  unitLabel: string;
  partsCount: number;
  selectedPartsGoal: number;
  comparisonFraction?: { numerator: number; denominator: number };
  questionMode: 'compare' | 'part-of-whole';
  options: string[];
  correctOptionIndex: number;
  strategyHint: string;
  explanation: string;
}

export interface CpaPaletkaExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-paletka';
  title: string;
  prompt: string;
  rows: number;
  cols: number;
  // 1 = full square, 0.5 = half square, 0 = empty
  cells: number[][];
  strategyHint: string;
  explanation: string;
}

export interface TwoBasketsExercise {
  id: string;
  skillId: string;
  subject: 'russian';
  engine: 'two-baskets';
  title: string;
  prompt: string;
  basketA: { id: string; label: string };
  basketB: { id: string; label: string };
  words: Array<{
    id: string;
    text: string;
    targetBasket: 'A' | 'B';
    clue: string;
    separatePreview?: string;
    togetherPreview?: string;
  }>;
  ruleQuestion: string;
  ruleOptions: string[];
  correctRuleIndex: number;
  strategyHint: string;
}

export interface MorphemeBuilderExercise {
  id: string;
  skillId: string;
  subject: 'russian';
  engine: 'morpheme-builder';
  title: string;
  prompt: string;
  wordParts: Array<{
    id: string;
    text: string;
    correctRole: 'prefix' | 'root' | 'suffix' | 'ending';
  }>;
  strategyHint: string;
  explanation: string;
}

export interface CheckerTrapExercise {
  id: string;
  skillId: string;
  subject: 'russian';
  engine: 'checker-trap';
  title: string;
  prompt: string;
  targetWordMasked: string;
  targetWordFull: string;
  options: Array<{
    id: string;
    word: string;
    isCorrect: boolean;
    reason: string;
  }>;
  strategyHint: string;
}

export interface ContrastivePairExercise {
  id: string;
  skillId: string;
  subject: 'belarusian';
  engine: 'contrastive-pair';
  title: string;
  prompt: string;
  ruleTag: string;
  pairs: Array<{
    id: string;
    ruWord: string;
    ruHighlight: string;
    byWord: string;
    byHighlight: string;
    note: string;
  }>;
  challengePrompt: string;
  options: string[];
  correctOptionIndex: number;
  strategyHint: string;
  explanation: string;
}

export interface PhraseForgeExercise {
  id: string;
  skillId: string;
  subject: 'english';
  engine: 'phrase-forge';
  title: string;
  prompt: string;
  mode: 'fix-kesha' | 'build-phrase';
  keshaBrokenSentence?: string;
  targetMeaningRu: string;
  slotGuide: string;
  wordBank: string[];
  correctTokens: string[];
  phoneticHint: string;
  strategyHint: string;
  explanation: string;
}

export interface PhonicsHousesExercise {
  id: string;
  skillId: string;
  subject: 'english';
  engine: 'phonics-houses';
  title: string;
  prompt: string;
  houseA: { label: string; soundTag: string; ruleHint: string };
  houseB: { label: string; soundTag: string; ruleHint: string };
  words: Array<{
    id: string;
    word: string;
    translation: string;
    targetHouse: 'A' | 'B';
    clue: string;
  }>;
  ruleQuestion: string;
  ruleOptions: string[];
  correctRuleIndex: number;
  strategyHint: string;
  explanation: string;
}

export interface PoeSimulatorExercise {
  id: string;
  skillId: string;
  subject: 'world';
  engine: 'poe-simulator';
  title: string;
  prompt: string;
  scenarioType: 'bog-ecosystem' | 'compass-sun' | 'eye-hygiene' | 'water-cycle' | 'forest-layers';
  predictionQuestion: string;
  predictionOptions: string[];
  correctPredictionIndex: number;
  parameterLabel: string;
  parameterUnit: string;
  parameterMin: number;
  parameterMax: number;
  parameterInitial: number;
  targetRange: [number, number];
  states: {
    low: { statusLabel: string; summary: string; detail: string };
    optimal: { statusLabel: string; summary: string; detail: string };
    high: { statusLabel: string; summary: string; detail: string };
  };
  explanationQuestion: string;
  explanationOptions: string[];
  correctExplanationIndex: number;
  strategyHint: string;
}

export type ExerciseSpec =
  | CpaBlocksExercise
  | CpaRemainderExercise
  | CpaFractionsExercise
  | CpaPaletkaExercise
  | TwoBasketsExercise
  | MorphemeBuilderExercise
  | CheckerTrapExercise
  | ContrastivePairExercise
  | PhraseForgeExercise
  | PhonicsHousesExercise
  | PoeSimulatorExercise;

export interface AtlasDiscovery {
  skillId: string;
  subject: SubjectId;
  title: string;
  rule: string;
  example: string;
  unlockedAt: string;
  attemptsTaken: number;
  studentNote?: string;
}

export interface HomeworkLadderResult {
  source: 'deterministic-template' | 'deterministic-rule';
  subject: SubjectId;
  sanitizedProblem: string;
  step1_metacognitive: {
    question: string;
    whyItMatters: string;
    promptChoices: string[];
    correctChoiceIndex: number;
    choiceFeedbacks: string[];
  };
  step2_ruleOrStrategy: {
    ruleTitle: string;
    ruleExplanation: string;
  };
  step3_visualModel: {
    modelTitle: string;
    blocks: Array<{ label: string; value: string }>;
  };
  step4_oneSubstep: {
    substepHint: string;
    substepInputLabel?: string;
    expectedSubstepAnswer?: string;
    whyQuestion: string;
    whyOptions: string[];
    correctWhyIndex: number;
    finalReminder: string;
  };
}

export interface AppUserState {
  parentConsentGiven: boolean;
  parentConsentTimestamp: string | null;
  childNickname: string;
  gradeTier: GradeTier;
  selectedHeroes: Record<SubjectId, HeroId>;
  masteredSkillIds: string[];
  attemptsBySkill: Record<string, number>;
  atlasDiscoveries: AtlasDiscovery[];
  subscriptionPlan: 'free-trial' | 'school-year' | 'family';
}
