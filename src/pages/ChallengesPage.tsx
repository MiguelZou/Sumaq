import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Flame,
  Gift,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type { QuestDef } from '../core/quests';
import {
  WEEKLY_QUEST,
  dailyQuestsFor,
  freshDaily,
  freshWeekly,
  isQuestComplete,
  questProgress,
} from '../core/quests';
import { STREAK_MILESTONES, nextMilestone } from '../core/streak';
import { ACHIEVEMENTS } from '../core/achievements';
import {
  WEEKDAY_LABELS,
  addDays,
  formatShortDate,
  toDateKey,
  weekDateKeys,
  weekStartKey,
} from '../core/date';
import { getItem, getPetSpecies } from '../data/catalog';
import { useActiveProfile } from '../hooks';
import { useAppStore } from '../store';
import { fireConfetti } from '../lib/confetti';
import { playSound } from '../lib/sound';
import { Button, ProgressBar, cx, useToast } from '../components/ui';

const CLAIMABLE_COLOR = '#3FA34D';

function QuestCard({
  def,
  progress,
  claimed,
  onClaim,
}: {
  def: QuestDef;
  progress: number;
  claimed: boolean;
  onClaim: () => void;
}) {
  const done = progress >= def.target;
  const shown = Math.min(progress, def.target);
  const ratio = Math.min(1, progress / def.target);

  return (
    <article
      className={cx(
        'card-soft flex flex-col p-4 transition-colors sm:p-5',
        claimed && 'bg-white/60',
        !claimed && done && 'border-selva/40 bg-selva-soft/30',
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cx(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl',
            claimed ? 'bg-noche/5' : done ? 'bg-selva-soft' : 'bg-crema',
          )}
          aria-hidden="true"
        >
          {def.icon}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-balance font-display text-[17px] font-extrabold leading-tight text-noche">{def.title}</h3>
          <div className="mt-2 flex items-center gap-2.5">
            <ProgressBar
              value={ratio}
              color={claimed ? '#9AA3B5' : done ? CLAIMABLE_COLOR : '#1EA7A0'}
              className="h-2.5"
              label={`Progreso: ${shown} de ${def.target}`}
            />
            <span className="shrink-0 text-xs font-extrabold text-noche-soft">
              {shown}/{def.target}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-extrabold">
          <span className="chip bg-oro-soft text-oro-dark">+{def.rewardIntis} Intis</span>
          <span className="inline-flex items-center gap-1 text-turquesa-dark">
            <Sparkles size={14} /> +{def.rewardXp} XP
          </span>
        </div>
        {claimed ? (
          <span className="chip bg-noche/5 text-noche-soft">
            <Check size={14} strokeWidth={3} /> Reclamado
          </span>
        ) : done ? (
          <Button size="sm" variant="turquesa" onClick={onClaim} className="animate-bounce-soft">
            <Gift size={16} /> Reclamar
          </Button>
        ) : (
          <span className="text-xs font-extrabold text-noche-soft">Sigue practicando</span>
        )}
      </div>
    </article>
  );
}

export function ChallengesPage() {
  const profile = useActiveProfile();
  const claimDailyQuest = useAppStore((s) => s.claimDailyQuest);
  const claimWeeklyQuest = useAppStore((s) => s.claimWeeklyQuest);
  const soundOn = useAppStore((s) => s.soundOn);
  const { toast } = useToast();
  const [claiming, setClaiming] = useState<string | null>(null);

  if (!profile) return null;

  const today = toDateKey();
  const dailyFresh = freshDaily(profile.daily, today);
  const daily = dailyFresh.daily;
  const dailyClaimed = dailyFresh.rolled ? [] : profile.dailyClaimed;
  const dailyQuests = dailyQuestsFor(today);
  const weekly = freshWeekly(profile.weekly, today);
  const weeklyProgress = questProgress(WEEKLY_QUEST, weekly);
  const weeklyDone = isQuestComplete(WEEKLY_QUEST, weekly);
  const species = getPetSpecies(profile.pet.species);

  const { current, best, shields } = profile.streak;
  const weekStart = weekStartKey(today);
  const days = weekDateKeys(weekStart);

  // Días que sostienen la racha actual (incluye el último día activo hacia atrás).
  const activeDates = new Set<string>();
  if (profile.streak.lastActiveDate && current > 0) {
    for (let i = 0; i < current; i++) {
      activeDates.add(addDays(profile.streak.lastActiveDate, -i));
    }
  }

  const next = nextMilestone(current);
  const prevDays = [...STREAK_MILESTONES].reverse().find((m) => m.days <= current)?.days ?? 0;
  const nextRatio = next ? Math.min(1, Math.max(0, (current - prevDays) / (next.days - prevDays))) : 1;
  const unlockedAchievements = ACHIEVEMENTS.filter((a) => profile.achievements.includes(a.id)).length;

  const celebrate = (
    res: {
      ok: boolean;
      intis?: number;
      xp?: number;
      title?: string;
      achievements?: { id: string; title: string; rewardIntis: number }[];
      petEvolved?: boolean;
      newStage?: number;
      reason?: string;
    },
    fallbackTitle: string,
  ) => {
    if (!res.ok) {
      if (res.reason === 'incomplete') toast('Todavía te falta un poquito para completar este desafío.', 'info');
      else if (res.reason === 'claimed') toast('Ya reclamaste este desafío.', 'info');
      else toast('No pudimos reclamar el desafío. Inténtalo otra vez.', 'error');
      return;
    }
    playSound('coin', soundOn);
    const hasBigNews = Boolean(res.petEvolved) || (res.achievements?.length ?? 0) > 0;
    fireConfetti(hasBigNews ? 'big' : 'small');
    toast(`¡${res.title ?? fallbackTitle}! +${res.intis} Intis y +${res.xp} XP`, 'reward');
    res.achievements?.forEach((a, idx) => {
      window.setTimeout(() => {
        toast(`¡Logro desbloqueado: ${a.title}! +${a.rewardIntis} Intis`, 'reward');
      }, 750 + idx * 650);
    });
    if (res.petEvolved && res.newStage !== undefined) {
      window.setTimeout(() => {
        toast(`¡${species.name} evolucionó a ${species.stages[res.newStage!]}!`, 'reward');
      }, 1500);
    }
  };

  const handleClaimDaily = (questId: string) => {
    if (claiming) return;
    setClaiming(questId);
    const res = claimDailyQuest(profile.id, questId);
    setClaiming(null);
    celebrate(res, 'Desafío completado');
  };

  const handleClaimWeekly = () => {
    if (claiming) return;
    setClaiming('weekly');
    const res = claimWeeklyQuest(profile.id);
    setClaiming(null);
    celebrate(res, 'Desafío semanal completado');
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Desafíos y logros</p>
        <h1 className="mt-0.5 text-3xl leading-tight text-noche sm:text-4xl">¡Cada día cuenta!</h1>
        <p className="mt-1 text-[15px] font-semibold text-noche-soft">
          Mantén tu racha, completa misiones diarias y semanales, y desbloquea premios especiales.
        </p>
      </div>

      {/* ───────── Racha ───────── */}
      <section className="card relative overflow-hidden p-5 sm:p-6" aria-labelledby="streak-title">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-cochinilla-soft" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-16 right-28 h-40 w-40 rounded-full bg-oro-soft/80" aria-hidden="true" />
        <div className="relative grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <span className="chip bg-cochinilla-soft text-cochinilla-dark">
              <Flame size={15} className="text-cochinilla" fill="#F2B134" /> Racha diaria
            </span>
            <h2 id="streak-title" className="mt-2 flex items-end gap-3 text-noche">
              <span className="font-display text-6xl font-extrabold leading-none text-cochinilla">{current}</span>
              <span className="pb-1.5 font-display text-2xl font-extrabold leading-tight">
                {current === 1 ? 'día seguido' : 'días seguidos'}
              </span>
            </h2>
            <p className="mt-1.5 text-sm font-bold text-noche-soft">
              Tu mejor racha: <span className="text-noche">{best} día{best === 1 ? '' : 's'}</span>. Completa al menos
              una lección cada día para hacerla crecer.
            </p>

            {/* Semana */}
            <div className="mt-4 grid grid-cols-7 gap-1.5" aria-label="Racha de esta semana">
              {days.map((key, i) => {
                const active = activeDates.has(key);
                const isToday = key === today;
                const isFuture = key > today;
                return (
                  <div key={key} className="flex flex-col items-center gap-1">
                    <span className={cx('text-[11px] font-extrabold', isToday ? 'text-cochinilla' : 'text-noche-soft')}>
                      {WEEKDAY_LABELS[i]}
                    </span>
                    <span
                      className={cx(
                        'flex h-10 w-10 items-center justify-center rounded-2xl border-2 text-sm font-extrabold transition-colors',
                        active && 'border-cochinilla bg-cochinilla text-white shadow-[0_2px_0_#9B2C3A]',
                        !active && isToday && 'border-cochinilla bg-cochinilla-soft text-cochinilla-dark',
                        !active && !isToday && (isFuture ? 'border-noche/5 bg-white/50 text-noche/25' : 'border-noche/10 bg-white text-noche-soft'),
                      )}
                      title={formatShortDate(key)}
                    >
                      {active ? <Flame size={18} fill="#F2B134" strokeWidth={2.2} /> : isToday ? <Star size={16} /> : '·'}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-2 text-center text-xs font-bold text-noche-soft sm:text-left">
              Hoy es {formatShortDate(today)}. {activeDates.has(today) ? '¡Ya practicaste hoy! 🎉' : 'Aún no practicas hoy.'}
            </p>
          </div>

          <div className="space-y-4">
            {/* Próximo hito */}
            <div className="rounded-3xl border-2 border-oro/35 bg-oro-soft/60 p-4">
              {next ? (
                <>
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-oro text-noche shadow-[0_2px_0_#B4770C]">
                      <Trophy size={21} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-oro-dark">Próximo premio de racha</p>
                      <p className="font-display text-lg font-extrabold leading-tight text-noche">
                        {next.title} · {next.days} días
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-noche-soft">
                        +{next.intis} Intis · +{next.xp} XP
                        {next.items.length > 0 && ` · ${next.items.map((id) => getItem(id)?.name ?? id).join(', ')}`}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2.5">
                    <ProgressBar value={nextRatio} color="#F2B134" className="h-3 bg-white/70" label={`Progreso hacia ${next.days} días`} />
                    <span className="shrink-0 text-xs font-extrabold text-noche">
                      {current}/{next.days}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-noche-soft">
                    Te {next.days - current === 1 ? 'falta 1 día' : `faltan ${next.days - current} días`} para conseguirlo.
                  </p>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-oro text-xl">👑</span>
                  <div>
                    <p className="font-display text-lg font-extrabold leading-tight text-noche">¡Conseguiste todos los hitos!</p>
                    <p className="text-xs font-bold text-noche-soft">Tu racha de {current} días es legendaria. ¡Sigue así!</p>
                  </div>
                </div>
              )}
            </div>

            {/* Escudos */}
            <div className="rounded-3xl border-2 border-cielo/25 bg-cielo-soft/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 font-display text-base font-extrabold text-noche">
                  <ShieldCheck size={19} className="text-cielo-dark" /> Escudos de racha
                </p>
                <div className="flex items-center gap-1" aria-label={`${shields} de 2 escudos`}>
                  {[1, 2].map((n) => (
                    <Shield
                      key={n}
                      size={22}
                      className={n <= shields ? 'text-cielo' : 'text-noche/15'}
                      fill={n <= shields ? '#3B82C4' : 'none'}
                      strokeWidth={2.2}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-xs font-bold leading-relaxed text-noche-soft">
                Cada lunes recibes 1 escudo (puedes guardar hasta 2). Si un día no puedes practicar, un escudo protege
                tu racha automáticamente. Tienes <span className="text-noche">{shields} de 2</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Hitos */}
        <div className="relative mt-5">
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-oro-dark">Premios por constancia</p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {STREAK_MILESTONES.map((m) => {
              const claimed = profile.streak.claimedMilestones.includes(m.days);
              const reached = claimed || current >= m.days;
              const itemNames = m.items.map((id) => getItem(id)?.name ?? id);
              return (
                <div
                  key={m.days}
                  className={cx(
                    'rounded-2xl border-2 p-3 transition-colors',
                    claimed
                      ? 'border-oro bg-oro-soft/80'
                      : reached
                        ? 'border-selva/40 bg-selva-soft/50'
                        : 'border-noche/10 bg-white',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cx(
                        'flex h-9 w-9 items-center justify-center rounded-xl',
                        claimed ? 'bg-oro text-noche' : reached ? 'bg-selva text-white' : 'bg-crema text-noche-soft',
                      )}
                    >
                      {claimed ? <Check size={18} strokeWidth={3} /> : reached ? <Gift size={18} /> : <Lock size={16} />}
                    </span>
                    <span className={cx('chip', claimed ? 'bg-white/70 text-oro-dark' : reached ? 'bg-white/70 text-selva-dark' : 'bg-crema text-noche-soft')}>
                      {m.days} días
                    </span>
                  </div>
                  <p className="mt-2 font-display text-[15px] font-extrabold leading-tight text-noche">{m.title}</p>
                  <p className="mt-0.5 text-xs font-bold text-noche-soft">
                    +{m.intis} Intis · +{m.xp} XP
                  </p>
                  {itemNames.length > 0 && (
                    <p className={cx('mt-1 text-xs font-extrabold leading-snug', claimed ? 'text-oro-dark' : 'text-cochinilla-dark')}>
                      🎁 {itemNames.join(', ')}
                    </p>
                  )}
                  <p className={cx('mt-1.5 text-[11px] font-extrabold', claimed ? 'text-selva-dark' : reached ? 'text-selva-dark' : 'text-noche-soft')}>
                    {claimed ? '¡Ya lo conseguiste!' : reached ? '¡Listo para reclamar!' : `Faltan ${m.days - current} día${m.days - current === 1 ? '' : 's'}`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Desafíos diarios ───────── */}
      <section aria-labelledby="daily-quests-title">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Misiones de hoy</p>
            <h2 id="daily-quests-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
              Desafíos diarios
            </h2>
            <p className="mt-1 text-sm font-semibold text-noche-soft">
              Tres misiones nuevas cada día. Se reinician mañana.
            </p>
          </div>
          <span className="chip bg-white text-noche-soft shadow-sm">
            {dailyClaimed.filter((id) => dailyQuests.some((q) => q.id === id)).length}/{dailyQuests.length} reclamados hoy
          </span>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          {dailyQuests.map((q) => {
            const claimed = dailyClaimed.includes(q.id);
            return (
              <QuestCard
                key={q.id}
                def={q}
                progress={questProgress(q, daily)}
                claimed={claimed}
                onClaim={() => handleClaimDaily(q.id)}
              />
            );
          })}
        </div>
      </section>

      {/* ───────── Desafío semanal ───────── */}
      <section aria-labelledby="weekly-quest-title">
        <div className="mb-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-uva-dark">Misión de la semana</p>
          <h2 id="weekly-quest-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
            Desafío semanal
          </h2>
        </div>
        <article
          className={cx(
            'card relative overflow-hidden p-5 sm:p-6',
            weekly.claimed ? 'bg-white/70' : weeklyDone ? 'border-uva/30 bg-uva-soft/40' : 'bg-white',
          )}
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-uva-soft/80" aria-hidden="true" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-uva-soft text-3xl" aria-hidden="true">
              {WEEKLY_QUEST.icon}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl leading-tight text-noche sm:text-2xl">{WEEKLY_QUEST.title}</h3>
              <p className="mt-0.5 text-sm font-bold text-noche-soft">
                Suma XP con cualquier lección durante la semana. Se reinicia cada lunes.
              </p>
              <div className="mt-3 flex items-center gap-3">
                <ProgressBar
                  value={Math.min(1, weeklyProgress / WEEKLY_QUEST.target)}
                  color={weekly.claimed ? '#9AA3B5' : weeklyDone ? CLAIMABLE_COLOR : '#7B4BB7'}
                  className="h-3.5"
                  label={`Progreso semanal: ${Math.min(weeklyProgress, WEEKLY_QUEST.target)} de ${WEEKLY_QUEST.target} XP`}
                />
                <span className="shrink-0 font-display text-lg font-extrabold text-noche">
                  {Math.min(weeklyProgress, WEEKLY_QUEST.target)}/{WEEKLY_QUEST.target} XP
                </span>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
              <div className="flex items-center justify-center gap-2 sm:justify-end">
                <span className="chip bg-oro-soft text-oro-dark">+{WEEKLY_QUEST.rewardIntis} Intis</span>
                <span className="chip bg-turquesa-soft text-turquesa-dark">
                  <Sparkles size={13} /> +{WEEKLY_QUEST.rewardXp} XP
                </span>
              </div>
              {weekly.claimed ? (
                <span className="chip justify-center bg-noche/5 text-noche-soft">
                  <Check size={14} strokeWidth={3} /> Reclamado esta semana
                </span>
              ) : weeklyDone ? (
                <Button variant="turquesa" onClick={handleClaimWeekly} className="animate-bounce-soft">
                  <Gift size={18} /> Reclamar premio semanal
                </Button>
              ) : (
                <span className="text-center text-xs font-extrabold text-noche-soft sm:text-right">
                  Faltan {WEEKLY_QUEST.target - Math.min(weeklyProgress, WEEKLY_QUEST.target)} XP
                </span>
              )}
            </div>
          </div>
        </article>
      </section>

      {/* ───────── Logros ───────── */}
      <section aria-labelledby="achievements-title">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Colección de logros</p>
            <h2 id="achievements-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
              Tus medallas
            </h2>
            <p className="mt-1 text-sm font-semibold text-noche-soft">
              Cada logro te da Intis extra. ¿Puedes conseguirlos todos?
            </p>
          </div>
          <span className="chip bg-white text-noche-soft shadow-sm">
            <Trophy size={14} className="text-oro-dark" /> {unlockedAchievements} de {ACHIEVEMENTS.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = profile.achievements.includes(a.id);
            return (
              <article
                key={a.id}
                className={cx(
                  'relative flex flex-col items-center rounded-3xl border-2 p-4 text-center transition-colors',
                  unlocked
                    ? 'border-oro/50 bg-oro-soft/60 shadow-[0_4px_0_rgba(242,177,52,0.2)]'
                    : 'border-noche/5 bg-white/60',
                )}
              >
                <span
                  className={cx(
                    'flex h-14 w-14 items-center justify-center rounded-full text-3xl',
                    unlocked ? 'bg-white shadow-sm' : 'bg-crema grayscale opacity-60',
                  )}
                  aria-hidden="true"
                >
                  {a.icon}
                </span>
                <h3 className={cx('mt-2 font-display text-[15px] font-extrabold leading-tight', unlocked ? 'text-noche' : 'text-noche-soft')}>
                  {a.title}
                </h3>
                <p className="mt-1 text-xs font-bold leading-snug text-noche-soft">{a.desc}</p>
                <div className="mt-auto pt-3">
                  {unlocked ? (
                    <span className="chip bg-selva text-white">
                      <Check size={13} strokeWidth={3} /> ¡Conseguido!
                    </span>
                  ) : (
                    <span className="chip bg-crema text-noche-soft">
                      <Lock size={12} /> +{a.rewardIntis} Intis
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-turquesa/30 bg-turquesa-soft/40 px-4 py-3 text-center text-sm font-bold text-noche sm:flex-row sm:text-left">
        <span className="inline-flex items-center gap-2">
          <Star size={17} className="shrink-0 text-oro-dark" fill="#F2B134" />
          Las lecciones perfectas (sin errores) dan 3 estrellas y más Intis.
        </span>
        <Link to="/aprender" className="inline-flex shrink-0 items-center gap-1 font-extrabold text-turquesa-dark hover:underline">
          Ir a aprender <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}
