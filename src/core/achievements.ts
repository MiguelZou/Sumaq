import type { CourseId, Profile } from '../types';
import { COURSES } from '../courses';
import { profileLevel } from './economy';
import { petStageIndex } from './pets';

export interface AchievementDef {
  id: string;
  title: string;
  desc: string;
  icon: string;
  rewardIntis: number;
  goal: (p: Profile) => boolean;
}

function completedIn(p: Profile, courseId: CourseId): number {
  const prefix = `${COURSES[courseId].short}-`;
  return Object.entries(p.progress).filter(([id, pr]) => id.startsWith(prefix) && pr.completed).length;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'primer-paso', title: 'Primer paso', desc: 'Completa tu primera lección.', icon: '👣', rewardIntis: 10, goal: (p) => p.stats.lessonsCompleted >= 1 },
  { id: 'aprendiz', title: 'Aprendiz veloz', desc: 'Completa 5 lecciones.', icon: '🚀', rewardIntis: 15, goal: (p) => p.stats.lessonsCompleted >= 5 },
  { id: 'explorador', title: 'Gran explorador', desc: 'Completa 15 lecciones.', icon: '🧭', rewardIntis: 25, goal: (p) => p.stats.lessonsCompleted >= 15 },
  { id: 'mente-matematica', title: 'Mente matemática', desc: 'Completa las 3 lecciones de Matemática.', icon: '🧮', rewardIntis: 15, goal: (p) => completedIn(p, 'matematica') >= 3 },
  { id: 'lector', title: 'Ratón de biblioteca', desc: 'Completa las 3 lecciones de Comunicación.', icon: '📖', rewardIntis: 15, goal: (p) => completedIn(p, 'comunicacion') >= 3 },
  { id: 'bilingue', title: 'Hello! ¡Bilingüe!', desc: 'Completa las 3 lecciones de Inglés.', icon: '💬', rewardIntis: 15, goal: (p) => completedIn(p, 'ingles') >= 3 },
  { id: 'cientifico', title: 'Científico curioso', desc: 'Completa las 3 lecciones de Ciencia y Tecnología.', icon: '🔬', rewardIntis: 15, goal: (p) => completedIn(p, 'ciencias') >= 3 },
  { id: 'historiador', title: 'Guardián de la historia', desc: 'Completa las 3 lecciones de Historia del Perú.', icon: '🏺', rewardIntis: 15, goal: (p) => completedIn(p, 'historia') >= 3 },
  { id: 'perfecto', title: 'Sin un solo error', desc: 'Gana 3 estrellas en una lección.', icon: '🌟', rewardIntis: 15, goal: (p) => p.stats.perfectLessons >= 1 },
  { id: 'racha-3', title: 'Racha encendida', desc: 'Mantén una racha de 3 días.', icon: '🔥', rewardIntis: 15, goal: (p) => p.streak.best >= 3 },
  { id: 'racha-7', title: 'Semana perfecta', desc: 'Mantén una racha de 7 días.', icon: '🔥', rewardIntis: 25, goal: (p) => p.streak.best >= 7 },
  { id: 'coleccionista', title: 'Coleccionista', desc: 'Ten 10 artículos en tu colección.', icon: '🎒', rewardIntis: 20, goal: (p) => p.inventory.length >= 10 },
  { id: 'mejor-amiga', title: 'Mejor amiga', desc: 'Haz que tu mascota evolucione a joven.', icon: '🦙', rewardIntis: 15, goal: (p) => petStageIndex(p.pet.xp) >= 1 },
  { id: 'sabio', title: 'Sabio de los Andes', desc: 'Alcanza el nivel 10.', icon: '👑', rewardIntis: 30, goal: (p) => profileLevel(p.xp) >= 10 },
];

export function achievementById(id: string): AchievementDef | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}

export function evaluateAchievements(profile: Profile): AchievementDef[] {
  return ACHIEVEMENTS.filter((a) => !profile.achievements.includes(a.id) && a.goal(profile));
}
