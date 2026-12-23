import { useEffect, useState, type ComponentType } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Flame,
  House,
  PawPrint,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trophy,
  UserRound,
  Users,
  Volume2,
  VolumeX,
  type LucideProps,
} from 'lucide-react';
import { useActiveProfile } from '../hooks';
import { useAppStore } from '../store';
import { profileLevel } from '../core/economy';
import { getPetSpecies } from '../data/catalog';
import { hashPin } from '../lib/pin';
import { formatMinutesShort, isLimitReached, limitSecondsToday, secondsUsedToday } from '../lib/time';
import { petStageIndex } from '../core/pets';
import { AvatarArt } from './art/AvatarArt';
import { PetArt } from './art/PetArt';
import { LogoMark } from './Logo';
import { Button, IntiCoin, cx, useToast } from './ui';

/* ───────────────────────── Barra superior ───────────────────────── */

function TopBar() {
  const profile = useActiveProfile();
  const soundOn = useAppStore((s) => s.soundOn);
  const setSoundOn = useAppStore((s) => s.setSoundOn);
  if (!profile) return null;
  const level = profileLevel(profile.xp);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-noche/5 bg-crema/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-1.5 px-3 py-2.5 sm:gap-2 sm:px-6">
        <Link to="/aprender" className="flex shrink-0 items-center gap-2" aria-label="Ir al inicio de Sumaq">
          <LogoMark size={38} />
          <span className="hidden font-display text-2xl font-extrabold tracking-tight text-noche md:inline">Sumaq</span>
        </Link>

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
          <span
            className="chip gap-1 bg-cochinilla-soft text-cochinilla-dark"
            title={`Racha de ${profile.streak.current} día${profile.streak.current === 1 ? '' : 's'}`}
          >
            <Flame size={16} className="text-cochinilla" fill="#F2B134" strokeWidth={2.2} />
            {profile.streak.current}
          </span>
          <span className="chip gap-1 bg-oro-soft text-oro-dark" title="Tus Intis">
            <IntiCoin size={17} />
            {profile.intis}
          </span>
          <span className="chip hidden gap-1 bg-turquesa-soft text-turquesa-dark sm:inline-flex" title={`Nivel ${level}`}>
            <Star size={15} fill="#F2B134" stroke="#C98A14" strokeWidth={2.2} />
            Nv {level}
          </span>

          <button
            type="button"
            onClick={() => setSoundOn(!soundOn)}
            className="hidden h-9 w-9 items-center justify-center rounded-full text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche sm:inline-flex"
            aria-label={soundOn ? 'Silenciar sonidos' : 'Activar sonidos'}
            title={soundOn ? 'Silenciar sonidos' : 'Activar sonidos'}
          >
            {soundOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>

          <Link
            to="/"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
            aria-label="Cambiar de perfil"
            title="Cambiar de perfil"
          >
            <Users size={19} />
          </Link>

          <Link
            to="/avatar"
            className="ml-0.5 block h-10 w-10 overflow-hidden rounded-2xl border-2 border-white shadow-[0_2px_0_rgba(31,42,68,0.15)] transition-transform hover:scale-105"
            aria-label="Editar mi avatar"
            title="Mi avatar"
          >
            <AvatarArt avatar={profile.avatar} className="h-full w-full" />
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ───────────────────────── Navegación inferior ───────────────────────── */

const NAV_ITEMS: { to: string; label: string; icon: ComponentType<LucideProps>; match: string[] }[] = [
  { to: '/aprender', label: 'Aprender', icon: House, match: ['/aprender', '/curso'] },
  { to: '/tienda', label: 'Tienda', icon: ShoppingBag, match: ['/tienda'] },
  { to: '/mascota', label: 'Mascota', icon: PawPrint, match: ['/mascota'] },
  { to: '/desafios', label: 'Desafíos', icon: Trophy, match: ['/desafios'] },
  { to: '/avatar', label: 'Avatar', icon: UserRound, match: ['/avatar'] },
];

function BottomNav() {
  const location = useLocation();
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-noche/5 bg-white/95 shadow-[0_-8px_28px_rgba(31,42,68,0.08)] backdrop-blur-md"
      aria-label="Navegación principal"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-5 px-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5">
        {NAV_ITEMS.map((item) => {
          const active = item.match.some((m) => location.pathname === m || location.pathname.startsWith(`${m}/`));
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cx(
                'flex flex-col items-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] font-extrabold transition-colors sm:text-xs',
                active ? 'text-cochinilla' : 'text-noche-soft hover:text-noche',
              )}
              aria-current={active ? 'page' : undefined}
            >
              <span className={cx('flex h-9 w-14 items-center justify-center rounded-2xl transition-all', active && 'bg-cochinilla-soft')}>
                <Icon size={22} strokeWidth={active ? 2.6 : 2.2} />
              </span>
              {item.label}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

/* ───────────────────────── Límite de tiempo ───────────────────────── */

function TimeLimitOverlay({ profileId }: { profileId: string }) {
  const profile = useActiveProfile();
  const parent = useAppStore((s) => s.parent);
  const grantExtraMinutes = useAppStore((s) => s.grantExtraMinutes);
  const selectProfile = useAppStore((s) => s.selectProfile);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPin, setShowPin] = useState(false);
  const [needPin, setNeedPin] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  if (!profile) return null;
  const used = secondsUsedToday(profile);
  const limit = limitSecondsToday(profile);
  const species = getPetSpecies(profile.pet.species);
  const stage = petStageIndex(profile.pet.xp);

  const closePin = () => {
    setShowPin(false);
    setPin('');
    setError('');
  };

  const handleAdult = () => {
    setError('');
    if (!parent.pinHash) {
      setNeedPin(true);
      return;
    }
    setNeedPin(false);
    setShowPin((v) => !v);
    setPin('');
  };

  const confirmPin = async () => {
    if (!parent.pinHash || checking) return;
    if (!/^\d{4}$/.test(pin)) {
      setError('Escribe los 4 dígitos del PIN.');
      return;
    }
    setChecking(true);
    try {
      const hash = await hashPin(pin, parent.pinSalt ?? 'sumaq-local');
      if (hash === parent.pinHash) {
        grantExtraMinutes(profileId, 10);
        closePin();
        toast('Un adulto te dio 10 minutos más. ¡A seguir aprendiendo!', 'success');
      } else {
        setError('PIN incorrecto. Inténtalo otra vez.');
        setPin('');
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-crema px-4 py-8 animate-fade-in" role="dialog" aria-modal="true" aria-label="Tiempo de descanso">
      <div className="card relative w-full max-w-md p-6 text-center sm:p-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 rounded-t-[26px] bg-gradient-to-r from-cochinilla via-oro to-turquesa" />
        <div className="relative mx-auto mb-2 w-48">
          <PetArt species={profile.pet.species} stage={stage} accessories={profile.pet.equipped} className="h-48 w-full" />
          <span className="absolute right-2 top-2 animate-float font-display text-2xl font-extrabold text-turquesa-dark">z</span>
          <span className="absolute right-8 top-0 animate-float font-display text-xl font-extrabold text-turquesa" style={{ animationDelay: '0.7s' }}>
            z
          </span>
          <span className="absolute right-12 -top-2 animate-float font-display text-base font-extrabold text-turquesa/80" style={{ animationDelay: '1.2s' }}>
            z
          </span>
        </div>
        <p className="mb-1 text-xs font-extrabold uppercase tracking-widest text-turquesa-dark">Tiempo cumplido</p>
        <h2 className="text-balance text-3xl text-noche">¡Hora de descansar!</h2>
        <p className="mx-auto mt-2 max-w-sm text-balance text-[15px] leading-relaxed text-noche-soft">
          Hoy usaste {formatMinutesShort(used)} de {formatMinutesShort(limit)}. {species.name} tiene sueño y quiere que
          juegues un rato sin pantallas. ¡Mañana te esperamos!
        </p>

        {needPin && (
          <div className="mt-4 rounded-2xl border-2 border-oro/50 bg-oro-soft p-4 text-left text-sm font-bold leading-relaxed text-noche">
            Aún no hay un PIN de adulto configurado. Pide a tu adulto que entre al Panel de adultos para crear su PIN o
            para darte más tiempo.
            <div className="mt-3 flex flex-col gap-2">
              <Button variant="gold" size="sm" fullWidth onClick={() => navigate('/adultos')}>
                <ShieldCheck size={17} /> Ir al panel de adultos
              </Button>
              <Button variant="ghost" size="sm" fullWidth onClick={() => setNeedPin(false)}>
                Volver
              </Button>
            </div>
          </div>
        )}

        {showPin && (
          <div className="mt-4 rounded-2xl border-2 border-turquesa/30 bg-turquesa-soft/70 p-4 text-left animate-pop">
            <label htmlFor="limit-pin" className="mb-1.5 block text-sm font-extrabold text-noche">
              PIN de adulto
            </label>
            <input
              id="limit-pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                setError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void confirmPin();
              }}
              placeholder="••••"
              className={cx(
                'w-full rounded-xl border-2 bg-white px-4 py-2.5 text-center font-display text-2xl font-extrabold tracking-[0.5em] text-noche outline-none',
                error ? 'border-cochinilla animate-shake' : 'border-noche/10 focus:border-turquesa',
              )}
              autoFocus
            />
            {error && <p className="mt-2 text-sm font-bold text-cochinilla">{error}</p>}
            <div className="mt-3 flex gap-2">
              <Button variant="turquesa" size="sm" className="flex-1" onClick={() => void confirmPin()} disabled={checking}>
                Dar +10 min
              </Button>
              <Button variant="ghost" size="sm" onClick={closePin}>
                Cancelar
              </Button>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2">
          <Button variant="primary" size="md" fullWidth onClick={handleAdult}>
            <ShieldCheck size={18} /> Soy adulto
          </Button>
          <Button
            variant="secondary"
            size="md"
            fullWidth
            onClick={() => {
              selectProfile(null);
            }}
          >
            <Users size={18} /> Cambiar de perfil
          </Button>
        </div>
        <p className="mt-4 text-xs font-bold text-noche-soft">
          Tiempo de hoy: {formatMinutesShort(used)} / {formatMinutesShort(limit)}
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── Guardián de rutas infantiles ───────────────────────── */

const TICK_SECONDS = 10;

export function ChildGuard() {
  const profile = useActiveProfile();
  const profileId = profile?.id ?? null;
  const addTime = useAppStore((s) => s.addTime);
  const limitReached = profile ? isLimitReached(profile) : false;

  useEffect(() => {
    if (!profileId) return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const state = useAppStore.getState();
      const current = state.profiles.find((p) => p.id === profileId);
      if (!current) return;
      if (isLimitReached(current)) return;
      state.addTime(profileId, TICK_SECONDS);
    }, TICK_SECONDS * 1000);
    return () => window.clearInterval(id);
  }, [profileId]);

  if (!profile) return <Navigate to="/" replace />;

  return (
    <>
      <Outlet />
      {limitReached && <TimeLimitOverlay profileId={profile.id} />}
    </>
  );
}

/* ───────────────────────── Estructura de la app infantil ───────────────────────── */

export function AppShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-32 pt-4 sm:px-6 sm:pt-6">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
