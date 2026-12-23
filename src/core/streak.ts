import type { StreakState } from '../types';
import { daysBetween, weekStartKey } from './date';

export interface StreakMilestone {
  days: number;
  title: string;
  intis: number;
  xp: number;
  items: string[];
}

export const STREAK_MILESTONES: StreakMilestone[] = [
  { days: 3, title: 'Cofre de 3 días', intis: 30, xp: 10, items: [] },
  { days: 7, title: 'Traje del Sol', intis: 60, xp: 20, items: ['outfit_inti'] },
  { days: 14, title: 'Aura de guardiana', intis: 100, xp: 30, items: ['pacc_guardian'] },
  { days: 30, title: 'Amanecer andino', intis: 200, xp: 50, items: ['bg_inti'] },
];

export const emptyStreak = (): StreakState => ({
  current: 0,
  best: 0,
  lastActiveDate: null,
  shields: 0,
  lastShieldWeek: null,
  claimedMilestones: [],
});

export function nextMilestone(current: number): StreakMilestone | null {
  return STREAK_MILESTONES.find((m) => m.days > current) ?? null;
}

export function milestoneFor(days: number): StreakMilestone | undefined {
  return STREAK_MILESTONES.find((m) => m.days === days);
}

export interface StreakResult {
  streak: StreakState;
  shieldUsed: boolean;
  shieldGranted: boolean;
  newMilestones: StreakMilestone[];
}

/**
 * Actualiza la racha al completar una lección.
 * - Cada semana (lunes) se regala 1 escudo si hay espacio (máximo 2).
 * - El escudo protege automáticamente un día perdido.
 * - Los hitos de racha se reclaman una sola vez por perfil.
 */
export function advanceStreak(state: StreakState, todayKey: string): StreakResult {
  const next: StreakState = { ...state, claimedMilestones: [...state.claimedMilestones] };
  let shieldUsed = false;
  let shieldGranted = false;

  const week = weekStartKey(todayKey);
  if (next.lastShieldWeek !== week) {
    if (next.shields < 2) {
      next.shields += 1;
      shieldGranted = true;
    }
    next.lastShieldWeek = week;
  }

  if (next.lastActiveDate !== todayKey) {
    if (!next.lastActiveDate) {
      next.current = 1;
    } else {
      const gap = daysBetween(next.lastActiveDate, todayKey);
      if (gap === 1) {
        next.current += 1;
      } else if (gap === 2 && next.shields > 0) {
        next.shields -= 1;
        shieldUsed = true;
        next.current += 1;
      } else {
        next.current = 1;
      }
    }
    next.lastActiveDate = todayKey;
    next.best = Math.max(next.best, next.current);
  }

  const newMilestones = STREAK_MILESTONES.filter((m) => next.current >= m.days && !next.claimedMilestones.includes(m.days));
  next.claimedMilestones.push(...newMilestones.map((m) => m.days));

  return { streak: next, shieldUsed, shieldGranted, newMilestones };
}
