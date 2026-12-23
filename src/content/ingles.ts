import type { CourseLevel, Exercise, Grade } from '../types';
import { choose, makeLesson, makeLevel, match, order, shuffleWithSeed } from './helpers';

const C = 'ingles' as const;

interface Vocab {
  en: string;
  es: string;
  emoji: string;
}

interface LessonSpec {
  title: string;
  icon: string;
  vocab: [Vocab, Vocab, Vocab, Vocab, Vocab];
  phrase: { en: string; es: string };
  phraseDistractors: [string, string];
}

function englishExercises(seed: string, spec: LessonSpec): Exercise[] {
  const [v0, v1, v2, v3, v4] = spec.vocab;

  const listeningWord = choose('Escucha y elige la palabra en español', v4.es, [v0.es, v1.es], {
    speak: v4.en,
    speakLang: 'en',
    listenOnly: true,
    explanation: `"${v4.en}" significa "${v4.es}".`,
  });

  const toEnglish = choose(`¿Cómo se dice «${v0.es}» en inglés?`, v0.en, [v2.en, v3.en], {
    explanation: `"${v0.es}" en inglés se dice "${v0.en}".`,
  });

  const emojiPick = choose(`¿Qué palabra en inglés corresponde a esta imagen? ${v1.emoji}`, v1.en, [v2.en, v3.en], {
    explanation: `${v1.emoji} ${v1.es} = ${v1.en}.`,
  });

  const matchPairs = match(
    'Une cada palabra en inglés con su significado en español',
    [
      [v0.en, v0.es],
      [v1.en, v1.es],
      [v2.en, v2.es],
      [v3.en, v3.es],
    ],
    { speakLang: 'en' },
  );

  const phraseTokens = spec.phrase.en.split(' ');
  const buildPhrase = order(`Ordena la oración en inglés: «${spec.phrase.es}»`, phraseTokens, {
    speak: spec.phrase.en,
    speakLang: 'en',
    explanation: `La oración correcta es: "${spec.phrase.en}".`,
  });
  // Las fichas se barajan de forma estable para que el orden no sea el de la respuesta.
  buildPhrase.tokens = shuffleWithSeed(phraseTokens, seed);

  const listeningPhrase = choose('Escucha la oración y elige su traducción', spec.phrase.es, spec.phraseDistractors, {
    speak: spec.phrase.en,
    speakLang: 'en',
    listenOnly: true,
    explanation: `"${spec.phrase.en}" significa "${spec.phrase.es}".`,
  });

  return [listeningWord, toEnglish, emojiPick, matchPairs, buildPhrase, listeningPhrase];
}

function englishLevel(grade: Grade, unit: { title: string; description: string; icon: string }, specs: LessonSpec[]): CourseLevel {
  const lessons = specs.map((spec, i) => makeLesson(C, grade, i + 1, spec.title, spec.icon, englishExercises(`${grade}-${i}`, spec)));
  return makeLevel(C, grade, unit, lessons);
}

export const ingles: Record<Grade, CourseLevel> = {
  1: englishLevel(1, { title: 'Hello! Primeras palabras', description: 'Saludos, colores y números del 1 al 5.', icon: '👋' }, [
    {
      title: 'Greetings: saludos',
      icon: '👋',
      vocab: [
        { en: 'hello', es: 'hola', emoji: '👋' },
        { en: 'goodbye', es: 'adiós', emoji: '👋' },
        { en: 'please', es: 'por favor', emoji: '🙏' },
        { en: 'thank you', es: 'gracias', emoji: '🙏' },
        { en: 'yes', es: 'sí', emoji: '✅' },
      ],
      phrase: { en: 'Hello, how are you?', es: 'Hola, ¿cómo estás?' },
      phraseDistractors: ['Adiós, hasta luego', 'Gracias, por favor'],
    },
    {
      title: 'Colors: los colores',
      icon: '🎨',
      vocab: [
        { en: 'red', es: 'rojo', emoji: '🔴' },
        { en: 'blue', es: 'azul', emoji: '🔵' },
        { en: 'yellow', es: 'amarillo', emoji: '🟡' },
        { en: 'green', es: 'verde', emoji: '🟢' },
        { en: 'orange', es: 'naranja', emoji: '🟠' },
      ],
      phrase: { en: 'The sky is blue', es: 'El cielo es azul' },
      phraseDistractors: ['La manzana es roja', 'La hoja es verde'],
    },
    {
      title: 'Numbers 1 to 5: números',
      icon: '🔢',
      vocab: [
        { en: 'one', es: 'uno', emoji: '1️⃣' },
        { en: 'two', es: 'dos', emoji: '2️⃣' },
        { en: 'three', es: 'tres', emoji: '3️⃣' },
        { en: 'four', es: 'cuatro', emoji: '4️⃣' },
        { en: 'five', es: 'cinco', emoji: '5️⃣' },
      ],
      phrase: { en: 'I have three apples', es: 'Tengo tres manzanas' },
      phraseDistractors: ['Tengo cinco libros', 'Tengo dos gatos'],
    },
  ]),
  2: englishLevel(2, { title: 'My world: mi mundo', description: 'Familia, animales y partes del cuerpo.', icon: '🌎' }, [
    {
      title: 'Family: la familia',
      icon: '👨‍👩‍👧',
      vocab: [
        { en: 'mother', es: 'madre', emoji: '👩' },
        { en: 'father', es: 'padre', emoji: '👨' },
        { en: 'sister', es: 'hermana', emoji: '👧' },
        { en: 'brother', es: 'hermano', emoji: '👦' },
        { en: 'grandmother', es: 'abuela', emoji: '👵' },
      ],
      phrase: { en: 'This is my family', es: 'Esta es mi familia' },
      phraseDistractors: ['Este es mi perro', 'Esta es mi escuela'],
    },
    {
      title: 'Animals: los animales',
      icon: '🐶',
      vocab: [
        { en: 'dog', es: 'perro', emoji: '🐶' },
        { en: 'cat', es: 'gato', emoji: '🐱' },
        { en: 'bird', es: 'pájaro', emoji: '🐦' },
        { en: 'fish', es: 'pez', emoji: '🐟' },
        { en: 'rabbit', es: 'conejo', emoji: '🐰' },
      ],
      phrase: { en: 'The cat is black', es: 'El gato es negro' },
      phraseDistractors: ['El perro es blanco', 'El pájaro es azul'],
    },
    {
      title: 'My body: mi cuerpo',
      icon: '🙂',
      vocab: [
        { en: 'head', es: 'cabeza', emoji: '🙂' },
        { en: 'hand', es: 'mano', emoji: '✋' },
        { en: 'eye', es: 'ojo', emoji: '👁️' },
        { en: 'ear', es: 'oreja', emoji: '👂' },
        { en: 'mouth', es: 'boca', emoji: '👄' },
      ],
      phrase: { en: 'I have two hands', es: 'Tengo dos manos' },
      phraseDistractors: ['Tengo dos ojos', 'Tengo una boca'],
    },
  ]),
  3: englishLevel(3, { title: 'My day: mi día', description: 'Comida, útiles del colegio y acciones.', icon: '🌤️' }, [
    {
      title: 'Food: los alimentos',
      icon: '🍎',
      vocab: [
        { en: 'apple', es: 'manzana', emoji: '🍎' },
        { en: 'bread', es: 'pan', emoji: '🍞' },
        { en: 'milk', es: 'leche', emoji: '🥛' },
        { en: 'rice', es: 'arroz', emoji: '🍚' },
        { en: 'water', es: 'agua', emoji: '💧' },
      ],
      phrase: { en: 'I like bread and milk', es: 'Me gusta el pan y la leche' },
      phraseDistractors: ['Me gusta el arroz y el agua', 'No me gusta la manzana'],
    },
    {
      title: 'School: el colegio',
      icon: '✏️',
      vocab: [
        { en: 'book', es: 'libro', emoji: '📚' },
        { en: 'pencil', es: 'lápiz', emoji: '✏️' },
        { en: 'ruler', es: 'regla', emoji: '📏' },
        { en: 'desk', es: 'escritorio', emoji: '🪑' },
        { en: 'bag', es: 'mochila', emoji: '🎒' },
      ],
      phrase: { en: 'My book is in the bag', es: 'Mi libro está en la mochila' },
      phraseDistractors: ['Mi lápiz es nuevo', 'La regla está en el escritorio'],
    },
    {
      title: 'Action words: acciones',
      icon: '🏃',
      vocab: [
        { en: 'run', es: 'correr', emoji: '🏃' },
        { en: 'jump', es: 'saltar', emoji: '🤸' },
        { en: 'read', es: 'leer', emoji: '📖' },
        { en: 'write', es: 'escribir', emoji: '✍️' },
        { en: 'sing', es: 'cantar', emoji: '🎤' },
      ],
      phrase: { en: 'I like to read and write', es: 'Me gusta leer y escribir' },
      phraseDistractors: ['Me gusta cantar y saltar', 'Me gusta correr y leer'],
    },
  ]),
  4: englishLevel(4, { title: 'Places and weather', description: 'Clima, lugares de la ciudad y ropa.', icon: '🏙️' }, [
    {
      title: 'Weather: el clima',
      icon: '☀️',
      vocab: [
        { en: 'sunny', es: 'soleado', emoji: '☀️' },
        { en: 'rainy', es: 'lluvioso', emoji: '🌧️' },
        { en: 'cloudy', es: 'nublado', emoji: '☁️' },
        { en: 'windy', es: 'ventoso', emoji: '🌬️' },
        { en: 'cold', es: 'frío', emoji: '❄️' },
      ],
      phrase: { en: 'Today is sunny and warm', es: 'Hoy está soleado y cálido' },
      phraseDistractors: ['Hoy está lluvioso y frío', 'Hoy está nublado y ventoso'],
    },
    {
      title: 'City places: la ciudad',
      icon: '🏫',
      vocab: [
        { en: 'school', es: 'escuela', emoji: '🏫' },
        { en: 'park', es: 'parque', emoji: '🌳' },
        { en: 'market', es: 'mercado', emoji: '🛒' },
        { en: 'hospital', es: 'hospital', emoji: '🏥' },
        { en: 'library', es: 'biblioteca', emoji: '📚' },
      ],
      phrase: { en: 'The market is near the park', es: 'El mercado está cerca del parque' },
      phraseDistractors: ['La escuela está cerca del hospital', 'La biblioteca está en el parque'],
    },
    {
      title: 'Clothes: la ropa',
      icon: '👕',
      vocab: [
        { en: 'shirt', es: 'camisa', emoji: '👕' },
        { en: 'pants', es: 'pantalón', emoji: '👖' },
        { en: 'shoes', es: 'zapatos', emoji: '👟' },
        { en: 'hat', es: 'sombrero', emoji: '👒' },
        { en: 'jacket', es: 'casaca', emoji: '🧥' },
      ],
      phrase: { en: 'I wear a hat and shoes', es: 'Uso un sombrero y zapatos' },
      phraseDistractors: ['Uso una camisa y casaca', 'Uso un pantalón y zapatos'],
    },
  ]),
  5: englishLevel(5, { title: 'My routines: mi día a día', description: 'Rutina diaria, emociones y el Perú en inglés.', icon: '⏰' }, [
    {
      title: 'Daily routine: rutina diaria',
      icon: '🌅',
      vocab: [
        { en: 'wake up', es: 'despertarse', emoji: '🌅' },
        { en: 'breakfast', es: 'desayuno', emoji: '🥣' },
        { en: 'school', es: 'escuela', emoji: '🏫' },
        { en: 'homework', es: 'tarea', emoji: '📝' },
        { en: 'sleep', es: 'dormir', emoji: '😴' },
      ],
      phrase: { en: 'I wake up and eat breakfast', es: 'Me despierto y desayuno' },
      phraseDistractors: ['Voy a la escuela y hago la tarea', 'Desayuno y luego duermo'],
    },
    {
      title: 'Feelings: las emociones',
      icon: '😊',
      vocab: [
        { en: 'happy', es: 'feliz', emoji: '😊' },
        { en: 'sad', es: 'triste', emoji: '😢' },
        { en: 'tired', es: 'cansado', emoji: '😴' },
        { en: 'angry', es: 'enojado', emoji: '😠' },
        { en: 'calm', es: 'tranquilo', emoji: '😌' },
      ],
      phrase: { en: 'I am happy and calm', es: 'Estoy feliz y tranquilo' },
      phraseDistractors: ['Estoy triste y cansado', 'Estoy enojado y cansado'],
    },
    {
      title: 'Peru in English: nuestro Perú',
      icon: '🇵🇪',
      vocab: [
        { en: 'mountain', es: 'montaña', emoji: '⛰️' },
        { en: 'jungle', es: 'selva', emoji: '🌳' },
        { en: 'coast', es: 'costa', emoji: '🏖️' },
        { en: 'river', es: 'río', emoji: '🏞️' },
        { en: 'corn', es: 'maíz', emoji: '🌽' },
      ],
      phrase: { en: 'Peru has coast, mountains and jungle', es: 'El Perú tiene costa, sierra y selva' },
      phraseDistractors: ['El Perú tiene ríos y lagos', 'Me gusta el maíz y la papa'],
    },
  ]),
};
