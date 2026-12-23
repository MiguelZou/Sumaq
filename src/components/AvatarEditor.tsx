import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Lock, ShoppingBag } from 'lucide-react';
import type { AvatarConfig, CatalogItem } from '../types';
import {
  CATEGORY_LABELS,
  HAIR_COLORS,
  SKIN_TONES,
  getHairColor,
  getItemsByCategory,
  getSkinTone,
  isOwned,
} from '../data/catalog';
import { AvatarArt } from './art/AvatarArt';
import { IntiCoin, cx } from './ui';

type TabId = 'skin' | 'hair' | 'outfit' | 'accessory' | 'background';

const TABS: { id: TabId; label: string; emoji: string }[] = [
  { id: 'skin', label: 'Piel', emoji: '🎨' },
  { id: 'hair', label: 'Cabello', emoji: '💇' },
  { id: 'outfit', label: 'Ropa', emoji: '👕' },
  { id: 'accessory', label: 'Accesorio', emoji: '🎀' },
  { id: 'background', label: 'Fondo', emoji: '🏞️' },
];

function OptionCard({
  selected,
  locked,
  name,
  item,
  onSelect,
  children,
}: {
  selected: boolean;
  locked: boolean;
  name: string;
  item?: CatalogItem;
  onSelect: () => void;
  children: ReactNode;
}) {
  const inner = (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-crema/70">
        <div className={cx('aspect-square w-full', locked && 'opacity-55 saturate-[0.6]')}>{children}</div>
        {selected && !locked && (
          <span className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-turquesa text-white shadow-md">
            <Check size={15} strokeWidth={3.2} />
          </span>
        )}
        {locked && (
          <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-noche/80 text-white shadow-md">
            <Lock size={13} strokeWidth={2.8} />
          </span>
        )}
      </div>
      <div className="mt-1.5 px-0.5">
        <p className="truncate text-[13px] font-extrabold leading-tight text-noche">{name}</p>
        {locked && item ? (
          <div className="mt-0.5 flex items-center gap-1 text-[11px] font-extrabold leading-tight text-noche-soft">
            {item.streakReward ? (
              <span className="text-oro-dark">Racha de {item.streakReward} días</span>
            ) : (
              <>
                <IntiCoin size={13} /> {item.price}
              </>
            )}
          </div>
        ) : selected ? (
          <p className="text-[11px] font-extrabold text-turquesa-dark">Puesto</p>
        ) : null}
      </div>
    </>
  );

  if (locked) {
    return (
      <div className="relative rounded-2xl border-2 border-noche/5 bg-white/70 p-1.5" aria-label={`${name} (bloqueado)`}>
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cx(
        'relative rounded-2xl border-2 p-1.5 text-left transition-all active:translate-y-[2px]',
        selected
          ? 'border-turquesa bg-turquesa-soft/60 shadow-[0_3px_0_rgba(30,167,160,0.28)]'
          : 'border-noche/10 bg-white shadow-[0_3px_0_rgba(31,42,68,0.07)] hover:border-turquesa/50',
      )}
    >
      {inner}
    </button>
  );
}

function Swatch({
  selected,
  color,
  name,
  onClick,
}: {
  selected: boolean;
  color: string;
  name: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={name}
      className="flex flex-col items-center gap-1.5 rounded-2xl p-1.5 transition-transform hover:-translate-y-0.5"
    >
      <span
        className={cx(
          'flex h-12 w-12 items-center justify-center rounded-full border-2 border-white shadow-[0_0_0_2px_rgba(31,42,68,0.12)] transition-all sm:h-14 sm:w-14',
          selected && 'shadow-[0_0_0_3px_#1EA7A0]',
        )}
        style={{ backgroundColor: color }}
      >
        {selected && <Check size={22} strokeWidth={3.2} color="#FFFFFF" />}
      </span>
      <span className={cx('text-xs font-extrabold', selected ? 'text-turquesa-dark' : 'text-noche-soft')}>{name}</span>
    </button>
  );
}

export function AvatarEditor({
  avatar,
  inventory,
  onChange,
  showLocked = false,
}: {
  avatar: AvatarConfig;
  inventory: string[];
  onChange: (patch: Partial<AvatarConfig>) => void;
  showLocked?: boolean;
}) {
  const [tab, setTab] = useState<TabId>('hair');
  const profileLike = { inventory };

  const hairItems = getItemsByCategory('hair');
  const outfitItems = getItemsByCategory('outfit');
  const accessoryItems = getItemsByCategory('accessory');
  const backgroundItems = getItemsByCategory('background');

  const visible = (items: CatalogItem[]) => {
    const owned = items.filter((i) => isOwned(profileLike, i.id));
    const locked = items.filter((i) => !isOwned(profileLike, i.id));
    return showLocked ? [...owned, ...locked] : owned;
  };

  const hasLockedItems =
    showLocked &&
    [...hairItems, ...outfitItems, ...accessoryItems, ...backgroundItems].some((i) => !isOwned(profileLike, i.id));

  return (
    <div>
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Categorías para personalizar tu avatar">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={cx(
                'flex shrink-0 items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-extrabold transition-all',
                active
                  ? 'border-noche bg-noche text-white shadow-[0_3px_0_#0f1626]'
                  : 'border-noche/10 bg-white text-noche-soft hover:border-noche/25 hover:text-noche',
              )}
            >
              <span aria-hidden="true">{t.emoji}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 min-h-[280px] rounded-3xl border-2 border-noche/5 bg-crema/60 p-3 sm:p-4">
        {tab === 'skin' && (
          <div>
            <p className="mb-3 text-sm font-extrabold text-noche-soft">Elige el tono de piel que más te guste.</p>
            <div className="flex flex-wrap gap-2 sm:gap-4">
              {SKIN_TONES.map((s) => (
                <Swatch
                  key={s.id}
                  selected={avatar.skin === s.id}
                  color={s.hex}
                  name={s.name}
                  onClick={() => onChange({ skin: s.id })}
                />
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-white/80 p-3 text-sm font-bold text-noche-soft">
              Actualmente: <span className="font-extrabold text-noche">{getSkinTone(avatar.skin).name}</span>
            </div>
          </div>
        )}

        {tab === 'hair' && (
          <div>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {visible(hairItems).map((item) => {
                const owned = isOwned(profileLike, item.id);
                return (
                  <OptionCard
                    key={item.id}
                    name={item.name}
                    item={item}
                    selected={avatar.hair === item.id}
                    locked={!owned}
                    onSelect={() => onChange({ hair: item.id })}
                  >
                    <AvatarArt avatar={{ ...avatar, hair: item.id }} className="h-full w-full" />
                  </OptionCard>
                );
              })}
            </div>
            <p className="mb-2 mt-5 text-sm font-extrabold text-noche-soft">Color de cabello</p>
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {HAIR_COLORS.map((c) => (
                <Swatch
                  key={c.id}
                  selected={avatar.hairColor === c.id}
                  color={c.hex}
                  name={c.name}
                  onClick={() => onChange({ hairColor: c.id })}
                />
              ))}
            </div>
            <p className="mt-3 text-xs font-bold text-noche-soft">
              Color actual: <span className="text-noche">{getHairColor(avatar.hairColor).name}</span>
            </p>
          </div>
        )}

        {tab === 'outfit' && (
          <div>
            <p className="mb-3 text-sm font-extrabold text-noche-soft">Elige tu ropa favorita.</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {visible(outfitItems).map((item) => {
                const owned = isOwned(profileLike, item.id);
                return (
                  <OptionCard
                    key={item.id}
                    name={item.name}
                    item={item}
                    selected={avatar.outfit === item.id}
                    locked={!owned}
                    onSelect={() => onChange({ outfit: item.id })}
                  >
                    <AvatarArt avatar={{ ...avatar, outfit: item.id }} className="h-full w-full" />
                  </OptionCard>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'accessory' && (
          <div>
            <p className="mb-3 text-sm font-extrabold text-noche-soft">Un detalle especial para tu look.</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              <OptionCard name="Ninguno" selected={avatar.accessory === null} locked={false} onSelect={() => onChange({ accessory: null })}>
                <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[repeating-linear-gradient(45deg,#FFF6E9,#FFF6E9_10px,#F4E4CC_10px,#F4E4CC_20px)] text-noche-soft">
                  <span className="text-3xl" aria-hidden="true">
                    🚫
                  </span>
                  <span className="text-xs font-extrabold">Sin accesorio</span>
                </div>
              </OptionCard>
              {visible(accessoryItems).map((item) => {
                const owned = isOwned(profileLike, item.id);
                return (
                  <OptionCard
                    key={item.id}
                    name={item.name}
                    item={item}
                    selected={avatar.accessory === item.id}
                    locked={!owned}
                    onSelect={() => onChange({ accessory: item.id })}
                  >
                    <AvatarArt avatar={{ ...avatar, accessory: item.id }} className="h-full w-full" />
                  </OptionCard>
                );
              })}
            </div>
            {!showLocked && (
              <p className="mt-3 rounded-2xl bg-white/80 px-3 py-2 text-xs font-bold text-noche-soft">
                ¿Quieres más accesorios? Los desbloqueas en la Tienda con tus Intis. ✨
              </p>
            )}
          </div>
        )}

        {tab === 'background' && (
          <div>
            <p className="mb-3 text-sm font-extrabold text-noche-soft">Elige el paisaje que te acompañe.</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {visible(backgroundItems).map((item) => {
                const owned = isOwned(profileLike, item.id);
                return (
                  <OptionCard
                    key={item.id}
                    name={item.name}
                    item={item}
                    selected={avatar.background === item.id}
                    locked={!owned}
                    onSelect={() => onChange({ background: item.id })}
                  >
                    <AvatarArt avatar={{ ...avatar, background: item.id }} className="h-full w-full" />
                  </OptionCard>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {hasLockedItems && (
        <div className="mt-3 flex flex-col items-start gap-2 rounded-2xl bg-oro-soft/70 px-4 py-3 text-sm font-bold text-noche sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2">
            <Lock size={16} className="shrink-0 text-oro-dark" />
            Los artículos con candado se consiguen en la Tienda o con la racha.
          </span>
          <Link
            to="/tienda"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-oro px-3.5 py-1.5 text-sm font-extrabold text-noche shadow-[0_2px_0_#B4770C] transition-transform hover:-translate-y-0.5"
          >
            <ShoppingBag size={15} /> Ir a la Tienda
          </Link>
        </div>
      )}
    </div>
  );
}

/* Etiqueta de categoría reutilizable si se necesita en otras vistas. */
export const AVATAR_CATEGORY_LABELS = {
  outfit: CATEGORY_LABELS.outfit,
  hair: CATEGORY_LABELS.hair,
  accessory: CATEGORY_LABELS.accessory,
  background: CATEGORY_LABELS.background,
};
