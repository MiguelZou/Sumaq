import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Dices, Sparkles } from 'lucide-react';
import type { AvatarConfig, Grade } from '../types';
import { GRADES, gradeLabel } from '../courses';
import {
  DEFAULT_AVATAR,
  HAIR_COLORS,
  SKIN_TONES,
  STARTING_INVENTORY,
  getItemsByCategory,
  isFreeItem,
} from '../data/catalog';
import { useAppStore } from '../store';
import { playSound } from '../lib/sound';
import { AvatarEditor } from '../components/AvatarEditor';
import { AvatarArt } from '../components/art/AvatarArt';
import { Logo } from '../components/Logo';
import { Button, cx } from '../components/ui';

function randomStarterAvatar(): AvatarConfig {
  const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
  const outfits = getItemsByCategory('outfit').filter(isFreeItem);
  const hairs = getItemsByCategory('hair').filter(isFreeItem);
  const backgrounds = getItemsByCategory('background').filter(isFreeItem);
  return {
    skin: pick(SKIN_TONES).id,
    hairColor: pick(HAIR_COLORS).id,
    hair: pick(hairs).id,
    outfit: pick(outfits).id,
    accessory: null,
    background: pick(backgrounds).id,
  };
}

const STEPS = ['Nombre y grado', 'Tu avatar', '¡Listo!'];

export function CreateProfilePage() {
  const navigate = useNavigate();
  const createProfile = useAppStore((s) => s.createProfile);
  const updateAvatar = useAppStore((s) => s.updateAvatar);
  const soundOn = useAppStore((s) => s.soundOn);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState<Grade>(1);
  const [avatar, setAvatar] = useState<AvatarConfig>({ ...DEFAULT_AVATAR });
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const cleanName = name.trim();
  const nameValid = cleanName.length >= 2;

  const patchAvatar = (patch: Partial<AvatarConfig>) => setAvatar((prev) => ({ ...prev, ...patch }));

  const goNext = () => {
    playSound('click', soundOn);
    setStep((s) => Math.min(2, s + 1));
  };

  const goBack = () => {
    playSound('click', soundOn);
    if (step === 0) navigate('/');
    else setStep((s) => Math.max(0, s - 1));
  };

  const handleCreate = () => {
    if (creating || !nameValid) return;
    setCreating(true);
    // Evita duplicar el perfil si se hace doble clic.
    const id = createdId ?? createProfile(cleanName, grade);
    if (!createdId) {
      updateAvatar(id, avatar);
      setCreatedId(id);
    }
    playSound('win', soundOn);
    navigate('/aprender', { replace: true });
  };

  return (
    <div className="min-h-screen">
      <div className="chakana-band" />
      <header className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm font-extrabold text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
        >
          <ArrowLeft size={18} /> {step === 0 ? 'Volver' : 'Atrás'}
        </button>
        <Logo size={38} />
        <span className="w-16" aria-hidden="true" />
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        {/* Pasos */}
        <ol className="mx-auto mb-7 flex max-w-xl items-center gap-1.5" aria-label="Pasos para crear tu perfil">
          {STEPS.map((label, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li key={label} className="flex flex-1 flex-col items-center gap-1.5 text-center">
                <div className="flex w-full items-center gap-1.5">
                  <span className={cx('h-2 flex-1 rounded-full transition-colors', i === 0 ? 'bg-transparent' : done || current ? 'bg-turquesa' : 'bg-noche/10')} />
                  <span
                    className={cx(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition-colors',
                      done && 'bg-turquesa text-white',
                      current && 'bg-cochinilla text-white shadow-[0_0_0_5px_rgba(200,62,77,0.15)]',
                      !done && !current && 'bg-white text-noche-soft border-2 border-noche/10',
                    )}
                  >
                    {done ? <Check size={16} strokeWidth={3.2} /> : i + 1}
                  </span>
                  <span className={cx('h-2 flex-1 rounded-full transition-colors', i === STEPS.length - 1 ? 'bg-transparent' : done ? 'bg-turquesa' : 'bg-noche/10')} />
                </div>
                <span className={cx('text-xs font-extrabold sm:text-sm', current ? 'text-noche' : 'text-noche-soft')}>{label}</span>
              </li>
            );
          })}
        </ol>

        {step === 0 && (
          <section className="card mx-auto max-w-2xl p-6 animate-slide-up sm:p-8">
            <h1 className="text-3xl text-noche sm:text-4xl">¡Hola, explorador!</h1>
            <p className="mt-1.5 text-[15px] font-semibold text-noche-soft">Cuéntanos un poquito de ti para preparar tus lecciones.</p>

            <label htmlFor="profile-name" className="mt-6 block font-display text-lg font-extrabold text-noche">
              ¿Cómo te llamas?
            </label>
            <input
              id="profile-name"
              type="text"
              autoFocus
              autoComplete="off"
              maxLength={16}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && nameValid) goNext();
              }}
              placeholder="Escribe tu nombre o apodo"
              className="mt-2 w-full rounded-2xl border-[3px] border-noche/10 bg-crema/50 px-4 py-3.5 font-display text-xl font-extrabold text-noche outline-none transition-colors placeholder:font-semibold placeholder:text-noche/30 focus:border-turquesa focus:bg-white"
            />
            <div className="mt-1.5 flex justify-between text-xs font-bold text-noche-soft">
              <span>{nameValid ? '¡Qué bonito nombre!' : 'Usa al menos 2 letras.'}</span>
              <span>{cleanName.length}/16</span>
            </div>

            <fieldset className="mt-6">
              <legend className="font-display text-lg font-extrabold text-noche">¿En qué grado estás?</legend>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {GRADES.map((g) => {
                  const selected = grade === g.grade;
                  return (
                    <button
                      key={g.grade}
                      type="button"
                      onClick={() => {
                        setGrade(g.grade);
                        playSound('click', soundOn);
                      }}
                      aria-pressed={selected}
                      className={cx(
                        'flex items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-all active:translate-y-[2px]',
                        selected
                          ? 'border-turquesa bg-turquesa-soft/70 shadow-[0_4px_0_rgba(30,167,160,0.28)]'
                          : 'border-noche/10 bg-white shadow-[0_4px_0_rgba(31,42,68,0.07)] hover:border-turquesa/50',
                      )}
                    >
                      <span
                        className={cx(
                          'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold',
                          selected ? 'bg-turquesa text-white' : 'bg-crema text-noche',
                        )}
                      >
                        {g.label}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-base font-extrabold leading-tight text-noche">{g.title}</span>
                        <span className="mt-0.5 block text-xs font-bold leading-snug text-noche-soft">{g.desc}</span>
                      </span>
                      {selected && (
                        <span className="ml-auto mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-turquesa text-white">
                          <Check size={14} strokeWidth={3.2} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-7 flex justify-end">
              <Button size="lg" onClick={goNext} disabled={!nameValid} className="w-full sm:w-auto sm:min-w-[190px]">
                Elegir mi avatar <ArrowRight size={19} />
              </Button>
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="animate-slide-up">
            <div className="mb-4 text-center">
              <h1 className="text-3xl text-noche sm:text-4xl">Crea tu avatar</h1>
              <p className="mt-1 text-[15px] font-semibold text-noche-soft">
                {cleanName}, elige cómo te verás. Podrás ganar más ropa y accesorios mientras aprendes.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[290px_1fr] lg:items-start">
              <div className="card p-4 lg:sticky lg:top-4">
                <div className="mx-auto max-w-[250px] overflow-hidden rounded-[26px] border-[3px] border-crema-dark shadow-inner">
                  <AvatarArt avatar={avatar} className="h-auto w-full" label={`Vista previa del avatar de ${cleanName}`} />
                </div>
                <div className="mt-3 text-center">
                  <p className="font-display text-2xl font-extrabold leading-tight text-noche">{cleanName}</p>
                  <p className="text-sm font-extrabold text-noche-soft">{gradeLabel(grade)}</p>
                </div>
                <Button
                  variant="gold"
                  fullWidth
                  className="mt-3"
                  onClick={() => {
                    patchAvatar(randomStarterAvatar());
                    playSound('pop', soundOn);
                  }}
                >
                  <Dices size={19} /> Sorpréndeme
                </Button>
              </div>

              <div className="card p-4 sm:p-5">
                <AvatarEditor avatar={avatar} inventory={STARTING_INVENTORY} onChange={patchAvatar} showLocked={false} />
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse justify-between gap-2 sm:flex-row">
              <Button variant="secondary" size="lg" onClick={goBack}>
                <ArrowLeft size={19} /> Atrás
              </Button>
              <Button size="lg" onClick={goNext} className="sm:min-w-[190px]">
                Ver mi perfil <ArrowRight size={19} />
              </Button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="card mx-auto max-w-xl overflow-hidden p-0 animate-slide-up">
            <div className="relative bg-gradient-to-b from-oro-soft via-crema to-white px-6 pb-6 pt-8 text-center">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-cochinilla via-oro to-turquesa" />
              <span className="chip bg-white text-oro-dark shadow-sm">
                <Sparkles size={14} /> ¡Tu perfil está listo!
              </span>
              <div className="mx-auto mt-4 w-48 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_10px_0_rgba(31,42,68,0.08)] sm:w-56">
                <AvatarArt avatar={avatar} className="h-auto w-full" label={`Avatar de ${cleanName}`} />
              </div>
              <h1 className="mt-4 text-3xl text-noche sm:text-4xl">¡Hola, {cleanName}!</h1>
              <p className="mt-1 text-[15px] font-extrabold text-noche-soft">{gradeLabel(grade)}</p>
            </div>
            <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  { emoji: '🧮', text: '5 cursos para explorar' },
                  { emoji: '🦙', text: 'Una Llamita que crece contigo' },
                  { emoji: '🎁', text: '40 Intis de regalo para empezar' },
                ].map((f) => (
                  <div key={f.text} className="flex items-center gap-2.5 rounded-2xl bg-crema px-3 py-2.5 text-left sm:flex-col sm:text-center">
                    <span className="text-2xl" aria-hidden="true">
                      {f.emoji}
                    </span>
                    <span className="text-[13px] font-extrabold leading-snug text-noche">{f.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                <Button variant="secondary" size="lg" onClick={goBack}>
                  <ArrowLeft size={19} /> Cambiar algo
                </Button>
                <Button size="lg" onClick={handleCreate} disabled={creating || !nameValid} className="sm:min-w-[220px]">
                  ¡A aprender! <ArrowRight size={19} />
                </Button>
              </div>
              <p className="mt-4 text-center text-xs font-bold text-noche-soft">
                Al crear el perfil aceptas que tus datos se guarden solo en este dispositivo.
              </p>
            </div>
          </section>
        )}

        {step === 0 && (
          <p className="mt-6 text-center text-sm font-bold text-noche-soft">
            ¿Ya tienes un perfil? <Link to="/" className="text-cochinilla underline decoration-2 underline-offset-2">Elige uno aquí</Link>
          </p>
        )}
      </main>
    </div>
  );
}
