import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Lock, ShoppingBag, Sparkles } from 'lucide-react';
import type { AvatarConfig, CatalogItem, ItemCategory } from '../types';
import { CATEGORY_LABELS, getItemsByCategory, isOwned } from '../data/catalog';
import { petStageIndex } from '../core/pets';
import { useActiveProfile } from '../hooks';
import { useAppStore, type AchievementUnlocked } from '../store';
import { fireConfetti } from '../lib/confetti';
import { playSound } from '../lib/sound';
import { AvatarArt } from '../components/art/AvatarArt';
import { PetArt } from '../components/art/PetArt';
import { Button, IntiAmount, IntiCoin, cx, useToast } from '../components/ui';

type MainTab = 'avatar' | 'pets' | 'petAccessory';
type AvatarTab = Extract<ItemCategory, 'outfit' | 'hair' | 'accessory' | 'background'>;

const MAIN_TABS: { id: MainTab; label: string; emoji: string }[] = [
  { id: 'avatar', label: 'Avatar', emoji: '🧑‍🎨' },
  { id: 'pets', label: 'Mascotas', emoji: '🐾' },
  { id: 'petAccessory', label: 'Para tu mascota', emoji: '🎀' },
];

const AVATAR_TABS: AvatarTab[] = ['outfit', 'hair', 'accessory', 'background'];

function equippedLabel(item: CatalogItem): string {
  switch (item.category) {
    case 'outfit':
    case 'hair':
    case 'accessory':
    case 'background':
      return 'Ya lo estás usando';
    case 'pet':
      return 'Ahora te acompaña';
    case 'petAccessory':
      return 'Ya lo tiene puesto';
    default:
      return 'Listo';
  }
}

export function ShopPage() {
  const profile = useActiveProfile();
  const buyItem = useAppStore((s) => s.buyItem);
  const updateAvatar = useAppStore((s) => s.updateAvatar);
  const setPetSpecies = useAppStore((s) => s.setPetSpecies);
  const togglePetAccessory = useAppStore((s) => s.togglePetAccessory);
  const soundOn = useAppStore((s) => s.soundOn);
  const { toast } = useToast();

  const [mainTab, setMainTab] = useState<MainTab>('avatar');
  const [avatarTab, setAvatarTab] = useState<AvatarTab>('outfit');

  if (!profile) return null;

  const petStage = petStageIndex(profile.pet.xp);
  const items: CatalogItem[] =
    mainTab === 'avatar'
      ? getItemsByCategory(avatarTab)
      : getItemsByCategory(mainTab === 'pets' ? 'pet' : 'petAccessory');

  const isEquipped = (item: CatalogItem): boolean => {
    switch (item.category) {
      case 'outfit':
        return profile.avatar.outfit === item.id;
      case 'hair':
        return profile.avatar.hair === item.id;
      case 'accessory':
        return profile.avatar.accessory === item.id;
      case 'background':
        return profile.avatar.background === item.id;
      case 'pet':
        return profile.pet.species === item.id;
      case 'petAccessory':
        return profile.pet.equipped.includes(item.id);
      default:
        return false;
    }
  };

  const equipOwned = (item: CatalogItem) => {
    playSound('pop', soundOn);
    switch (item.category) {
      case 'outfit':
      case 'hair':
      case 'background':
        updateAvatar(profile.id, { [item.category]: item.id } as Partial<AvatarConfig>);
        break;
      case 'accessory':
        updateAvatar(profile.id, { accessory: item.id });
        break;
      case 'pet':
        setPetSpecies(profile.id, item.id);
        break;
      case 'petAccessory':
        togglePetAccessory(profile.id, item.id);
        break;
    }
  };

  const notifyAchievements = (list?: AchievementUnlocked[]) => {
    if (!list || list.length === 0) return;
    fireConfetti('big');
    list.forEach((a, idx) => {
      window.setTimeout(() => {
        toast(`¡Logro desbloqueado: ${a.title}! +${a.rewardIntis} Intis`, 'reward');
      }, 700 + idx * 650);
    });
  };

  const handleBuy = (item: CatalogItem) => {
    const res = buyItem(profile.id, item.id);
    if (res.ok) {
      playSound('coin', soundOn);
      fireConfetti('small');
      toast(`¡Compraste «${item.name}»! ${equippedLabel(item)}.`, 'success');
      notifyAchievements(res.achievements);
      return;
    }
    if (res.reason === 'coins') {
      playSound('wrong', soundOn);
      toast(`Te faltan ${res.missing ?? item.price} Intis. ¡Completa lecciones y desafíos para ganarlos!`, 'error');
      return;
    }
    if (res.reason === 'exclusive') {
      toast(`«${item.name}» no se compra: se gana con una racha de ${item.streakReward} días.`, 'info');
      return;
    }
    if (res.reason === 'owned') {
      toast('Ya tienes este artículo en tu colección.', 'info');
      return;
    }
    toast('No pudimos completar la compra. Inténtalo otra vez.', 'error');
  };

  const renderPreview = (item: CatalogItem) => {
    if (item.category === 'pet') {
      return <PetArt species={item.id} stage={petStage} accessories={profile.pet.equipped} className="h-full w-full" />;
    }
    if (item.category === 'petAccessory') {
      return <PetArt species={profile.pet.species} stage={petStage} accessories={[item.id]} className="h-full w-full" />;
    }
    const preview: AvatarConfig = { ...profile.avatar };
    if (item.category === 'outfit') preview.outfit = item.id;
    if (item.category === 'hair') preview.hair = item.id;
    if (item.category === 'accessory') preview.accessory = item.id;
    if (item.category === 'background') preview.background = item.id;
    return <AvatarArt avatar={preview} className="h-full w-full" />;
  };

  return (
    <div className="space-y-5">
      {/* Encabezado y saldo */}
      <section className="card relative overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-oro-soft" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-14 right-24 h-32 w-32 rounded-full bg-turquesa-soft/70" aria-hidden="true" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-oro-dark">Tienda de Sumaq</p>
            <h1 className="mt-0.5 text-3xl leading-tight text-noche sm:text-4xl">Personaliza tu aventura</h1>
            <p className="mt-1.5 max-w-lg text-sm font-semibold leading-relaxed text-noche-soft">
              Aquí todo se gana aprendiendo: no hay anuncios ni compras con dinero real. Gana Intis con lecciones y
              desafíos, y elige lo que más te guste.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-3xl border-2 border-oro/40 bg-white/90 px-4 py-3 shadow-[0_4px_0_rgba(242,177,52,0.25)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-oro text-noche shadow-[0_3px_0_#B4770C]">
              <Sparkles size={24} />
            </span>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-noche-soft">Tus Intis</p>
              <p className="flex items-center gap-1.5 font-display text-3xl font-extrabold leading-none text-noche">
                <IntiCoin size={24} /> {profile.intis}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pestañas principales */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Categorías de la tienda">
        {MAIN_TABS.map((t) => {
          const active = mainTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setMainTab(t.id);
                playSound('click', soundOn);
              }}
              className={cx(
                'inline-flex items-center gap-1.5 rounded-2xl border-2 px-4 py-2.5 font-display text-[15px] font-extrabold transition-all active:translate-y-[2px]',
                active
                  ? 'border-noche bg-noche text-white shadow-[0_4px_0_#0f1626] active:shadow-none'
                  : 'border-noche/10 bg-white text-noche-soft shadow-[0_3px_0_rgba(31,42,68,0.08)] hover:border-noche/25 hover:text-noche active:shadow-none',
              )}
            >
              <span aria-hidden="true">{t.emoji}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Subcategorías de avatar */}
      {mainTab === 'avatar' && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tipos de artículos para el avatar">
          {AVATAR_TABS.map((cat) => {
            const active = avatarTab === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAvatarTab(cat)}
                className={cx(
                  'rounded-full border-2 px-4 py-1.5 text-sm font-extrabold transition-colors',
                  active ? 'border-turquesa bg-turquesa text-white' : 'border-noche/10 bg-white text-noche-soft hover:border-turquesa/50 hover:text-noche',
                )}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>
      )}

      {/* Catálogo */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((item) => {
          const owned = isOwned(profile, item.id);
          const equipped = isEquipped(item);
          const exclusive = Boolean(item.streakReward);
          const affordable = profile.intis >= item.price;
          const previewBg =
            item.category === 'background'
              ? 'bg-crema'
              : 'bg-gradient-to-b from-crema/80 to-white';

          return (
            <article key={item.id} className="card-soft flex flex-col overflow-hidden p-2.5 sm:p-3">
              <div className={cx('relative aspect-square w-full overflow-hidden rounded-2xl', previewBg)}>
                {renderPreview(item)}
                {owned && (
                  <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-selva px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                    <Check size={11} strokeWidth={3.2} /> Tuyo
                  </span>
                )}
                {!owned && exclusive && (
                  <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-noche/85 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                    <Lock size={10} strokeWidth={3} /> Exclusivo
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex flex-1 flex-col px-0.5">
                <h3 className="font-display text-[15px] font-extrabold leading-tight text-noche sm:text-base">{item.name}</h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] font-semibold leading-snug text-noche-soft sm:text-xs">{item.desc}</p>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3">
                  {owned ? (
                    <span className="chip bg-selva-soft text-selva-dark">
                      <Check size={13} strokeWidth={3} /> En tu colección
                    </span>
                  ) : exclusive ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold leading-tight text-oro-dark">
                      <Lock size={13} className="shrink-0" /> Se gana con racha de {item.streakReward} días
                    </span>
                  ) : (
                    <IntiAmount
                      amount={item.price}
                      size={19}
                      className={cx('text-lg', !affordable && 'text-cochinilla-dark')}
                    />
                  )}

                  <div className="ml-auto">
                    {owned ? (
                      item.category === 'petAccessory' ? (
                        <Button
                          size="sm"
                          variant={equipped ? 'secondary' : 'turquesa'}
                          onClick={() => equipOwned(item)}
                        >
                          {equipped ? 'Quitar' : 'Poner'}
                        </Button>
                      ) : equipped ? (
                        <span className="chip bg-turquesa-soft text-turquesa-dark">
                          <Check size={13} strokeWidth={3} /> En uso
                        </span>
                      ) : (
                        <Button size="sm" variant="turquesa" onClick={() => equipOwned(item)}>
                          {item.category === 'pet' ? 'Elegir' : 'Usar'}
                        </Button>
                      )
                    ) : exclusive ? (
                      <Link
                        to="/desafios"
                        className="inline-flex items-center gap-0.5 rounded-xl px-2.5 py-2 text-xs font-extrabold text-oro-dark transition-colors hover:bg-oro-soft"
                      >
                        Ver racha <ChevronRight size={14} />
                      </Link>
                    ) : (
                      <Button
                        size="sm"
                        variant={affordable ? 'primary' : 'secondary'}
                        onClick={() => handleBuy(item)}
                        aria-label={`Comprar ${item.name} por ${item.price} Intis`}
                      >
                        <ShoppingBag size={15} /> {affordable ? 'Comprar' : 'Falta'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-oro/40 bg-oro-soft/50 px-4 py-3 text-center text-sm font-bold text-noche sm:flex-row sm:text-left">
        <span className="inline-flex items-center gap-2">
          <Lock size={16} className="shrink-0 text-oro-dark" />
          Los artículos exclusivos no se compran: se ganan manteniendo tu racha diaria.
        </span>
        <Link to="/desafios" className="inline-flex shrink-0 items-center gap-1 font-extrabold text-oro-dark hover:underline">
          Ver mis desafíos <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}
