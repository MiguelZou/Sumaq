import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  Flame,
  Gift,
  Play,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type { CourseId } from '../types';
import { COURSES, COURSE_ORDER, gradeLabel } from '../courses';
import { CURRICULUM, getLevelStats, recommendedLesson } from '../content';
import { dailyQuestsFor, emptyDaily, freshWeekly, isQuestComplete, questProgress, WEEKLY_QUEST } from '../core/quests';
import { profileLevel, profileLevelProgress } from '../core/economy';
import { petProgress } from '../core/pets';
import { getPetSpecies } from '../data/catalog';
import { toDateKey } from '../core/date';
import { useActiveProfile } from '../hooks';
import { formatMinutesShort, limitSecondsToday, secondsUsedToday } from '../lib/time';
import { PetArt } from '../components/art/PetArt';
import { IntiAmount, IntiCoin, ProgressBar, Stars, cx } from '../components/ui';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return '¡Buenos días';
  if (h < 19) return '¡Buenas tardes';
  return '¡Buenas noches';
}

function petMessage(lessonsToday: number, streak: number, stage: number): string {
  if (lessonsToday === 0) {
    if (streak > 0) return `¡Qué gusto verte! Una lección hoy mantiene viva tu racha de ${streak} día${streak === 1 ? '' : 's'}.`;
    return '¡Qué gusto verte! Empecemos con una lección para encender tu racha.';
  }
  if (stage >= 2) return '¡Estoy muy orgullosa de ti! Cada lección me hace más fuerte.';
  if (streak >= 3) return `¡Increíble! Ya llevas ${lessonsToday} lección${lessonsToday === 1 ? '' : 'es'} hoy y una racha de ${streak} días.`;
  return `¡Muy bien! Llevas ${lessonsToday} lección${lessonsToday === 1 ? '' : 'es'} hoy. ¿Seguimos jugando?`;
}

export function LearnPage() {
  const profile = useActiveProfile();
  const navigate = useNavigate();
  if (!profile) return null;

  const today = toDateKey();
  const daily = profile.daily.date === today ? profile.daily : emptyDaily(today);
  const claimed = profile.daily.date === today ? profile.dailyClaimed : [];
  const quests = dailyQuestsFor(today);
  const weekly = freshWeekly(profile.weekly, today);
  const rec = recommendedLesson(profile);
  const levelInfo = profileLevelProgress(profile.xp);
  const level = profileLevel(profile.xp);
  const pet = petProgress(profile.pet.xp);
  const species = getPetSpecies(profile.pet.species);
  const limit = limitSecondsToday(profile);
  const used = secondsUsedToday(profile);

  const questsReady = quests.filter((q) => isQuestComplete(q, daily) && !claimed.includes(q.id)).length;
  const weeklyReady = !weekly.claimed && isQuestComplete(WEEKLY_QUEST, weekly);

  return (
    <div className="space-y-6">
      {/* Saludo */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">{gradeLabel(profile.grade)}</p>
          <h1 className="mt-0.5 text-balance text-3xl leading-tight text-noche sm:text-4xl">
            {greeting()}, {profile.name}!
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-noche-soft">¿Qué descubrimos hoy?</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip gap-1.5 bg-white text-noche-soft shadow-sm">
            <Clock3 size={15} className="text-turquesa-dark" />
            {limit > 0 ? `Hoy: ${formatMinutesShort(used)} de ${formatMinutesShort(limit)}` : 'Sin límite de tiempo'}
          </span>
          <span className="chip gap-1.5 bg-white text-noche-soft shadow-sm">
            <Star size={14} fill="#F2B134" stroke="#C98A14" /> Nivel {level}
          </span>
        </div>
      </div>

      {/* Continuar aprendiendo + Llamita */}
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        {rec && (
          <section
            className="card relative flex flex-col justify-between overflow-hidden p-6 sm:p-7"
            style={{ background: `linear-gradient(135deg, ${COURSES[rec.courseId].soft} 0%, #FFFFFF 62%)` }}
            aria-labelledby="continue-title"
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-20"
              style={{ backgroundColor: COURSES[rec.courseId].color }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full opacity-10"
              style={{ backgroundColor: COURSES[rec.courseId].color }}
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold text-white shadow-sm"
                  style={{ backgroundColor: COURSES[rec.courseId].color }}
                >
                  <span aria-hidden="true">{COURSES[rec.courseId].emoji}</span> {COURSES[rec.courseId].name}
                </span>
                {rec.isReview && <span className="chip bg-white text-oro-dark">Repaso</span>}
              </div>
              <h2 id="continue-title" className="mt-3 max-w-md text-balance text-2xl leading-tight text-noche sm:text-3xl">
                {rec.isReview ? '¡Completaste todas tus lecciones!' : 'Continuar aprendiendo'}
              </h2>
              <p className="mt-2 text-[15px] font-bold text-noche-soft">
                {rec.isReview ? (
                  'Repasa una lección para ganar más XP, Intis y mantener tu racha.'
                ) : (
                  <>
                    Unidad: <span className="text-noche">{rec.level.unit.title}</span>
                  </>
                )}
              </p>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/85 p-3 shadow-sm">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[26px]"
                  style={{ backgroundColor: COURSES[rec.courseId].soft }}
                  aria-hidden="true"
                >
                  {rec.lesson.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-noche-soft">
                    {rec.isReview ? 'Lección de repaso' : `Lección ${rec.lessonIndex + 1} de ${rec.level.unit.lessons.length}`}
                  </p>
                  <p className="truncate font-display text-lg font-extrabold leading-tight text-noche">{rec.lesson.title}</p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => navigate(`/leccion/${rec.courseId}/${rec.lesson.id}`)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cochinilla px-6 py-3.5 font-display text-lg font-extrabold text-white shadow-[0_4px_0_#9B2C3A] transition-all hover:bg-[#d14857] active:translate-y-[3px] active:shadow-none"
              >
                <Play size={20} fill="currentColor" /> {rec.isReview ? 'Repasar lección' : profile.stats.lessonsCompleted === 0 ? 'Empezar mi primera lección' : 'Seguir aprendiendo'}
              </button>
              <span className="text-center text-xs font-extrabold text-noche-soft sm:text-left">
                Hasta <span className="text-noche">+15 XP</span> y <span className="text-noche">+18 Intis</span>
              </span>
            </div>
          </section>
        )}

        {/* Llamita */}
        <section className="card relative flex flex-col overflow-hidden p-5" aria-labelledby="llamita-title">
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-oro-soft" aria-hidden="true" />
          <div className="relative flex items-center gap-3">
            <div className="h-28 w-28 shrink-0">
              <PetArt species={profile.pet.species} stage={pet.stage} accessories={profile.pet.equipped} className="h-full w-full" label={`${species.name}, etapa ${species.stages[pet.stage]}`} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-oro-dark">Tu compañera</p>
              <h2 id="llamita-title" className="truncate text-2xl leading-tight text-noche">
                {species.name}
              </h2>
              <span className="chip mt-1.5 bg-oro-soft text-oro-dark">
                {species.stages[pet.stage]}
              </span>
            </div>
          </div>

          <div className="relative mt-3">
            <div className="mb-1 flex items-center justify-between text-xs font-extrabold text-noche-soft">
              <span>Nivel {pet.level}</span>
              <span>{pet.xpToNextStage > 0 ? `Faltan ${pet.xpToNextStage} XP para evolucionar` : '¡Etapa máxima!'}</span>
            </div>
            <ProgressBar value={pet.stageProgress} color="#F2B134" />
            <p className="mt-3 text-sm font-bold leading-snug text-noche-soft">{petMessage(daily.lessons, profile.streak.current, pet.stage)}</p>
          </div>

          <Link
            to="/mascota"
            className="relative mt-4 inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-oro/40 bg-oro-soft/70 px-4 py-2.5 text-sm font-extrabold text-noche transition-all hover:bg-oro-soft active:translate-y-[2px]"
          >
            <Sparkles size={16} className="text-oro-dark" /> Visitar a mi mascota
          </Link>
        </section>
      </div>

      {/* Desafíos de hoy */}
      <section aria-labelledby="quests-preview-title">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Desafíos de hoy</p>
            <h2 id="quests-preview-title" className="mt-0.5 flex flex-wrap items-center gap-2 text-2xl text-noche sm:text-3xl">
              Misiones para ganar Intis
              {questsReady > 0 && (
                <span className="chip animate-bounce-soft bg-oro text-noche shadow-sm">
                  <Gift size={14} /> {questsReady} por reclamar
                </span>
              )}
              {questsReady === 0 && weeklyReady && (
                <span className="chip animate-bounce-soft bg-oro text-noche shadow-sm">
                  <Gift size={14} /> Desafío semanal listo
                </span>
              )}
            </h2>
          </div>
          <Link to="/desafios" className="inline-flex shrink-0 items-center gap-1 text-sm font-extrabold text-cochinilla hover:underline">
            Ver todos <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {quests.map((q) => {
            const progress = questProgress(q, daily);
            const done = progress >= q.target;
            const isClaimed = claimed.includes(q.id);
            return (
              <div key={q.id} className={cx('card-soft relative flex flex-col p-4 transition-colors', isClaimed && 'bg-white/60')}>
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-crema text-2xl" aria-hidden="true">
                    {q.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-balance font-display text-[15px] font-extrabold leading-tight text-noche">{q.title}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <ProgressBar value={Math.min(1, progress / q.target)} color={isClaimed ? '#9AA3B5' : done ? '#3FA34D' : '#1EA7A0'} className="h-2.5" />
                      <span className="shrink-0 text-xs font-extrabold text-noche-soft">
                        {Math.min(progress, q.target)}/{q.target}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-extrabold text-noche-soft">
                    <IntiAmount amount={`+${q.rewardIntis}`} size={15} /> <span className="text-turquesa-dark">+{q.rewardXp} XP</span>
                  </span>
                  {isClaimed ? (
                    <span className="chip bg-selva-soft text-selva-dark">Reclamado ✓</span>
                  ) : done ? (
                    <Link to="/desafios" className="chip animate-bounce-soft bg-oro text-noche">
                      ¡Reclamar!
                    </Link>
                  ) : (
                    <Link to="/desafios" className="text-xs font-extrabold text-noche-soft hover:text-cochinilla">
                      Ver detalle
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cursos */}
      <section aria-labelledby="courses-title">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Tus cursos</p>
            <h2 id="courses-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
              Cinco mundos por descubrir
            </h2>
          </div>
          <span className="hidden items-center gap-1.5 text-sm font-extrabold text-noche-soft sm:inline-flex">
            <Flame size={16} className="text-cochinilla" /> Racha: {profile.streak.current} día{profile.streak.current === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COURSE_ORDER.map((courseId: CourseId) => {
            const meta = COURSES[courseId];
            const courseLevel = CURRICULUM[profile.grade][courseId];
            const stats = getLevelStats(profile, courseLevel);
            const done = stats.completed === stats.total;
            return (
              <Link
                key={courseId}
                to={`/curso/${courseId}`}
                className="card group relative overflow-hidden p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_0_rgba(31,42,68,0.08)] active:translate-y-0"
                aria-label={`${meta.name}: ${stats.completed} de ${stats.total} lecciones completadas`}
              >
                <span className="absolute inset-x-0 top-0 h-2" style={{ backgroundColor: meta.color }} aria-hidden="true" />
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px] shadow-inner"
                    style={{ backgroundColor: meta.soft }}
                    aria-hidden="true"
                  >
                    {meta.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-lg leading-tight text-noche">{meta.name}</h3>
                    <p className="mt-0.5 text-xs font-bold leading-snug text-noche-soft">{meta.tagline}</p>
                  </div>
                  {done && (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-oro text-noche shadow-sm" title="¡Curso completado!">
                      <Trophy size={16} />
                    </span>
                  )}
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-sm font-extrabold text-noche">
                  <span aria-hidden="true">{courseLevel.unit.icon}</span>
                  <span className="truncate">{courseLevel.unit.title}</span>
                </p>

                <div className="mt-2 flex items-center gap-2.5">
                  <ProgressBar value={stats.ratio} color={meta.color} className="h-3" />
                  <span className="shrink-0 text-xs font-extrabold text-noche-soft">
                    {stats.completed}/{stats.total}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between">
                  <Stars count={Math.round(stats.stars / Math.max(1, stats.total))} size={16} />
                  <span className="inline-flex items-center gap-0.5 text-sm font-extrabold" style={{ color: meta.dark }}>
                    {done ? '¡Completado!' : stats.completed > 0 ? 'Continuar' : 'Empezar'} <ChevronRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}

          {/* Tarjeta resumen de nivel */}
          <div className="flex flex-col justify-between rounded-[28px] border-2 border-dashed border-turquesa/30 bg-turquesa-soft/40 p-5">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-turquesa-dark">Tu nivel</p>
              <p className="mt-1 font-display text-3xl font-extrabold leading-none text-noche">Nivel {levelInfo.level}</p>
              <p className="mt-2 text-sm font-bold text-noche-soft">
                {levelInfo.inLevel} de {levelInfo.needed} XP para el siguiente nivel.
              </p>
              <ProgressBar value={levelInfo.ratio} color="#1EA7A0" className="mt-3" />
            </div>
            <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-white/70 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-sm font-extrabold text-noche">
                <IntiCoin size={18} /> {profile.intis} Intis
              </span>
              <Link to="/tienda" className="inline-flex items-center gap-1 text-sm font-extrabold text-cochinilla hover:underline">
                Ir a la tienda <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
