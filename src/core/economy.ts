export const XP_PER_LESSON = 10;
export const XP_PERFECT_BONUS = 5;
export const INTIS_PER_LESSON = 5;
export const INTIS_PERFECT_BONUS = 3;
export const INTIS_FIRST_TIME = 10;
export const XP_PER_PROFILE_LEVEL = 100;
export const STARTER_INTIS = 40;

/** 3 estrellas sin errores, 2 con uno o dos errores, 1 con más. */
export function lessonStars(mistakes: number): 1 | 2 | 3 {
  if (mistakes <= 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}

export interface LessonReward {
  stars: 1 | 2 | 3;
  xp: number;
  intis: number;
}

export function computeLessonRewards(mistakes: number, firstTime: boolean): LessonReward {
  const stars = lessonStars(mistakes);
  const perfect = stars === 3;
  const xp = XP_PER_LESSON + (perfect ? XP_PERFECT_BONUS : 0);
  const intis = INTIS_PER_LESSON + (perfect ? INTIS_PERFECT_BONUS : 0) + (firstTime ? INTIS_FIRST_TIME : 0);
  return { stars, xp, intis };
}

export function profileLevel(xp: number): number {
  return Math.floor(Math.max(0, xp) / XP_PER_PROFILE_LEVEL) + 1;
}

export function profileLevelProgress(xp: number): { level: number; inLevel: number; needed: number; ratio: number } {
  const safe = Math.max(0, xp);
  const inLevel = safe % XP_PER_PROFILE_LEVEL;
  return { level: profileLevel(safe), inLevel, needed: XP_PER_PROFILE_LEVEL, ratio: inLevel / XP_PER_PROFILE_LEVEL };
}
