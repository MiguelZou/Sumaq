export const PET_XP_PER_LEVEL = 40;
/** Nivel de mascota en el que empieza cada etapa: cría, joven y guardiana. */
export const PET_STAGE_LEVELS = [1, 3, 6] as const;
export const MAX_PET_STAGE = 2;

export function petLevel(xp: number): number {
  return Math.floor(Math.max(0, xp) / PET_XP_PER_LEVEL) + 1;
}

export function petStageIndex(xp: number): number {
  const level = petLevel(xp);
  if (level >= PET_STAGE_LEVELS[2]) return 2;
  if (level >= PET_STAGE_LEVELS[1]) return 1;
  return 0;
}

export interface PetProgress {
  level: number;
  stage: number;
  inLevel: number;
  levelProgress: number;
  nextStageLevel: number | null;
  xpToNextStage: number;
  stageProgress: number;
}

export function petProgress(xp: number): PetProgress {
  const safe = Math.max(0, xp);
  const level = petLevel(safe);
  const stage = petStageIndex(safe);
  const inLevel = safe % PET_XP_PER_LEVEL;
  const nextStageLevel = stage < MAX_PET_STAGE ? PET_STAGE_LEVELS[stage + 1] : null;
  const nextStageXp = nextStageLevel ? (nextStageLevel - 1) * PET_XP_PER_LEVEL : null;
  const stageStartXp = (PET_STAGE_LEVELS[stage] - 1) * PET_XP_PER_LEVEL;
  const stageProgress = nextStageXp ? Math.min(1, Math.max(0, (safe - stageStartXp) / (nextStageXp - stageStartXp))) : 1;
  return {
    level,
    stage,
    inLevel,
    levelProgress: inLevel / PET_XP_PER_LEVEL,
    nextStageLevel,
    xpToNextStage: nextStageXp ? Math.max(0, nextStageXp - safe) : 0,
    stageProgress,
  };
}
