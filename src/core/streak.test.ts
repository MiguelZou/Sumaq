import { describe, expect, it } from 'vitest';
import { addDays, weekStartKey } from './date';
import { STREAK_MILESTONES, advanceStreak, emptyStreak, milestoneFor, nextMilestone } from './streak';

// 2026-01-05 es lunes.
const MONDAY = '2026-01-05';

describe('racha diaria', () => {
  it('empieza en 1 el primer día activo y regala el escudo semanal', () => {
    const r = advanceStreak(emptyStreak(), MONDAY);
    expect(r.streak.current).toBe(1);
    expect(r.streak.best).toBe(1);
    expect(r.streak.lastActiveDate).toBe(MONDAY);
    expect(r.streak.shields).toBe(1);
    expect(r.shieldGranted).toBe(true);
    expect(r.shieldUsed).toBe(false);
    expect(r.newMilestones).toEqual([]);
  });

  it('no aumenta dos veces el mismo día ni vuelve a regalar escudo en la misma semana', () => {
    const first = advanceStreak(emptyStreak(), MONDAY);
    const again = advanceStreak(first.streak, MONDAY);
    expect(again.streak.current).toBe(1);
    expect(again.shieldGranted).toBe(false);
    expect(again.streak.shields).toBe(1);
  });

  it('aumenta con días consecutivos', () => {
    let state = emptyStreak();
    const days = ['2026-01-05', '2026-01-06', '2026-01-07', '2026-01-08'];
    let last = advanceStreak(state, days[0]);
    for (const d of days.slice(1)) last = advanceStreak(last.streak, d);
    expect(last.streak.current).toBe(4);
    expect(last.streak.best).toBe(4);
  });

  it('reinicia la racha si se salta más de un día sin escudo', () => {
    const d1 = advanceStreak(emptyStreak(), '2026-01-05');
    // Simula que no quedan escudos.
    const noShields = { ...d1.streak, shields: 0 };
    const afterGap = advanceStreak(noShields, '2026-01-08');
    expect(afterGap.shieldUsed).toBe(false);
    expect(afterGap.streak.current).toBe(1);
    expect(afterGap.streak.best).toBe(1);
  });

  it('un escudo protege automáticamente un día perdido (gap de 2)', () => {
    const d1 = advanceStreak(emptyStreak(), '2026-01-05');
    const d2 = advanceStreak(d1.streak, '2026-01-06');
    expect(d2.streak.current).toBe(2);
    const d4 = advanceStreak(d2.streak, '2026-01-08'); // falta el miércoles 7
    expect(d4.shieldUsed).toBe(true);
    expect(d4.streak.current).toBe(3);
    expect(d4.streak.shields).toBe(0);
    expect(d4.streak.lastActiveDate).toBe('2026-01-08');
  });

  it('regala como máximo 2 escudos y solo uno por semana', () => {
    // Semana 1: queda en 1 escudo.
    const w1 = advanceStreak(emptyStreak(), '2026-01-05');
    expect(w1.streak.shields).toBe(1);
    // Semana 2: se suma el segundo escudo.
    const w2 = advanceStreak(w1.streak, '2026-01-12');
    expect(w2.streak.shields).toBe(2);
    expect(w2.shieldGranted).toBe(true);
    // Semana 3: ya tiene 2, no recibe más.
    const w3 = advanceStreak(w2.streak, '2026-01-19');
    expect(w3.streak.shields).toBe(2);
    expect(w3.shieldGranted).toBe(false);
  });

  it('el escudo semanal también se revisa al volver en una semana nueva', () => {
    const state = { ...emptyStreak(), current: 5, best: 5, lastActiveDate: '2026-01-10', shields: 0, lastShieldWeek: '2026-01-05' };
    // 2026-01-12 es lunes de la semana siguiente; gap de 2 días (falta el domingo 11):
    // primero se regala el escudo semanal y luego se usa para proteger la racha.
    const r = advanceStreak(state, '2026-01-12');
    expect(r.shieldGranted).toBe(true);
    expect(r.shieldUsed).toBe(true);
    expect(r.streak.shields).toBe(0);
    expect(r.streak.current).toBe(6);
  });
});

describe('hitos de racha', () => {
  it('entrega cada hito una sola vez en los días 3, 7, 14 y 30', () => {
    let state = emptyStreak();
    const milestonesByDay = new Map<number, number[]>();
    const start = '2026-01-05';
    for (let i = 0; i < 35; i++) {
      const r = advanceStreak(state, addDays(start, i));
      state = r.streak;
      milestonesByDay.set(i + 1, r.newMilestones.map((m) => m.days));
    }

    expect(milestonesByDay.get(3)).toEqual([3]);
    expect(milestonesByDay.get(7)).toEqual([7]);
    expect(milestonesByDay.get(14)).toEqual([14]);
    expect(milestonesByDay.get(30)).toEqual([30]);
    for (let day = 1; day <= 35; day++) {
      if (![3, 7, 14, 30].includes(day)) expect(milestonesByDay.get(day)).toEqual([]);
    }
    expect(state.current).toBe(35);
    expect(state.claimedMilestones).toEqual([3, 7, 14, 30]);
  });

  it('los hitos incluyen los artículos exclusivos y recompensas pactadas', () => {
    expect(milestoneFor(3)).toMatchObject({ intis: 30, xp: 10, items: [] });
    expect(milestoneFor(7)).toMatchObject({ intis: 60, xp: 20, items: ['outfit_inti'] });
    expect(milestoneFor(14)).toMatchObject({ intis: 100, xp: 30, items: ['pacc_guardian'] });
    expect(milestoneFor(30)).toMatchObject({ intis: 200, xp: 50, items: ['bg_inti'] });
    expect(STREAK_MILESTONES.map((m) => m.days)).toEqual([3, 7, 14, 30]);
  });

  it('nextMilestone devuelve el siguiente hito o null si ya están todos', () => {
    expect(nextMilestone(0)?.days).toBe(3);
    expect(nextMilestone(2)?.days).toBe(3);
    expect(nextMilestone(3)?.days).toBe(7);
    expect(nextMilestone(13)?.days).toBe(14);
    expect(nextMilestone(29)?.days).toBe(30);
    expect(nextMilestone(30)).toBeNull();
    expect(nextMilestone(100)).toBeNull();
  });

  it('weekStartKey devuelve el lunes de la semana', () => {
    expect(weekStartKey('2026-01-05')).toBe('2026-01-05');
    expect(weekStartKey('2026-01-11')).toBe('2026-01-05');
    expect(weekStartKey('2026-01-12')).toBe('2026-01-12');
  });
});
