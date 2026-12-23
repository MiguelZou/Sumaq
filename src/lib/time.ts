import type { Profile } from '../types';
import { toDateKey } from '../core/date';

type LimitInfo = Pick<Profile, 'dailyLimitMin' | 'timeByDay' | 'extraMinutesByDay'>;

/** Segundos permitidos hoy. 0 significa sin límite. */
export function limitSecondsToday(profile: LimitInfo, today: string = toDateKey()): number {
  if (profile.dailyLimitMin <= 0) return 0;
  const extra = profile.extraMinutesByDay[today] ?? 0;
  return profile.dailyLimitMin * 60 + extra * 60;
}

export function secondsUsedToday(profile: Pick<Profile, 'timeByDay'>, today: string = toDateKey()): number {
  return profile.timeByDay[today] ?? 0;
}

export function isLimitReached(profile: LimitInfo, today: string = toDateKey()): boolean {
  const limit = limitSecondsToday(profile, today);
  return limit > 0 && secondsUsedToday(profile, today) >= limit;
}

/** "12 min 05 s" o "45 s". */
export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  if (minutes <= 0) return `${seconds} s`;
  return `${minutes} min ${String(seconds).padStart(2, '0')} s`;
}

export function formatMinutesShort(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  if (safe < 60) return `${safe} s`;
  const minutes = Math.round(safe / 60);
  return `${minutes} min`;
}
