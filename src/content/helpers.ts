import type {
  ChoiceExercise,
  CourseId,
  CourseLevel,
  Exercise,
  ExerciseCommon,
  FillExercise,
  Grade,
  Lesson,
  MatchExercise,
  NumericExercise,
  OrderExercise,
  TimelineEvent,
  Unit,
} from '../types';
import { COURSES } from '../courses';

export function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Generador pseudoaleatorio con semilla (mulberry32). */
export function seededRandom(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithSeed<T>(items: T[], seed: number | string): T[] {
  const rand = seededRandom(typeof seed === 'string' ? hashString(seed) : seed);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const mc = (prompt: string, options: string[], answer: number, extra: Partial<ChoiceExercise> = {}): ChoiceExercise => ({
  kind: 'choice',
  prompt,
  options,
  answer,
  ...extra,
});

/** Opción múltiple cuya respuesta correcta se coloca en una posición estable pero no siempre la primera. */
export const choose = (prompt: string, correct: string, distractors: string[], extra: Partial<ChoiceExercise> = {}): ChoiceExercise => {
  const options = shuffleWithSeed([correct, ...distractors], `${prompt}|${correct}`);
  return mc(prompt, options, options.indexOf(correct), extra);
};

export const num = (prompt: string, answer: number, extra: ExerciseCommon = {}): NumericExercise => ({
  kind: 'numeric',
  prompt,
  answer,
  ...extra,
});

export function order(
  prompt: string,
  answer: string[],
  extra: ExerciseCommon & { extraTokens?: string[] } = {},
): OrderExercise {
  const { extraTokens = [], ...common } = extra;
  return { kind: 'order', prompt, answer, tokens: [...answer, ...extraTokens], ...common };
}

export const match = (prompt: string, pairs: [string, string][], extra: ExerciseCommon = {}): MatchExercise => ({
  kind: 'match',
  prompt,
  pairs: pairs.map(([left, right]) => ({ left, right })),
  ...extra,
});

export const fill = (
  prompt: string,
  before: string,
  after: string,
  options: string[],
  answer: number,
  extra: Partial<FillExercise> = {},
): FillExercise => ({ kind: 'fill', prompt, before, after, options, answer, ...extra });

/** ID de lección: MAT-g1-u1-l1 */
export function lessonIdFor(courseId: CourseId, grade: Grade, n: number): string {
  return `${COURSES[courseId].short}-g${grade}-u1-l${n}`;
}

export function unitIdFor(courseId: CourseId, grade: Grade): string {
  return `${COURSES[courseId].short}-g${grade}-u1`;
}

export function makeLesson(courseId: CourseId, grade: Grade, n: number, title: string, icon: string, exercises: Exercise[]): Lesson {
  return { id: lessonIdFor(courseId, grade, n), title, icon, exercises };
}

export function makeLevel(
  courseId: CourseId,
  grade: Grade,
  unit: { title: string; description: string; icon: string },
  lessons: Lesson[],
  timeline?: TimelineEvent[],
): CourseLevel {
  const unitData: Unit = { id: unitIdFor(courseId, grade), ...unit, lessons };
  return { courseId, grade, unit: unitData, ...(timeline ? { timeline } : {}) };
}

export function randInt(rand: () => number, min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}
