export type Grade = 1 | 2 | 3 | 4 | 5;
export type CourseId = 'matematica' | 'comunicacion' | 'ingles' | 'ciencias' | 'historia';
export type Lang = 'es' | 'en';

export interface ExerciseCommon {
  hint?: string;
  explanation?: string;
  /** Texto que se lee en voz alta con la voz del dispositivo. */
  speak?: string;
  speakLang?: Lang;
}

export interface ChoiceExercise extends ExerciseCommon {
  kind: 'choice';
  prompt: string;
  options: string[];
  answer: number;
  passage?: string;
  passageTitle?: string;
  /** Si es true, el texto se escucha pero no se muestra. */
  listenOnly?: boolean;
}

export interface NumericExercise extends ExerciseCommon {
  kind: 'numeric';
  prompt: string;
  answer: number;
}

export interface OrderExercise extends ExerciseCommon {
  kind: 'order';
  prompt: string;
  tokens: string[];
  answer: string[];
}

export interface MatchExercise extends ExerciseCommon {
  kind: 'match';
  prompt: string;
  pairs: { left: string; right: string }[];
}

export interface FillExercise extends ExerciseCommon {
  kind: 'fill';
  prompt: string;
  before: string;
  after: string;
  options: string[];
  answer: number;
  translation?: string;
}

export type Exercise = ChoiceExercise | NumericExercise | OrderExercise | MatchExercise | FillExercise;

export interface Lesson {
  id: string;
  title: string;
  icon: string;
  exercises: Exercise[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  text: string;
  emoji: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

export interface CourseLevel {
  courseId: CourseId;
  grade: Grade;
  unit: Unit;
  timeline?: TimelineEvent[];
}

export interface AvatarConfig {
  skin: string;
  hair: string;
  hairColor: string;
  outfit: string;
  accessory: string | null;
  background: string;
}

export type ItemCategory = 'outfit' | 'hair' | 'accessory' | 'background' | 'pet' | 'petAccessory';

export interface CatalogItem {
  id: string;
  name: string;
  category: ItemCategory;
  price: number;
  desc: string;
  /** Artículos que no se compran: se ganan con una racha. */
  streakReward?: number;
}

export interface PetSpecies {
  id: string;
  name: string;
  desc: string;
  stages: [string, string, string];
}

export interface LessonProgress {
  completed: boolean;
  stars: number;
  attempts: number;
}

export interface StreakState {
  current: number;
  best: number;
  lastActiveDate: string | null;
  shields: number;
  lastShieldWeek: string | null;
  claimedMilestones: number[];
}

export interface DailyCounters {
  date: string;
  lessons: number;
  correct: number;
  xp: number;
  perfect: number;
  bySubject: Record<CourseId, number>;
}

export interface WeeklyCounters {
  weekStart: string;
  lessons: number;
  correct: number;
  xp: number;
  perfect: number;
  claimed: boolean;
}

export interface ProfileStats {
  lessonsCompleted: number;
  correctAnswers: number;
  perfectLessons: number;
  totalTimeSeconds: number;
  intisEarned: number;
}

export interface PetState {
  species: string;
  xp: number;
  equipped: string[];
}

export interface Profile {
  id: string;
  name: string;
  grade: Grade;
  createdAt: string;
  avatar: AvatarConfig;
  xp: number;
  intis: number;
  streak: StreakState;
  pet: PetState;
  inventory: string[];
  progress: Record<string, LessonProgress>;
  daily: DailyCounters;
  weekly: WeeklyCounters;
  dailyClaimed: string[];
  achievements: string[];
  stats: ProfileStats;
  timeByDay: Record<string, number>;
  xpByDay: Record<string, number>;
  extraMinutesByDay: Record<string, number>;
  /** 0 = sin límite diario. */
  dailyLimitMin: number;
}

export type ExerciseForKind<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>;
