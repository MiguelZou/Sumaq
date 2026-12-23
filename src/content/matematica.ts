import type { CourseLevel, Exercise, Grade } from '../types';
import { choose, makeLesson, makeLevel, num, order, randInt, seededRandom } from './helpers';

const C = 'matematica' as const;

/* ───────────────────────── 1.° grado ───────────────────────── */

function g1Counting(): Exercise[] {
  const r = seededRandom(101);
  const n1 = randInt(r, 4, 8);
  const n2 = randInt(r, 5, 9);
  const before = randInt(r, 4, 9);
  const after = randInt(r, 5, 9);
  const a = randInt(r, 4, 8);
  let b = randInt(r, 3, 9);
  if (b === a) b = a === 9 ? 8 : a + 1;
  return [
    num(`${'🍎'.repeat(n1)} ¿Cuántas manzanas hay?`, n1, { explanation: `Contamos una por una: hay ${n1} manzanas.` }),
    num(`${'⭐'.repeat(n2)} ¿Cuántas estrellas hay?`, n2),
    num(`¿Qué número va antes del ${before}?`, before - 1, { hint: 'Cuenta hacia atrás desde el número.' }),
    num(`¿Qué número va después del ${after}?`, after + 1, { hint: 'Cuenta hacia adelante desde el número.' }),
    choose(`¿Cuál número es mayor: ${a} o ${b}?`, `${Math.max(a, b)}`, [`${Math.min(a, b)}`], {
      explanation: `${Math.max(a, b)} es mayor que ${Math.min(a, b)}.`,
    }),
    order('Toca los números de menor a mayor', ['4', '7', '9']),
  ];
}

function g1Sums(): Exercise[] {
  const r = seededRandom(102);
  const a1 = randInt(r, 2, 6);
  const b1 = randInt(r, 1, 10 - a1);
  const a2 = randInt(r, 2, 5);
  const b2 = randInt(r, 2, 10 - a2);
  const a3 = randInt(r, 2, 5);
  const sum3 = randInt(r, a3 + 2, 10);
  const a4 = randInt(r, 2, 5);
  const b4 = randInt(r, 2, 10 - a4);
  const a6 = randInt(r, 1, 3);
  const b6 = randInt(r, 1, 4);
  const c6 = randInt(r, 1, 10 - a6 - b6);
  return [
    num(`${a1} + ${b1} = ?`, a1 + b1, { explanation: `${a1} + ${b1} = ${a1 + b1}.` }),
    num(`Hay ${a2} 🐤 y llegan ${b2} 🐤 más. ¿Cuántos patitos hay en total?`, a2 + b2, {
      explanation: `${a2} + ${b2} = ${a2 + b2} patitos.`,
    }),
    num(`${a3} + ? = ${sum3}`, sum3 - a3, { hint: `Piensa cuánto le falta a ${a3} para llegar a ${sum3}.` }),
    num(`Había ${a4} 🚌 en el paradero y llegaron ${b4} 🚌 más. ¿Cuántos buses hay ahora?`, a4 + b4, {
      explanation: `${a4} + ${b4} = ${a4 + b4} buses.`,
    }),
    choose('¿Cuál suma da 10?', '6 + 4', ['5 + 4', '7 + 2', '6 + 3'], { explanation: '6 + 4 = 10.' }),
    num(`${a6} + ${b6} + ${c6} = ?`, a6 + b6 + c6, { hint: 'Suma primero los dos primeros números y luego el tercero.' }),
  ];
}

function g1Subs(): Exercise[] {
  const r = seededRandom(103);
  const a1 = randInt(r, 5, 10);
  const b1 = randInt(r, 1, a1 - 1);
  const a2 = randInt(r, 6, 10);
  const b2 = randInt(r, 1, a2 - 1);
  const a3 = randInt(r, 6, 10);
  const res3 = randInt(r, 1, a3 - 1);
  const a4 = randInt(r, 6, 10);
  const b4 = randInt(r, 2, a4 - 1);
  return [
    num(`${a1} - ${b1} = ?`, a1 - b1, { explanation: `${a1} - ${b1} = ${a1 - b1}.` }),
    num(`Había ${a2} 🐦 en un árbol y volaron ${b2}. ¿Cuántos pájaros quedan?`, a2 - b2, {
      explanation: `${a2} - ${b2} = ${a2 - b2} pájaros.`,
    }),
    num(`${a3} - ? = ${res3}`, a3 - res3, { hint: `Piensa: ¿cuánto le quitas a ${a3} para obtener ${res3}?` }),
    num(`Tenía ${a4} 🍬 y regalé ${b4}. ¿Cuántos dulces me quedan?`, a4 - b4, {
      explanation: `${a4} - ${b4} = ${a4 - b4} dulces.`,
    }),
    choose('¿Cuál resta da 5?', '8 - 3', ['9 - 3', '7 - 3', '8 - 2'], { explanation: '8 - 3 = 5.' }),
    num('10 - 3 - 2 = ?', 5, { hint: 'Primero 10 - 3 = 7, y después 7 - 2.' }),
  ];
}

function grade1(): CourseLevel {
  return makeLevel(C, 1, { title: 'Números y operaciones hasta 10', description: 'Cuenta, compara, suma y resta con confianza.', icon: '🔢' }, [
    makeLesson(C, 1, 1, 'Cuento y reconozco números', '🔢', g1Counting()),
    makeLesson(C, 1, 2, 'Sumo hasta 10', '➕', g1Sums()),
    makeLesson(C, 1, 3, 'Resto hasta 10', '➖', g1Subs()),
  ]);
}

/* ───────────────────────── 2.° grado ───────────────────────── */

function g2PlaceValue(): Exercise[] {
  return [
    num('¿Cuántas decenas hay en 40?', 4, { hint: '40 = 4 grupos de 10.', explanation: '40 tiene 4 decenas.' }),
    num('34 = 3 decenas y ___ unidades', 4, { explanation: '34 = 30 + 4, es decir, 3 decenas y 4 unidades.' }),
    num('¿Qué número tiene 5 decenas y 2 unidades?', 52, { explanation: '5 decenas = 50; 50 + 2 = 52.' }),
    choose('¿Cuál número es mayor?', '47', ['39', '41', '44'], { explanation: '47 es mayor que 44, 41 y 39.' }),
    num('30 + 20 + 5 = ?', 55, { hint: 'Suma primero las decenas: 30 + 20.' }),
    order('Toca los números de menor a mayor', ['28', '45', '62', '79']),
  ];
}

function g2Addition(): Exercise[] {
  const r = seededRandom(212);
  const a1 = randInt(r, 15, 49);
  const b1 = randInt(r, Math.max(2, 10 - (a1 % 10)), 9);
  let a2 = 0;
  let b2 = 0;
  do {
    a2 = randInt(r, 15, 45);
    const onesB = randInt(r, Math.max(1, 10 - (a2 % 10)), 9);
    b2 = randInt(r, 2, 4) * 10 + onesB;
  } while (a2 + b2 > 100);
  const a3 = randInt(r, 25, 45);
  const b3 = randInt(r, 6, 9);
  return [
    num(`${a1} + ${b1} = ?`, a1 + b1, { hint: 'Suma primero las unidades. Si pasan de 10, lleva 1 decena.' }),
    num(`${a2} + ${b2} = ?`, a2 + b2, { hint: 'Alinea decenas con decenas y unidades con unidades.' }),
    num(`Hay ${a3} 🍎 en una caja y llegan ${b3} 🍎 más. ¿Cuántas manzanas hay?`, a3 + b3, {
      explanation: `${a3} + ${b3} = ${a3 + b3} manzanas.`,
    }),
    choose('¿Cuál suma da 61?', '34 + 27', ['24 + 27', '34 + 17', '34 + 37'], { explanation: '34 + 27 = 61.' }),
    num('46 + 38 = ?', 84, { hint: '6 + 8 = 14: escribe 4 y lleva 1 decena.' }),
    num('Había 58 🎈 y llegaron 25 más. ¿Cuántos globos hay?', 83, { explanation: '58 + 25 = 83 globos.' }),
  ];
}

function g2Subtraction(): Exercise[] {
  const r = seededRandom(223);
  let a1 = 0;
  let b1 = 0;
  do {
    a1 = randInt(r, 32, 59);
    b1 = randInt(r, 6, 9);
  } while (a1 % 10 >= b1);
  let a2 = 0;
  let b2 = 0;
  do {
    a2 = randInt(r, 43, 82);
    b2 = randInt(r, 14, 29);
  } while (a2 % 10 >= b2 % 10 || a2 - b2 < 10);
  return [
    num(`${a1} - ${b1} = ?`, a1 - b1, { hint: 'Pide prestada 1 decena a las decenas.' }),
    num(`${a2} - ${b2} = ?`, a2 - b2, { hint: 'Si no alcanzan las unidades, pide prestada una decena.' }),
    num('Tenía 53 🍬 y regalé 28. ¿Cuántos dulces me quedan?', 25, { explanation: '53 - 28 = 25 dulces.' }),
    choose('¿Cuál resta da 27?', '52 - 25', ['52 - 26', '52 - 35', '62 - 25'], { explanation: '52 - 25 = 27.' }),
    num('70 - 36 = ?', 34, { hint: '70 = 7 decenas. Pide prestada una: 10 - 6 = 4.' }),
    num('Había 64 🌸 y se cortaron 19. ¿Cuántas flores quedan?', 45, { explanation: '64 - 19 = 45 flores.' }),
  ];
}

function grade2(): CourseLevel {
  return makeLevel(C, 2, { title: 'Números hasta el 100', description: 'Decenas, unidades, sumas con llevadas y restas prestando.', icon: '💯' }, [
    makeLesson(C, 2, 1, 'Decenas y unidades', '🔟', g2PlaceValue()),
    makeLesson(C, 2, 2, 'Sumas con llevadas', '➕', g2Addition()),
    makeLesson(C, 2, 3, 'Restas prestando', '➖', g2Subtraction()),
  ]);
}

/* ───────────────────────── 3.° grado ───────────────────────── */

function g3Tables1(): Exercise[] {
  const r = seededRandom(301);
  const a = randInt(r, 2, 5);
  const b = randInt(r, 3, 9);
  const ca = randInt(r, 2, 5);
  const cb = randInt(r, 3, 8);
  const d = randInt(r, 2, 5);
  const e = randInt(r, 3, 9);
  return [
    num(`${a} × ${b} = ?`, a * b, { hint: `Piensa en ${a} grupos de ${b}.`, explanation: `${a} × ${b} = ${a * b}.` }),
    num(`En cada caja hay ${cb} 🍪. ¿Cuántas galletas hay en ${ca} cajas?`, ca * cb, {
      explanation: `${ca} × ${cb} = ${ca * cb} galletas.`,
    }),
    num(`4 × ? = 28`, 7, { hint: '¿Qué número multiplicado por 4 da 28?' }),
    choose('¿Cuál multiplicación da 24?', '4 × 6', ['4 × 5', '3 × 6', '5 × 5'], { explanation: '4 × 6 = 24.' }),
    num('2 + 2 + 2 + 2 + 2 + 2 = ?', 12, { hint: 'Es como multiplicar 2 × 6.' }),
    num(`${d} × ${e} = ?`, d * e),
  ];
}

function g3Tables2(): Exercise[] {
  const r = seededRandom(302);
  const a = randInt(r, 6, 9);
  const b = randInt(r, 3, 8);
  return [
    num('6 × 7 = ?', 42, { explanation: '6 × 7 = 42.' }),
    num(`${a} × ${b} = ?`, a * b),
    num('9 × 6 = ?', 54),
    num('7 × 7 = ?', 49, { hint: '7 × 7 es el doble de 7 × 3 más 7 × 4.' }),
    num('Hay 8 🌳 y en cada uno hay 9 🍎. ¿Cuántas manzanas hay en total?', 72, { explanation: '8 × 9 = 72 manzanas.' }),
    num('? × 6 = 48', 8, { hint: 'Piensa: 6 × 8 = 48.' }),
  ];
}

function g3Division(): Exercise[] {
  return [
    num('12 🍪 se reparten en partes iguales entre 3 amigos. ¿Cuántas galletas recibe cada uno?', 4, {
      explanation: '12 ÷ 3 = 4 galletas para cada uno.',
    }),
    num('20 ÷ 4 = ?', 5, { hint: '¿Cuántas veces cabe 4 en 20?' }),
    num('Hay 24 🖍️ y se forman 6 grupos iguales. ¿Cuántos crayones tiene cada grupo?', 4, { explanation: '24 ÷ 6 = 4.' }),
    choose('¿Cuál división da 5?', '35 ÷ 7', ['35 ÷ 5', '32 ÷ 8', '30 ÷ 5'], { explanation: '35 ÷ 7 = 5.' }),
    num('? ÷ 3 = 7', 21, { hint: 'Piensa: 3 × 7 = ?' }),
    num('Una bolsa tiene 45 🍬 y se reparten entre 5 amigos. ¿Cuántos dulces recibe cada uno?', 9, {
      explanation: '45 ÷ 5 = 9 dulces.',
    }),
  ];
}

function grade3(): CourseLevel {
  return makeLevel(C, 3, { title: 'Multiplicación y división', description: 'Tablas de multiplicar y repartos en partes iguales.', icon: '✖️' }, [
    makeLesson(C, 3, 1, 'Tablas del 2, 3, 4 y 5', '✖️', g3Tables1()),
    makeLesson(C, 3, 2, 'Tablas del 6, 7, 8 y 9', '✖️', g3Tables2()),
    makeLesson(C, 3, 3, 'Reparto en partes iguales', '➗', g3Division()),
  ]);
}

/* ───────────────────────── 4.° grado ───────────────────────── */

function g4FractionsIntro(): Exercise[] {
  return [
    choose('En una pizza de 8 partes iguales, Ana comió 3. ¿Qué fracción comió?', '3/8', ['8/3', '3/5', '5/8'], {
      explanation: 'El numerador son las partes que tomó (3) y el denominador el total de partes iguales (8).',
    }),
    choose('¿Cuál fracción es equivalente a 1/2?', '2/4', ['2/3', '1/4', '3/5'], {
      explanation: '2/4 es la mitad del entero, igual que 1/2.',
    }),
    choose('¿Cuál fracción es mayor: 3/5 o 4/5?', '4/5', ['3/5', 'Son iguales', 'No se puede saber'], {
      explanation: 'Si el denominador es el mismo, es mayor la fracción con mayor numerador.',
    }),
    choose('2/7 + 3/7 = ?', '5/7', ['5/14', '6/7', '2/7'], {
      explanation: 'Se suman los numeradores (2 + 3 = 5) y se conserva el denominador.',
    }),
    choose('5/6 - 2/6 = ?', '3/6', ['3/0', '7/6', '2/6'], {
      explanation: 'Se restan los numeradores (5 - 2 = 3) y se conserva el denominador.',
    }),
    choose('¿Cuál de estas fracciones es mayor que 1 entero?', '5/4', ['3/4', '4/4', '2/3'], {
      explanation: '5/4 es mayor que 1 porque el numerador (5) es mayor que el denominador (4).',
    }),
  ];
}

function g4FractionOps(): Exercise[] {
  return [
    choose('1/5 + 2/5 = ?', '3/5', ['3/10', '2/5', '1/10'], {
      explanation: '1 + 2 = 3. El denominador se mantiene: 3/5.',
    }),
    choose('3/8 + 1/8 = ?', '4/8', ['4/16', '3/8', '3/16'], {
      explanation: '3 + 1 = 4, así que queda 4/8. ¡Y 4/8 también se puede escribir como 1/2!',
    }),
    choose('5/6 - 2/6 = ?', '3/6', ['3/0', '7/6', '2/6'], {
      explanation: '5 - 2 = 3. El denominador sigue siendo 6: 3/6.',
    }),
    choose('7/9 - 4/9 = ?', '3/9', ['3/18', '11/9', '4/9'], {
      explanation: '7 - 4 = 3. El denominador sigue siendo 9: 3/9.',
    }),
    choose('Luis comió 2/8 de un pastel y Rosa comió 3/8. ¿Qué fracción del pastel comieron entre los dos?', '5/8', ['5/16', '1/8', '6/8'], {
      explanation: '2/8 + 3/8 = 5/8 del pastel.',
    }),
    choose('Tenía 6/10 de una jarra de chicha y tomé 2/10. ¿Qué fracción queda?', '4/10', ['4/0', '8/10', '2/10'], {
      explanation: '6/10 - 2/10 = 4/10. Queda menos de un entero.',
    }),
  ];
}

function g4Decimals(): Exercise[] {
  return [
    choose('¿Cómo se escribe 3 décimos?', '0.3', ['0.03', '3.0', '30'], { explanation: '3 décimos = 3/10 = 0.3.' }),
    choose('¿Cómo se escribe 25 centésimos?', '0.25', ['2.5', '0.025', '25'], { explanation: '25 centésimos = 25/100 = 0.25.' }),
    choose('0.4 + 0.3 = ?', '0.7', ['0.34', '0.12', '7'], { explanation: '4 décimos + 3 décimos = 7 décimos = 0.7.' }),
    choose('1.5 + 0.25 = ?', '1.75', ['1.30', '1.55', '2.75'], { explanation: '1.50 + 0.25 = 1.75.' }),
    choose('¿Qué número es mayor: 0.7 u 0.65?', '0.7', ['0.65', 'Son iguales'], {
      explanation: '0.7 es lo mismo que 0.70, y 0.70 es mayor que 0.65.',
    }),
    num('¿Cuántos centésimos hay en 0.25?', 25, { hint: '0.25 = 25/100.' }),
  ];
}

function grade4(): CourseLevel {
  return makeLevel(C, 4, { title: 'Fracciones y decimales', description: 'Partes de un todo, fracciones equivalentes y décimos.', icon: '🍕' }, [
    makeLesson(C, 4, 1, 'Fracciones: partes de un todo', '🍕', g4FractionsIntro()),
    makeLesson(C, 4, 2, 'Sumo y resto fracciones', '🧮', g4FractionOps()),
    makeLesson(C, 4, 3, 'Décimos y centésimos', '💧', g4Decimals()),
  ]);
}

/* ───────────────────────── 5.° grado ───────────────────────── */

function g5Decimals(): Exercise[] {
  return [
    choose('2.5 + 1.75 = ?', '4.25', ['4.20', '3.80', '4.75'], { hint: 'Alinea las comas decimales: 2.50 + 1.75.' }),
    choose('6.4 - 2.15 = ?', '4.25', ['4.35', '4.15', '3.25'], { explanation: '6.40 - 2.15 = 4.25.' }),
    choose('0.6 × 4 = ?', '2.4', ['0.24', '24', '2.04'], { explanation: '6 décimos × 4 = 24 décimos = 2.4.' }),
    choose('1.5 × 4 = ?', '6', ['0.6', '60', '4.5'], { explanation: '1.5 + 1.5 + 1.5 + 1.5 = 6.' }),
    choose('Un lápiz cuesta S/ 1.50. ¿Cuánto cuestan 3 lápices?', 'S/ 4.50', ['S/ 3.50', 'S/ 4.00', 'S/ 1.53'], {
      explanation: '1.50 × 3 = 4.50 soles.',
    }),
    num('7.2 ÷ 3 = ?', 2.4, { hint: '72 décimos ÷ 3 = 24 décimos.' }),
  ];
}

function g5Percentages(): Exercise[] {
  return [
    choose('¿Cuál es el 50% de 40?', '20', ['10', '30', '80'], { explanation: 'El 50% es la mitad: 40 ÷ 2 = 20.' }),
    choose('¿Cuál es el 10% de 70?', '7', ['10', '17', '35'], { explanation: 'El 10% es dividir entre 10: 70 ÷ 10 = 7.' }),
    choose('¿Cuál es el 25% de 80?', '20', ['25', '40', '60'], { explanation: 'El 25% es la cuarta parte: 80 ÷ 4 = 20.' }),
    num('En una clase de 20 estudiantes, el 50% son niñas. ¿Cuántas niñas hay?', 10, { explanation: '20 ÷ 2 = 10 niñas.' }),
    num('Un pantalón cuesta S/ 60 y tiene 10% de descuento. ¿Cuántos soles de descuento recibe?', 6, {
      explanation: '10% de 60 = 60 ÷ 10 = 6 soles.',
    }),
    choose('¿Qué porcentaje es 1 de cada 4?', '25%', ['14%', '40%', '50%'], {
      explanation: '1/4 es la cuarta parte de 100%, es decir, 25%.',
    }),
  ];
}

function g5Average(): Exercise[] {
  return [
    num('Notas: 12, 14 y 16. ¿Cuál es el promedio?', 14, { hint: 'Suma las notas y divide entre la cantidad de notas.' }),
    num('Tiempos: 10, 12, 14 y 16 minutos. ¿Cuál es el promedio?', 13, { hint: '10 + 12 + 14 + 16 = 52. Ahora divide entre 4.' }),
    num('Si 1 cuaderno cuesta S/ 4, ¿cuánto cuestan 5 cuadernos?', 20),
    num('Si 3 panes cuestan S/ 6, ¿cuánto cuesta 1 pan?', 2),
    choose('Si 2 entradas cuestan S/ 20, ¿cuánto cuestan 4 entradas?', 'S/ 40', ['S/ 30', 'S/ 22', 'S/ 80'], {
      explanation: 'El doble de entradas cuesta el doble: 20 × 2 = 40.',
    }),
    num('Un bus recorre 120 km en 2 horas. ¿Cuántos kilómetros recorre en 1 hora?', 60),
  ];
}

function grade5(): CourseLevel {
  return makeLevel(C, 5, { title: 'Decimales, porcentajes y datos', description: 'Operaciones decimales, porcentajes, promedios y proporcionalidad.', icon: '📊' }, [
    makeLesson(C, 5, 1, 'Operaciones con decimales', '🔢', g5Decimals()),
    makeLesson(C, 5, 2, 'Porcentajes sencillos', '💯', g5Percentages()),
    makeLesson(C, 5, 3, 'Promedio y proporcionalidad', '📊', g5Average()),
  ]);
}

export const matematica: Record<Grade, CourseLevel> = {
  1: grade1(),
  2: grade2(),
  3: grade3(),
  4: grade4(),
  5: grade5(),
};
