import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Lock, Sparkles, Star, Trophy } from 'lucide-react';
import type { CourseId } from '../types';
import { COURSES, COURSE_ORDER } from '../courses';
import { CURRICULUM, getLevelStats } from '../content';
import { useActiveProfile } from '../hooks';
import { useAppStore } from '../store';
import { playSound } from '../lib/sound';
import { Button, ProgressBar, Stars, cx } from '../components/ui';

export function CoursePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const profile = useActiveProfile();
  const soundOn = useAppStore((s) => s.soundOn);

  if (!profile) return null;
  if (!courseId || !COURSE_ORDER.includes(courseId as CourseId)) {
    return <Navigate to="/aprender" replace />;
  }
  const cid = courseId as CourseId;
  const meta = COURSES[cid];
  const level = CURRICULUM[profile.grade][cid];
  const lessons = level.unit.lessons;
  const stats = getLevelStats(profile, level);
  const allDone = stats.completed === stats.total;

  return (
    <div className="space-y-6">
      <Link
        to="/aprender"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-extrabold text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
      >
        <ArrowLeft size={18} /> Volver a aprender
      </Link>

      {/* Cabecera del curso */}
      <section
        className="card relative overflow-hidden p-5 sm:p-7"
        style={{ background: `linear-gradient(135deg, ${meta.soft} 0%, #FFFFFF 72%)` }}
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-15" style={{ backgroundColor: meta.color }} aria-hidden="true" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[26px] border-4 border-white text-[42px] shadow-[0_6px_0_rgba(31,42,68,0.1)]"
            style={{ backgroundColor: '#FFFFFF' }}
            aria-hidden="true"
          >
            {meta.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em]" style={{ color: meta.dark }}>
              Curso de {profile.grade}.° de primaria
            </p>
            <h1 className="mt-0.5 text-3xl leading-tight text-noche sm:text-4xl">{meta.name}</h1>
            <p className="mt-1 text-[15px] font-bold text-noche-soft">{meta.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="chip bg-white text-noche shadow-sm">
                <span aria-hidden="true">{level.unit.icon}</span> {level.unit.title}
              </span>
              <span className="chip bg-white text-noche-soft shadow-sm">
                <Star size={14} fill="#F2B134" stroke="#C98A14" /> {stats.stars}/{stats.maxStars} estrellas
              </span>
            </div>
          </div>
          <div className="w-full shrink-0 rounded-2xl bg-white/85 p-4 shadow-sm sm:w-44">
            <div className="flex items-end justify-between">
              <span className="font-display text-2xl font-extrabold leading-none text-noche">
                {stats.completed}
                <span className="text-base text-noche-soft">/{stats.total}</span>
              </span>
              <span className="text-xs font-extrabold text-noche-soft">lecciones</span>
            </div>
            <ProgressBar value={stats.ratio} color={meta.color} className="mt-2" />
            <p className="mt-2 text-xs font-bold text-noche-soft">{level.unit.description}</p>
          </div>
        </div>
      </section>

      {/* Línea de tiempo (Historia del Perú) */}
      {level.timeline && level.timeline.length > 0 && (
        <section aria-labelledby="timeline-title">
          <div className="mb-3 flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-oro-dark">Línea de tiempo</p>
              <h2 id="timeline-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
                Un viaje por nuestra historia
              </h2>
            </div>
            <span className="hidden text-sm font-extrabold text-noche-soft sm:inline">Desliza para explorar →</span>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {level.timeline.map((ev, i) => (
              <article
                key={`${ev.year}-${ev.title}`}
                className="card-soft relative w-[238px] shrink-0 snap-start overflow-hidden p-4 sm:w-[260px]"
              >
                <div className="absolute right-3 top-2 font-display text-5xl font-extrabold text-noche/[0.04]" aria-hidden="true">
                  {i + 1}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="chip bg-oro-soft text-oro-dark">{ev.year}</span>
                  <span className="text-2xl" aria-hidden="true">
                    {ev.emoji}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-extrabold leading-tight text-noche">{ev.title}</h3>
                <p className="mt-1 text-[13px] font-semibold leading-relaxed text-noche-soft">{ev.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Ruta de lecciones */}
      <section aria-labelledby="path-title" className="card relative overflow-hidden p-4 pb-2 sm:p-7 sm:pb-3">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-2 opacity-70" style={{ backgroundColor: meta.color }} aria-hidden="true" />
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em]" style={{ color: meta.dark }}>
            Ruta de aprendizaje
          </p>
          <h2 id="path-title" className="mt-1 text-2xl text-noche sm:text-3xl">
            {level.unit.icon} {level.unit.title}
          </h2>
          <p className="mx-auto mt-1 max-w-lg text-sm font-semibold text-noche-soft">
            Completa las lecciones en orden. Si quieres mejorar tus estrellas, puedes repetir las que ya terminaste.
          </p>
        </div>

        <div className="relative mx-auto mt-7 max-w-2xl">
          {/* Camino punteado */}
          <div
            className="absolute bottom-10 left-1/2 top-4 w-1.5 -translate-x-1/2 rounded-full bg-noche/10"
            aria-hidden="true"
          />
          {lessons.map((lesson, i) => {
            const prevDone = i === 0 || Boolean(profile.progress[lessons[i - 1].id]?.completed);
            const prog = profile.progress[lesson.id];
            const done = Boolean(prog?.completed);
            const unlocked = done || prevDone;
            const isCurrent = !done && prevDone;
            const alignLeft = i % 2 === 0;

            return (
              <div key={lesson.id} className={cx('relative z-10 mb-7 flex', alignLeft ? 'justify-start' : 'justify-end')}>
                <div className="flex w-[47%] min-w-[150px] flex-col items-center">
                  {isCurrent && (
                    <span
                      className="mb-2 inline-flex animate-bounce-soft items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-sm"
                      style={{ backgroundColor: meta.color }}
                    >
                      <Sparkles size={12} /> ¡Te toca!
                    </span>
                  )}

                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      if (!unlocked) return;
                      playSound('click', soundOn);
                      navigate(`/leccion/${cid}/${lesson.id}`);
                    }}
                    aria-label={
                      done
                        ? `Repasar lección ${lesson.title} (${prog?.stars ?? 0} estrellas)`
                        : isCurrent
                          ? `Empezar lección ${lesson.title}`
                          : `Lección ${lesson.title} bloqueada: completa la lección anterior`
                    }
                    className={cx(
                      'relative flex h-[84px] w-[84px] items-center justify-center rounded-full border-[5px] border-white text-4xl transition-all duration-200 sm:h-[96px] sm:w-[96px]',
                      done && 'text-white shadow-[0_6px_0_rgba(31,42,68,0.18)] hover:-translate-y-1 active:translate-y-0 active:shadow-none',
                      isCurrent && 'animate-pulse-ring bg-white shadow-[0_6px_0_rgba(31,42,68,0.12)] hover:-translate-y-1 active:translate-y-0',
                      !done && !isCurrent && 'cursor-not-allowed bg-[#EFE6D9] text-noche/30 shadow-[0_5px_0_rgba(31,42,68,0.06)]',
                    )}
                    style={
                      done
                        ? { backgroundColor: meta.color }
                        : isCurrent
                          ? { borderColor: meta.color, backgroundColor: '#FFFFFF' }
                          : undefined
                    }
                  >
                    {unlocked ? (
                      <span aria-hidden="true">{lesson.icon}</span>
                    ) : (
                      <Lock size={30} strokeWidth={2.4} aria-hidden="true" />
                    )}
                    {done && (
                      <span
                        className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white text-white shadow-sm"
                        style={{ backgroundColor: meta.dark }}
                      >
                        <Check size={16} strokeWidth={3.4} />
                      </span>
                    )}
                  </button>

                  <div
                    className={cx(
                      'mt-3 w-full rounded-2xl border-2 px-2.5 py-2 text-center shadow-sm',
                      unlocked ? 'border-noche/5 bg-crema' : 'border-noche/5 bg-crema/50',
                    )}
                  >
                    <p className={cx('text-[13px] font-extrabold leading-tight sm:text-sm', unlocked ? 'text-noche' : 'text-noche-soft')}>
                      {lesson.title}
                    </p>
                    {done ? (
                      <div className="mt-1.5 flex items-center justify-center gap-1.5">
                        <Stars count={prog?.stars ?? 0} size={16} />
                        <span className="text-[11px] font-extrabold text-selva-dark">Repasar</span>
                      </div>
                    ) : isCurrent ? (
                      <p className="mt-1 text-[11px] font-extrabold" style={{ color: meta.dark }}>
                        Lección {i + 1} de {lessons.length}
                      </p>
                    ) : (
                      <p className="mt-1 flex items-center justify-center gap-1 text-[11px] font-bold text-noche-soft">
                        <Lock size={11} /> Completa la anterior
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Meta de la unidad */}
        <div
          className={cx(
            'mx-auto mb-5 mt-1 flex max-w-md flex-col items-center gap-2 rounded-3xl border-2 border-dashed p-4 text-center sm:flex-row sm:text-left',
            allDone ? 'border-oro bg-oro-soft/70' : 'border-noche/15 bg-crema/50',
          )}
        >
          <span
            className={cx(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
              allDone ? 'bg-oro text-noche' : 'bg-white text-noche-soft',
            )}
            aria-hidden="true"
          >
            {allDone ? <Trophy size={24} /> : <Lock size={22} />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-extrabold leading-tight text-noche">
              {allDone ? '¡Unidad completada!' : 'Meta de la unidad'}
            </p>
            <p className="text-xs font-bold leading-snug text-noche-soft">
              {allDone
                ? `Dominaste «${level.unit.title}». ¡Puedes repasar cuando quieras!`
                : `Completa las ${lessons.length} lecciones para dominar «${level.unit.title}».`}
            </p>
          </div>
          {!allDone && stats.nextLesson && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => navigate(`/leccion/${cid}/${stats.nextLesson!.id}`)}
              className="w-full sm:w-auto"
            >
              Continuar
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
