import { describe, expect, it } from 'vitest';
import {
  INTIS_FIRST_TIME,
  INTIS_PER_LESSON,
  INTIS_PERFECT_BONUS,
  STARTER_INTIS,
  XP_PERFECT_BONUS,
  XP_PER_LESSON,
  computeLessonRewards,
  lessonStars,
  profileLevel,
  profileLevelProgress,
} from './economy';

describe('estrellas y recompensas de lección', () => {
  it('da 3 estrellas sin errores, 2 con uno o dos errores y 1 con más', () => {
    expect(lessonStars(0)).toBe(3);
    expect(lessonStars(1)).toBe(2);
    expect(lessonStars(2)).toBe(2);
    expect(lessonStars(3)).toBe(1);
    expect(lessonStars(12)).toBe(1);
  });

  it('calcula XP e Intis con bonus perfecto y de primera vez', () => {
    expect(computeLessonRewards(0, true)).toEqual({ stars: 3, xp: 15, intis: 18 });
    expect(computeLessonRewards(0, false)).toEqual({ stars: 3, xp: 15, intis: 8 });
    expect(computeLessonRewards(1, true)).toEqual({ stars: 2, xp: 10, intis: 15 });
    expect(computeLessonRewards(2, false)).toEqual({ stars: 2, xp: 10, intis: 5 });
    expect(computeLessonRewards(3, true)).toEqual({ stars: 1, xp: 10, intis: 15 });
    expect(computeLessonRewards(5, false)).toEqual({ stars: 1, xp: 10, intis: 5 });
  });

  it('respeta las constantes de economía aprobadas', () => {
    expect(XP_PER_LESSON).toBe(10);
    expect(XP_PERFECT_BONUS).toBe(5);
    expect(INTIS_PER_LESSON).toBe(5);
    expect(INTIS_PERFECT_BONUS).toBe(3);
    expect(INTIS_FIRST_TIME).toBe(10);
    expect(STARTER_INTIS).toBe(40);
  });

  it('una lección perfecta por primera vez da 15 XP y 18 Intis', () => {
    const r = computeLessonRewards(0, true);
    expect(r.xp).toBe(XP_PER_LESSON + XP_PERFECT_BONUS);
    expect(r.intis).toBe(INTIS_PER_LESSON + INTIS_PERFECT_BONUS + INTIS_FIRST_TIME);
  });
});

describe('nivel del perfil', () => {
  it('sube de nivel cada 100 XP', () => {
    expect(profileLevel(0)).toBe(1);
    expect(profileLevel(99)).toBe(1);
    expect(profileLevel(100)).toBe(2);
    expect(profileLevel(250)).toBe(3);
    expect(profileLevel(-50)).toBe(1);
  });

  it('informa el progreso dentro del nivel', () => {
    expect(profileLevelProgress(0)).toEqual({ level: 1, inLevel: 0, needed: 100, ratio: 0 });
    expect(profileLevelProgress(45)).toEqual({ level: 1, inLevel: 45, needed: 100, ratio: 0.45 });
    expect(profileLevelProgress(275)).toEqual({ level: 3, inLevel: 75, needed: 100, ratio: 0.75 });
  });
});
