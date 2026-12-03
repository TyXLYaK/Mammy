import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_USER_STATE,
  getSubjectProgress,
  isSkillUnlocked,
  recordExerciseAttempt,
  sanitizeForLLM,
  selectHeroForSubject,
} from './progress';
import { buildDeterministicHomeworkLadder } from './homeworkTemplates';

test('selectHeroForSubject updates hero only for the target subject', () => {
  const updated = selectHeroForSubject(DEFAULT_USER_STATE, 'math', 'kesha');
  assert.equal(updated.selectedHeroes.math, 'kesha');
  assert.equal(updated.selectedHeroes.belarusian, 'buslik');
  assert.equal(updated.selectedHeroes.russian, 'fox');
});

test('recordExerciseAttempt never penalizes on mistake and unlocks Atlas discovery on mastery', () => {
  const wrongRes = recordExerciseAttempt(DEFAULT_USER_STATE, 'math-place-value-1000', false);
  assert.equal(wrongRes.newlyUnlockedDiscovery, null);
  assert.equal(wrongRes.nextState.attemptsBySkill['math-place-value-1000'], 1);
  assert.equal(wrongRes.nextState.masteredSkillIds.length, 0);

  const rightRes = recordExerciseAttempt(
    wrongRes.nextState,
    'math-place-value-1000',
    true,
    '2026-12-03T10:00:00.000Z'
  );
  assert.ok(rightRes.newlyUnlockedDiscovery);
  assert.equal(rightRes.newlyUnlockedDiscovery?.attemptsTaken, 2);
  assert.equal(rightRes.nextState.masteredSkillIds.includes('math-place-value-1000'), true);
  assert.equal(rightRes.nextState.atlasDiscoveries.length, 1);

  const progress = getSubjectProgress(rightRes.nextState.masteredSkillIds, 'math');
  assert.equal(progress.mastered, 1);
  assert.equal(progress.total, 5);
  assert.equal(progress.percent, 20);
});

test('Knowledge Graph prerequisite unlocking checks parent skill mastery', () => {
  assert.equal(isSkillUnlocked([], 'math-place-value-1000'), true);
  assert.equal(isSkillUnlocked([], 'math-division-remainder'), false);
  assert.equal(isSkillUnlocked(['math-place-value-1000'], 'math-division-remainder'), true);
});

test('sanitizeForLLM strips emails, phones, and child names per Law RB 99-Z', () => {
  const raw = 'Меня зовут Иван Петров, мой тел +375 29 123-45-67, почта test@mail.by. Задача: 29 : 6.';
  const clean = sanitizeForLLM(raw);
  assert.equal(clean.includes('Иван Петров'), false);
  assert.equal(clean.includes('123-45-67'), false);
  assert.equal(clean.includes('test@mail.by'), false);
  assert.equal(clean.includes('29 : 6'), true);
});

import { EXERCISES } from './exercises';
import { HERO_LIST } from './heroes';
import { KNOWLEDGE_GRAPH } from './knowledgeGraph';
import { GRAND_QUIZ_QUESTIONS } from './grandQuiz';

test('deterministic homework ladder never exposes the final answer (e.g. 27) and returns 4 steps with substep check', () => {
  const ladder = buildDeterministicHomeworkLadder(
    'math',
    'Маша купила 3 тетради по 4 рубля и пенал за 15 рублей. Сколько всего рублей она заплатила?'
  );
  assert.ok(ladder);
  assert.equal(ladder?.step3_visualModel.blocks.length, 3);
  assert.equal(ladder?.step4_oneSubstep.expectedSubstepAnswer, '12');
  assert.equal(ladder?.step4_oneSubstep.whyOptions.length, 2);
  const serialized = JSON.stringify(ladder);
  assert.equal(serialized.includes('27'), false);
});

test('all 25 Knowledge Graph nodes have matching exercises and Grand Quiz covers all 5 subjects', () => {
  assert.equal(KNOWLEDGE_GRAPH.length, 25);
  assert.equal(EXERCISES.length, 25);
  for (const node of KNOWLEDGE_GRAPH) {
    const match = EXERCISES.find((e) => e.skillId === node.id);
    assert.ok(match, `Missing exercise for skill ${node.id}`);
  }
  assert.equal(GRAND_QUIZ_QUESTIONS.length, 15);
  const subjects = new Set(GRAND_QUIZ_QUESTIONS.map((q) => q.subject));
  assert.equal(subjects.size, 5);
});

test('no leftover voice/read-aloud prompts and no answer-leaking strategy hints in exercises', () => {
  const allText = JSON.stringify({ EXERCISES, HERO_LIST, GRAND_QUIZ_QUESTIONS }).toLowerCase();
  assert.equal(allText.includes('озвуч'), false);
  assert.equal(allText.includes('прочитать вслух'), false);
  assert.equal(allText.includes('читать вслух'), false);
  assert.equal(allText.includes('послушай'), false);

  for (const ex of EXERCISES) {
    if (ex.engine === 'phrase-forge') {
      assert.ok(ex.targetMeaningRu.length > 5);
      const exactAnswer = ex.correctTokens.join(' ');
      assert.equal(ex.strategyHint.includes(exactAnswer), false);
    }
    if (ex.engine === 'cpa-paletka') {
      assert.equal(ex.strategyHint.includes('их 7'), false);
      assert.equal(ex.strategyHint.includes('8 см'), false);
    }
  }
});
