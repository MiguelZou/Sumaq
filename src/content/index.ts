import type { CourseId, CourseLevel, Grade, Lesson, Profile } from '../types';
import { COURSE_ORDER } from '../courses';
import { matematica } from './matematica';
import { comunicacion } from './comunicacion';
import { ingles } from './ingles';
import { ciencias } from './ciencias';
import { historia } from './historia';

const build = (g: Grade): Record<CourseId, CourseLevel> => ({
  matematica: matematica[g],
  comunicacion: comunicacion[g],
  ingles: ingles[g],
  ciencias: ciencias[g],
  historia: historia[g],
});

export const CURRICULUM: Record<Grade, Record<CourseId, CourseLevel>> = {
  1: build(1),
  2: build(2),
  3: build(3),
  4: build(4),
  5: build(5),
};

export function getCourseLevel(grade: Grade, courseId: CourseId): CourseLevel {
  return CURRICULUM[grade][courseId];
}

export interface LessonRef {
  courseId: CourseId;
  grade: Grade;
  level: CourseLevel;
  lesson: Lesson;
  lessonIndex: number;
  nextLesson: Lesson | null;
}

export function findLessonAnywhere(lessonId: string): LessonRef | null {
  for (const grade of [1, 2, 3, 4, 5] as Grade[]) {
    for (const courseId of COURSE_ORDER) {
      const level = CURRICULUM[grade][courseId];
      const lessonIndex = level.unit.lessons.findIndex((l) => l.id === lessonId);
      if (lessonIndex >= 0) {
        return {
          courseId,
          grade,
          level,
          lesson: level.unit.lessons[lessonIndex],
          lessonIndex,
          nextLesson: level.unit.lessons[lessonIndex + 1] ?? null,
        };
      }
    }
  }
  return null;
}

export interface LevelStats {
  total: number;
  completed: number;
  stars: number;
  maxStars: number;
  nextLesson: Lesson | null;
  ratio: number;
}

export function getLevelStats(profile: Pick<Profile, 'progress'>, level: CourseLevel): LevelStats {
  const lessons = level.unit.lessons;
  let completed = 0;
  let stars = 0;
  let nextLesson: Lesson | null = null;
  for (const lesson of lessons) {
    const p = profile.progress[lesson.id];
    if (p?.completed) {
      completed += 1;
      stars += p.stars;
    } else if (!nextLesson) {
      nextLesson = lesson;
    }
  }
  return { total: lessons.length, completed, stars, maxStars: lessons.length * 3, nextLesson, ratio: lessons.length ? completed / lessons.length : 0 };
}

export interface Recommendation {
  courseId: CourseId;
  grade: Grade;
  level: CourseLevel;
  lesson: Lesson;
  lessonIndex: number;
  isReview: boolean;
}

/** Primera lección sin completar, recorriendo los cursos en orden. Si todo está completo, sugiere repasar. */
export function recommendedLesson(profile: Pick<Profile, 'grade' | 'progress'>): Recommendation | null {
  const grade = profile.grade;
  for (const courseId of COURSE_ORDER) {
    const level = CURRICULUM[grade][courseId];
    const idx = level.unit.lessons.findIndex((l) => !profile.progress[l.id]?.completed);
    if (idx >= 0) {
      return { courseId, grade, level, lesson: level.unit.lessons[idx], lessonIndex: idx, isReview: false };
    }
  }
  const level = CURRICULUM[grade][COURSE_ORDER[0]];
  const lesson = level.unit.lessons[0];
  return lesson ? { courseId: COURSE_ORDER[0], grade, level, lesson, lessonIndex: 0, isReview: true } : null;
}

export function levelCompletedCount(profile: Pick<Profile, 'progress'>, level: CourseLevel): number {
  return getLevelStats(profile, level).completed;
}

export function allLessonIds(): string[] {
  const ids: string[] = [];
  for (const grade of [1, 2, 3, 4, 5] as Grade[]) {
    for (const courseId of COURSE_ORDER) {
      for (const lesson of CURRICULUM[grade][courseId].unit.lessons) ids.push(lesson.id);
    }
  }
  return ids;
}
