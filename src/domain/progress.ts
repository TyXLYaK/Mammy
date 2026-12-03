import { KNOWLEDGE_GRAPH } from './knowledgeGraph.ts';
import type { AppUserState, AtlasDiscovery, HeroId, SubjectId } from './types.ts';

export const DEFAULT_USER_STATE: AppUserState = {
  parentConsentGiven: true,
  parentConsentTimestamp: null,
  childNickname: 'Исследователь',
  gradeTier: '1-4',
  selectedHeroes: {
    math: 'gigabyte',
    russian: 'fox',
    belarusian: 'buslik',
    english: 'kesha',
    world: 'bear',
  },
  masteredSkillIds: [],
  attemptsBySkill: {},
  atlasDiscoveries: [],
  subscriptionPlan: 'free-trial',
};

export function selectHeroForSubject(
  state: AppUserState,
  subjectId: SubjectId,
  heroId: HeroId
): AppUserState {
  return {
    ...state,
    selectedHeroes: {
      ...state.selectedHeroes,
      [subjectId]: heroId,
    },
  };
}

export function isSkillUnlocked(masteredSkillIds: string[], skillId: string): boolean {
  const node = KNOWLEDGE_GRAPH.find((s) => s.id === skillId);
  if (!node) return false;
  if (node.prerequisites.length === 0) return true;
  return node.prerequisites.every((req) => masteredSkillIds.includes(req));
}

export function getSubjectProgress(
  masteredSkillIds: string[],
  subjectId: SubjectId
): { mastered: number; total: number; percent: number } {
  const nodes = KNOWLEDGE_GRAPH.filter((s) => s.subject === subjectId);
  const total = nodes.length;
  if (total === 0) return { mastered: 0, total: 0, percent: 0 };
  const mastered = nodes.filter((n) => masteredSkillIds.includes(n.id)).length;
  return {
    mastered,
    total,
    percent: Math.round((mastered / total) * 100),
  };
}

/**
 * Фиксирует попытку ученика без штрафов, потери жизней или сброса прогресса (Growth Mindset).
 * При успешном выполнении добавляет понимание правила в «Атлас открытий».
 */
export function recordExerciseAttempt(
  state: AppUserState,
  skillId: string,
  isCorrect: boolean,
  nowIso = new Date().toISOString()
): { nextState: AppUserState; newlyUnlockedDiscovery: AtlasDiscovery | null } {
  const prevAttempts = state.attemptsBySkill[skillId] ?? 0;
  const attemptsBySkill = {
    ...state.attemptsBySkill,
    [skillId]: prevAttempts + 1,
  };

  if (!isCorrect) {
    return {
      nextState: {
        ...state,
        attemptsBySkill,
      },
      newlyUnlockedDiscovery: null,
    };
  }

  const alreadyMastered = state.masteredSkillIds.includes(skillId);
  const masteredSkillIds = alreadyMastered
    ? state.masteredSkillIds
    : [...state.masteredSkillIds, skillId];

  const skillNode = KNOWLEDGE_GRAPH.find((s) => s.id === skillId);
  let newlyUnlockedDiscovery: AtlasDiscovery | null = null;
  let atlasDiscoveries = state.atlasDiscoveries;

  if (skillNode && !state.atlasDiscoveries.some((d) => d.skillId === skillId)) {
    newlyUnlockedDiscovery = {
      skillId,
      subject: skillNode.subject,
      title: skillNode.discoveryTitle,
      rule: skillNode.discoveryRule,
      example: skillNode.discoveryExample,
      unlockedAt: nowIso,
      attemptsTaken: prevAttempts + 1,
    };
    atlasDiscoveries = [newlyUnlockedDiscovery, ...state.atlasDiscoveries];
  }

  return {
    nextState: {
      ...state,
      attemptsBySkill,
      masteredSkillIds,
      atlasDiscoveries,
    },
    newlyUnlockedDiscovery,
  };
}

export function updateAtlasNote(
  state: AppUserState,
  skillId: string,
  note: string
): AppUserState {
  return {
    ...state,
    atlasDiscoveries: state.atlasDiscoveries.map((d) =>
      d.skillId === skillId ? { ...d, studentNote: note } : d
    ),
  };
}

/**
 * Закон РБ № 99-З: очищает текст домашнего задания от любых случайных персональных данных
 * (телефоны, email, пометки «Меня зовут ...», «Мяне завуць ...») перед обработкой на сервере.
 */
export function sanitizeForLLM(rawText: string): string {
  return rawText
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[скрыто]')
    .replace(/(\+?\d[\d\s\-()]{7,}\d)/g, '[номер]')
    .replace(
      /(меня\s+зовут|мяне\s+завуць|я\s+учусь\s+в\s+школе|мая\s+фамілія|моя\s+фамилия)\s+[^\n,.!?]+/gi,
      '[ученик 3 класса]'
    )
    .trim();
}
