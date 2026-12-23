import { useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleX,
  Flame,
  Home,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import type { CourseId, Exercise, Lesson } from '../types';
import { COURSES } from '../courses';
import { findLessonAnywhere } from '../content';
import { ACHIEVEMENTS } from '../core/achievements';
import { petLevel, petStageIndex } from '../core/pets';
import { getItem, getPetSpecies } from '../data/catalog';
import { useActiveProfile } from '../hooks';
import { useAppStore, type LessonSummary } from '../store';
import { fireConfetti } from '../lib/confetti';
import { playSound } from '../lib/sound';
import { ExerciseView } from '../components/ExerciseView';
import { PetArt } from '../components/art/PetArt';
import { Button, IntiCoin, Modal, ProgressBar, cx } from '../components/ui';

interface QueueItem {
  uid: string;
  ex: Exercise;
}

const CORRECT_TITLES = ['¡Excelente!', '¡Muy bien!', '¡Lo lograste!', '¡Genial!'];

function correctAnswerText(ex: Exercise): string {
  switch (ex.kind) {
    case 'choice':
      return ex.options[ex.answer] ?? '';
    case 'numeric':
      return String(ex.answer);
    case 'order':
      return ex.answer.join(' → ');
    case 'match':
      return ex.pairs.map((p) => `${p.left} → ${p.right}`).join(' · ');
    case 'fill':
      return `${ex.before} ${ex.options[ex.answer] ?? ''} ${ex.after}`;
  }
}

function BigStars({ count }: { count: number }) {
  return (
    <div className="flex items-end justify-center gap-2" aria-label={`${count} de 3 estrellas`}>
      {[1, 2, 3].map((n) => {
        const filled = n <= count;
        return (
          <span key={n} className={cx('animate-pop', n === 2 ? '-mt-4' : '')} style={{ animationDelay: `${n * 0.12}s` }}>
            <Star
              size={n === 2 ? 64 : 52}
              strokeWidth={2.2}
              fill={filled ? '#F2B134' : '#EFE5D6'}
              stroke={filled ? '#C98A14' : '#D9CCB8'}
              aria-hidden="true"
            />
          </span>
        );
      })}
    </div>
  );
}

function starsMessage(stars: number): string {
  if (stars === 3) return '¡Perfecto! No cometiste ningún error.';
  if (stars === 2) return '¡Muy bien! Solo fallaste un poquito.';
  return '¡Lo lograste! Cada intento te hace más fuerte.';
}

export function LessonPage() {
  const { courseId, lessonId } = useParams();
  return <LessonSession key={`${courseId ?? ''}:${lessonId ?? ''}`} courseId={courseId} lessonId={lessonId} />;
}

function LessonSession({ courseId, lessonId }: { courseId?: string; lessonId?: string }) {
  const navigate = useNavigate();
  const profile = useActiveProfile();
  const completeLesson = useAppStore((s) => s.completeLesson);
  const soundOn = useAppStore((s) => s.soundOn);

  const ref = lessonId ? findLessonAnywhere(lessonId) : null;
  const initialQueue = useMemo<QueueItem[]>(
    () => (ref ? ref.lesson.exercises.map((ex, i) => ({ uid: `${ref.lesson.id}-${i}`, ex })) : []),
    // La sesión se vuelve a montar cuando cambia la lección (key en LessonPage).
    [ref?.lesson.id],
  );

  const [queue, setQueue] = useState<QueueItem[]>(initialQueue);
  const [phase, setPhase] = useState<'answering' | 'feedback'>('answering');
  const [lastResult, setLastResult] = useState<{ correct: boolean } | null>(null);
  const [mastered, setMastered] = useState(0);
  const [summary, setSummary] = useState<LessonSummary | null>(null);
  const [showExit, setShowExit] = useState(false);

  const answeredRef = useRef(false);
  const finishedRef = useRef(false);
  const correctRef = useRef(0);
  const mistakesRef = useRef(0);
  const requeueRef = useRef(0);

  const valid = Boolean(profile && ref && ref.courseId === courseId && ref.grade === profile.grade);
  const totalCount = initialQueue.length;
  const current = queue[0] ?? null;
  const prevLesson: Lesson | null = ref && ref.lessonIndex > 0 ? ref.level.unit.lessons[ref.lessonIndex - 1] : null;
  const locked = Boolean(profile && prevLesson && !profile.progress[prevLesson.id]?.completed);

  /* ───────── Acciones ───────── */

  const handleResult = (isCorrect: boolean, matchMistakes = 0) => {
    if (answeredRef.current || finishedRef.current) return;
    answeredRef.current = true;
    if (isCorrect) {
      correctRef.current += 1;
      playSound('correct', soundOn);
    } else {
      mistakesRef.current += Math.max(1, matchMistakes || 1);
      playSound('wrong', soundOn);
    }
    setLastResult({ correct: isCorrect });
    setPhase('feedback');
  };

  const finishLesson = () => {
    if (finishedRef.current || !profile || !ref) return;
    finishedRef.current = true;
    const result = completeLesson(profile.id, ref.courseId, ref.lesson.id, {
      mistakes: mistakesRef.current,
      correct: correctRef.current,
    });
    if (result) {
      setSummary(result);
      playSound('win', soundOn);
      fireConfetti(result.stars === 3 ? 'lesson' : 'small');
    }
  };

  const handleContinue = () => {
    if (!lastResult || phase !== 'feedback') return;
    const wasCorrect = lastResult.correct;
    answeredRef.current = false;
    setLastResult(null);
    setPhase('answering');

    if (wasCorrect) {
      const nextQueue = queue.slice(1);
      setMastered((m) => m + 1);
      setQueue(nextQueue);
      if (nextQueue.length === 0) finishLesson();
    } else {
      const [first, ...rest] = queue;
      if (!first) return;
      requeueRef.current += 1;
      setQueue([...rest, { ...first, uid: `${first.uid}-r${requeueRef.current}` }]);
    }
  };

  /* ───────── Estados especiales ───────── */

  if (!valid || !profile || !ref) {
    if (!profile) return null;
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="card max-w-md p-7 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-oro-soft text-3xl">🧭</div>
          <h1 className="text-2xl text-noche">No encontramos esta lección</h1>
          <p className="mt-2 text-sm font-semibold text-noche-soft">
            Puede que pertenezca a otro grado o que el enlace no sea correcto.
          </p>
          <Button className="mt-5" fullWidth onClick={() => navigate('/aprender')}>
            <Home size={18} /> Ir a mi inicio
          </Button>
        </div>
      </div>
    );
  }

  const courseMeta = COURSES[ref.courseId as CourseId];
  const lesson = ref.lesson;

  if (locked && prevLesson) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="card max-w-md p-7 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-noche/5 text-noche-soft">
            <Lock size={30} />
          </div>
          <h1 className="text-2xl text-noche">Esta lección está bloqueada</h1>
          <p className="mt-2 text-[15px] font-semibold text-noche-soft">
            Primero completa <span className="font-extrabold text-noche">«{prevLesson.title}»</span>. ¡Cada lección te prepara para la siguiente!
          </p>
          <Button className="mt-5" fullWidth onClick={() => navigate(`/curso/${ref.courseId}`)}>
            <ArrowLeft size={18} /> Volver al curso
          </Button>
        </div>
      </div>
    );
  }

  /* ───────── Pantalla de resultados ───────── */

  if (summary) {
    const summaryRef = ref;
    const species = getPetSpecies(profile.pet.species);
    const evolved = summary.pet.evolved;
    const petStageNow = summary.pet.newStage;
    const nextLesson = summaryRef.nextLesson;
    const bonusItems = summary.milestones.flatMap((m) => m.items);

    return (
      <div className="relative min-h-screen">
        <div className="chakana-band" />
        <div className="mx-auto max-w-2xl px-4 py-6 pb-12 sm:py-10">
          <div className="card relative overflow-hidden p-5 text-center sm:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-cochinilla via-oro to-turquesa" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-10 top-16 h-36 w-36 rounded-full bg-oro-soft/70" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-10 top-40 h-40 w-40 rounded-full bg-turquesa-soft/70" aria-hidden="true" />

            <div className="relative">
              <span className="chip bg-crema text-noche-soft shadow-sm">
                <span aria-hidden="true">{courseMeta.emoji}</span> {courseMeta.name}
                {summary.firstTime && <span className="text-turquesa-dark">· ¡Primera vez!</span>}
              </span>
              <h1 className="mt-3 text-balance text-3xl leading-tight text-noche sm:text-4xl">¡Lección completada!</h1>
              <p className="mt-1 text-[15px] font-extrabold text-noche-soft">
                {lesson.icon} {lesson.title}
              </p>

              <div className="mt-5">
                <BigStars count={summary.stars} />
              </div>
              <p className="mt-3 font-display text-lg font-extrabold text-noche">{starsMessage(summary.stars)}</p>
            </div>

            {/* Recompensas */}
            <div className="relative mt-6 grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border-2 border-turquesa/20 bg-turquesa-soft/60 p-3">
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-turquesa text-white">
                  <Sparkles size={18} />
                </span>
                <p className="mt-1.5 font-display text-2xl font-extrabold leading-none text-noche">+{summary.totalXp}</p>
                <p className="text-xs font-extrabold text-turquesa-dark">XP</p>
                {summary.bonusXp > 0 && <p className="mt-0.5 text-[10px] font-bold text-noche-soft">incluye +{summary.bonusXp} de racha</p>}
              </div>
              <div className="rounded-2xl border-2 border-oro/30 bg-oro-soft/70 p-3">
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-oro text-noche shadow-[0_2px_0_#B4770C]">
                  <IntiCoin size={26} />
                </span>
                <p className="mt-1.5 font-display text-2xl font-extrabold leading-none text-noche">+{summary.totalIntis}</p>
                <p className="text-xs font-extrabold text-oro-dark">Intis</p>
                {summary.totalIntis > summary.baseIntis && (
                  <p className="mt-0.5 text-[10px] font-bold text-noche-soft">con bonus incluido</p>
                )}
              </div>
              <div className="rounded-2xl border-2 border-cochinilla/15 bg-cochinilla-soft/60 p-3">
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-cochinilla-soft text-cochinilla">
                  <Flame size={20} fill="#F2B134" strokeWidth={2.2} />
                </span>
                <p className="mt-1.5 font-display text-2xl font-extrabold leading-none text-noche">{summary.streak.current}</p>
                <p className="text-xs font-extrabold text-cochinilla-dark">
                  {summary.streak.current === 1 ? 'día de racha' : 'días de racha'}
                </p>
                {summary.streak.increased && <p className="mt-0.5 text-[10px] font-bold text-noche-soft">¡Racha encendida!</p>}
              </div>
            </div>

            <p className="relative mt-3 text-xs font-bold text-noche-soft">
              {summary.firstTime
                ? 'Tu primera vez en esta lección incluyó +10 Intis de regalo.'
                : 'Ya conocías esta lección: la practicaste para ganar más XP.'}
              {summary.mistakes > 0 && ` Respondiste ${summary.correct} veces bien y cometiste ${summary.mistakes} ${summary.mistakes === 1 ? 'error' : 'errores'} en total.`}
            </p>

            {/* Escudos */}
            {(summary.streak.shieldUsed || summary.streak.shieldGranted) && (
              <div className="relative mt-4 flex flex-col gap-1.5 rounded-2xl border-2 border-cielo/25 bg-cielo-soft/70 px-4 py-3 text-left text-sm font-bold text-noche">
                {summary.streak.shieldUsed && (
                  <p className="flex items-center gap-2">
                    <ShieldCheck size={18} className="shrink-0 text-cielo-dark" /> ¡Un escudo protegió tu racha! Aún te quedan {summary.streak.shields}.
                  </p>
                )}
                {summary.streak.shieldGranted && (
                  <p className="flex items-center gap-2">
                    <ShieldCheck size={18} className="shrink-0 text-cielo-dark" /> Recibiste un escudo semanal. Tienes {summary.streak.shields} de 2.
                  </p>
                )}
              </div>
            )}

            {/* Mascota */}
            <div
              className={cx(
                'relative mt-5 flex items-center gap-3 rounded-3xl border-2 p-3.5 text-left sm:p-4',
                evolved ? 'border-oro bg-oro-soft/80' : 'border-noche/5 bg-crema',
              )}
            >
              <div className="h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                <PetArt species={profile.pet.species} stage={petStageNow} accessories={profile.pet.equipped} className="h-full w-full" />
              </div>
              <div className="min-w-0 flex-1">
                {evolved ? (
                  <>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-oro-dark">¡Evolución!</p>
                    <p className="font-display text-lg font-extrabold leading-tight text-noche">
                      {species.name} ahora es {species.stages[petStageNow]}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-noche-soft">
                      Ganó +{summary.pet.xpGained} XP y llegó al nivel {summary.pet.level}. ¡Se ve más radiante que nunca!
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-base font-extrabold leading-tight text-noche">
                      {species.name} ganó +{summary.pet.xpGained} XP
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-noche-soft">
                      Nivel {summary.pet.level} · {species.stages[petStageNow]}
                      {summary.pet.leveledUp ? ' · ¡Subió de nivel!' : ''}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Hitos de racha */}
            {summary.milestones.length > 0 && (
              <div className="relative mt-4 space-y-2">
                {summary.milestones.map((m) => (
                  <div key={m.days} className="flex items-start gap-3 rounded-2xl border-2 border-oro/50 bg-oro-soft/70 p-3.5 text-left">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-oro text-noche" aria-hidden="true">
                      <Trophy size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-base font-extrabold leading-tight text-noche">¡Hito de {m.days} días: {m.title}!</p>
                      <p className="mt-0.5 text-xs font-bold text-noche-soft">
                        +{m.intis} Intis · +{m.xp} XP
                        {m.items.length > 0 && ` · ${m.items.map((id) => getItem(id)?.name ?? id).join(', ')}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Logros */}
            {summary.achievements.length > 0 && (
              <div className="relative mt-4 space-y-2">
                {summary.achievements.map((a) => (
                  <div key={a.id} className="flex items-start gap-3 rounded-2xl border-2 border-turquesa/25 bg-turquesa-soft/50 p-3.5 text-left">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-sm" aria-hidden="true">
                      {a.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-extrabold leading-tight text-noche">¡Nuevo logro: {a.title}!</p>
                      <p className="mt-0.5 text-xs font-bold text-noche-soft">{a.desc}</p>
                    </div>
                    {a.rewardIntis > 0 && (
                      <span className="chip shrink-0 bg-white text-oro-dark">
                        <IntiCoin size={14} /> +{a.rewardIntis}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Desafíos listos */}
            {summary.questsReady.length > 0 && (
              <Link
                to="/desafios"
                className="relative mt-4 flex items-center gap-3 rounded-2xl border-2 border-selva/30 bg-selva-soft/70 p-3.5 text-left transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-selva text-lg text-white" aria-hidden="true">
                  🎁
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-base font-extrabold leading-tight text-noche">
                    ¡Tienes {summary.questsReady.length} desafío{summary.questsReady.length === 1 ? '' : 's'} listo{summary.questsReady.length === 1 ? '' : 's'} para reclamar!
                  </span>
                  <span className="text-xs font-bold text-noche-soft">Toca aquí para ir a Desafíos y recibir tus Intis.</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-selva-dark" />
              </Link>
            )}

            {bonusItems.length > 0 && (
              <p className="relative mt-3 text-xs font-bold text-oro-dark">
                Artículos nuevos en tu colección: {bonusItems.map((id) => getItem(id)?.name ?? id).join(', ')}.
              </p>
            )}

            {/* Botones */}
            <div className="relative mt-6 flex flex-col gap-2.5">
              {nextLesson ? (
                <>
                  <Button size="lg" fullWidth onClick={() => navigate(`/leccion/${summaryRef.courseId}/${nextLesson.id}`)}>
                    Siguiente lección <ArrowRight size={20} />
                  </Button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button variant="secondary" onClick={() => navigate(`/curso/${summaryRef.courseId}`)}>
                      <ArrowLeft size={17} /> Al curso
                    </Button>
                    <Button variant="secondary" onClick={() => navigate('/aprender')}>
                      <Home size={17} /> Al inicio
                    </Button>
                  </div>
                  <p className="text-xs font-extrabold text-noche-soft">
                    Próxima: {nextLesson.icon} {nextLesson.title}
                  </p>
                </>
              ) : (
                <>
                  <Button size="lg" fullWidth onClick={() => navigate(`/curso/${summaryRef.courseId}`)}>
                    <Trophy size={20} /> Volver al curso
                  </Button>
                  <Button variant="secondary" fullWidth onClick={() => navigate('/aprender')}>
                    <Home size={18} /> Ir a mi inicio
                  </Button>
                  <p className="text-xs font-extrabold text-selva-dark">¡Completaste todas las lecciones de esta unidad!</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ───────── Sesión de la lección ───────── */

  const showCorrectNow = phase === 'feedback' && lastResult?.correct === true;
  const shownMastered = mastered + (showCorrectNow ? 1 : 0);
  const progressRatio = totalCount > 0 ? Math.min(1, shownMastered / totalCount) : 0;
  const willFinish = phase === 'feedback' && lastResult?.correct === true && queue.length === 1;
  const correctTitle = CORRECT_TITLES[Math.max(0, correctRef.current - 1) % CORRECT_TITLES.length];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b-2 border-noche/5 bg-crema/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => {
              playSound('click', soundOn);
              setShowExit(true);
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-noche/10 bg-white text-noche-soft shadow-[0_3px_0_rgba(31,42,68,0.1)] transition-all hover:text-noche active:translate-y-[2px] active:shadow-none"
            aria-label="Salir de la lección"
            title="Salir de la lección"
          >
            <X size={22} strokeWidth={2.6} />
          </button>
          <ProgressBar value={progressRatio} color={courseMeta.color} className="h-4 flex-1" label="Progreso de la lección" />
          <span className="hidden w-12 shrink-0 text-right text-xs font-extrabold text-noche-soft sm:block">
            {Math.round(progressRatio * 100)}%
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-44 pt-5 sm:pt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="chip bg-white text-noche-soft shadow-sm">
            <span aria-hidden="true">{courseMeta.emoji}</span> {courseMeta.name}
          </span>
          <span className="text-sm font-extrabold text-noche-soft">
            {lesson.icon} {lesson.title}
          </span>
        </div>

        {current && (
          <ExerciseView
            key={current.uid}
            exercise={current.ex}
            answered={phase === 'feedback'}
            onResult={handleResult}
          />
        )}
      </main>

      {/* Panel de respuesta */}
      {phase === 'feedback' && lastResult && current && (
        <div
          className={cx(
            'fixed inset-x-0 bottom-0 z-40 border-t-4 bg-white/95 shadow-[0_-10px_30px_rgba(31,42,68,0.12)] backdrop-blur-md animate-slide-up',
            lastResult.correct ? 'border-selva' : 'border-cochinilla',
          )}
          role="status"
          aria-live="polite"
        >
          <div className="mx-auto flex max-w-2xl flex-col gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span
                className={cx(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-sm',
                  lastResult.correct ? 'bg-selva' : 'bg-cochinilla',
                )}
              >
                {lastResult.correct ? <CheckCircle2 size={26} strokeWidth={2.6} /> : <CircleX size={26} strokeWidth={2.6} />}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={cx(
                    'font-display text-xl font-extrabold leading-tight',
                    lastResult.correct ? 'text-selva-dark' : 'text-cochinilla-dark',
                  )}
                >
                  {lastResult.correct ? correctTitle : 'Casi lo tienes'}
                </p>
                {!lastResult.correct && (
                  <p className="mt-1 text-sm font-bold leading-snug text-noche">
                    Respuesta correcta: <span className="font-extrabold">{correctAnswerText(current.ex)}</span>
                  </p>
                )}
                {current.ex.explanation && (
                  <p className="mt-1 text-sm font-semibold leading-snug text-noche-soft">{current.ex.explanation}</p>
                )}
                {!lastResult.correct && (
                  <p className="mt-1 text-xs font-bold text-cochinilla-dark/80">
                    Esta pregunta volverá a aparecer al final para que practiques.
                  </p>
                )}
              </div>
            </div>
            <Button
              size="lg"
              variant={lastResult.correct ? 'turquesa' : 'primary'}
              onClick={handleContinue}
              className="w-full shrink-0 sm:w-auto sm:min-w-[170px]"
            >
              {willFinish ? 'Ver resultado' : 'Continuar'} <ArrowRight size={19} />
            </Button>
          </div>
        </div>
      )}

      {/* Confirmar salida */}
      <Modal
        open={showExit}
        onClose={() => setShowExit(false)}
        title="¿Salir de la lección?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowExit(false)}>
              Seguir aprendiendo
            </Button>
            <Button variant="danger" onClick={() => navigate(`/curso/${ref.courseId}`)}>
              Sí, salir
            </Button>
          </>
        }
      >
        <p className="text-[15px] font-semibold leading-relaxed text-noche-soft">
          Si sales ahora, no se guardará tu avance en esta lección. Todavía puedes terminarla y ganar tus Intis y XP.
        </p>
      </Modal>
    </div>
  );
}
