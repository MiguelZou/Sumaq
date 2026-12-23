import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock,
  Download,
  Eye,
  EyeOff,
  Flame,
  Info,
  Lock,
  LockKeyhole,
  Plus,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Trash2,
  Upload,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Profile } from '../types';
import { COURSES, COURSE_ORDER, gradeLabel } from '../courses';
import { CURRICULUM, getLevelStats } from '../content';
import { profileLevel } from '../core/economy';
import { toDateKey } from '../core/date';
import { useAppStore, exportState, PIN_FALLBACK_SALT } from '../store';
import { hashPin } from '../lib/pin';
import { formatTime, formatMinutesShort, limitSecondsToday, secondsUsedToday } from '../lib/time';
import { playSound } from '../lib/sound';
import { AvatarArt } from '../components/art/AvatarArt';
import { Logo } from '../components/Logo';
import { Button, IntiCoin, Modal, ProgressBar, cx, useToast } from '../components/ui';

/* ───────────────────────── Piezas comunes ───────────────────────── */

function PinInput({
  id,
  value,
  onChange,
  onEnter,
  error,
  label,
  autoFocus,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
  error?: boolean;
  label: string;
  autoFocus?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-extrabold text-noche">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          maxLength={4}
          value={value}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 4))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onEnter?.();
          }}
          placeholder="••••"
          className={cx(
            'w-full rounded-2xl border-[3px] bg-white px-4 py-3 pr-12 text-center font-display text-3xl font-extrabold tracking-[0.45em] text-noche outline-none transition-colors placeholder:text-noche/20',
            error ? 'border-cochinilla animate-shake' : 'border-noche/10 focus:border-turquesa',
          )}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
          aria-label={visible ? 'Ocultar PIN' : 'Mostrar PIN'}
          title={visible ? 'Ocultar PIN' : 'Mostrar PIN'}
        >
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  );
}

function BackToApp() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm font-extrabold text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
    >
      <ArrowLeft size={17} /> Volver a la app
    </Link>
  );
}

/* ───────────────────────── Crear PIN (primer ingreso) ───────────────────────── */

function SetupPin({ onDone }: { onDone: () => void }) {
  const setParentPin = useAppStore((s) => s.setParentPin);
  const { toast } = useToast();
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (busy) return;
    if (!/^\d{4}$/.test(pin)) {
      setError('El PIN debe tener exactamente 4 dígitos.');
      return;
    }
    if (pin !== confirm) {
      setError('Los dos PIN no coinciden. Escríbelos otra vez.');
      setConfirm('');
      return;
    }
    setBusy(true);
    try {
      await setParentPin(pin);
      toast('PIN de adulto creado. ¡Ya puedes cuidar el tiempo de pantalla!', 'success');
      onDone();
    } catch {
      setError('No pudimos guardar el PIN. Inténtalo otra vez.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="chakana-band" />
      <div className="pointer-events-none absolute -left-20 top-40 h-72 w-72 rounded-full bg-turquesa-soft/70 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-oro-soft/80 blur-2xl" aria-hidden="true" />
      <header className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <BackToApp />
        <Logo size={38} />
        <span className="w-24" aria-hidden="true" />
      </header>
      <main className="relative mx-auto max-w-lg px-4 pb-16 pt-4 sm:px-6">
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-turquesa via-cielo to-uva" aria-hidden="true" />
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-turquesa-soft text-turquesa-dark">
            <LockKeyhole size={32} />
          </div>
          <p className="mt-4 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Panel de adultos</p>
          <h1 className="mt-1 text-center text-3xl leading-tight text-noche sm:text-4xl">Crea tu PIN de adulto</h1>
          <p className="mx-auto mt-2 max-w-sm text-center text-[15px] font-semibold leading-relaxed text-noche-soft">
            Con este PIN de 4 dígitos podrás entrar al panel, ampliar el tiempo de juego y revisar el progreso de cada
            niño o niña.
          </p>

          <div className="mt-6 space-y-4">
            <PinInput
              id="setup-pin"
              label="Nuevo PIN (4 dígitos)"
              value={pin}
              onChange={(v) => {
                setPin(v);
                setError('');
              }}
              error={Boolean(error) && !/^\d{4}$/.test(pin)}
              autoFocus
            />
            <PinInput
              id="setup-pin-confirm"
              label="Repite el PIN"
              value={confirm}
              onChange={(v) => {
                setConfirm(v);
                setError('');
              }}
              onEnter={() => void submit()}
              error={Boolean(error) && /^\d{4}$/.test(pin)}
            />
            <div className="min-h-[24px]" aria-live="polite">
              {error && <p className="rounded-xl bg-cochinilla-soft px-3 py-2 text-sm font-extrabold text-cochinilla-dark">{error}</p>}
            </div>
            <Button size="lg" fullWidth onClick={() => void submit()} disabled={busy || pin.length !== 4 || confirm.length !== 4}>
              <ShieldCheck size={20} /> {busy ? 'Guardando…' : 'Crear PIN y entrar'}
            </Button>
            <p className="flex items-start gap-2 rounded-2xl bg-crema px-3.5 py-3 text-xs font-bold leading-relaxed text-noche-soft">
              <Info size={15} className="mt-0.5 shrink-0 text-turquesa-dark" />
              Este PIN es una barrera local de uso: protege el panel en este dispositivo, pero no es seguridad bancaria.
              No lo compartas con los niños y niñas.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ───────────────────────── Ingreso con PIN ───────────────────────── */

function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const parent = useAppStore((s) => s.parent);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const verify = async () => {
    if (checking || !parent.pinHash) return;
    if (!/^\d{4}$/.test(pin)) {
      setError('Escribe los 4 dígitos de tu PIN.');
      return;
    }
    setChecking(true);
    try {
      const hash = await hashPin(pin, parent.pinSalt ?? PIN_FALLBACK_SALT);
      if (hash === parent.pinHash) {
        setError('');
        onUnlock();
      } else {
        setError('PIN incorrecto. Inténtalo otra vez.');
        setPin('');
      }
    } catch {
      setError('No pudimos verificar el PIN en este dispositivo.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="chakana-band" />
      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-turquesa-soft/70 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-oro-soft/70 blur-2xl" aria-hidden="true" />
      <header className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <BackToApp />
        <Logo size={38} />
        <span className="w-24" aria-hidden="true" />
      </header>
      <main className="relative mx-auto max-w-md px-4 pb-16 pt-6 sm:px-6">
        <div className="card p-6 text-center sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-noche text-white">
            <LockKeyhole size={30} />
          </div>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Zona de adultos</p>
          <h1 className="mt-1 text-3xl leading-tight text-noche">Ingresa tu PIN</h1>
          <p className="mx-auto mt-2 max-w-xs text-[15px] font-semibold text-noche-soft">
            Solo un adulto puede entrar aquí para revisar el progreso y ajustar el tiempo de uso.
          </p>

          <form
            className="mt-6 space-y-3 text-left"
            onSubmit={(e) => {
              e.preventDefault();
              void verify();
            }}
          >
            <PinInput
              id="gate-pin"
              label="PIN de adulto"
              value={pin}
              onChange={(v) => {
                setPin(v);
                setError('');
              }}
              error={Boolean(error)}
              autoFocus
            />
            <div className="min-h-[20px]" aria-live="polite">
              {error && <p className="text-sm font-extrabold text-cochinilla">{error}</p>}
            </div>
            <Button type="submit" size="lg" fullWidth disabled={checking || pin.length !== 4}>
              <ShieldCheck size={20} /> {checking ? 'Verificando…' : 'Entrar al panel'}
            </Button>
          </form>
          <p className="mt-5 text-xs font-bold leading-relaxed text-noche-soft">
            ¿Olvidaste el PIN? Por tu seguridad no se puede recuperar. Si lo necesitas, un adulto responsable puede
            restablecer la aplicación desde la configuración del navegador.
          </p>
        </div>
      </main>
    </div>
  );
}

/* ───────────────────────── Tablero de adultos ───────────────────────── */

const LIMIT_OPTIONS: { value: number; label: string }[] = [
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 45, label: '45 min' },
  { value: 60, label: '60 min' },
  { value: 0, label: 'Sin límite' },
];

function StatCard({ icon, label, value, tone = 'bg-crema text-noche' }: { icon: ReactNode; label: string; value: ReactNode; tone?: string }) {
  return (
    <div className="rounded-2xl border-2 border-noche/5 bg-white p-3">
      <div className="flex items-center gap-2">
        <span className={cx('flex h-8 w-8 shrink-0 items-center justify-center rounded-xl', tone)}>{icon}</span>
        <span className="text-[11px] font-extrabold uppercase tracking-wide text-noche-soft">{label}</span>
      </div>
      <p className="mt-1.5 font-display text-2xl font-extrabold leading-none text-noche">{value}</p>
    </div>
  );
}

type ConfirmAction =
  | { kind: 'reset'; profile: Profile }
  | { kind: 'delete'; profile: Profile }
  | { kind: 'import'; fileName: string; data: unknown; count: number; names: string[] };

function Dashboard({ onLock }: { onLock: () => void }) {
  const profiles = useAppStore((s) => s.profiles);
  const activeProfileId = useAppStore((s) => s.activeProfileId);
  const soundOn = useAppStore((s) => s.soundOn);
  const setSoundOn = useAppStore((s) => s.setSoundOn);
  const setDailyLimit = useAppStore((s) => s.setDailyLimit);
  const grantExtraMinutes = useAppStore((s) => s.grantExtraMinutes);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const deleteProfile = useAppStore((s) => s.deleteProfile);
  const setParentPin = useAppStore((s) => s.setParentPin);
  const importData = useAppStore((s) => s.importData);
  const { toast } = useToast();

  const [selectedId, setSelectedId] = useState<string>(() => {
    const initial = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
    return initial?.id ?? '';
  });
  const [confirm, setConfirm] = useState<ConfirmAction | null>(null);
  const [pinModal, setPinModal] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [newPinConfirm, setNewPinConfirm] = useState('');
  const [pinError, setPinError] = useState('');
  const [pinBusy, setPinBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selected = profiles.find((p) => p.id === selectedId) ?? profiles[0] ?? null;
  const today = toDateKey();

  const closeConfirm = () => setConfirm(null);

  const runConfirm = () => {
    if (!confirm) return;
    if (confirm.kind === 'reset') {
      resetProgress(confirm.profile.id);
      playSound('click', soundOn);
      toast(`El progreso de ${confirm.profile.name} se reinició. Su avatar y su mascota volvieron al inicio.`, 'success');
      setConfirm(null);
      return;
    }
    if (confirm.kind === 'delete') {
      deleteProfile(confirm.profile.id);
      playSound('click', soundOn);
      toast(`El perfil de ${confirm.profile.name} fue eliminado de este dispositivo.`, 'info');
      setConfirm(null);
      return;
    }
    const res = importData(confirm.data);
    if (res.ok) {
      toast('Respaldo restaurado. Los perfiles del archivo ya están en este dispositivo.', 'success');
    } else {
      toast(res.error ?? 'No pudimos importar el archivo.', 'error');
    }
    setConfirm(null);
  };

  const handleExport = () => {
    try {
      const data = exportState();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sumaq-respaldo-${today}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Respaldo descargado. Guárdalo en un lugar seguro.', 'success');
    } catch {
      toast('No pudimos crear el respaldo en este navegador.', 'error');
    }
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 2_000_000) {
      toast('El archivo es demasiado grande para ser un respaldo de Sumaq.', 'error');
      return;
    }
    try {
      const text = await file.text();
      const data: unknown = JSON.parse(text);
      const rec = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>;
      const source = (rec.state && typeof rec.state === 'object' ? rec.state : rec) as Record<string, unknown>;
      const rawProfiles = Array.isArray(source.profiles) ? source.profiles : [];
      const names = rawProfiles
        .map((p) => (p && typeof p === 'object' && typeof (p as { name?: unknown }).name === 'string' ? (p as { name: string }).name : null))
        .filter((n): n is string => n !== null);
      if (rawProfiles.length === 0) {
        toast('Ese archivo no contiene perfiles de Sumaq.', 'error');
        return;
      }
      setConfirm({ kind: 'import', fileName: file.name, data, count: rawProfiles.length, names });
    } catch {
      toast('No pudimos leer el archivo. Asegúrate de que sea un respaldo .json de Sumaq.', 'error');
    }
  };

  const openPinModal = () => {
    setNewPin('');
    setNewPinConfirm('');
    setPinError('');
    setPinModal(true);
  };

  const saveNewPin = async () => {
    if (pinBusy) return;
    if (!/^\d{4}$/.test(newPin)) {
      setPinError('El nuevo PIN debe tener 4 dígitos.');
      return;
    }
    if (newPin !== newPinConfirm) {
      setPinError('Los dos PIN no coinciden.');
      setNewPinConfirm('');
      return;
    }
    setPinBusy(true);
    try {
      await setParentPin(newPin);
      setPinModal(false);
      toast('PIN de adulto actualizado.', 'success');
    } catch {
      setPinError('No pudimos guardar el nuevo PIN.');
    } finally {
      setPinBusy(false);
    }
  };

  const usedSeconds = selected ? secondsUsedToday(selected, today) : 0;
  const limitSeconds = selected ? limitSecondsToday(selected, today) : 0;
  const extraToday = selected ? (selected.extraMinutesByDay[today] ?? 0) : 0;
  const overLimit = limitSeconds > 0 && usedSeconds >= limitSeconds;

  return (
    <div className="relative min-h-screen">
      <div className="chakana-band" />
      <header className="border-b-2 border-noche/5 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
          <BackToApp />
          <div className="ml-auto flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={onLock}>
              <Lock size={16} /> Bloquear panel
            </Button>
            <Logo size={36} compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 pb-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Panel de adultos</p>
            <h1 className="mt-0.5 text-3xl leading-tight text-noche sm:text-4xl">Acompaña su aprendizaje</h1>
            <p className="mt-1 max-w-2xl text-[15px] font-semibold text-noche-soft">
              Revisa el avance de cada niño o niña, ajusta el tiempo de pantalla y guarda una copia de seguridad. Todo
              se guarda solo en este dispositivo.
            </p>
          </div>
        </div>

        {profiles.length === 0 || !selected ? (
          <section className="card p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-crema text-3xl">👧🧒</div>
            <h2 className="mt-3 text-2xl text-noche">Aún no hay perfiles</h2>
            <p className="mx-auto mt-1 max-w-md text-sm font-semibold text-noche-soft">
              Crea el primer perfil desde la pantalla de inicio para empezar a acompañar su aprendizaje.
            </p>
            <Link
              to="/crear"
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-cochinilla px-5 py-2.5 font-display text-[15px] font-extrabold text-white shadow-[0_4px_0_#9B2C3A] transition-all hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-none"
            >
              <Plus size={18} /> Crear perfil
            </Link>
          </section>
        ) : (
          <>
            {/* Selector de perfiles */}
            <section aria-label="Elegir perfil">
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {profiles.map((p) => {
                  const active = p.id === selected.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      aria-pressed={active}
                      className={cx(
                        'flex shrink-0 items-center gap-2.5 rounded-2xl border-2 p-1.5 pr-4 text-left transition-all',
                        active
                          ? 'border-turquesa bg-turquesa-soft/60 shadow-[0_3px_0_rgba(30,167,160,0.25)]'
                          : 'border-noche/10 bg-white shadow-[0_3px_0_rgba(31,42,68,0.06)] hover:border-turquesa/40',
                      )}
                    >
                      <span className="block h-12 w-12 overflow-hidden rounded-xl border-2 border-white bg-crema">
                        <AvatarArt avatar={p.avatar} className="h-full w-full" />
                      </span>
                      <span className="min-w-0">
                        <span className="block max-w-[120px] truncate font-display text-base font-extrabold leading-tight text-noche">
                          {p.name}
                        </span>
                        <span className="block text-[11px] font-extrabold text-noche-soft">{gradeLabel(p.grade)}</span>
                      </span>
                      {p.id === activeProfileId && (
                        <span className="ml-1 h-2 w-2 shrink-0 rounded-full bg-turquesa" title="Perfil activo en la app" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Resumen del perfil */}
            <section className="card relative overflow-hidden p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-oro-soft" aria-hidden="true" />
              <div className="relative flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[26px] border-[3px] border-white shadow-[0_4px_0_rgba(31,42,68,0.1)]">
                    <AvatarArt avatar={selected.avatar} className="h-full w-full" label={`Avatar de ${selected.name}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-oro-dark">{gradeLabel(selected.grade)}</p>
                    <h2 className="truncate text-3xl leading-tight text-noche">{selected.name}</h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="chip bg-turquesa-soft text-turquesa-dark">
                        <Star size={13} fill="#F2B134" stroke="#C98A14" /> Nivel {profileLevel(selected.xp)}
                      </span>
                      <span className="chip bg-oro-soft text-oro-dark">
                        <IntiCoin size={14} /> {selected.intis} Intis
                      </span>
                      <span className="chip bg-cochinilla-soft text-cochinilla-dark">
                        <Flame size={13} /> Racha {selected.streak.current} (mejor {selected.streak.best})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                  <StatCard icon={<Sparkles size={16} />} label="XP total" value={selected.xp} tone="bg-turquesa-soft text-turquesa-dark" />
                  <StatCard icon={<Check size={16} />} label="Lecciones" value={selected.stats.lessonsCompleted} tone="bg-selva-soft text-selva-dark" />
                  <StatCard icon={<Star size={16} />} label="Perfectas" value={selected.stats.perfectLessons} tone="bg-oro-soft text-oro-dark" />
                  <StatCard icon={<Clock size={16} />} label="Tiempo total" value={formatTime(selected.stats.totalTimeSeconds)} tone="bg-crema text-noche" />
                </div>
              </div>
            </section>

            {/* Tiempo de pantalla */}
            <section className="card p-5 sm:p-6" aria-labelledby="time-title">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-turquesa-dark">Tiempo de pantalla</p>
                  <h2 id="time-title" className="mt-0.5 text-2xl text-noche">
                    Límite diario de {selected.name}
                  </h2>
                </div>
                <span
                  className={cx(
                    'chip',
                    overLimit ? 'bg-cochinilla-soft text-cochinilla-dark' : 'bg-selva-soft text-selva-dark',
                  )}
                >
                  <Timer size={14} />
                  {overLimit ? 'Límite alcanzado hoy' : limitSeconds > 0 ? 'Dentro del límite' : 'Sin límite'}
                </span>
              </div>

              <div className="mt-4 rounded-3xl bg-crema/70 p-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <p className="font-display text-2xl font-extrabold leading-none text-noche">
                    {formatMinutesShort(usedSeconds)}{' '}
                    <span className="text-base font-bold text-noche-soft">
                      {limitSeconds > 0 ? `de ${formatMinutesShort(limitSeconds)} hoy` : 'usados hoy'}
                    </span>
                  </p>
                  <p className="text-xs font-extrabold text-noche-soft">
                    {limitSeconds > 0
                      ? `Base ${formatMinutesShort(selected.dailyLimitMin * 60)}${extraToday > 0 ? ` + ${extraToday} min extra` : ''}`
                      : 'La app no bloquea el tiempo cuando está sin límite'}
                  </p>
                </div>
                {limitSeconds > 0 ? (
                  <ProgressBar
                    value={Math.min(1, usedSeconds / limitSeconds)}
                    color={overLimit ? '#C83E4D' : usedSeconds / limitSeconds > 0.8 ? '#F2B134' : '#1EA7A0'}
                    className="mt-3 h-3.5"
                    label="Tiempo usado hoy respecto al límite"
                  />
                ) : (
                  <p className="mt-3 text-sm font-bold text-noche-soft">Tiempo usado hoy: {formatTime(usedSeconds)}.</p>
                )}
                {overLimit && (
                  <p className="mt-2 text-xs font-extrabold text-cochinilla-dark">
                    {selected.name} ya cumplió su tiempo de hoy. Puedes darle minutos extra o esperar hasta mañana.
                  </p>
                )}
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="mb-2 text-sm font-extrabold text-noche">Límite diario</p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Elegir límite diario de minutos">
                    {LIMIT_OPTIONS.map((opt) => {
                      const active = selected.dailyLimitMin === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setDailyLimit(selected.id, opt.value);
                            playSound('click', soundOn);
                            toast(
                              opt.value === 0
                                ? `Sin límite diario para ${selected.name}.`
                                : `Límite diario de ${selected.name}: ${opt.label}.`,
                              'success',
                            );
                          }}
                          className={cx(
                            'rounded-xl border-2 px-3.5 py-2 text-sm font-extrabold transition-all active:translate-y-[2px]',
                            active
                              ? 'border-turquesa bg-turquesa text-white shadow-[0_2px_0_#147D78]'
                              : 'border-noche/10 bg-white text-noche-soft shadow-[0_2px_0_rgba(31,42,68,0.08)] hover:border-turquesa/50 hover:text-noche',
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-col items-stretch gap-2 sm:flex-row lg:flex-col">
                  <Button
                    variant="gold"
                    size="sm"
                    onClick={() => {
                      grantExtraMinutes(selected.id, 10);
                      playSound('pop', soundOn);
                      toast(`Le diste 10 minutos extra a ${selected.name} para hoy.`, 'success');
                    }}
                  >
                    <Plus size={17} /> Dar +10 min hoy
                  </Button>
                  <p className="text-xs font-bold leading-snug text-noche-soft">
                    Los minutos extra solo valen para hoy y se suman al límite.
                  </p>
                </div>
              </div>
            </section>

            {/* Progreso por curso */}
            <section aria-labelledby="courses-progress-title">
              <div className="mb-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Avance curricular</p>
                <h2 id="courses-progress-title" className="mt-0.5 text-2xl text-noche">
                  Cursos de {gradeLabel(selected.grade)}
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {COURSE_ORDER.map((cid) => {
                  const meta = COURSES[cid];
                  const level = CURRICULUM[selected.grade][cid];
                  const stats = getLevelStats(selected, level);
                  return (
                    <article key={cid} className="card-soft p-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-2xl"
                          style={{ backgroundColor: meta.soft }}
                          aria-hidden="true"
                        >
                          {meta.emoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-display text-base font-extrabold leading-tight text-noche">{meta.name}</h3>
                          <p className="truncate text-[11px] font-bold text-noche-soft">
                            {level.unit.icon} {level.unit.title}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2.5">
                        <ProgressBar value={stats.ratio} color={meta.color} className="h-2.5" label={`Progreso de ${meta.name}`} />
                        <span className="shrink-0 text-xs font-extrabold text-noche">
                          {stats.completed}/{stats.total}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[11px] font-extrabold text-noche-soft">
                        <span className="inline-flex items-center gap-1">
                          <Star size={12} fill="#F2B134" stroke="#C98A14" /> {stats.stars}/{stats.maxStars} estrellas
                        </span>
                        <span>{stats.completed === stats.total ? '¡Completado!' : stats.completed > 0 ? 'En curso' : 'Por empezar'}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* Configuración y respaldo */}
        <section className="card p-5 sm:p-6" aria-labelledby="settings-title">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-crema text-noche">
              <Settings size={20} />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-noche-soft">Ajustes del dispositivo</p>
              <h2 id="settings-title" className="text-2xl leading-tight text-noche">
                Seguridad y respaldo
              </h2>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {/* PIN y sonido */}
            <div className="rounded-3xl border-2 border-noche/5 bg-crema/50 p-4">
              <p className="font-display text-lg font-extrabold text-noche">Acceso de adultos</p>
              <p className="mt-0.5 text-sm font-semibold text-noche-soft">
                Cambia tu PIN cuando quieras. Solo tú lo conoces.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="dark" size="sm" onClick={openPinModal}>
                  <LockKeyhole size={16} /> Cambiar PIN
                </Button>
                <Button variant="secondary" size="sm" onClick={onLock}>
                  <Lock size={16} /> Bloquear panel
                </Button>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white px-3.5 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-turquesa-soft text-turquesa-dark">
                    {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-noche">Sonidos de la app</p>
                    <p className="text-xs font-bold text-noche-soft">{soundOn ? 'Activados' : 'Silenciados'}</p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={soundOn}
                  aria-label="Activar o silenciar sonidos"
                  onClick={() => {
                    const next = !soundOn;
                    setSoundOn(next);
                    if (next) playSound('correct', true);
                  }}
                  className={cx(
                    'relative h-8 w-14 shrink-0 rounded-full border-2 transition-colors',
                    soundOn ? 'border-turquesa bg-turquesa' : 'border-noche/15 bg-noche/10',
                  )}
                >
                  <span
                    className={cx(
                      'absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all',
                      soundOn ? 'left-[26px]' : 'left-0.5',
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Respaldo */}
            <div className="rounded-3xl border-2 border-noche/5 bg-crema/50 p-4">
              <p className="font-display text-lg font-extrabold text-noche">Copia de seguridad</p>
              <p className="mt-0.5 text-sm font-semibold text-noche-soft">
                Descarga un archivo con todos los perfiles y progresos, o restaura uno guardado antes.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="turquesa" size="sm" onClick={handleExport}>
                  <Download size={16} /> Exportar respaldo
                </Button>
                <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                  <Upload size={16} /> Importar respaldo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => void handleFile(e)}
                  aria-label="Elegir archivo de respaldo"
                />
              </div>
              <p className="mt-3 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-bold leading-relaxed text-noche-soft">
                Importar un respaldo reemplaza los perfiles actuales por los del archivo. Te pediremos confirmación
                antes de hacerlo.
              </p>
            </div>
          </div>

          {selected && (
            <div className="mt-4 rounded-3xl border-2 border-cochinilla/20 bg-cochinilla-soft/40 p-4">
              <p className="font-display text-lg font-extrabold text-noche">Zona de cuidado</p>
              <p className="mt-0.5 text-sm font-semibold text-noche-soft">
                Estas acciones afectan al perfil de <span className="font-extrabold text-noche">{selected.name}</span> y
                no se pueden deshacer.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="danger" size="sm" onClick={() => setConfirm({ kind: 'reset', profile: selected })}>
                  <RotateCcw size={16} /> Reiniciar progreso
                </Button>
                <Button variant="danger" size="sm" onClick={() => setConfirm({ kind: 'delete', profile: selected })}>
                  <Trash2 size={16} /> Eliminar perfil
                </Button>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border-2 border-dashed border-turquesa/30 bg-turquesa-soft/40 px-4 py-3 text-xs font-bold leading-relaxed text-noche">
            <Info size={16} className="mt-0.5 shrink-0 text-turquesa-dark" />
            <span>
              <span className="font-extrabold">Sobre la privacidad:</span> Sumaq no tiene servidores, cuentas ni anuncios.
              Los perfiles, el PIN y el progreso viven solo en este navegador. El PIN es una barrera local para ordenar
              el uso, no una protección criptográfica fuerte. Si borras los datos del navegador, se perderá todo: exporta
              un respaldo de vez en cuando.
            </span>
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 text-xs font-bold text-noche-soft">
          <Users size={15} />
          {profiles.length} {profiles.length === 1 ? 'perfil' : 'perfiles'} en este dispositivo
          <span aria-hidden="true">·</span>
          <ShieldCheck size={15} className="text-turquesa-dark" /> Datos 100 % locales
        </div>
      </main>

      {/* Modal: cambiar PIN */}
      <Modal
        open={pinModal}
        onClose={() => setPinModal(false)}
        title="Cambiar PIN de adulto"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPinModal(false)}>
              Cancelar
            </Button>
            <Button variant="turquesa" onClick={() => void saveNewPin()} disabled={pinBusy || newPin.length !== 4 || newPinConfirm.length !== 4}>
              <Check size={17} /> {pinBusy ? 'Guardando…' : 'Guardar PIN'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-sm font-semibold text-noche-soft">Elige un PIN nuevo de 4 dígitos que puedas recordar.</p>
          <PinInput
            id="new-pin"
            label="Nuevo PIN"
            value={newPin}
            onChange={(v) => {
              setNewPin(v);
              setPinError('');
            }}
            error={Boolean(pinError)}
            autoFocus
          />
          <PinInput
            id="new-pin-confirm"
            label="Repite el nuevo PIN"
            value={newPinConfirm}
            onChange={(v) => {
              setNewPinConfirm(v);
              setPinError('');
            }}
            onEnter={() => void saveNewPin()}
            error={Boolean(pinError)}
          />
          {pinError && <p className="rounded-xl bg-cochinilla-soft px-3 py-2 text-sm font-extrabold text-cochinilla-dark">{pinError}</p>}
        </div>
      </Modal>

      {/* Modal: confirmaciones */}
      <Modal
        open={confirm !== null}
        onClose={closeConfirm}
        title={
          confirm?.kind === 'reset'
            ? '¿Reiniciar el progreso?'
            : confirm?.kind === 'delete'
              ? '¿Eliminar este perfil?'
              : '¿Restaurar este respaldo?'
        }
        footer={
          <>
            <Button variant="secondary" onClick={closeConfirm}>
              Cancelar
            </Button>
            <Button variant={confirm?.kind === 'import' ? 'turquesa' : 'danger'} onClick={runConfirm}>
              {confirm?.kind === 'reset' ? (
                <>
                  <RotateCcw size={17} /> Sí, reiniciar
                </>
              ) : confirm?.kind === 'delete' ? (
                <>
                  <Trash2 size={17} /> Sí, eliminar
                </>
              ) : (
                <>
                  <Upload size={17} /> Sí, restaurar
                </>
              )}
            </Button>
          </>
        }
      >
        {confirm?.kind === 'reset' && (
          <p className="text-[15px] font-semibold leading-relaxed text-noche-soft">
            <span className="font-extrabold text-noche">{confirm.profile.name}</span> volverá a empezar: se borrarán
            lecciones, XP, Intis, racha, logros, mascota y compras. Su nombre y grado se conservan. Esta acción no se
            puede deshacer.
          </p>
        )}
        {confirm?.kind === 'delete' && (
          <p className="text-[15px] font-semibold leading-relaxed text-noche-soft">
            Se borrará para siempre el perfil de <span className="font-extrabold text-noche">{confirm.profile.name}</span>{' '}
            con todo su avance, su avatar y su mascota. Los demás perfiles no se tocan. Esta acción no se puede deshacer.
          </p>
        )}
        {confirm?.kind === 'import' && (
          <div className="space-y-3 text-[15px] font-semibold leading-relaxed text-noche-soft">
            <p>
              El archivo <span className="font-extrabold text-noche">{confirm.fileName}</span> trae{' '}
              <span className="font-extrabold text-noche">
                {confirm.count} {confirm.count === 1 ? 'perfil' : 'perfiles'}
              </span>
              {confirm.names.length > 0 && <>: {confirm.names.join(', ')}</>}.
            </p>
            <p className="rounded-2xl bg-oro-soft px-3.5 py-3 text-sm font-bold text-noche">
              Al restaurar, los perfiles actuales de este dispositivo se reemplazarán por los del archivo. Esta acción
              no se puede deshacer.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ───────────────────────── Página ───────────────────────── */

export function AdultPage() {
  const pinHash = useAppStore((s) => s.parent.pinHash);
  const [unlocked, setUnlocked] = useState(false);

  if (!pinHash) {
    return <SetupPin onDone={() => setUnlocked(true)} />;
  }
  if (!unlocked) {
    return <PinGate onUnlock={() => setUnlocked(true)} />;
  }
  return <Dashboard onLock={() => setUnlocked(false)} />;
}
