import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AvatarConfig, CatalogItem, CourseId, DailyCounters, Grade, Profile, WeeklyCounters } from './types';
import { COURSES, COURSE_ORDER } from './courses';
import { toDateKey, weekStartKey } from './core/date';
import {
  STARTER_INTIS,
  computeLessonRewards,
  profileLevel,
} from './core/economy';
import { advanceStreak, type StreakMilestone } from './core/streak';
import { petLevel, petStageIndex } from './core/pets';
import {
  WEEKLY_QUEST,
  dailyQuestsFor,
  emptyDaily,
  emptyWeekly,
  freshWeekly,
  isQuestComplete,
} from './core/quests';
import { evaluateAchievements, type AchievementDef } from './core/achievements';
import {
  DEFAULT_AVATAR,
  HAIR_COLORS,
  SKIN_TONES,
  STARTER_PET_SPECIES,
  STARTING_INVENTORY,
  getItem,
  isFreeItem,
  isOwned,
} from './data/catalog';
import { generateSalt, hashPin, isValidPin } from './lib/pin';

export interface AchievementUnlocked {
  id: string;
  title: string;
  icon: string;
  desc: string;
  rewardIntis: number;
}

export interface LessonSummary {
  lessonId: string;
  courseId: CourseId;
  firstTime: boolean;
  stars: 1 | 2 | 3;
  baseXp: number;
  baseIntis: number;
  bonusXp: number;
  bonusIntis: number;
  totalXp: number;
  totalIntis: number;
  mistakes: number;
  correct: number;
  streak: {
    current: number;
    best: number;
    increased: boolean;
    shieldUsed: boolean;
    shieldGranted: boolean;
    shields: number;
  };
  pet: {
    xpGained: number;
    evolved: boolean;
    previousStage: number;
    newStage: number;
    leveledUp: boolean;
    level: number;
  };
  milestones: StreakMilestone[];
  questsReady: string[];
  achievements: AchievementUnlocked[];
  profileLevelBefore: number;
  profileLevelAfter: number;
}

export interface ClaimResult {
  ok: boolean;
  reason?: 'missing' | 'claimed' | 'incomplete';
  intis?: number;
  xp?: number;
  title?: string;
  achievements?: AchievementUnlocked[];
  petEvolved?: boolean;
  previousStage?: number;
  newStage?: number;
}

export interface PurchaseResult {
  ok: boolean;
  reason?: 'not-found' | 'owned' | 'exclusive' | 'coins';
  item?: CatalogItem;
  missing?: number;
  achievements?: AchievementUnlocked[];
  petEvolved?: boolean;
  previousStage?: number;
  newStage?: number;
}

export interface ParentSettings {
  pinHash: string | null;
  pinSalt: string | null;
}

interface AppState {
  profiles: Profile[];
  activeProfileId: string | null;
  parent: ParentSettings;
  soundOn: boolean;
  createProfile: (name: string, grade: Grade) => string;
  selectProfile: (id: string | null) => void;
  updateAvatar: (profileId: string, patch: Partial<AvatarConfig>) => void;
  completeLesson: (
    profileId: string,
    courseId: CourseId,
    lessonId: string,
    result: { mistakes: number; correct: number },
  ) => LessonSummary | null;
  addTime: (profileId: string, seconds: number) => void;
  grantExtraMinutes: (profileId: string, minutes: number) => void;
  buyItem: (profileId: string, itemId: string) => PurchaseResult;
  setPetSpecies: (profileId: string, speciesId: string) => void;
  togglePetAccessory: (profileId: string, itemId: string) => void;
  claimDailyQuest: (profileId: string, questId: string) => ClaimResult;
  claimWeeklyQuest: (profileId: string) => ClaimResult;
  setDailyLimit: (profileId: string, minutes: number) => void;
  resetProgress: (profileId: string) => void;
  deleteProfile: (profileId: string) => void;
  setParentPin: (pin: string | null) => Promise<void>;
  setSoundOn: (on: boolean) => void;
  importData: (json: unknown) => { ok: boolean; error?: string };
}

function newProfile(name: string, grade: Grade): Profile {
  const today = toDateKey();
  return {
    id: `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim().slice(0, 20) || 'Explorador',
    grade,
    createdAt: new Date().toISOString(),
    avatar: { ...DEFAULT_AVATAR },
    xp: 0,
    intis: STARTER_INTIS,
    streak: {
      current: 0,
      best: 0,
      lastActiveDate: null,
      shields: 0,
      lastShieldWeek: null,
      claimedMilestones: [],
    },
    pet: { species: STARTER_PET_SPECIES, xp: 0, equipped: [] },
    inventory: [...STARTING_INVENTORY],
    progress: {},
    daily: emptyDaily(today),
    weekly: emptyWeekly(weekStartKey(today)),
    dailyClaimed: [],
    achievements: [],
    stats: { lessonsCompleted: 0, correctAnswers: 0, perfectLessons: 0, totalTimeSeconds: 0, intisEarned: 0 },
    timeByDay: {},
    xpByDay: {},
    extraMinutesByDay: {},
    dailyLimitMin: 30,
  };
}

function toUnlocked(defs: AchievementDef[]): AchievementUnlocked[] {
  return defs.map((a) => ({ id: a.id, title: a.title, icon: a.icon, desc: a.desc, rewardIntis: a.rewardIntis }));
}

/** Desbloquea logros pendientes y suma sus Intis de premio. */
function applyAchievements(p: Profile): { profile: Profile; unlocked: AchievementUnlocked[] } {
  const newly = evaluateAchievements(p);
  if (!newly.length) return { profile: p, unlocked: [] };
  const reward = newly.reduce((sum, a) => sum + a.rewardIntis, 0);
  const unlocked = toUnlocked(newly);
  return {
    profile: {
      ...p,
      achievements: [...p.achievements, ...newly.map((a) => a.id)],
      intis: p.intis + reward,
      stats: { ...p.stats, intisEarned: p.stats.intisEarned + reward },
    },
    unlocked,
  };
}

function updateProfile(profiles: Profile[], profileId: string, updater: (p: Profile) => Profile): Profile[] {
  return profiles.map((p) => (p.id === profileId ? updater(p) : p));
}

const PIN_SALT_FALLBACK = 'sumaq-local';

async function computePin(pin: string, salt: string): Promise<{ pinHash: string; pinSalt: string }> {
  const pinSalt = salt || generateSalt();
  const pinHash = await hashPin(pin, pinSalt);
  return { pinHash, pinSalt };
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function normalizeImportedProfile(raw: unknown): Profile | null {
  const data = asRecord(raw);
  if (!data) return null;
  const name = typeof data.name === 'string' && data.name.trim() ? data.name.trim().slice(0, 20) : null;
  const grade = [1, 2, 3, 4, 5].includes(Number(data.grade)) ? (Number(data.grade) as Grade) : null;
  if (!name || !grade) return null;
  const base = newProfile(name, grade);
  const streak = asRecord(data.streak);
  const pet = asRecord(data.pet);
  const stats = asRecord(data.stats);
  const daily = asRecord(data.daily);
  const weekly = asRecord(data.weekly);
  const avatar = asRecord(data.avatar);
  const numberOr = (value: unknown, fallback: number): number => (typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : fallback);
  const stringArray = (value: unknown, fallback: string[]): string[] =>
    Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : fallback;
  const numberMap = (value: unknown): Record<string, number> => {
    const rec = asRecord(value);
    if (!rec) return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(rec)) if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    return out;
  };
  return {
    ...base,
    id: typeof data.id === 'string' && data.id ? data.id : base.id,
    name,
    grade,
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : base.createdAt,
    avatar: { ...base.avatar, ...(avatar ?? {}) } as AvatarConfig,
    xp: numberOr(data.xp, 0),
    intis: numberOr(data.intis, base.intis),
    streak: {
      ...base.streak,
      ...(streak ?? {}),
      current: numberOr(streak?.current, 0),
      best: numberOr(streak?.best, 0),
      shields: numberOr(streak?.shields, 0),
      claimedMilestones: Array.isArray(streak?.claimedMilestones)
        ? (streak!.claimedMilestones as unknown[]).filter((x): x is number => typeof x === 'number')
        : [],
    },
    pet: {
      species: typeof pet?.species === 'string' ? pet.species : base.pet.species,
      xp: numberOr(pet?.xp, 0),
      equipped: stringArray(pet?.equipped, []),
    },
    inventory: Array.from(new Set([...STARTING_INVENTORY, ...stringArray(data.inventory, [])])),
    progress: (asRecord(data.progress) ?? {}) as Profile['progress'],
    daily: daily
      ? {
          ...base.daily,
          ...daily,
          date: typeof daily.date === 'string' ? daily.date : base.daily.date,
          bySubject: { ...base.daily.bySubject, ...(asRecord(daily.bySubject) ?? {}) },
        }
      : base.daily,
    weekly: weekly ? ({ ...base.weekly, ...weekly } as WeeklyCounters) : base.weekly,
    dailyClaimed: stringArray(data.dailyClaimed, []),
    achievements: stringArray(data.achievements, []),
    stats: { ...base.stats, ...(stats ?? {}) },
    timeByDay: numberMap(data.timeByDay),
    xpByDay: numberMap(data.xpByDay),
    extraMinutesByDay: numberMap(data.extraMinutesByDay),
    dailyLimitMin: numberOr(data.dailyLimitMin, base.dailyLimitMin),
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeProfileId: null,
      parent: { pinHash: null, pinSalt: null },
      soundOn: true,

      createProfile: (name, grade) => {
        const profile = newProfile(name, grade);
        set((state) => ({ profiles: [...state.profiles, profile], activeProfileId: profile.id }));
        return profile.id;
      },

      selectProfile: (id) => set({ activeProfileId: id }),

      updateAvatar: (profileId, patch) => {
        set((state) => ({
          profiles: updateProfile(state.profiles, profileId, (p) => {
            const next: AvatarConfig = { ...p.avatar };
            if (patch.skin !== undefined && SKIN_TONES.some((s) => s.id === patch.skin)) next.skin = patch.skin;
            if (patch.hairColor !== undefined && HAIR_COLORS.some((c) => c.id === patch.hairColor)) next.hairColor = patch.hairColor;
            if (patch.hair !== undefined) {
              const item = getItem(patch.hair);
              if (item?.category === 'hair' && isOwned(p, item.id)) next.hair = item.id;
            }
            if (patch.outfit !== undefined) {
              const item = getItem(patch.outfit);
              if (item?.category === 'outfit' && isOwned(p, item.id)) next.outfit = item.id;
            }
            if (patch.background !== undefined) {
              const item = getItem(patch.background);
              if (item?.category === 'background' && isOwned(p, item.id)) next.background = item.id;
            }
            if (patch.accessory !== undefined) {
              if (patch.accessory === null) next.accessory = null;
              else {
                const item = getItem(patch.accessory);
                if (item?.category === 'accessory' && isOwned(p, item.id)) next.accessory = item.id;
              }
            }
            return { ...p, avatar: next };
          }),
        }));
      },

      completeLesson: (profileId, courseId, lessonId, result) => {
        const state = get();
        const p0 = state.profiles.find((p) => p.id === profileId);
        if (!p0) return null;

        const today = toDateKey();
        const week = weekStartKey(today);
        const rolledDaily = p0.daily.date !== today;
        const dailyBase: DailyCounters = rolledDaily ? emptyDaily(today) : p0.daily;
        const dailyClaimed = rolledDaily ? [] : [...p0.dailyClaimed];
        const weeklyBase: WeeklyCounters = p0.weekly.weekStart === week ? p0.weekly : emptyWeekly(week);

        const prevProgress = p0.progress[lessonId];
        const firstTime = !prevProgress?.completed;
        const reward = computeLessonRewards(result.mistakes, firstTime);
        const perfect = reward.stars === 3;
        const streakRes = advanceStreak(p0.streak, today);

        const milestoneIntis = streakRes.newMilestones.reduce((s, m) => s + m.intis, 0);
        const milestoneXp = streakRes.newMilestones.reduce((s, m) => s + m.xp, 0);
        const milestoneItems = streakRes.newMilestones.flatMap((m) => m.items);
        const xpGain = reward.xp + milestoneXp;
        const prevPetStage = petStageIndex(p0.pet.xp);
        const prevPetLevel = petLevel(p0.pet.xp);

        let p: Profile = {
          ...p0,
          xp: p0.xp + xpGain,
          intis: p0.intis + reward.intis + milestoneIntis,
          streak: streakRes.streak,
          pet: { ...p0.pet, xp: p0.pet.xp + xpGain },
          inventory: Array.from(new Set([...p0.inventory, ...milestoneItems])),
          progress: {
            ...p0.progress,
            [lessonId]: {
              completed: true,
              stars: Math.max(prevProgress?.stars ?? 0, reward.stars),
              attempts: (prevProgress?.attempts ?? 0) + 1,
            },
          },
          daily: {
            date: dailyBase.date,
            lessons: dailyBase.lessons + 1,
            correct: dailyBase.correct + result.correct,
            xp: dailyBase.xp + reward.xp,
            perfect: dailyBase.perfect + (perfect ? 1 : 0),
            bySubject: { ...dailyBase.bySubject, [courseId]: dailyBase.bySubject[courseId] + 1 },
          },
          weekly: {
            ...weeklyBase,
            lessons: weeklyBase.lessons + 1,
            correct: weeklyBase.correct + result.correct,
            xp: weeklyBase.xp + reward.xp,
            perfect: weeklyBase.perfect + (perfect ? 1 : 0),
          },
          dailyClaimed,
          stats: {
            ...p0.stats,
            lessonsCompleted: p0.stats.lessonsCompleted + 1,
            correctAnswers: p0.stats.correctAnswers + result.correct,
            perfectLessons: p0.stats.perfectLessons + (perfect ? 1 : 0),
            intisEarned: p0.stats.intisEarned + reward.intis + milestoneIntis,
          },
          xpByDay: { ...p0.xpByDay, [today]: (p0.xpByDay[today] ?? 0) + xpGain },
        };

        const achieved = applyAchievements(p);
        p = achieved.profile;

        set({ profiles: updateProfile(state.profiles, profileId, () => p) });

        const readyQuests = dailyQuestsFor(today)
          .filter((q) => isQuestComplete(q, p.daily) && !p.dailyClaimed.includes(q.id))
          .map((q) => q.id);

        const newPetStage = petStageIndex(p.pet.xp);
        return {
          lessonId,
          courseId,
          firstTime,
          stars: reward.stars,
          baseXp: reward.xp,
          baseIntis: reward.intis,
          bonusXp: milestoneXp,
          bonusIntis: milestoneIntis + achieved.unlocked.reduce((s, a) => s + a.rewardIntis, 0),
          totalXp: reward.xp + milestoneXp,
          totalIntis: reward.intis + milestoneIntis + achieved.unlocked.reduce((s, a) => s + a.rewardIntis, 0),
          mistakes: result.mistakes,
          correct: result.correct,
          streak: {
            current: streakRes.streak.current,
            best: streakRes.streak.best,
            increased: streakRes.streak.current > p0.streak.current,
            shieldUsed: streakRes.shieldUsed,
            shieldGranted: streakRes.shieldGranted,
            shields: streakRes.streak.shields,
          },
          pet: {
            xpGained: xpGain,
            evolved: newPetStage > prevPetStage,
            previousStage: prevPetStage,
            newStage: newPetStage,
            leveledUp: petLevel(p.pet.xp) > prevPetLevel,
            level: petLevel(p.pet.xp),
          },
          milestones: streakRes.newMilestones,
          questsReady: readyQuests,
          achievements: achieved.unlocked,
          profileLevelBefore: profileLevel(p0.xp),
          profileLevelAfter: profileLevel(p.xp),
        };
      },

      addTime: (profileId, seconds) => {
        const today = toDateKey();
        set((state) => ({
          profiles: updateProfile(state.profiles, profileId, (p) => {
            const merged = { ...p.timeByDay, [today]: (p.timeByDay[today] ?? 0) + seconds };
            const recent = Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b)).slice(-21));
            return {
              ...p,
              stats: { ...p.stats, totalTimeSeconds: p.stats.totalTimeSeconds + seconds },
              timeByDay: recent,
            };
          }),
        }));
      },

      grantExtraMinutes: (profileId, minutes) => {
        const today = toDateKey();
        set((state) => ({
          profiles: updateProfile(state.profiles, profileId, (p) => {
            const merged = { ...p.extraMinutesByDay, [today]: (p.extraMinutesByDay[today] ?? 0) + minutes };
            const recent = Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b)).slice(-7));
            return { ...p, extraMinutesByDay: recent };
          }),
        }));
      },

      buyItem: (profileId, itemId) => {
        const state = get();
        const p0 = state.profiles.find((p) => p.id === profileId);
        const item = getItem(itemId);
        if (!p0 || !item) return { ok: false, reason: 'not-found' };
        if (isOwned(p0, itemId)) return { ok: false, reason: 'owned' };
        if (item.streakReward) return { ok: false, reason: 'exclusive' };
        if (p0.intis < item.price) return { ok: false, reason: 'coins', missing: item.price - p0.intis };

        const prevPetStage = petStageIndex(p0.pet.xp);
        let p: Profile = { ...p0, intis: p0.intis - item.price, inventory: [...p0.inventory, itemId] };
        if (item.category === 'outfit') p = { ...p, avatar: { ...p.avatar, outfit: itemId } };
        if (item.category === 'hair') p = { ...p, avatar: { ...p.avatar, hair: itemId } };
        if (item.category === 'accessory') p = { ...p, avatar: { ...p.avatar, accessory: itemId } };
        if (item.category === 'background') p = { ...p, avatar: { ...p.avatar, background: itemId } };
        if (item.category === 'pet') p = { ...p, pet: { ...p.pet, species: itemId } };
        if (item.category === 'petAccessory' && !p.pet.equipped.includes(itemId)) {
          p = { ...p, pet: { ...p.pet, equipped: [...p.pet.equipped, itemId] } };
        }
        const achieved = applyAchievements(p);
        p = achieved.profile;

        set({ profiles: updateProfile(state.profiles, profileId, () => p) });
        return {
          ok: true,
          item,
          achievements: achieved.unlocked,
          petEvolved: petStageIndex(p.pet.xp) > prevPetStage,
          previousStage: prevPetStage,
          newStage: petStageIndex(p.pet.xp),
        };
      },

      setPetSpecies: (profileId, speciesId) => {
        set((state) => ({
          profiles: updateProfile(state.profiles, profileId, (p) => {
            const item = getItem(speciesId);
            if (item?.category !== 'pet' || !isOwned(p, speciesId)) return p;
            return { ...p, pet: { ...p.pet, species: speciesId } };
          }),
        }));
      },

      togglePetAccessory: (profileId, itemId) => {
        set((state) => ({
          profiles: updateProfile(state.profiles, profileId, (p) => {
            const item = getItem(itemId);
            if (item?.category !== 'petAccessory' || !isOwned(p, itemId)) return p;
            const equipped = p.pet.equipped.includes(itemId)
              ? p.pet.equipped.filter((id) => id !== itemId)
              : [...p.pet.equipped, itemId];
            return { ...p, pet: { ...p.pet, equipped } };
          }),
        }));
      },

      claimDailyQuest: (profileId, questId) => {
        const state = get();
        const p0 = state.profiles.find((p) => p.id === profileId);
        if (!p0) return { ok: false, reason: 'missing' };

        const today = toDateKey();
        const rolled = p0.daily.date !== today;
        const daily = rolled ? emptyDaily(today) : p0.daily;
        const claimed = rolled ? [] : p0.dailyClaimed;
        const def = dailyQuestsFor(today).find((q) => q.id === questId);
        if (!def) return { ok: false, reason: 'missing' };
        if (claimed.includes(questId)) return { ok: false, reason: 'claimed' };
        if (!isQuestComplete(def, daily)) return { ok: false, reason: 'incomplete' };

        const prevStage = petStageIndex(p0.pet.xp);
        let p: Profile = {
          ...p0,
          xp: p0.xp + def.rewardXp,
          intis: p0.intis + def.rewardIntis,
          pet: { ...p0.pet, xp: p0.pet.xp + def.rewardXp },
          daily,
          dailyClaimed: [...claimed, questId],
          weekly: freshWeekly(p0.weekly, today),
          stats: { ...p0.stats, intisEarned: p0.stats.intisEarned + def.rewardIntis },
          xpByDay: { ...p0.xpByDay, [today]: (p0.xpByDay[today] ?? 0) + def.rewardXp },
        };
        const achieved = applyAchievements(p);
        p = achieved.profile;
        set({ profiles: updateProfile(state.profiles, profileId, () => p) });
        const newStage = petStageIndex(p.pet.xp);
        return {
          ok: true,
          intis: def.rewardIntis,
          xp: def.rewardXp,
          title: def.title,
          achievements: achieved.unlocked,
          petEvolved: newStage > prevStage,
          previousStage: prevStage,
          newStage,
        };
      },

      claimWeeklyQuest: (profileId) => {
        const state = get();
        const p0 = state.profiles.find((p) => p.id === profileId);
        if (!p0) return { ok: false, reason: 'missing' };

        const today = toDateKey();
        const weekly = freshWeekly(p0.weekly, today);
        if (weekly.claimed) return { ok: false, reason: 'claimed' };
        if (!isQuestComplete(WEEKLY_QUEST, weekly)) return { ok: false, reason: 'incomplete' };

        const prevStage = petStageIndex(p0.pet.xp);
        let p: Profile = {
          ...p0,
          xp: p0.xp + WEEKLY_QUEST.rewardXp,
          intis: p0.intis + WEEKLY_QUEST.rewardIntis,
          pet: { ...p0.pet, xp: p0.pet.xp + WEEKLY_QUEST.rewardXp },
          weekly: { ...weekly, claimed: true },
          daily: p0.daily.date === today ? p0.daily : emptyDaily(today),
          dailyClaimed: p0.daily.date === today ? p0.dailyClaimed : [],
          stats: { ...p0.stats, intisEarned: p0.stats.intisEarned + WEEKLY_QUEST.rewardIntis },
          xpByDay: { ...p0.xpByDay, [today]: (p0.xpByDay[today] ?? 0) + WEEKLY_QUEST.rewardXp },
        };
        const achieved = applyAchievements(p);
        p = achieved.profile;
        set({ profiles: updateProfile(state.profiles, profileId, () => p) });
        const newStage = petStageIndex(p.pet.xp);
        return {
          ok: true,
          intis: WEEKLY_QUEST.rewardIntis,
          xp: WEEKLY_QUEST.rewardXp,
          title: WEEKLY_QUEST.title,
          achievements: achieved.unlocked,
          petEvolved: newStage > prevStage,
          previousStage: prevStage,
          newStage,
        };
      },

      setDailyLimit: (profileId, minutes) => {
        set((state) => ({
          profiles: updateProfile(state.profiles, profileId, (p) => ({
            ...p,
            dailyLimitMin: Math.max(0, Math.round(minutes)),
          })),
        }));
      },

      resetProgress: (profileId) => {
        set((state) => ({
          profiles: state.profiles.map((p) => {
            if (p.id !== profileId) return p;
            const fresh = newProfile(p.name, p.grade);
            return { ...fresh, id: p.id, createdAt: p.createdAt };
          }),
        }));
      },

      deleteProfile: (profileId) => {
        set((state) => ({
          profiles: state.profiles.filter((p) => p.id !== profileId),
          activeProfileId: state.activeProfileId === profileId ? null : state.activeProfileId,
        }));
      },

      setParentPin: async (pin) => {
        if (pin === null) {
          set({ parent: { pinHash: null, pinSalt: null } });
          return;
        }
        if (!isValidPin(pin)) throw new Error('El PIN debe tener 4 dígitos.');
        const parent = await computePin(pin, '');
        set({ parent });
      },

      setSoundOn: (on) => set({ soundOn: on }),

      importData: (json) => {
        const data = asRecord(json);
        if (!data) return { ok: false, error: 'El archivo no tiene el formato de Sumaq.' };
        const source = data.state ?? data; // admite tanto la copia completa como el estado exportado
        const rec = asRecord(source);
        const rawProfiles = rec && Array.isArray(rec.profiles) ? rec.profiles : null;
        if (!rec || !rawProfiles) return { ok: false, error: 'No se encontraron perfiles en el respaldo.' };
        const profiles = rawProfiles.map(normalizeImportedProfile).filter((p): p is Profile => p !== null);
        if (!profiles.length) return { ok: false, error: 'Los perfiles del respaldo no son válidos.' };
        const rawParent = asRecord(rec.parent);
        const rawActive = typeof rec.activeProfileId === 'string' && profiles.some((p) => p.id === rec.activeProfileId) ? rec.activeProfileId : null;
        set({
          profiles,
          activeProfileId: rawActive,
          parent: {
            pinHash: typeof rawParent?.pinHash === 'string' ? rawParent.pinHash : null,
            pinSalt: typeof rawParent?.pinSalt === 'string' ? rawParent.pinSalt : null,
          },
          soundOn: typeof rec.soundOn === 'boolean' ? rec.soundOn : true,
        });
        return { ok: true };
      },
    }),
    {
      name: 'sumaq-v1',
      version: 1,
      partialize: (state) => ({
        profiles: state.profiles,
        activeProfileId: state.activeProfileId,
        parent: state.parent,
        soundOn: state.soundOn,
      }),
    },
  ),
);

/** Datos que se exportan en el respaldo (coinciden con lo que se guarda). */
export function exportState(): unknown {
  const s = getPersistedSnapshot();
  return {
    app: 'sumaq',
    exportedAt: new Date().toISOString(),
    state: {
      profiles: s.profiles,
      activeProfileId: s.activeProfileId,
      parent: s.parent,
      soundOn: s.soundOn,
    },
  };
}

function getPersistedSnapshot(): Pick<AppState, 'profiles' | 'activeProfileId' | 'parent' | 'soundOn'> {
  const s = useAppStore.getState();
  return { profiles: s.profiles, activeProfileId: s.activeProfileId, parent: s.parent, soundOn: s.soundOn };
}

export const PIN_FALLBACK_SALT = PIN_SALT_FALLBACK;
export { COURSE_ORDER, COURSES };
