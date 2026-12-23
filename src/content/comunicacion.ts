import type { CourseLevel, Exercise, Grade } from '../types';
import { choose, fill, makeLesson, makeLevel, match, num, order } from './helpers';

const C = 'comunicacion' as const;

/* ───────────────────────── 1.° grado ───────────────────────── */

const g1: Exercise[][] = [
  [
    choose('¿Con qué vocal empieza la palabra «oso»?', 'o', ['a', 'e', 'u'], { explanation: '«Oso» empieza con la vocal o.' }),
    choose('¿Con qué vocal empieza la palabra «iglesia»?', 'i', ['e', 'a', 'u'], { explanation: '«Iglesia» empieza con la vocal i.' }),
    num('¿Cuántas sílabas tiene la palabra «casa»?', 2, { hint: 'Da una palmada por cada sílaba: ca-sa.' }),
    order('Ordena las letras para formar la palabra «sol»', ['s', 'o', 'l']),
    choose('¿Cuál palabra empieza igual que «mano»?', 'mapa', ['pato', 'nube', 'casa'], {
      explanation: '«Mano» y «mapa» empiezan con la sílaba ma-.',
    }),
  ],
  [
    num('¿Cuántas sílabas tiene la palabra «pelota»?', 3, { hint: 'Sepárala con palmadas: pe-lo-ta.' }),
    order('Ordena las sílabas para formar «ventana»', ['ven', 'ta', 'na']),
    choose('¿Cuál palabra tiene 2 sílabas?', 'gato', ['sol', 'mariposa', 'elefante'], { explanation: 'ga-to tiene dos sílabas.' }),
    match('Une cada palabra con su dibujo', [
      ['sol', '☀️'],
      ['luna', '🌙'],
      ['flor', '🌸'],
      ['pez', '🐟'],
    ]),
    choose('¿Con qué sílaba empieza la palabra «zapato»?', 'za', ['sa', 'ce', 'lla']),
    order('Ordena las sílabas para formar «escuela»', ['es', 'cue', 'la']),
  ],
  [
    choose('¿Dónde vivía el colibrí?', 'En un jardín', ['En una cueva', 'En el mar', 'En una montaña'], {
      passageTitle: 'El colibrí y la flor',
      passage:
        'Un colibrí muy pequeño vivía en un jardín. Cada mañana visitaba una flor roja y bebía su néctar. La flor, agradecida, le regalaba su aroma. Así, los dos se hacían compañía.',
    }),
    choose('¿Qué hacía el colibrí cada mañana?', 'Visitaba una flor roja', ['Buscaba un nido', 'Jugaba con un pez', 'Dormía en una hoja'], {
      passageTitle: 'El colibrí y la flor',
      passage:
        'Un colibrí muy pequeño vivía en un jardín. Cada mañana visitaba una flor roja y bebía su néctar. La flor, agradecida, le regalaba su aroma. Así, los dos se hacían compañía.',
    }),
    choose('¿Qué le regalaba la flor al colibrí?', 'Su aroma', ['Miel', 'Agua', 'Hojas'], {
      passageTitle: 'El colibrí y la flor',
      passage:
        'Un colibrí muy pequeño vivía en un jardín. Cada mañana visitaba una flor roja y bebía su néctar. La flor, agradecida, le regalaba su aroma. Así, los dos se hacían compañía.',
    }),
    choose('¿Qué quiere decir que los dos «se hacían compañía»?', 'Que se acompañaban', ['Que se peleaban', 'Que vivían lejos', 'Que tenían hambre'], {
      passageTitle: 'El colibrí y la flor',
      passage:
        'Un colibrí muy pequeño vivía en un jardín. Cada mañana visitaba una flor roja y bebía su néctar. La flor, agradecida, le regalaba su aroma. Así, los dos se hacían compañía.',
    }),
    order('Ordena la oración del cuento', ['El', 'colibrí', 'visita', 'una', 'flor', 'roja']),
    fill('Completa la oración con la palabra del cuento.', 'La flor le regalaba su', '.', ['aroma', 'nido', 'mar'], 0),
  ],
];

function grade1(): CourseLevel {
  return makeLevel(C, 1, { title: 'Primeras letras y palabras', description: 'Vocales, sílabas, rimas y un cuento cortito.', icon: '🔤' }, [
    makeLesson(C, 1, 1, 'Vocales y sonidos', '🅰️', g1[0]),
    makeLesson(C, 1, 2, 'Sílabas y palabras', '🧩', g1[1]),
    makeLesson(C, 1, 3, 'Leemos un cuento', '📚', g1[2]),
  ]);
}

/* ───────────────────────── 2.° grado ───────────────────────── */

const g2: Exercise[][] = [
  [
    choose('¿Cuál palabra es un sustantivo (un nombre)?', 'perro', ['correr', 'bonito', 'muy'], {
      explanation: 'Los sustantivos nombran personas, animales, cosas o lugares. «Perro» es un sustantivo.',
    }),
    choose('¿Cuál palabra es un adjetivo?', 'grande', ['mesa', 'Lima', 'saltar'], { explanation: 'El adjetivo dice cómo es el sustantivo: casa grande.' }),
    choose('En «La casa azul es grande», ¿cuál es el sustantivo?', 'casa', ['azul', 'grande', 'es']),
    choose('En «El perro juega en el parque», ¿cuál palabra es el verbo (la acción)?', 'juega', ['perro', 'parque', 'el']),
    match('Une cada sustantivo con un adjetivo que le quede bien', [
      ['nieve', 'fría'],
      ['sol', 'brillante'],
      ['elefante', 'enorme'],
      ['pluma', 'ligera'],
    ]),
    fill('Completa con el adjetivo adecuado.', 'El pastel está muy', '.', ['dulce', 'correr', 'rápidamente'], 0),
  ],
  [
    choose('Completa: «___ manzana está roja».', 'La', ['El', 'Los', 'Un'], { explanation: '«Manzana» es femenino singular: la manzana.' }),
    choose('Completa: «___ niños juegan en el patio».', 'Los', ['La', 'El', 'Las']),
    choose('¿Cuál es el plural de «lápiz»?', 'lápices', ['lápizes', 'lápises', 'lápiz'], {
      explanation: 'Las palabras terminadas en -z forman el plural con -ces: lápiz → lápices.',
    }),
    choose('¿Cuál es el plural de «flor»?', 'flores', ['flors', 'flora', 'floris']),
    order('Ordena las palabras para formar una oración', ['Las', 'estrellas', 'brillan', 'en', 'el', 'cielo']),
    choose('¿Cuál oración está escrita correctamente?', 'Los gatos duermen.', ['Los gato duermen.', 'La gatos duermen.', 'Los gatos duerme.']),
  ],
  [
    choose('¿Quién lloraba junto al camino?', 'Una llama', ['Un cóndor', 'Una alpaca', 'Un zorrito'], {
      passageTitle: 'El zorrito y la llama',
      passage:
        'Un zorrito andino encontró una llama llorando junto al camino. —¿Qué te pasa? —preguntó. —Perdí mi poncho de colores —respondió la llama. El zorrito, olfateando el suelo, siguió el rastro hasta un matorral. Allí estaba el poncho, enredado en unas ramas. La llama se puso muy feliz y compartió su lana para que el zorrito no pasara frío.',
    }),
    choose('¿Qué había perdido la llama?', 'Su poncho de colores', ['Su sombrero', 'Su comida', 'Su campana'], {
      passageTitle: 'El zorrito y la llama',
      passage:
        'Un zorrito andino encontró una llama llorando junto al camino. —¿Qué te pasa? —preguntó. —Perdí mi poncho de colores —respondió la llama. El zorrito, olfateando el suelo, siguió el rastro hasta un matorral. Allí estaba el poncho, enredado en unas ramas. La llama se puso muy feliz y compartió su lana para que el zorrito no pasara frío.',
    }),
    choose('¿Cómo encontró el zorrito el poncho?', 'Siguió el rastro olfateando el suelo', ['Preguntó a un pastor', 'Subió a una montaña', 'Cavó un hueco'], {
      passageTitle: 'El zorrito y la llama',
      passage:
        'Un zorrito andino encontró una llama llorando junto al camino. —¿Qué te pasa? —preguntó. —Perdí mi poncho de colores —respondió la llama. El zorrito, olfateando el suelo, siguió el rastro hasta un matorral. Allí estaba el poncho, enredado en unas ramas. La llama se puso muy feliz y compartió su lana para que el zorrito no pasara frío.',
    }),
    choose('¿Qué compartió la llama con el zorrito?', 'Su lana', ['Su poncho', 'Su comida', 'Una flauta'], {
      passageTitle: 'El zorrito y la llama',
      passage:
        'Un zorrito andino encontró una llama llorando junto al camino. —¿Qué te pasa? —preguntó. —Perdí mi poncho de colores —respondió la llama. El zorrito, olfateando el suelo, siguió el rastro hasta un matorral. Allí estaba el poncho, enredado en unas ramas. La llama se puso muy feliz y compartió su lana para que el zorrito no pasara frío.',
    }),
    choose('¿Qué nos enseña el cuento?', 'Que ayudar a los demás nos hace bien', ['Que es mejor no compartir', 'Que los ponchos son caros', 'Que no hay que caminar solo'], {
      passageTitle: 'El zorrito y la llama',
      passage:
        'Un zorrito andino encontró una llama llorando junto al camino. —¿Qué te pasa? —preguntó. —Perdí mi poncho de colores —respondió la llama. El zorrito, olfateando el suelo, siguió el rastro hasta un matorral. Allí estaba el poncho, enredado en unas ramas. La llama se puso muy feliz y compartió su lana para que el zorrito no pasara frío.',
    }),
    order('Ordena la oración del cuento', ['El', 'zorrito', 'siguió', 'el', 'rastro', 'del', 'poncho']),
  ],
];

function grade2(): CourseLevel {
  return makeLevel(C, 2, { title: 'Palabras, oraciones y cuentos', description: 'Sustantivos, adjetivos, plurales y comprensión lectora.', icon: '📝' }, [
    makeLesson(C, 2, 1, 'Sustantivos y adjetivos', '🏷️', g2[0]),
    makeLesson(C, 2, 2, 'Artículos y plurales', '🔠', g2[1]),
    makeLesson(C, 2, 3, 'Comprensión lectora', '📖', g2[2]),
  ]);
}

/* ───────────────────────── 3.° grado ───────────────────────── */

const LEYENDA =
  'Cuenta una leyenda que, hace muchos años, una niña llamada Sumaq cuidaba su rebaño de llamas en la montaña. Una noche vio que una estrella caía en una laguna y se apagaba. Sumaq bajó al agua y, con mucho cuidado, recogió la luz entre sus manos y la devolvió al cielo. Desde entonces, la laguna brilla de noche porque guarda el reflejo de las estrellas que la niña salvó.';

const g3: Exercise[][] = [
  [
    choose('¿Cuál es un sinónimo de «feliz»?', 'contento', ['triste', 'enojado', 'cansado'], {
      explanation: 'Los sinónimos significan casi lo mismo: feliz = contento.',
    }),
    choose('¿Cuál es un sinónimo de «casa»?', 'hogar', ['calle', 'jardín', 'pared']),
    choose('¿Cuál es un antónimo de «día»?', 'noche', ['mañana', 'tarde', 'sol'], { explanation: 'Los antónimos significan lo contrario: día ↔ noche.' }),
    choose('¿Cuál es un antónimo de «valiente»?', 'cobarde', ['fuerte', 'audaz', 'decidido']),
    fill('Elige el sinónimo de «largo».', 'El camino era muy', '.', ['extenso', 'corto', 'angosto'], 0),
    choose('«Subir» y «bajar» son palabras...', 'antónimas', ['sinónimas', 'adjetivos', 'sustantivos']),
  ],
  [
    choose('En «Los niños juegan en el parque», ¿cuál es el sujeto?', 'Los niños', ['juegan en el parque', 'en el parque', 'juegan'], {
      explanation: 'El sujeto indica quién realiza la acción.',
    }),
    choose('En «La llama come pasto en la sierra», ¿cuál es el predicado?', 'come pasto en la sierra', ['La llama', 'pasto', 'la sierra'], {
      explanation: 'El predicado dice qué hace el sujeto.',
    }),
    choose('En «Mi abuela prepara una sopa caliente», ¿cuál es el sujeto?', 'Mi abuela', ['prepara', 'una sopa caliente', 'una sopa']),
    choose('En «Las flores del jardín crecen rápido», ¿cuál es el núcleo del sujeto?', 'flores', ['jardín', 'crecen', 'rápido'], {
      explanation: 'El núcleo es la palabra más importante del sujeto: «flores».',
    }),
    order('Ordena la oración', ['Las', 'estrellas', 'brillan', 'en', 'la', 'noche']),
    fill('Completa con un predicado adecuado.', 'El río Amazonas', '.', ['corre por la selva', 'están cansados', 'muy alto'], 0),
  ],
  [
    choose('¿Quién cuidaba el rebaño de llamas?', 'Sumaq', ['Su madre', 'Un pastor', 'La estrella'], { passageTitle: 'La laguna de las estrellas', passage: LEYENDA }),
    choose('¿Qué vio Sumaq una noche?', 'Una estrella que caía en la laguna', ['Un cóndor que volaba', 'Una llama perdida', 'Un río que crecía'], {
      passageTitle: 'La laguna de las estrellas',
      passage: LEYENDA,
    }),
    choose('¿Qué hizo Sumaq con la luz de la estrella?', 'La devolvió al cielo', ['La escondió en su casa', 'La vendió en el pueblo', 'La enterró en la montaña'], {
      passageTitle: 'La laguna de las estrellas',
      passage: LEYENDA,
    }),
    choose('Según la leyenda, ¿por qué brilla la laguna de noche?', 'Porque guarda el reflejo de las estrellas', ['Porque tiene oro en el fondo', 'Porque la ilumina la luna llena', 'Porque hay linternas en la orilla'], {
      passageTitle: 'La laguna de las estrellas',
      passage: LEYENDA,
    }),
    choose('¿Qué palabra describe mejor a Sumaq?', 'Solidaria y cuidadosa', ['Miedosa y distraída', 'Egoísta y seria', 'Traviesa y desordenada'], {
      passageTitle: 'La laguna de las estrellas',
      passage: LEYENDA,
    }),
    choose('El texto es principalmente...', 'una leyenda', ['una receta', 'una noticia', 'unas instrucciones'], {
      explanation: 'Narra hechos fantásticos en un lugar real: es una leyenda.',
      passageTitle: 'La laguna de las estrellas',
      passage: LEYENDA,
    }),
  ],
];

function grade3(): CourseLevel {
  return makeLevel(C, 3, { title: 'Textos y significado', description: 'Sinónimos, antónimos, sujeto, predicado y una leyenda andina.', icon: '🔎' }, [
    makeLesson(C, 3, 1, 'Sinónimos y antónimos', '🔄', g3[0]),
    makeLesson(C, 3, 2, 'Sujeto y predicado', '🧱', g3[1]),
    makeLesson(C, 3, 3, 'Leyenda andina', '🌄', g3[2]),
  ]);
}

/* ───────────────────────── 4.° grado ───────────────────────── */

const ABEJAS =
  'Las abejas son insectos muy trabajadores. Viven en colmenas y se organizan en grupos: algunas cuidan a la reina, otras limpian y otras salen a buscar néctar. Al pasar de flor en flor, las abejas transportan polen y ayudan a que las plantas produzcan frutos. Sin ellas, muchos alimentos escasearían.';

const BOSQUE =
  'El bosque de niebla del Parque Nacional Yanachaga Chemillén amanece cubierto por una nube baja. Sus árboles están llenos de musgo y orquídeas, y el agua gotea desde las hojas. El oso de anteojos vive allí: es un animal tímido que se alimenta de frutos y bromelias.';

const g4: Exercise[][] = [
  [
    choose('Un texto que explica cómo preparar una ensalada de frutas es...', 'instructivo', ['narrativo', 'informativo', 'poético'], {
      explanation: 'Los textos instructivos dan pasos o indicaciones.',
    }),
    choose('Un cuento con personajes y hechos imaginarios es un texto...', 'narrativo', ['instructivo', 'informativo', 'expositivo']),
    choose('Una noticia que informa sobre las lluvias en Iquitos es un texto...', 'informativo', ['narrativo', 'instructivo', 'dramático']),
    match('Une cada tipo de texto con su propósito', [
      ['Receta', 'Indicar pasos'],
      ['Cuento', 'Narrar una historia'],
      ['Noticia', 'Informar un hecho'],
      ['Poema', 'Expresar sentimientos con ritmo'],
    ]),
    choose('¿Cuál de estos textos usaría palabras como «primero», «luego» y «finalmente»?', 'Una receta', ['Un poema', 'Una noticia', 'Un cuento de hadas'], {
      explanation: 'Son conectores de orden, típicos de las instrucciones.',
    }),
    choose('Las partes de una noticia son...', 'titular, entrada y cuerpo', ['personajes, nudo y desenlace', 'ingredientes y preparación', 'versos y estrofas']),
  ],
  [
    choose('¿Cuál es la idea principal del texto?', 'Las abejas son importantes para las plantas y los alimentos', ['Las abejas viven en colmenas de madera', 'La reina es la abeja más grande', 'Las flores tienen colores vivos'], {
      passageTitle: 'Las abejas',
      passage: ABEJAS,
      explanation: 'La idea principal resume de qué trata todo el texto.',
    }),
    choose('Según el texto, ¿qué pasaría si no hubiera abejas?', 'Muchos alimentos escasearían', ['Las flores crecerían más rápido', 'Habría más colmenas', 'Las plantas dejarían de necesitar agua'], {
      passageTitle: 'Las abejas',
      passage: ABEJAS,
    }),
    choose('¿Qué significa que las abejas «se organizan en grupos»?', 'Que se reparten las tareas', ['Que se pelean por el néctar', 'Que vuelan todas al mismo tiempo', 'Que duermen todo el día'], {
      passageTitle: 'Las abejas',
      passage: ABEJAS,
    }),
    choose('¿Qué animal se menciona en el texto?', 'El oso de anteojos', ['El cóndor andino', 'El delfín rosado', 'La llama'], {
      passageTitle: 'El bosque de niebla',
      passage: BOSQUE,
    }),
    choose('Según el texto, el oso de anteojos es...', 'tímido y come frutos y bromelias', ['feroz y come carne', 'juguetón y come peces', 'grande y come insectos'], {
      passageTitle: 'El bosque de niebla',
      passage: BOSQUE,
    }),
    choose('¿Por qué se llama «bosque de niebla»?', 'Porque amanece cubierto por una nube baja', ['Porque siempre está seco', 'Porque nieva todo el año', 'Porque allí viven los osos'], {
      passageTitle: 'El bosque de niebla',
      passage: BOSQUE,
    }),
  ],
  [
    choose('¿Cuál palabra es aguda (la fuerza está en la última sílaba)?', 'camión', ['árbol', 'lápiz', 'música'], {
      explanation: 'La fuerza está en la última sílaba. «Camión» lleva tilde por terminar en -n.',
    }),
    choose('¿Cuál palabra es grave o llana (la fuerza está en la penúltima sílaba)?', 'árbol', ['sofá', 'café', 'música'], {
      explanation: 'ár-bol: la fuerza está en la penúltima sílaba.',
    }),
    choose('¿Cuál palabra es esdrújula (la fuerza está en la antepenúltima sílaba)?', 'música', ['reloj', 'cartel', 'papel']),
    choose('¿Cuál oración está bien escrita con sus tildes?', 'El árbol del parque es hermoso.', ['El arbol del parque es hermoso.', 'El árbol del párque es hermoso.', 'El arbol del párque es hermoso.']),
    num('¿En qué sílaba lleva la fuerza la palabra «lápiz»? (1 = última, 2 = penúltima, 3 = antepenúltima)', 2, {
      explanation: '«Lápiz» es una palabra grave: la fuerza está en la penúltima sílaba.',
    }),
    choose('Las palabras esdrújulas siempre llevan tilde. ¿Cuál está escrita correctamente?', 'pájaro', ['pajaro', 'pajaró', 'pajáro'], {
      explanation: 'pá-ja-ro: la tilde va en la antepenúltima sílaba.',
    }),
  ],
];

function grade4(): CourseLevel {
  return makeLevel(C, 4, { title: 'Textos que informan', description: 'Tipos de texto, idea principal, inferencias y tildes.', icon: '📰' }, [
    makeLesson(C, 4, 1, 'Tipos de texto', '🗂️', g4[0]),
    makeLesson(C, 4, 2, 'Idea principal e inferencia', '💡', g4[1]),
    makeLesson(C, 4, 3, 'Acentuación: agudas, graves y esdrújulas', '✍️', g4[2]),
  ]);
}

/* ───────────────────────── 5.° grado ───────────────────────── */

const QUECHUA =
  'El quechua es una de las lenguas originarias más habladas del Perú y de Sudamérica. Se habla desde antes del Imperio Inca y se extendió por los Andes gracias a las rutas y al comercio. Hoy millones de personas lo usan en sus casas, en el mercado y en la escuela. En el Perú existen 48 lenguas originarias: además del quechua, se hablan el aimara, el asháninka, el shipibo-konibo y muchas más. Cuidar estas lenguas es cuidar la historia, los conocimientos y la identidad de sus pueblos. Por eso, varias escuelas enseñan ahora en quechua y en castellano, y cada vez más jóvenes se sienten orgullosos de hablarlo.';

const g5: Exercise[][] = [
  [
    choose('¿Cuál es un hecho (algo que se puede comprobar)?', 'El Perú tiene tres regiones naturales.', ['El Perú es el país más hermoso del mundo.', 'La comida peruana es la más rica.', 'Viajar en tren es lo mejor.']),
    choose('¿Cuál de estas afirmaciones es una opinión?', 'La música criolla es la más alegre del mundo.', ['Lima es la capital del Perú.', 'El Inti Raymi se celebra en junio.', 'El ceviche lleva pescado.'], {
      explanation: 'Una opinión expresa lo que alguien piensa o siente; no se puede comprobar.',
    }),
    choose('En «La ciudad de Cusco es impresionante», la palabra «impresionante» expresa...', 'una opinión', ['un hecho comprobable', 'una fecha', 'una instrucción']),
    choose('¿Qué expresión nos avisa de que el autor da su opinión?', 'Creo que...', ['El libro tiene 20 páginas.', 'En 2020...', 'El agua hierve a 100 °C.']),
    choose('Un texto argumentativo sirve para...', 'defender una idea con razones', ['dar pasos para cocinar', 'narrar un cuento fantástico', 'describir solo un paisaje']),
    match('Une cada expresión con su tipo de enunciado', [
      ['El sol sale por el este.', 'Hecho: se puede comprobar'],
      ['Me encanta el helado.', 'Opinión: expresa un gusto'],
      ['¿Dónde vives?', 'Pregunta: pide información'],
      ['¡Qué rico helado!', 'Exclamación: expresa emoción'],
    ]),
  ],
  [
    choose('«Sus ojos eran dos luceros» es un ejemplo de...', 'metáfora', ['símil', 'personificación', 'hipérbole'], { explanation: 'La metáfora compara sin usar la palabra «como».' }),
    choose('«Es fuerte como un roble» es un ejemplo de...', 'símil o comparación', ['metáfora', 'personificación', 'rima'], { explanation: 'El símil compara usando «como».' }),
    choose('«El viento susurraba entre los árboles» es un ejemplo de...', 'personificación', ['símil', 'metáfora', 'hipérbole'], { explanation: 'Se dan cualidades humanas al viento.' }),
    choose('«Lloré ríos de lágrimas» es una...', 'hipérbole (exageración)', ['metáfora', 'personificación', 'onomatopeya']),
    choose('¿Cuál oración tiene una personificación?', 'La luna sonríe desde el cielo.', ['La luna es blanca.', 'La luna brilla como un faro.', 'La luna está llena.']),
    choose('«El reloj hace tic-tac» es un ejemplo de...', 'onomatopeya', ['metáfora', 'símil', 'personificación'], { explanation: 'La onomatopeya imita sonidos.' }),
  ],
  [
    choose('¿Cuál es la idea principal del texto?', 'El quechua es una lengua originaria valiosa que debemos cuidar', ['El quechua solo se habla en Cusco', 'Todas las escuelas del Perú enseñan en quechua', 'El Imperio Inca inventó el castellano'], {
      passageTitle: 'El quechua, una lengua con historia',
      passage: QUECHUA,
    }),
    choose('Según el texto, ¿cuántas lenguas originarias existen en el Perú?', '48', ['3', '12', '20'], { passageTitle: 'El quechua, una lengua con historia', passage: QUECHUA }),
    choose('¿Qué significa «originarias» en el texto?', 'Que nacieron en ese lugar', ['Que vienen de Europa', 'Que ya no se usan', 'Que se hablan solo en la ciudad'], {
      passageTitle: 'El quechua, una lengua con historia',
      passage: QUECHUA,
    }),
    choose('Se puede inferir que el autor del texto...', 'valora y respeta las lenguas originarias', ['quiere que desaparezcan', 'piensa que el quechua es inútil', 'solo habla inglés'], {
      passageTitle: 'El quechua, una lengua con historia',
      passage: QUECHUA,
    }),
    choose('¿Cuál de estas afirmaciones del texto es un hecho?', 'En el Perú existen 48 lenguas originarias.', ['El quechua es la lengua más hermosa.', 'Todos deberían hablar quechua.', 'Las escuelas bilingües son las mejores.'], {
      passageTitle: 'El quechua, una lengua con historia',
      passage: QUECHUA,
    }),
    choose('¿Para qué escribió el autor este texto?', 'Para informar y valorar las lenguas originarias del Perú', ['Para contar un cuento de hadas', 'Para vender un libro de quechua', 'Para dar instrucciones de cocina'], {
      passageTitle: 'El quechua, una lengua con historia',
      passage: QUECHUA,
    }),
  ],
];

function grade5(): CourseLevel {
  return makeLevel(C, 5, { title: 'Leer, opinar y crear', description: 'Hecho y opinión, recursos literarios y un artículo sobre el quechua.', icon: '🗣️' }, [
    makeLesson(C, 5, 1, 'Hecho y opinión', '⚖️', g5[0]),
    makeLesson(C, 5, 2, 'Recursos literarios', '🎭', g5[1]),
    makeLesson(C, 5, 3, 'El quechua y las lenguas del Perú', '🌎', g5[2]),
  ]);
}

export const comunicacion: Record<Grade, CourseLevel> = {
  1: grade1(),
  2: grade2(),
  3: grade3(),
  4: grade4(),
  5: grade5(),
};
