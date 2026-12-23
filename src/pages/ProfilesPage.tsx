import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CloudOff,
  Download,
  Flame,
  Heart,
  Plus,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import type { AvatarConfig, Profile } from '../types';
import { gradeLabel } from '../courses';
import { profileLevel } from '../core/economy';
import { petStageIndex } from '../core/pets';
import { getPetSpecies } from '../data/catalog';
import { useAppStore } from '../store';
import { playSound } from '../lib/sound';
import { AvatarArt } from '../components/art/AvatarArt';
import { PetArt } from '../components/art/PetArt';
import { Logo } from '../components/Logo';
import { IntiCoin, cx } from '../components/ui';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DEMO_AVATAR: AvatarConfig = {
  skin: 'skin_3',
  hair: 'hair_coletas',
  hairColor: 'hc_negro',
  outfit: 'outfit_andino',
  accessory: 'acc_chullo',
  background: 'bg_sierra',
};

function ProfileCard({ profile, isActive }: { profile: Profile; isActive: boolean }) {
  const navigate = useNavigate();
  const selectProfile = useAppStore((s) => s.selectProfile);
  const soundOn = useAppStore((s) => s.soundOn);
  const level = profileLevel(profile.xp);
  const species = getPetSpecies(profile.pet.species);
  const stage = petStageIndex(profile.pet.xp);

  const enter = () => {
    playSound('click', soundOn);
    selectProfile(profile.id);
    navigate('/aprender');
  };

  return (
    <button
      type="button"
      onClick={enter}
      className="card group relative w-full overflow-hidden p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_0_rgba(31,42,68,0.08)] active:translate-y-0 active:shadow-[0_4px_0_rgba(31,42,68,0.08)]"
      aria-label={`Entrar al perfil de ${profile.name}`}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-oro-soft opacity-80 transition-transform group-hover:scale-110" />
      {isActive && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-turquesa-soft px-2.5 py-1 text-[11px] font-extrabold text-turquesa-dark">
          Último perfil
        </span>
      )}

      <div className="relative flex items-center gap-4">
        <div className="h-[92px] w-[92px] shrink-0 overflow-hidden rounded-[26px] border-[3px] border-white shadow-[0_4px_0_rgba(31,42,68,0.12)]">
          <AvatarArt avatar={profile.avatar} className="h-full w-full" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-2xl font-extrabold leading-tight text-noche">{profile.name}</p>
          <p className="mt-0.5 text-sm font-extrabold text-noche-soft">{gradeLabel(profile.grade)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="chip bg-turquesa-soft text-turquesa-dark">Nivel {level}</span>
            <span className="chip bg-oro-soft text-oro-dark">
              <Sparkles size={13} /> {profile.xp} XP
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1 truncate text-xs font-bold text-noche-soft">
            <span aria-hidden="true">{species.id === 'pet_llamita' ? '🦙' : '🐾'}</span>
            {species.name} · {species.stages[stage]}
          </p>
        </div>
      </div>

      <div className="relative mt-4 flex items-center gap-2">
        <span className="chip bg-cochinilla-soft text-cochinilla-dark">
          <Flame size={14} /> {profile.streak.current} día{profile.streak.current === 1 ? '' : 's'}
        </span>
        <span className="chip bg-oro-soft text-oro-dark">
          <IntiCoin size={15} /> {profile.intis}
        </span>
        <span className="chip bg-turquesa-soft text-turquesa-dark">
          <BookOpen size={13} /> {profile.stats.lessonsCompleted} lecc.
        </span>
      </div>

      <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-crema px-4 py-2.5 transition-colors group-hover:bg-cochinilla-soft">
        <span className="font-display text-base font-extrabold text-noche">Seguir aprendiendo</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cochinilla text-white shadow-[0_2px_0_#9B2C3A] transition-transform group-hover:translate-x-0.5">
          <ArrowRight size={18} strokeWidth={2.8} />
        </span>
      </div>
    </button>
  );
}

export function ProfilesPage() {
  const profiles = useAppStore((s) => s.profiles);
  const activeProfileId = useAppStore((s) => s.activeProfileId);
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as InstallPromptEvent);
    };
    const onInstalled = () => setInstallEvent(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === 'accepted') setInstallEvent(null);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="chakana-band" />
      {/* Decoración de fondo */}
      <div className="pointer-events-none absolute -left-24 top-28 h-72 w-72 rounded-full bg-oro-soft/70 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-64 h-80 w-80 rounded-full bg-turquesa-soft/80 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-t-[100%] bg-cochinilla-soft/50" aria-hidden="true" />

      <header className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <Logo size={46} />
        <div className="flex items-center gap-2">
          {installEvent && (
            <button
              type="button"
              onClick={() => void handleInstall()}
              className="inline-flex items-center gap-2 rounded-full border-2 border-noche/10 bg-white px-4 py-2 text-sm font-extrabold text-noche shadow-[0_3px_0_rgba(31,42,68,0.1)] transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Download size={17} /> Instalar app
            </button>
          )}
          <Link
            to="/adultos"
            className="inline-flex items-center gap-2 rounded-full border-2 border-noche/10 bg-white px-4 py-2 text-sm font-extrabold text-noche shadow-[0_3px_0_rgba(31,42,68,0.1)] transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <ShieldCheck size={17} className="text-turquesa-dark" /> Panel de adultos
          </Link>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
          <div>
            <span className="chip bg-oro-soft text-oro-dark">
              <span aria-hidden="true">🇵🇪</span> Hecho en el Perú · 1.° a 5.° de primaria
            </span>
            <h1 className="mt-4 text-balance font-display text-[40px] font-extrabold leading-[1.02] text-noche sm:text-5xl lg:text-[58px]">
              Aprender es una <span className="relative inline-block text-cochinilla">gran aventura<svg className="absolute -bottom-2 left-0 h-3 w-full text-oro" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9 Q50 2 100 7 T197 5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg></span>.
            </h1>
            <p className="mt-5 max-w-xl text-[17px] font-semibold leading-relaxed text-noche-soft sm:text-lg">
              Sumaq acompaña a niñas y niños peruanos con lecciones cortas y divertidas de Matemática, Comunicación,
              Inglés, Ciencia y Tecnología e Historia del Perú. Sin anuncios, sin compras con dinero y con una llamita
              que crece contigo.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip gap-1.5 border-2 border-selva/20 bg-white text-selva-dark">
                <WifiOff size={15} /> Funciona sin internet
              </span>
              <span className="chip gap-1.5 border-2 border-cochinilla/15 bg-white text-cochinilla-dark">
                <Heart size={15} /> Sin anuncios ni enlaces externos
              </span>
              <span className="chip gap-1.5 border-2 border-turquesa/20 bg-white text-turquesa-dark">
                <BookOpen size={15} /> Alineado al CNEB
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[400px]">
            <div className="card relative overflow-hidden p-5">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-cochinilla via-oro to-turquesa" />
              <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-2">
                <div className="animate-float">
                  <AvatarArt avatar={DEMO_AVATAR} className="h-auto w-full drop-shadow-[0_10px_10px_rgba(31,42,68,0.12)]" label="Avatar de ejemplo de Sumaq" />
                </div>
                <div className="pb-2">
                  <PetArt species="pet_llamita" stage={1} accessories={['pacc_bufanda']} className="h-auto w-full animate-float-slow" label="Llamita, la mascota de Sumaq" />
                </div>
              </div>
              <div className="mt-2 flex items-start gap-3 rounded-2xl bg-crema p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-turquesa text-white">
                  <Sparkles size={20} />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold leading-tight text-noche">¡Hola! Soy tu Llamita.</p>
                  <p className="mt-0.5 text-sm font-bold leading-snug text-noche-soft">
                    Gana XP, Intis y estrellas mientras aprendes. ¡Yo evoluciono contigo!
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -left-3 -top-3 hidden rotate-[-8deg] rounded-2xl border-2 border-noche/10 bg-white px-3 py-1.5 text-sm font-extrabold text-noche shadow-[0_4px_0_rgba(31,42,68,0.1)] sm:block">
              🔥 ¡Mantén tu racha!
            </div>
            <div className="absolute -bottom-3 -right-2 hidden rotate-[5deg] rounded-2xl border-2 border-noche/10 bg-oro px-3 py-1.5 text-sm font-extrabold text-noche shadow-[0_4px_0_#B4770C] sm:block">
              🏆 5 cursos, 75 lecciones
            </div>
          </div>
        </section>

        {/* Perfiles */}
        <section aria-labelledby="profiles-title" className="mt-6 lg:mt-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Perfiles</p>
              <h2 id="profiles-title" className="mt-0.5 text-3xl text-noche sm:text-4xl">
                {profiles.length ? '¿Quién va a aprender hoy?' : 'Crea tu primer perfil'}
              </h2>
            </div>
            {profiles.length > 0 && (
              <span className="text-sm font-extrabold text-noche-soft">
                {profiles.length} {profiles.length === 1 ? 'explorador' : 'exploradores'} en este dispositivo
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((p) => (
              <ProfileCard key={p.id} profile={p} isActive={p.id === activeProfileId} />
            ))}
            <Link
              to="/crear"
              className={cx(
                'group flex min-h-[230px] flex-col items-center justify-center gap-2.5 rounded-[28px] border-[3px] border-dashed border-cochinilla/30 bg-white/60 p-6 text-center transition-all hover:-translate-y-1 hover:border-cochinilla hover:bg-white active:translate-y-0',
                profiles.length === 0 && 'sm:col-span-2 lg:col-span-1',
              )}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cochinilla-soft text-cochinilla shadow-[0_4px_0_rgba(200,62,77,0.18)] transition-transform group-hover:scale-110 group-hover:rotate-6">
                <Plus size={32} strokeWidth={3} />
              </span>
              <span className="font-display text-2xl font-extrabold text-noche">Nuevo perfil</span>
              <span className="max-w-[210px] text-sm font-bold leading-snug text-noche-soft">
                Elige tu grado, crea tu avatar y empieza tu aventura.
              </span>
            </Link>
          </div>
        </section>

        <footer className="mt-12 flex flex-col items-center gap-2 text-center text-sm font-bold text-noche-soft">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-turquesa-dark" /> Tus datos se guardan solo en este dispositivo
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CloudOff size={15} className="text-turquesa-dark" /> No necesitas cuenta ni conexión
            </span>
          </div>
          <p className="text-xs">
            Sumaq · Prototipo educativo alineado al Currículo Nacional (CNEB) · Hecho con cariño en el Perú
          </p>
        </footer>
      </main>
    </div>
  );
}
