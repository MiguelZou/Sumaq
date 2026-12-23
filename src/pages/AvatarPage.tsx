import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Dices, ShoppingBag, Sparkles } from 'lucide-react';
import type { AvatarConfig } from '../types';
import {
  HAIR_COLORS,
  SKIN_TONES,
  getItemsByCategory,
  isOwned,
} from '../data/catalog';
import { profileLevel } from '../core/economy';
import { gradeLabel } from '../courses';
import { useActiveProfile } from '../hooks';
import { useAppStore } from '../store';
import { playSound } from '../lib/sound';
import { AvatarEditor } from '../components/AvatarEditor';
import { AvatarArt } from '../components/art/AvatarArt';
import { Button, cx } from '../components/ui';

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function AvatarPage() {
  const profile = useActiveProfile();
  const updateAvatar = useAppStore((s) => s.updateAvatar);
  const soundOn = useAppStore((s) => s.soundOn);

  if (!profile) return null;

  const patchAvatar = (patch: Partial<AvatarConfig>) => {
    updateAvatar(profile.id, patch);
    playSound('click', soundOn);
  };

  const randomize = () => {
    const hairs = getItemsByCategory('hair').filter((i) => isOwned(profile, i.id));
    const outfits = getItemsByCategory('outfit').filter((i) => isOwned(profile, i.id));
    const backgrounds = getItemsByCategory('background').filter((i) => isOwned(profile, i.id));
    const accessories = getItemsByCategory('accessory').filter((i) => isOwned(profile, i.id));
    const accessory = Math.random() < 0.25 || accessories.length === 0 ? null : pick(accessories).id;
    updateAvatar(profile.id, {
      skin: pick(SKIN_TONES).id,
      hairColor: pick(HAIR_COLORS).id,
      hair: pick(hairs).id,
      outfit: pick(outfits).id,
      background: pick(backgrounds).id,
      accessory,
    });
    playSound('pop', soundOn);
  };

  return (
    <div className="space-y-5">
      <Link
        to="/aprender"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-extrabold text-noche-soft transition-colors hover:bg-noche/5 hover:text-noche"
      >
        <ArrowLeft size={18} /> Volver a aprender
      </Link>

      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cochinilla">Tu look</p>
        <h1 className="mt-0.5 text-3xl leading-tight text-noche sm:text-4xl">Personaliza tu avatar</h1>
        <p className="mt-1 text-[15px] font-semibold text-noche-soft">
          Cambia tu peinado, ropa, accesorio y fondo cuando quieras. Los artículos con candado se consiguen en la
          Tienda o con la racha.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[300px_1fr] lg:items-start">
        {/* Vista previa */}
        <aside className="card p-4 sm:p-5 lg:sticky lg:top-20">
          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-[30px] border-[3px] border-crema-dark shadow-inner">
            <AvatarArt avatar={profile.avatar} className="h-auto w-full" label={`Avatar de ${profile.name}`} />
          </div>
          <div className="mt-3 text-center">
            <p className="font-display text-2xl font-extrabold leading-tight text-noche">{profile.name}</p>
            <p className="text-sm font-extrabold text-noche-soft">{gradeLabel(profile.grade)}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              <span className="chip bg-turquesa-soft text-turquesa-dark">
                <Sparkles size={13} /> Nivel {profileLevel(profile.xp)}
              </span>
              <span className="chip bg-oro-soft text-oro-dark">
                {profile.stats.lessonsCompleted} {profile.stats.lessonsCompleted === 1 ? 'lección' : 'lecciones'}
              </span>
            </div>
          </div>
          <Button variant="gold" fullWidth className="mt-4" onClick={randomize}>
            <Dices size={19} /> Sorpréndeme
          </Button>
          <Link
            to="/tienda"
            className="mt-2 flex items-center justify-center gap-2 rounded-2xl border-2 border-noche/10 bg-white px-4 py-2.5 text-sm font-extrabold text-noche shadow-[0_3px_0_rgba(31,42,68,0.1)] transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <ShoppingBag size={17} className="text-oro-dark" /> Conseguir más artículos
          </Link>
          <p className="mt-3 flex items-start gap-1.5 text-xs font-bold leading-snug text-noche-soft">
            <Check size={14} className="mt-0.5 shrink-0 text-selva" />
            Tu avatar se guarda automáticamente en este dispositivo.
          </p>
        </aside>

        {/* Editor */}
        <div className="card p-4 sm:p-5">
          <AvatarEditor
            avatar={profile.avatar}
            inventory={profile.inventory}
            onChange={patchAvatar}
            showLocked
          />
        </div>
      </div>

      <div className={cx('rounded-2xl border-2 border-dashed border-oro/40 bg-oro-soft/50 px-4 py-3 text-center text-sm font-bold text-noche sm:text-left')}>
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="font-extrabold text-oro-dark">💡 Dato:</span>
          Los artículos exclusivos como el Traje del Sol, el Aura de guardiana y el Amanecer andino solo se ganan con
          una racha de 7, 14 y 30 días.
        </span>
      </div>
    </div>
  );
}
