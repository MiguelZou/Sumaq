import { describe, expect, it } from 'vitest';
import type { CourseId, Exercise, Grade, Lesson } from '../types';
import { COURSES, COURSE_ORDER } from '../courses';
import { CURRICULUM, allLessonIds, findLessonAnywhere, getCourseLevel, getLevelStats, recommendedLesson } from './index';

const GRADES: Grade[] = [1, 2, 3, 4, 5];

function validateExercise(ex: Exercise, where: string): void {
  expect(ex.prompt.trim().length, `${where}: prompt vacío`).toBeGreaterThan(0);
  if (ex.hint !== undefined) expect(ex.hint.trim().length, `${where}: pista vacía`).toBeGreaterThan(0);
  if (ex.explanation !== undefined) expect(ex.explanation.trim().length, `${where}: explicación vacía`).toBeGreaterThan(0);
  if (ex.speak !== undefined) {
    expect(ex.speak.trim().length, `${where}: texto de voz vacío`).toBeGreaterThan(0);
    expect(['es', 'en'], `${where}: speakLang inválido`).toContain(ex.speakLang ?? 'es');
  }

  switch (ex.kind) {
    case 'choice': {
      expect(ex.options.length, `${where}: opciones insuficientes`).toBeGreaterThanOrEqual(2);
      expect(new Set(ex.options).size, `${where}: opciones duplicadas`).toBe(ex.options.length);
      for (const o of ex.options) expect(o.trim().length, `${where}: opción vacía`).toBeGreaterThan(0);
      expect(Number.isInteger(ex.answer), `${where}: answer no es entero`).toBe(true);
      expect(ex.answer, `${where}: answer fuera de rango`).toBeGreaterThanOrEqual(0);
      expect(ex.answer, `${where}: answer fuera de rango`).toBeLessThan(ex.options.length);
      if (ex.listenOnly) {
        expect(ex.speak, `${where}: listenOnly sin speak`).toBeTruthy();
        expect(ex.speakLang, `${where}: listenOnly sin idioma`).toBeTruthy();
      }
      break;
    }
    case 'numeric': {
      expect(Number.isFinite(ex.answer), `${where}: respuesta numérica inválida`).toBe(true);
      break;
    }
    case 'order': {
      expect(ex.answer.length, `${where}: respuesta de orden vacía`).toBeGreaterThan(0);
      expect(ex.tokens.length, `${where}: faltan fichas`).toBeGreaterThanOrEqual(ex.answer.length);
      const counts = new Map<string, number>();
      for (const t of ex.tokens) counts.set(t, (counts.get(t) ?? 0) + 1);
      for (const t of ex.answer) {
        const c = counts.get(t) ?? 0;
        expect(c, `${where}: la ficha "${t}" no está disponible`).toBeGreaterThan(0);
        counts.set(t, c - 1);
      }
      for (const t of ex.tokens) expect(t.trim().length, `${where}: ficha vacía`).toBeGreaterThan(0);
      break;
    }
    case 'match': {
      expect(ex.pairs.length, `${where}: pocas parejas`).toBeGreaterThanOrEqual(2);
      expect(new Set(ex.pairs.map((p) => p.left)).size, `${where}: izquierda duplicada`).toBe(ex.pairs.length);
      expect(new Set(ex.pairs.map((p) => p.right)).size, `${where}: derecha duplicada`).toBe(ex.pairs.length);
      for (const p of ex.pairs) {
        expect(p.left.trim().length, `${where}: pareja vacía`).toBeGreaterThan(0);
        expect(p.right.trim().length, `${where}: pareja vacía`).toBeGreaterThan(0);
      }
      break;
    }
    case 'fill': {
      expect(ex.options.length, `${where}: opciones insuficientes`).toBeGreaterThanOrEqual(2);
      expect(new Set(ex.options).size, `${where}: opciones duplicadas`).toBe(ex.options.length);
      expect(Number.isInteger(ex.answer), `${where}: answer no es entero`).toBe(true);
      expect(ex.answer, `${where}: answer fuera de rango`).toBeGreaterThanOrEqual(0);
      expect(ex.answer, `${where}: answer fuera de rango`).toBeLessThan(ex.options.length);
      expect(ex.before.trim().length + ex.after.trim().length, `${where}: oración vacía`).toBeGreaterThan(0);
      break;
    }
  }
}

describe('currículo Sumaq', () => {
  it('tiene 5 grados × 5 cursos × 3 lecciones = 75 lecciones', () => {
    let levelCount = 0;
    let lessonCount = 0;
    for (const grade of GRADES) {
      for (const courseId of COURSE_ORDER) {
        const level = CURRICULUM[grade][courseId];
        levelCount += 1;
        expect(level.courseId, `${courseId} g${grade}`).toBe(courseId);
        expect(level.grade, `${courseId} g${grade}`).toBe(grade);
        expect(level.unit.id, `${courseId} g${grade}`).toBe(`${COURSES[courseId].short}-g${grade}-u1`);
        expect(level.unit.title.trim().length).toBeGreaterThan(0);
        expect(level.unit.description.trim().length).toBeGreaterThan(0);
        expect(level.unit.icon.trim().length).toBeGreaterThan(0);
        expect(level.unit.lessons, `${courseId} g${grade}: nº de lecciones`).toHaveLength(3);
        lessonCount += level.unit.lessons.length;
        expect(getCourseLevel(grade, courseId)).toBe(level);
      }
    }
    expect(levelCount).toBe(25);
    expect(lessonCount).toBe(75);
    expect(allLessonIds()).toHaveLength(75);
  });

  it('usa ids de lección únicos con el formato curso-grado-unidad-lección', () => {
    const ids = allLessonIds();
    expect(new Set(ids).size).toBe(ids.length);
    for (const grade of GRADES) {
      for (const courseId of COURSE_ORDER) {
        const short = COURSES[courseId].short;
        CURRICULUM[grade][courseId].unit.lessons.forEach((lesson, i) => {
          expect(lesson.id).toBe(`${short}-g${grade}-u1-l${i + 1}`);
          expect(lesson.title.trim().length).toBeGreaterThan(0);
          expect(lesson.icon.trim().length).toBeGreaterThan(0);
        });
      }
    }
  });

  it('cada lección tiene entre 5 y 6 ejercicios con datos válidos', () => {
    const kinds = new Set<string>();
    for (const grade of GRADES) {
      for (const courseId of COURSE_ORDER) {
        for (const lesson of CURRICULUM[grade][courseId].unit.lessons) {
          expect(lesson.exercises.length, `${lesson.id}: nº de ejercicios`).toBeGreaterThanOrEqual(5);
          expect(lesson.exercises.length, `${lesson.id}: nº de ejercicios`).toBeLessThanOrEqual(6);
          lesson.exercises.forEach((ex, i) => {
            kinds.add(ex.kind);
            validateExercise(ex, `${lesson.id} ej.${i + 1}`);
          });
        }
      }
    }
    // Los cinco tipos de ejercicio se usan en el currículo.
    expect(kinds).toEqual(new Set(['choice', 'numeric', 'order', 'match', 'fill']));
  });

  it('todas las lecciones se encuentran con findLessonAnywhere', () => {
    for (const grade of GRADES) {
      for (const courseId of COURSE_ORDER) {
        const level = CURRICULUM[grade][courseId];
        level.unit.lessons.forEach((lesson, i) => {
          const found = findLessonAnywhere(lesson.id);
          expect(found, lesson.id).not.toBeNull();
          expect(found!.courseId).toBe(courseId);
          expect(found!.grade).toBe(grade);
          expect(found!.lesson).toBe(lesson);
          expect(found!.lessonIndex).toBe(i);
          expect(found!.nextLesson).toBe(level.unit.lessons[i + 1] ?? null);
        });
      }
    }
    expect(findLessonAnywhere('no-existe')).toBeNull();
  });

  it('Historia del Perú incluye una línea de tiempo en todos los grados', () => {
    for (const grade of GRADES) {
      const timeline = CURRICULUM[grade].historia.timeline;
      expect(timeline, `historia g${grade}`).toBeDefined();
      expect(timeline!.length, `historia g${grade}`).toBeGreaterThanOrEqual(3);
      for (const ev of timeline!) {
        expect(ev.year.trim().length).toBeGreaterThan(0);
        expect(ev.title.trim().length).toBeGreaterThan(0);
        expect(ev.text.trim().length).toBeGreaterThan(0);
        expect(ev.emoji.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('los cursos de Inglés incluyen ejercicios de escucha en inglés', () => {
    for (const grade of GRADES) {
      for (const lesson of CURRICULUM[grade].ingles.unit.lessons) {
        const listening = lesson.exercises.filter((ex) => ex.kind === 'choice' && ex.listenOnly);
        expect(listening.length, `${lesson.id}: escuchas`).toBeGreaterThanOrEqual(2);
        for (const ex of listening) {
          expect(ex.speak).toBeTruthy();
          expect(ex.speakLang).toBe('en');
        }
        expect(lesson.exercises.some((ex) => ex.kind === 'order' && ex.speakLang === 'en')).toBe(true);
      }
    }
  });

  it('recomienda la primera lección sin completar y luego sugiere repaso', () => {
    const empty = recommendedLesson({ grade: 1, progress: {} });
    expect(empty).not.toBeNull();
    expect(empty!.courseId).toBe('matematica');
    expect(empty!.lesson.id).toBe(CURRICULUM[1].matematica.unit.lessons[0].id);
    expect(empty!.isReview).toBe(false);

    // Completa todas las lecciones de 1.° salvo la primera de Comunicación.
    const progress: Record<string, { completed: boolean; stars: number; attempts: number }> = {};
    for (const courseId of COURSE_ORDER) {
      for (const lesson of CURRICULUM[1][courseId].unit.lessons) {
        if (courseId === 'comunicacion' && lesson.id === CURRICULUM[1].comunicacion.unit.lessons[0].id) continue;
        progress[lesson.id] = { completed: true, stars: 3, attempts: 1 };
      }
    }
    const next = recommendedLesson({ grade: 1, progress });
    expect(next!.courseId).toBe('comunicacion');
    expect(next!.lesson.id).toBe(CURRICULUM[1].comunicacion.unit.lessons[0].id);
    expect(next!.isReview).toBe(false);

    // Completa todo 1.°: sugiere repasar.
    const all: Record<string, { completed: boolean; stars: number; attempts: number }> = {};
    for (const courseId of COURSE_ORDER) {
      for (const lesson of CURRICULUM[1][courseId].unit.lessons) all[lesson.id] = { completed: true, stars: 2, attempts: 1 };
    }
    expect(recommendedLesson({ grade: 1, progress: all })!.isReview).toBe(true);
  });

  it('getLevelStats resume avance, estrellas y siguiente lección', () => {
    const level = CURRICULUM[2].matematica;
    const [l1, l2] = level.unit.lessons;
    const stats0 = getLevelStats({ progress: {} }, level);
    expect(stats0).toMatchObject({ total: 3, completed: 0, stars: 0, maxStars: 9, ratio: 0 });
    expect(stats0.nextLesson).toBe(l1);

    const stats1 = getLevelStats({ progress: { [l1.id]: { completed: true, stars: 3, attempts: 1 } } }, level);
    expect(stats1).toMatchObject({ completed: 1, stars: 3, maxStars: 9 });
    expect(stats1.ratio).toBeCloseTo(1 / 3);
    expect(stats1.nextLesson).toBe(l2);

    const statsAll = getLevelStats(
      {
        progress: {
          [l1.id]: { completed: true, stars: 3, attempts: 1 },
          [l2.id]: { completed: true, stars: 2, attempts: 1 },
          [level.unit.lessons[2].id]: { completed: true, stars: 1, attempts: 2 },
        },
      },
      level,
    );
    expect(statsAll).toMatchObject({ completed: 3, stars: 6, ratio: 1 });
    expect(statsAll.nextLesson).toBeNull();
  });

  it('los niveles con varios cursos comparten la misma estructura de ids', () => {
    const courses: CourseId[] = ['matematica', 'comunicacion', 'ingles', 'ciencias', 'historia'];
    for (const grade of GRADES) {
      const lessons: Lesson[] = courses.flatMap((c) => CURRICULUM[grade][c].unit.lessons);
      expect(lessons).toHaveLength(15);
    }
  });
});
