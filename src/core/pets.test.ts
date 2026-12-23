import { describe, expect, it } from 'vitest';
import { MAX_PET_STAGE, PET_STAGE_LEVELS, PET_XP_PER_LEVEL, petLevel, petProgress, petStageIndex } from './pets';

describe('mascota', () => {
  it('sube de nivel cada 40 XP', () => {
    expect(PET_XP_PER_LEVEL).toBe(40);
    expect(petLevel(0)).toBe(1);
    expect(petLevel(39)).toBe(1);
    expect(petLevel(40)).toBe(2);
    expect(petLevel(80)).toBe(3);
    expect(petLevel(250)).toBe(7);
  });

  it('evoluciona en los niveles 1, 3 y 6 (XP 0, 80 y 200)', () => {
    expect(PET_STAGE_LEVELS).toEqual([1, 3, 6]);
    expect(MAX_PET_STAGE).toBe(2);
    expect(petStageIndex(0)).toBe(0);
    expect(petStageIndex(79)).toBe(0);
    expect(petStageIndex(80)).toBe(1);
    expect(petStageIndex(120)).toBe(1);
    expect(petStageIndex(199)).toBe(1);
    expect(petStageIndex(200)).toBe(2);
    expect(petStageIndex(999)).toBe(2);
  });

  it('calcula el progreso de la etapa actual', () => {
    expect(petProgress(0)).toMatchObject({
      level: 1,
      stage: 0,
      inLevel: 0,
      levelProgress: 0,
      nextStageLevel: 3,
      xpToNextStage: 80,
      stageProgress: 0,
    });
    expect(petProgress(40)).toMatchObject({
      level: 2,
      stage: 0,
      inLevel: 0,
      levelProgress: 0,
      nextStageLevel: 3,
      xpToNextStage: 40,
      stageProgress: 0.5,
    });
    expect(petProgress(80)).toMatchObject({
      level: 3,
      stage: 1,
      inLevel: 0,
      nextStageLevel: 6,
      xpToNextStage: 120,
      stageProgress: 0,
    });
    expect(petProgress(140)).toMatchObject({ level: 4, stage: 1, xpToNextStage: 60, stageProgress: 0.5 });
    expect(petProgress(200)).toMatchObject({ level: 6, stage: 2, xpToNextStage: 0, stageProgress: 1, nextStageLevel: null });
    expect(petProgress(500)).toMatchObject({ stage: 2, xpToNextStage: 0, stageProgress: 1 });
  });

  it('tolera valores negativos sin romperse', () => {
    expect(petLevel(-10)).toBe(1);
    expect(petStageIndex(-10)).toBe(0);
    expect(petProgress(-10).stageProgress).toBe(0);
  });
});
