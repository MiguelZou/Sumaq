import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Heart, Lock, Plus, Sparkles, Star, Trophy } from 'lucide-react';
import { PET_SPECIES, getItemsByCategory, getPetSpecies, isOwned } from '../data/catalog';
import { petProgress } from '../core/pets';
import { useActiveProfile } from '../hooks';
import { useAppStore } from '../store';
import { playSound } from '../lib/sound';
import { PetArt } from '../components/art/PetArt';
import { Button, IntiAmount, ProgressBar, cx } from '../components/ui';

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  color: string;
  size: number;
}

const HEART_COLORS = ['#C83E4D', '#E85D75', '#F2B134', '#1EA7A0', '#7B4BB7'];

export function PetPage() {
  const profile = useActiveProfile();
  const setPetSpecies = useAppStore((s) => s.setPetSpecies);
  const togglePetAccessory = useAppStore((s) => s.togglePetAccessory);
  const soundOn = useAppStore((s) => s.soundOn);

  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [petting, setPetting] = useState(false);
  const heartId = useRef(0);
  const timers = useRef<number[]>([]);
  const petTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      if (petTimer.current) window.clearTimeout(petTimer.current);
    };
  }, []);

  if (!profile) return null;

  const pet = petProgress(profile.pet.xp);
  const species = getPetSpecies(profile.pet.species);
  const stage = pet.stage;
  const equipped = profile.pet.equipped;
  const accessories = getItemsByCategory('petAccessory');
  const nextStageName = stage < 2 ? species.stages[stage + 1] : null;
  const xpForNextLevel = 40 - pet.inLevel;

  const petThePet = () => {
    playSound('pop', soundOn);
    const id = heartId.current++;
    const heart: FloatingHeart = {
      id,
      left: 36 + Math.random() * 28,
      delay: Math.random() * 0.22,
      color: HEART_COLORS[id % HEART_COLORS.length],
      size: 20 + Math.round(Math.random() * 12),
    };
    setHearts((prev) => [...prev.slice(-8), heart]);
    const removeTimer = window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1100);
    timers.current.push(removeTimer);
    setPetting(true);
    if (petTimer.current) window.clearTimeout(petTimer.current);
    petTimer.current = window.setTimeout(() => setPetting(false), 450);
  };

  const chooseSpecies = (id: string) => {
    if (id === profile.pet.species) return;
    playSound('pop', soundOn);
    setPetSpecies(profile.id, id);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-oro-dark">Tu mascota</p>
        <h1 className="mt-0.5 text-3xl leading-tight text-noche sm:text-4xl">{species.name} te está esperando</h1>
        <p className="mt-1 text-[15px] font-semibold text-noche-soft">
          Cada lección que completas hace crecer a tu mascota. ¡Cuídala, juega con ella y mírala evolucionar!
        </p>
      </div>

      {/* Héroe de la mascota */}
      <section className="card relative overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-oro via-cochinilla to-turquesa" aria-hidden="true" />
        <div className="grid items-center gap-5 md:grid-cols-[1fr_1.1fr]">
          <div className="relative mx-auto w-full max-w-[330px]">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[36px] border-2 border-oro/25 bg-gradient-to-b from-oro-soft via-crema to-white">
              <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#F2B134 1.5px, transparent 1.5px)', backgroundSize: '18px 18px' }} aria-hidden="true" />
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-oro/20" aria-hidden="true" />
              <div className={cx('relative h-[88%] w-[88%]', petting && 'animate-wiggle')}>
                <PetArt
                  species={profile.pet.species}
                  stage={stage}
                  accessories={equipped}
                  className="h-full w-full"
                  label={`${species.name}, etapa ${species.stages[stage]}`}
                />
              </div>
              {/* Corazones al acariciar */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {hearts.map((h) => (
                  <Heart
                    key={h.id}
                    size={h.size}
                    className="absolute bottom-[42%] animate-rise"
                    style={{ left: `${h.left}%`, color: h.color, animationDelay: `${h.delay}s` }}
                    fill="currentColor"
                  />
                ))}
              </div>
              <span className="absolute left-3 top-3 chip bg-white/90 text-oro-dark shadow-sm">
                <Sparkles size={13} /> Etapa {stage + 1} de 3
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip bg-oro-soft text-oro-dark">
                <Trophy size={13} /> {species.stages[stage]}
              </span>
              <span className="chip bg-turquesa-soft text-turquesa-dark">
                <Star size={13} fill="#F2B134" stroke="#C98A14" /> Nivel {pet.level}
              </span>
              <span className="chip bg-crema text-noche-soft">{profile.pet.xp} XP de cariño</span>
            </div>
            <h2 className="mt-2.5 text-3xl leading-tight text-noche">{species.name}</h2>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-noche-soft">{species.desc}</p>

            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span className="text-noche">Nivel {pet.level}</span>
                  <span className="text-noche-soft">Faltan {xpForNextLevel} XP para el nivel {pet.level + 1}</span>
                </div>
                <ProgressBar value={pet.levelProgress} color="#1EA7A0" />
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span className="text-noche">Crecimiento</span>
                  <span className="text-noche-soft">
                    {nextStageName && pet.xpToNextStage > 0
                      ? `A ${pet.xpToNextStage} XP para ser ${nextStageName}`
                      : stage >= 2
                        ? '¡Etapa máxima alcanzada!'
                        : `¡Lista para ser ${nextStageName}!`}
                  </span>
                </div>
                <ProgressBar value={pet.stageProgress} color="#F2B134" />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button variant="gold" size="md" onClick={petThePet} className="sm:flex-1">
                <Heart size={19} fill="#C83E4D" className="text-cochinilla" /> Acariciar
              </Button>
              <Link
                to="/aprender"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-turquesa bg-turquesa px-5 py-2.5 font-display text-[15px] font-extrabold text-white shadow-[0_4px_0_#147D78] transition-all hover:bg-[#25b3ac] active:translate-y-[3px] active:shadow-none sm:flex-1"
              >
                Ganar más XP <ArrowRight size={18} />
              </Link>
            </div>
            <p className="mt-2.5 text-center text-xs font-bold text-noche-soft sm:text-left">
              Acariciar es gratis y le encanta. El XP se gana completando lecciones. 💛
            </p>

            {/* Próxima etapa */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-dashed border-noche/10 bg-crema/60 p-3">
              {stage < 2 ? (
                <>
                  <div className="h-20 w-20 shrink-0 opacity-90">
                    <PetArt species={profile.pet.species} stage={stage + 1} accessories={equipped} className="h-full w-full" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-oro-dark">Así crecerá</p>
                    <p className="font-display text-base font-extrabold leading-tight text-noche">
                      {species.stages[stage + 1]}
                    </p>
                    <p className="text-xs font-bold text-noche-soft">
                      {pet.xpToNextStage > 0
                        ? `Necesita ${pet.xpToNextStage} XP más de aprendizaje.`
                        : '¡Ya puede evolucionar con su próxima lección!'}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-oro text-3xl">👑</div>
                  <div>
                    <p className="font-display text-base font-extrabold leading-tight text-noche">¡Etapa máxima!</p>
                    <p className="text-xs font-bold text-noche-soft">
                      {species.name} es {species.stages[2]}. Sigue subiendo de nivel con nuevas lecciones.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Especies */}
      <section aria-labelledby="species-title">
        <div className="mb-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Tus compañeros</p>
          <h2 id="species-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
            Amigos del Perú para acompañarte
          </h2>
          <p className="mt-1 text-sm font-semibold text-noche-soft">
            Todas tus mascotas comparten el mismo nivel y cariño. Cambia de compañero cuando quieras.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PET_SPECIES.map((sp) => {
            const owned = isOwned(profile, sp.id);
            const selected = profile.pet.species === sp.id;
            return (
              <article
                key={sp.id}
                className={cx(
                  'flex items-center gap-3 rounded-3xl border-2 p-3 transition-all',
                  selected
                    ? 'border-turquesa bg-turquesa-soft/50 shadow-[0_4px_0_rgba(30,167,160,0.25)]'
                    : 'border-noche/5 bg-white shadow-[0_3px_0_rgba(31,42,68,0.06)]',
                )}
              >
                <div className={cx('h-24 w-24 shrink-0 rounded-2xl bg-crema/70', !owned && 'opacity-60 saturate-[0.55]')}>
                  <PetArt species={sp.id} stage={stage} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-base font-extrabold leading-tight text-noche">{sp.name}</p>
                  <p className="text-[11px] font-extrabold text-turquesa-dark">{sp.stages[stage]} · etapa {stage + 1}</p>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-noche-soft">{sp.desc}</p>
                  <div className="mt-2">
                    {selected ? (
                      <span className="chip bg-turquesa text-white">
                        <Check size={13} strokeWidth={3} /> Te acompaña
                      </span>
                    ) : owned ? (
                      <Button size="sm" variant="secondary" onClick={() => chooseSpecies(sp.id)}>
                        Elegir
                      </Button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <IntiAmount amount={sp.id === 'pet_llamita' ? 0 : getPrice(sp.id)} size={15} />
                        <Link to="/tienda" className="inline-flex items-center gap-0.5 text-xs font-extrabold text-cochinilla hover:underline">
                          <Lock size={12} /> Conseguir en la tienda
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Accesorios de mascota */}
      <section aria-labelledby="pet-accessories-title">
        <div className="mb-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Para tu mascota</p>
          <h2 id="pet-accessories-title" className="mt-0.5 text-2xl text-noche sm:text-3xl">
            Accesorios con mucho estilo
          </h2>
          <p className="mt-1 text-sm font-semibold text-noche-soft">
            Puedes combinar varios accesorios a la vez. Toca «Poner» o «Quitar» para cambiar su look.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {accessories.map((item) => {
            const owned = isOwned(profile, item.id);
            const isOn = equipped.includes(item.id);
            const exclusive = Boolean(item.streakReward);
            return (
              <article
                key={item.id}
                className={cx(
                  'flex items-center gap-3 rounded-3xl border-2 p-3 transition-all',
                  isOn
                    ? 'border-turquesa bg-turquesa-soft/40 shadow-[0_4px_0_rgba(30,167,160,0.22)]'
                    : 'border-noche/5 bg-white shadow-[0_3px_0_rgba(31,42,68,0.06)]',
                )}
              >
                <div className={cx('h-24 w-24 shrink-0 rounded-2xl bg-crema/70', !owned && 'opacity-60 saturate-[0.6]')}>
                  <PetArt species={profile.pet.species} stage={stage} accessories={[item.id]} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="font-display text-base font-extrabold leading-tight text-noche">{item.name}</p>
                    {isOn && <span className="chip bg-turquesa text-white">Puesto</span>}
                  </div>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-noche-soft">{item.desc}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {owned ? (
                      <Button
                        size="sm"
                        variant={isOn ? 'secondary' : 'turquesa'}
                        onClick={() => {
                          playSound('pop', soundOn);
                          togglePetAccessory(profile.id, item.id);
                        }}
                      >
                        {isOn ? (
                          <>
                            <Check size={15} /> Quitar
                          </>
                        ) : (
                          <>
                            <Plus size={15} /> Poner
                          </>
                        )}
                      </Button>
                    ) : exclusive ? (
                      <>
                        <span className="chip bg-oro-soft text-oro-dark">
                          <Lock size={12} /> Racha de {item.streakReward} días
                        </span>
                        <Link to="/desafios" className="text-xs font-extrabold text-cochinilla hover:underline">
                          Ver mi racha
                        </Link>
                      </>
                    ) : (
                      <>
                        <IntiAmount amount={item.price} size={16} />
                        <Link to="/tienda" className="text-xs font-extrabold text-cochinilla hover:underline">
                          Conseguir en la tienda
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function getPrice(id: string): number {
  const found = PET_SPECIES.find((p) => p.id === id);
  if (!found) return 0;
  const prices: Record<string, number> = {
    pet_llamita: 0,
    pet_osito: 160,
    pet_zorrito: 180,
    pet_condor: 200,
    pet_delfin: 220,
    pet_puma: 240,
  };
  return prices[found.id] ?? 0;
}
