import type { AvatarConfig, CatalogItem, ItemCategory, PetSpecies } from '../types';

export interface SkinTone {
  id: string;
  name: string;
  hex: string;
}

export interface HairColor {
  id: string;
  name: string;
  hex: string;
}

export const SKIN_TONES: SkinTone[] = [
  { id: 'skin_1', name: 'Trigo claro', hex: '#FBE0C8' },
  { id: 'skin_2', name: 'Durazno', hex: '#F3C79E' },
  { id: 'skin_3', name: 'Canela', hex: '#DD9F72' },
  { id: 'skin_4', name: 'Cobrizo', hex: '#B4744C' },
  { id: 'skin_5', name: 'Cacao', hex: '#7C4B31' },
];

export const HAIR_COLORS: HairColor[] = [
  { id: 'hc_negro', name: 'Negro', hex: '#2B2320' },
  { id: 'hc_cafe', name: 'Café', hex: '#5B3A25' },
  { id: 'hc_castano', name: 'Castaño', hex: '#8E552B' },
  { id: 'hc_rubio', name: 'Dorado', hex: '#E3B25C' },
  { id: 'hc_cochinilla', name: 'Cochinilla', hex: '#B23A48' },
  { id: 'hc_uva', name: 'Uva', hex: '#6D46A8' },
];

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  outfit: 'Ropa',
  hair: 'Peinados',
  accessory: 'Accesorios',
  background: 'Fondos',
  pet: 'Mascotas',
  petAccessory: 'Para tu mascota',
};

export const CATALOG: CatalogItem[] = [
  // Ropa
  { id: 'outfit_casual', name: 'Casual', category: 'outfit', price: 0, desc: 'Polera turquesa para todos los días.' },
  { id: 'outfit_colegio', name: 'Uniforme escolar', category: 'outfit', price: 0, desc: 'Para ir al cole con muchas ganas.' },
  { id: 'outfit_andino', name: 'Poncho andino', category: 'outfit', price: 50, desc: 'Con franjas de colores y flequitos.' },
  { id: 'outfit_deporte', name: 'Polo deportivo', category: 'outfit', price: 55, desc: 'Listo para correr, saltar y jugar.' },
  { id: 'outfit_explorador', name: 'Explorador', category: 'outfit', price: 70, desc: 'Camisa caqui con bolsillos y pañuelo.' },
  { id: 'outfit_artista', name: 'Artista', category: 'outfit', price: 75, desc: 'Con manchas de pintura y mucho estilo.' },
  { id: 'outfit_selva', name: 'Amazónico', category: 'outfit', price: 90, desc: 'Verde como la selva peruana.' },
  { id: 'outfit_inti', name: 'Traje del Sol', category: 'outfit', price: 0, desc: 'Exclusivo: se gana con una racha de 7 días.', streakReward: 7 },
  // Peinados
  { id: 'hair_corto', name: 'Corte clásico', category: 'hair', price: 0, desc: 'Corto y cómodo para jugar.' },
  { id: 'hair_largo', name: 'Melena suelta', category: 'hair', price: 0, desc: 'Lacio y largo, siempre libre.' },
  { id: 'hair_bob', name: 'Bob con flequillo', category: 'hair', price: 30, desc: 'Cortito a la altura de la barbilla.' },
  { id: 'hair_coletas', name: 'Dos coletas', category: 'hair', price: 35, desc: 'Dos pompones saltarines.' },
  { id: 'hair_rizado', name: 'Rizos divertidos', category: 'hair', price: 45, desc: 'Rizos con mucha personalidad.' },
  { id: 'hair_trenzas', name: 'Trenzas andinas', category: 'hair', price: 60, desc: 'Dos trenzas tejidas con cariño.' },
  // Accesorios
  { id: 'acc_lentes', name: 'Lentes redondos', category: 'accessory', price: 40, desc: 'Para ver el mundo con curiosidad.' },
  { id: 'acc_vincha', name: 'Vincha andina', category: 'accessory', price: 40, desc: 'Con un tejido dorado y turquesa.' },
  { id: 'acc_gorra', name: 'Gorra turquesa', category: 'accessory', price: 45, desc: 'Perfecta para días de sol.' },
  { id: 'acc_chullo', name: 'Chullo peruano', category: 'accessory', price: 55, desc: 'Con orejitas y pompón de colores.' },
  { id: 'acc_flores', name: 'Corona de flores', category: 'accessory', price: 65, desc: 'Flores de la sierra para tu cabeza.' },
  { id: 'acc_medalla', name: 'Medalla de honor', category: 'accessory', price: 110, desc: 'Para quienes nunca dejan de intentarlo.' },
  // Fondos
  { id: 'bg_crema', name: 'Arena suave', category: 'background', price: 0, desc: 'Un fondo cálido y tranquilo.' },
  { id: 'bg_sierra', name: 'Montañas del Perú', category: 'background', price: 50, desc: 'Cumbres, sol y cielo azul.' },
  { id: 'bg_selva', name: 'Selva verde', category: 'background', price: 50, desc: 'Hojas enormes y aire fresco.' },
  { id: 'bg_costa', name: 'Mar y costa', category: 'background', price: 50, desc: 'Olas, sol y brisa del Pacífico.' },
  { id: 'bg_noche', name: 'Noche estrellada', category: 'background', price: 80, desc: 'Luna y estrellas que cuidan tus sueños.' },
  { id: 'bg_arcoiris', name: 'Arcoíris', category: 'background', price: 90, desc: 'Siete colores para alegrar el día.' },
  { id: 'bg_inti', name: 'Amanecer andino', category: 'background', price: 0, desc: 'Exclusivo: se gana con una racha de 30 días.', streakReward: 30 },
  // Mascotas
  { id: 'pet_llamita', name: 'Llamita', category: 'pet', price: 0, desc: 'Tu primera compañera: cariñosa y aventurera.' },
  { id: 'pet_osito', name: 'Osito de anteojos', category: 'pet', price: 160, desc: 'El guardián de los bosques de niebla.' },
  { id: 'pet_zorrito', name: 'Zorrito andino', category: 'pet', price: 180, desc: 'Curioso, veloz y muy simpático.' },
  { id: 'pet_condor', name: 'Cóndor', category: 'pet', price: 200, desc: 'El mensajero que vuela sobre los Andes.' },
  { id: 'pet_delfin', name: 'Delfín rosado', category: 'pet', price: 220, desc: 'El amigo juguetón del río Amazonas.' },
  { id: 'pet_puma', name: 'Puma', category: 'pet', price: 240, desc: 'Valiente y sigiloso, cuida los Andes.' },
  // Accesorios de mascota
  { id: 'pacc_bufanda', name: 'Bufanda tejida', category: 'petAccessory', price: 40, desc: 'Abrigadita para el frío de la sierra.' },
  { id: 'pacc_chullo', name: 'Chullo con pompón', category: 'petAccessory', price: 50, desc: 'Colorido y calentito.' },
  { id: 'pacc_flores', name: 'Corona de flores', category: 'petAccessory', price: 65, desc: 'Para ocasiones especiales.' },
  { id: 'pacc_poncho', name: 'Ponchito andino', category: 'petAccessory', price: 80, desc: 'Con franjas y mucho orgullo.' },
  { id: 'pacc_guardian', name: 'Aura de guardiana', category: 'petAccessory', price: 0, desc: 'Exclusivo: se gana con una racha de 14 días.', streakReward: 14 },
];

export const PET_SPECIES: PetSpecies[] = [
  { id: 'pet_llamita', name: 'Llamita', desc: 'Tu primera compañera: cariñosa y aventurera.', stages: ['Cría', 'Joven', 'Guardiana de los Andes'] },
  { id: 'pet_osito', name: 'Osito de anteojos', desc: 'El guardián de los bosques de niebla.', stages: ['Cachorro', 'Joven', 'Guardián del bosque'] },
  { id: 'pet_zorrito', name: 'Zorrito andino', desc: 'Curioso, veloz y muy simpático.', stages: ['Cachorro', 'Joven', 'Guardián de las alturas'] },
  { id: 'pet_condor', name: 'Cóndor', desc: 'El mensajero que vuela sobre los Andes.', stages: ['Polluelo', 'Joven', 'Señor de los cielos'] },
  { id: 'pet_delfin', name: 'Delfín rosado', desc: 'El amigo juguetón del río Amazonas.', stages: ['Cría', 'Joven', 'Guardián del río'] },
  { id: 'pet_puma', name: 'Puma', desc: 'Valiente y sigiloso, cuida los Andes.', stages: ['Cachorro', 'Joven', 'Guardián de los Andes'] },
];

export const DEFAULT_AVATAR: AvatarConfig = {
  skin: 'skin_2',
  hair: 'hair_corto',
  hairColor: 'hc_negro',
  outfit: 'outfit_casual',
  accessory: null,
  background: 'bg_crema',
};

export const STARTER_PET_SPECIES = 'pet_llamita';
export const STARTER_PET_NAME = 'Llamita';

export const getItem = (id: string): CatalogItem | undefined => CATALOG.find((i) => i.id === id);

export const getItemsByCategory = (category: ItemCategory): CatalogItem[] => CATALOG.filter((i) => i.category === category);

/** Artículos que se pueden usar sin haberlos comprado. */
export const isFreeItem = (item: CatalogItem): boolean => item.price === 0 && !item.streakReward;

export const STARTING_INVENTORY: string[] = CATALOG.filter(isFreeItem).map((i) => i.id);

export function getPetSpecies(speciesId: string): PetSpecies {
  return PET_SPECIES.find((p) => p.id === speciesId) ?? PET_SPECIES[0];
}

export function isOwned(profile: { inventory: string[] }, itemId: string): boolean {
  const item = getItem(itemId);
  if (!item) return false;
  return isFreeItem(item) || profile.inventory.includes(itemId);
}

export function getSkinTone(id: string): SkinTone {
  return SKIN_TONES.find((s) => s.id === id) ?? SKIN_TONES[1];
}

export function getHairColor(id: string): HairColor {
  return HAIR_COLORS.find((c) => c.id === id) ?? HAIR_COLORS[0];
}
