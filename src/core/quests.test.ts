import { describe, expect, it } from 'vitest';
import { addDays } from './date';
import {
  WEEKLY_QUEST,
  dailyQuestsFor,
  emptyBySubject,
  emptyDaily,
  emptyWeekly,
  freshDaily,
  freshWeekly,
  isQuestComplete,
  questProgress,
  type QuestDef,
} from './quests';

describe('desafíos diarios', () => {
  it('es determinista para una misma fecha', () => {
    const a = dailyQuestsFor('2026-03-15');
    const b = dailyQuestsFor('2026-03-15');
    expect(a).toEqual(b);
    expect(a).toHaveLength(3);
  });

  it('siempre entrega 3 desafíos únicos (fácil, medio y de un curso)', () => {
    for (let i = 0; i < 90; i++) {
      const date = addDays('2026-01-01', i);
      const quests = dailyQuestsFor(date);
      expect(quests).toHaveLength(3);
      expect(new Set(quests.map((q) => q.id)).size).toBe(3);
      expect(quests[0].id.startsWith('a-')).toBe(true);
      expect(quests[1].id.startsWith('b-')).toBe(true);
      expect(quests[2].id.startsWith('c-subject-')).toBe(true);
      for (const q of quests) {
        expect(q.target).toBeGreaterThan(0);
        expect(q.rewardIntis).toBeGreaterThan(0);
        expect(q.rewardXp).toBeGreaterThan(0);
        expect(q.title.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('varía según la fecha', () => {
    const ids = new Set<string>();
    for (let i = 0; i < 30; i++) ids.add(dailyQuestsFor(addDays('2026-01-01', i)).map((q) => q.id).join('|'));
    expect(ids.size).toBeGreaterThan(3);
  });
});

describe('progreso y reclamo de desafíos', () => {
  const base = { lessons: 1, correct: 5, xp: 12, perfect: 0 };

  it('mide lecciones, respuestas correctas, XP, perfectas y materias', () => {
    const lessons: QuestDef = { id: 't1', title: 'Lecciones', metric: 'lessons', target: 2, rewardIntis: 1, rewardXp: 1, icon: '📚' };
    const correct: QuestDef = { id: 't2', title: 'Correctas', metric: 'correct', target: 5, rewardIntis: 1, rewardXp: 1, icon: '✅' };
    const xp: QuestDef = { id: 't3', title: 'XP', metric: 'xp', target: 30, rewardIntis: 1, rewardXp: 1, icon: '⚡' };
    const perfect: QuestDef = { id: 't4', title: 'Perfectas', metric: 'perfect', target: 1, rewardIntis: 1, rewardXp: 1, icon: '🌟' };
    const subject: QuestDef = { id: 't5', title: 'Inglés', metric: 'subject', subject: 'ingles', target: 1, rewardIntis: 1, rewardXp: 1, icon: '💬' };

    expect(questProgress(lessons, base)).toBe(1);
    expect(isQuestComplete(lessons, base)).toBe(false);
    expect(questProgress(correct, base)).toBe(5);
    expect(isQuestComplete(correct, base)).toBe(true);
    expect(isQuestComplete(xp, base)).toBe(false);
    expect(isQuestComplete(perfect, base)).toBe(false);
    expect(isQuestComplete(subject, base)).toBe(false);

    const counters = { ...base, lessons: 2, xp: 30, perfect: 1, bySubject: { ...emptyBySubject(), ingles: 1 } };
    expect(isQuestComplete(lessons, counters)).toBe(true);
    expect(isQuestComplete(xp, counters)).toBe(true);
    expect(isQuestComplete(perfect, counters)).toBe(true);
    expect(questProgress(subject, counters)).toBe(1);
    expect(isQuestComplete(subject, counters)).toBe(true);
  });

  it('normaliza los contadores diarios cuando cambia el día', () => {
    const daily = { ...emptyDaily('2026-01-05'), lessons: 3, xp: 45, correct: 20 };
    const same = freshDaily(daily, '2026-01-05');
    expect(same.rolled).toBe(false);
    expect(same.daily).toBe(daily);
    expect(same.daily.lessons).toBe(3);

    const next = freshDaily(daily, '2026-01-06');
    expect(next.rolled).toBe(true);
    expect(next.daily).toEqual(emptyDaily('2026-01-06'));
    expect(next.daily.lessons).toBe(0);
    expect(next.daily.bySubject).toEqual(emptyBySubject());
  });

  it('normaliza los contadores semanales cuando cambia la semana', () => {
    const weekly = { ...emptyWeekly('2026-01-05'), lessons: 4, xp: 60, claimed: true };
    expect(freshWeekly(weekly, '2026-01-05')).toBe(weekly);
    expect(freshWeekly(weekly, '2026-01-11')).toBe(weekly);
    const next = freshWeekly(weekly, '2026-01-12');
    expect(next).toEqual(emptyWeekly('2026-01-12'));
    expect(next.claimed).toBe(false);
  });

  it('el desafío semanal pide 150 XP y premia 80 Intis y 40 XP', () => {
    expect(WEEKLY_QUEST).toMatchObject({ metric: 'xp', target: 150, rewardIntis: 80, rewardXp: 40 });
    expect(isQuestComplete(WEEKLY_QUEST, { ...emptyWeekly('2026-01-05'), xp: 149 })).toBe(false);
    expect(isQuestComplete(WEEKLY_QUEST, { ...emptyWeekly('2026-01-05'), xp: 150 })).toBe(true);
  });
});
