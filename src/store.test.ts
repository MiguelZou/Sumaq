import { beforeEach, describe, expect, it } from 'vitest';
import { useAppStore, exportState } from './store';
import type { Profile } from './types';
import { CURRICULUM } from './content';
import { DEFAULT_AVATAR, STARTING_INVENTORY } from './data/catalog';
import { dailyQuestsFor, isQuestComplete } from './core/quests';
import { toDateKey } from './core/date';
import { hashPin } from './lib/pin';
import { isLimitReached, limitSecondsToday, secondsUsedToday } from './lib/time';

const store = () => useAppStore.getState();

function getProfile(id: string): Profile {
  const profile = store().profiles.find((p) => p.id === id);
  if (!profile) throw new Error(`Perfil ${id} no encontrado`);
  return profile;
}

function patchProfile(id: string, patch: Partial<Profile>): void {
  useAppStore.setState({
    profiles: store().profiles.map((p) => (p.id === id ? { ...p, ...patch } : p)),
  });
}

beforeEach(() => {
  useAppStore.setState({
    profiles: [],
    activeProfileId: null,
    parent: { pinHash: null, pinSalt: null },
    soundOn: true,
  });
});

describe('perfiles', () => {
  it('crea un perfil con los valores iniciales correctos y lo deja activo', () => {
    const id = store().createProfile('  Ana  ', 3);
    expect(store().activeProfileId).toBe(id);
    const p = getProfile(id);
    expect(p.name).toBe('Ana');
    expect(p.grade).toBe(3);
    expect(p.intis).toBe(40);
    expect(p.xp).toBe(0);
    expect(p.dailyLimitMin).toBe(30);
    expect(p.avatar).toEqual(DEFAULT_AVATAR);
    expect([...p.inventory].sort()).toEqual([...STARTING_INVENTORY].sort());
    expect(p.pet).toMatchObject({ species: 'pet_llamita', xp: 0, equipped: [] });
    expect(p.progress).toEqual({});
  });

  it('valida la propiedad al cambiar el avatar', () => {
    const id = store().createProfile('Leo', 2);
    store().updateAvatar(id, { skin: 'skin_4', hairColor: 'hc_uva', hair: 'hair_bob', outfit: 'outfit_inti' });
    const p = getProfile(id);
    expect(p.avatar.skin).toBe('skin_4');
    expect(p.avatar.hairColor).toBe('hc_uva');
    // hair_bob y outfit_inti no son gratuitos: no deben aplicarse.
    expect(p.avatar.hair).toBe(DEFAULT_AVATAR.hair);
    expect(p.avatar.outfit).toBe(DEFAULT_AVATAR.outfit);
  });
});

describe('completar lecciones', () => {
  it('una lección perfecta por primera vez da XP, Intis, racha, mascota y logros', () => {
    const id = store().createProfile('Luis', 1);
    const lesson = CURRICULUM[1].matematica.unit.lessons[0];
    const summary = store().completeLesson(id, 'matematica', lesson.id, { mistakes: 0, correct: lesson.exercises.length });
    expect(summary).not.toBeNull();
    expect(summary!.firstTime).toBe(true);
    expect(summary!.stars).toBe(3);
    expect(summary!.baseXp).toBe(15);
    expect(summary!.baseIntis).toBe(18);
    // Logros: "primer-paso" (10) y "perfecto" (15).
    expect(summary!.achievements.map((a) => a.id).sort()).toEqual(['perfecto', 'primer-paso']);
    expect(summary!.bonusIntis).toBe(25);
    expect(summary!.totalIntis).toBe(43);
    expect(summary!.totalXp).toBe(15);
    expect(summary!.streak).toMatchObject({ current: 1, best: 1, increased: true, shieldGranted: true, shieldUsed: false, shields: 1 });
    expect(summary!.pet).toMatchObject({ xpGained: 15, evolved: false, previousStage: 0, newStage: 0, leveledUp: false, level: 1 });
    expect(summary!.milestones).toEqual([]);
    expect(summary!.profileLevelBefore).toBe(1);
    expect(summary!.profileLevelAfter).toBe(1);

    const p = getProfile(id);
    expect(p.xp).toBe(15);
    expect(p.intis).toBe(40 + 43);
    expect(p.pet.xp).toBe(15);
    expect(p.progress[lesson.id]).toEqual({ completed: true, stars: 3, attempts: 1 });
    expect(p.daily).toMatchObject({ date: toDateKey(), lessons: 1, perfect: 1 });
    expect(p.daily.xp).toBe(15);
    expect(p.daily.bySubject.matematica).toBe(1);
    expect(p.stats).toMatchObject({ lessonsCompleted: 1, perfectLessons: 1 });
    expect(p.achievements.sort()).toEqual(['perfecto', 'primer-paso']);
    expect(p.xpByDay[toDateKey()]).toBe(15);
  });

  it('repetir una lección no da bonus de primera vez ni logros nuevos', () => {
    const id = store().createProfile('Luis', 1);
    const lesson = CURRICULUM[1].matematica.unit.lessons[0];
    store().completeLesson(id, 'matematica', lesson.id, { mistakes: 0, correct: 6 });
    const again = store().completeLesson(id, 'matematica', lesson.id, { mistakes: 0, correct: 6 })!;
    expect(again.firstTime).toBe(false);
    expect(again.baseXp).toBe(15);
    expect(again.baseIntis).toBe(8);
    expect(again.totalIntis).toBe(8);
    expect(again.achievements).toEqual([]);
    expect(again.bonusIntis).toBe(0);
    expect(again.streak.increased).toBe(false);
    expect(again.streak.current).toBe(1);
    const p = getProfile(id);
    expect(p.xp).toBe(30);
    expect(p.intis).toBe(40 + 43 + 8);
    expect(p.progress[lesson.id]).toEqual({ completed: true, stars: 3, attempts: 2 });
    expect(p.stats.lessonsCompleted).toBe(2);
  });

  it('con errores da menos estrellas, sin bonus perfecto, pero mantiene los Intis de primera vez', () => {
    const id = store().createProfile('Mía', 1);
    const lesson = CURRICULUM[1].matematica.unit.lessons[1];
    const s = store().completeLesson(id, 'matematica', lesson.id, { mistakes: 1, correct: 5 })!;
    expect(s.stars).toBe(2);
    expect(s.baseXp).toBe(10);
    expect(s.baseIntis).toBe(15);
    const s2 = store().completeLesson(id, 'matematica', lesson.id, { mistakes: 3, correct: 5 })!;
    expect(s2.stars).toBe(1);
    expect(s2.baseXp).toBe(10);
    expect(s2.baseIntis).toBe(5);
    const p = getProfile(id);
    // Se conserva la mejor calificación de estrellas.
    expect(p.progress[lesson.id]).toEqual({ completed: true, stars: 2, attempts: 2 });
    expect(p.stats.perfectLessons).toBe(0);
  });

  it('la mascota evoluciona a joven al llegar a 80 XP de aprendizaje (6 lecciones perfectas)', () => {
    const id = store().createProfile('Eva', 1);
    const lesson = CURRICULUM[1].matematica.unit.lessons[0];
    let evolvedAt = 0;
    let last = null;
    const unlocked = new Set<string>();
    for (let i = 1; i <= 6; i++) {
      last = store().completeLesson(id, 'matematica', lesson.id, { mistakes: 0, correct: 6 })!;
      for (const a of last.achievements) unlocked.add(a.id);
      if (last.pet.evolved) evolvedAt = i;
    }
    expect(evolvedAt).toBe(6);
    expect(last!.pet).toMatchObject({ xpGained: 15, evolved: true, previousStage: 0, newStage: 1, level: 3 });
    // "aprendiz" se desbloquea en la 5.ª lección y "mejor-amiga" con la evolución en la 6.ª.
    expect(last!.achievements.map((a) => a.id)).toEqual(['mejor-amiga']);
    expect(unlocked.has('aprendiz')).toBe(true);
    expect(unlocked.has('mejor-amiga')).toBe(true);
    expect(getProfile(id).pet.xp).toBe(90);
  });
});

describe('tienda e inventario', () => {
  it('compra, equipa y valida saldo, propiedad y artículos exclusivos', () => {
    const id = store().createProfile('Sol', 1);
    // hair_bob cuesta 30: alcanza con los 40 Intis iniciales.
    expect(store().buyItem(id, 'hair_bob')).toMatchObject({ ok: true });
    let p = getProfile(id);
    expect(p.intis).toBe(10);
    expect(p.avatar.hair).toBe('hair_bob');
    expect(p.inventory).toContain('hair_bob');

    expect(store().buyItem(id, 'hair_bob')).toMatchObject({ ok: false, reason: 'owned' });
    // outfit_andino cuesta 50: faltan 40.
    expect(store().buyItem(id, 'outfit_andino')).toMatchObject({ ok: false, reason: 'coins', missing: 40 });
    // Los exclusivos no se compran.
    expect(store().buyItem(id, 'outfit_inti')).toMatchObject({ ok: false, reason: 'exclusive' });
    expect(store().buyItem(id, 'no_existe')).toMatchObject({ ok: false, reason: 'not-found' });
    p = getProfile(id);
    expect(p.intis).toBe(10);
    expect(p.avatar.hair).toBe('hair_bob');

    patchProfile(id, { intis: 500 });
    expect(store().buyItem(id, 'pacc_bufanda')).toMatchObject({ ok: true });
    expect(getProfile(id).pet.equipped).toContain('pacc_bufanda');
    expect(store().buyItem(id, 'pet_zorrito')).toMatchObject({ ok: true });
    expect(getProfile(id).pet.species).toBe('pet_zorrito');

    // Quitar y poner accesorio; no se puede equipar una especie no comprada.
    store().togglePetAccessory(id, 'pacc_bufanda');
    expect(getProfile(id).pet.equipped).not.toContain('pacc_bufanda');
    store().togglePetAccessory(id, 'pacc_bufanda');
    expect(getProfile(id).pet.equipped).toContain('pacc_bufanda');
    store().setPetSpecies(id, 'pet_puma');
    expect(getProfile(id).pet.species).toBe('pet_zorrito');
    store().setPetSpecies(id, 'pet_llamita');
    expect(getProfile(id).pet.species).toBe('pet_llamita');
  });
});

describe('desafíos', () => {
  it('reclama un desafío diario completado una sola vez y suma sus premios', () => {
    const id = store().createProfile('Mateo', 1);
    const lessons = CURRICULUM[1].matematica.unit.lessons;
    for (const lesson of lessons) {
      store().completeLesson(id, 'matematica', lesson.id, { mistakes: 0, correct: lesson.exercises.length });
    }
    const p0 = getProfile(id);
    expect(p0.daily).toMatchObject({ lessons: 3, perfect: 3, correct: 18 });
    const quests = dailyQuestsFor(toDateKey());
    const target = quests.find((q) => isQuestComplete(q, p0.daily) && !p0.dailyClaimed.includes(q.id));
    expect(target, 'debería haber al menos un desafío diario completado').toBeDefined();

    const beforeIntis = p0.intis;
    const beforeXp = p0.xp;
    const res = store().claimDailyQuest(id, target!.id);
    expect(res.ok).toBe(true);
    expect(res.intis).toBe(target!.rewardIntis);
    expect(res.xp).toBe(target!.rewardXp);
    expect(res.petEvolved).toBe(false);
    const p1 = getProfile(id);
    expect(p1.dailyClaimed).toContain(target!.id);
    expect(p1.intis).toBe(beforeIntis + target!.rewardIntis);
    expect(p1.xp).toBe(beforeXp + target!.rewardXp);
    expect(p1.pet.xp).toBe(p0.pet.xp + target!.rewardXp);

    expect(store().claimDailyQuest(id, target!.id)).toMatchObject({ ok: false, reason: 'claimed' });
    expect(store().claimDailyQuest(id, 'quest-inexistente')).toMatchObject({ ok: false, reason: 'missing' });

    const pending = quests.find((q) => !isQuestComplete(q, p1.daily) && !p1.dailyClaimed.includes(q.id));
    if (pending) {
      expect(store().claimDailyQuest(id, pending.id)).toMatchObject({ ok: false, reason: 'incomplete' });
    }
  });

  it('reclama el desafío semanal al llegar a 150 XP', () => {
    const id = store().createProfile('Semana', 1);
    expect(store().claimWeeklyQuest(id)).toMatchObject({ ok: false, reason: 'incomplete' });

    patchProfile(id, { weekly: { ...getProfile(id).weekly, xp: 150 } });
    const p0 = getProfile(id);
    const res = store().claimWeeklyQuest(id);
    expect(res).toMatchObject({ ok: true, intis: 80, xp: 40 });
    const p1 = getProfile(id);
    expect(p1.intis).toBe(p0.intis + 80);
    expect(p1.xp).toBe(p0.xp + 40);
    expect(p1.weekly.claimed).toBe(true);
    expect(p1.pet.xp).toBe(p0.pet.xp + 40);
    expect(store().claimWeeklyQuest(id)).toMatchObject({ ok: false, reason: 'claimed' });
  });
});

describe('tiempo de uso', () => {
  it('bloquea al llegar al límite y lo levanta con minutos extra o sin límite', () => {
    const id = store().createProfile('Rosa', 1);
    store().setDailyLimit(id, 15);
    store().addTime(id, 15 * 60);
    let p = getProfile(id);
    expect(limitSecondsToday(p)).toBe(900);
    expect(secondsUsedToday(p)).toBe(900);
    expect(isLimitReached(p)).toBe(true);
    expect(p.stats.totalTimeSeconds).toBe(900);

    store().grantExtraMinutes(id, 10);
    p = getProfile(id);
    expect(limitSecondsToday(p)).toBe(1500);
    expect(p.extraMinutesByDay[toDateKey()]).toBe(10);
    expect(isLimitReached(p)).toBe(false);

    store().addTime(id, 600);
    expect(isLimitReached(getProfile(id))).toBe(true);

    store().setDailyLimit(id, 0);
    p = getProfile(id);
    expect(limitSecondsToday(p)).toBe(0);
    expect(isLimitReached(p)).toBe(false);
  });
});

describe('reinicio, borrado y PIN', () => {
  it('reinicia el progreso conservando id, nombre y grado', () => {
    const id = store().createProfile('Uno', 2);
    const lesson = CURRICULUM[2].matematica.unit.lessons[0];
    store().completeLesson(id, 'matematica', lesson.id, { mistakes: 0, correct: 6 });
    store().buyItem(id, 'hair_bob');
    store().addTime(id, 120);
    store().updateAvatar(id, { skin: 'skin_5' });
    const before = getProfile(id);
    expect(before.xp).toBeGreaterThan(0);

    store().resetProgress(id);
    const after = getProfile(id);
    expect(after.id).toBe(id);
    expect(after.name).toBe('Uno');
    expect(after.grade).toBe(2);
    expect(after.createdAt).toBe(before.createdAt);
    expect(after.xp).toBe(0);
    expect(after.intis).toBe(40);
    expect(after.progress).toEqual({});
    expect(after.inventory.sort()).toEqual([...STARTING_INVENTORY].sort());
    expect(after.avatar).toEqual(DEFAULT_AVATAR);
    expect(after.streak.current).toBe(0);
    expect(after.achievements).toEqual([]);
    expect(after.timeByDay).toEqual({});
  });

  it('elimina un perfil y limpia el perfil activo', () => {
    store().createProfile('Uno', 1);
    const id2 = store().createProfile('Dos', 2);
    expect(store().activeProfileId).toBe(id2);
    store().deleteProfile(id2);
    expect(store().profiles.map((p) => p.name)).toEqual(['Uno']);
    expect(store().activeProfileId).toBeNull();
  });

  it('crea, verifica y actualiza el PIN de adulto', async () => {
    await expect(store().setParentPin('12')).rejects.toThrow();
    await store().setParentPin('1234');
    const parent = store().parent;
    expect(parent.pinHash).toBeTruthy();
    expect(parent.pinSalt).toBeTruthy();
    expect(await hashPin('1234', parent.pinSalt!)).toBe(parent.pinHash);
    expect(await hashPin('0000', parent.pinSalt!)).not.toBe(parent.pinHash);

    await store().setParentPin('9876');
    const updated = store().parent;
    expect(updated.pinSalt).not.toBe(parent.pinSalt);
    expect(await hashPin('9876', updated.pinSalt!)).toBe(updated.pinHash);
    expect(await hashPin('1234', updated.pinSalt!)).not.toBe(updated.pinHash);

    await store().setParentPin(null);
    expect(store().parent).toEqual({ pinHash: null, pinSalt: null });
  });
});

describe('respaldo', () => {
  it('exporta e importa perfiles, PIN y progreso', async () => {
    await store().setParentPin('2468');
    const id = store().createProfile('Nube', 4);
    const lesson = CURRICULUM[4].ciencias.unit.lessons[0];
    store().completeLesson(id, 'ciencias', lesson.id, { mistakes: 0, correct: lesson.exercises.length });
    store().setDailyLimit(id, 45);
    store().updateAvatar(id, { skin: 'skin_5' });

    const exported = exportState();
    expect(exported).toMatchObject({ app: 'sumaq' });

    // Simula un dispositivo vacío.
    useAppStore.setState({ profiles: [], activeProfileId: null, parent: { pinHash: null, pinSalt: null }, soundOn: true });
    expect(store().importData(exported)).toEqual({ ok: true });
    expect(store().profiles).toHaveLength(1);
    const restored = store().profiles[0];
    expect(restored.name).toBe('Nube');
    expect(restored.grade).toBe(4);
    expect(restored.xp).toBe(15);
    expect(restored.avatar.skin).toBe('skin_5');
    expect(restored.dailyLimitMin).toBe(45);
    expect(restored.progress[lesson.id]).toMatchObject({ completed: true, stars: 3 });
    expect(store().parent.pinHash).toBeTruthy();
    expect(await hashPin('2468', store().parent.pinSalt!)).toBe(store().parent.pinHash);

    // También acepta el estado "plano" (sin envoltorio) y normaliza inventario.
    const rawState = (exported as { state: Record<string, unknown> }).state;
    const flat = { ...rawState, profiles: [{ name: 'Plano', grade: 2, intis: 100 }] };
    expect(store().importData(flat)).toEqual({ ok: true });
    const plano = store().profiles[0];
    expect(plano.name).toBe('Plano');
    expect(plano.intis).toBe(100);
    expect(plano.inventory.sort()).toEqual([...STARTING_INVENTORY].sort());
    expect(plano.dailyLimitMin).toBe(30);

    // Rechaza archivos inválidos.
    expect(store().importData(null).ok).toBe(false);
    expect(store().importData('texto').ok).toBe(false);
    expect(store().importData({ foo: 'bar' }).ok).toBe(false);
    expect(store().importData({ state: { profiles: [{ name: '', grade: 9 }] } }).ok).toBe(false);
  });
});
