import type { CourseId, DailyCounters, WeeklyCounters } from '../types';
import { COURSES, COURSE_ORDER } from '../courses';
import { weekStartKey } from './date';

export type QuestMetric = 'lessons' | 'correct' | 'xp' | 'perfect' | 'subject';

export interface QuestDef {
  id: string;
  title: string;
  metric: QuestMetric;
  subject?: CourseId;
  target: number;
  rewardIntis: number;
  rewardXp: number;
  icon: string;
}

export interface QuestCounters {
  lessons: number;
  correct: number;
  xp: number;
  perfect: number;
  bySubject?: Record<CourseId, number>;
}

export const emptyBySubject = (): Record<CourseId, number> => ({
  matematica: 0,
  comunicacion: 0,
  ingles: 0,
  ciencias: 0,
  historia: 0,
});

export const emptyDaily = (date: string): DailyCounters => ({
  date,
  lessons: 0,
  correct: 0,
  xp: 0,
  perfect: 0,
  bySubject: emptyBySubject(),
});

export const emptyWeekly = (weekStart: string): WeeklyCounters => ({
  weekStart,
  lessons: 0,
  correct: 0,
  xp: 0,
  perfect: 0,
  claimed: false,
});

const GROUP_A: QuestDef[] = [
  { id: 'a-lessons-1', title: 'Completa 1 lección', metric: 'lessons', target: 1, rewardIntis: 10, rewardXp: 5, icon: '📚' },
  { id: 'a-lessons-2', title: 'Completa 2 lecciones', metric: 'lessons', target: 2, rewardIntis: 20, rewardXp: 10, icon: '📚' },
  { id: 'a-xp-30', title: 'Gana 30 XP', metric: 'xp', target: 30, rewardIntis: 15, rewardXp: 5, icon: '⚡' },
  { id: 'a-perfect-1', title: 'Completa 1 lección perfecta (3 estrellas)', metric: 'perfect', target: 1, rewardIntis: 20, rewardXp: 10, icon: '🌟' },
];

const GROUP_B: QuestDef[] = [
  { id: 'b-correct-6', title: 'Responde 6 preguntas correctas', metric: 'correct', target: 6, rewardIntis: 15, rewardXp: 5, icon: '✅' },
  { id: 'b-correct-10', title: 'Responde 10 preguntas correctas', metric: 'correct', target: 10, rewardIntis: 20, rewardXp: 10, icon: '✅' },
  { id: 'b-xp-50', title: 'Gana 50 XP', metric: 'xp', target: 50, rewardIntis: 25, rewardXp: 10, icon: '⚡' },
  { id: 'b-lessons-3', title: 'Completa 3 lecciones', metric: 'lessons', target: 3, rewardIntis: 25, rewardXp: 15, icon: '📚' },
];

const GROUP_C: QuestDef[] = COURSE_ORDER.map((subject) => ({
  id: `c-subject-${subject}`,
  title: `Completa 1 lección de ${COURSES[subject].name}`,
  metric: 'subject' as const,
  subject,
  target: 1,
  rewardIntis: 15,
  rewardXp: 5,
  icon: COURSES[subject].emoji,
}));

export const WEEKLY_QUEST: QuestDef = {
  id: 'weekly-xp-150',
  title: 'Gana 150 XP esta semana',
  metric: 'xp',
  target: 150,
  rewardIntis: 80,
  rewardXp: 40,
  icon: '🏆',
};

function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Tres desafíos diarios estables para una fecha (uno fácil, uno medio y uno de un curso). */
export function dailyQuestsFor(dateKey: string): QuestDef[] {
  const h = hashString(dateKey);
  const a = GROUP_A[h % GROUP_A.length];
  const b = GROUP_B[(h >>> 3) % GROUP_B.length];
  const c = GROUP_C[(h >>> 6) % GROUP_C.length];
  return [a, b, c];
}

export function questProgress(def: QuestDef, counters: QuestCounters): number {
  switch (def.metric) {
    case 'lessons':
      return counters.lessons;
    case 'correct':
      return counters.correct;
    case 'xp':
      return counters.xp;
    case 'perfect':
      return counters.perfect;
    case 'subject':
      return def.subject ? (counters.bySubject?.[def.subject] ?? 0) : 0;
  }
}

export function isQuestComplete(def: QuestDef, counters: QuestCounters): boolean {
  return questProgress(def, counters) >= def.target;
}

/** Devuelve los contadores diarios/semanales al día sin mutar el perfil. */
export function freshDaily(daily: DailyCounters, todayKey: string): { daily: DailyCounters; rolled: boolean } {
  if (daily.date === todayKey) return { daily, rolled: false };
  return { daily: emptyDaily(todayKey), rolled: true };
}

export function freshWeekly(weekly: WeeklyCounters, todayKey: string): WeeklyCounters {
  const week = weekStartKey(todayKey);
  if (weekly.weekStart === week) return weekly;
  return emptyWeekly(week);
}
