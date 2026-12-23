import type { CourseLevel, Exercise, Grade, TimelineEvent } from '../types';
import { choose, makeLesson, makeLevel, match, order } from './helpers';

const C = 'historia' as const;

/* ───────────────────────── 1.° grado ───────────────────────── */

const g1: Exercise[][] = [
  [
    choose('¿En qué región se encuentran el mar y el desierto costero?', 'Costa', ['Sierra', 'Selva', 'Puna']),
    choose('¿Cuál región se caracteriza por sus montañas y valles?', 'Sierra', ['Costa', 'Selva', 'Mar']),
    choose('¿Cuál es la región más extensa y húmeda del Perú?', 'Selva', ['Costa', 'Sierra', 'Puna']),
    match('Une cada región con un paisaje o lugar típico', [
      ['Costa', 'Playas y desiertos'],
      ['Sierra', 'Montañas y valles'],
      ['Selva', 'Bosques y ríos caudalosos'],
      ['Mar peruano', 'Rica pesca y diversidad'],
    ]),
    order('Ordena las regiones de oeste a este (del mar hacia la Amazonía)', ['Costa', 'Sierra', 'Selva']),
    choose('¿En qué región está la ciudad de Lima?', 'Costa', ['Sierra', 'Selva']),
  ],
  [
    choose('¿Cuáles son los colores de la bandera del Perú?', 'Rojo y blanco', ['Azul y blanco', 'Rojo y amarillo', 'Verde y blanco']),
    choose('¿Cuántas franjas tiene la bandera nacional?', '3', ['2', '4', '5'], { explanation: 'Roja, blanca y roja: tres franjas verticales.' }),
    choose('¿En qué símbolo patrio aparecen la vicuña, el árbol de la quina y la cornucopia?', 'El Escudo Nacional', ['La bandera', 'El Himno Nacional', 'La escarapela']),
    choose('¿Qué entonamos con respeto en las ceremonias de la escuela?', 'El Himno Nacional', ['Una canción de moda', 'El himno de otro país', 'Un reguetón']),
    match('Une cada símbolo con su característica', [
      ['Bandera', 'Rojo y blanco'],
      ['Escudo', 'Vicuña, quina y cornucopia'],
      ['Himno Nacional', 'Se canta con respeto'],
      ['Escarapela', 'Se usa en Fiestas Patrias'],
    ]),
    choose('¿Qué celebramos el 28 de julio?', 'La Independencia del Perú', ['La Navidad', 'El Año Nuevo', 'El Día de la Madre']),
  ],
  [
    choose('¿Qué fiesta andina se celebra en Cusco en honor al Sol?', 'El Inti Raymi', ['El Carnaval', 'La Vendimia', 'La Fiesta de San Juan']),
    choose('¿Qué fiesta se celebra en la selva peruana en junio, con bailes y el río?', 'La Fiesta de San Juan', ['El Inti Raymi', 'El Señor de los Milagros', 'La Vendimia']),
    choose('¿Qué plato es típico de la costa peruana?', 'El ceviche', ['La pachamanca', 'El juane', 'El rocoto relleno'], {
      explanation: 'El ceviche es pescado marinado en limón, típico de la costa.',
    }),
    match('Une cada tradición con la región donde es más conocida', [
      ['Inti Raymi', 'Cusco (sierra)'],
      ['Señor de los Milagros', 'Lima (costa)'],
      ['Fiesta de San Juan', 'Iquitos y la Amazonía (selva)'],
      ['Danza de las tijeras', 'Ayacucho (sierra)'],
    ]),
    choose('¿Qué lengua originaria se habla en los Andes peruanos?', 'El quechua', ['El japonés', 'El francés', 'El portugués']),
    choose('El Perú es un país diverso porque...', 'tiene muchas culturas, lenguas y tradiciones', ['tiene un solo baile', 'habla un solo idioma', 'solo tiene una región']),
  ],
];

const timeline1: TimelineEvent[] = [
  { year: 'Costa', title: 'Tierra de mar y desierto', text: 'Playas, desiertos y ciudades como Lima, Trujillo y Chiclayo.', emoji: '🌊' },
  { year: 'Sierra', title: 'Tierra de montañas', text: 'Cumbres, valles y ciudades como Cusco, Huancayo y Cajamarca.', emoji: '🏔️' },
  { year: 'Selva', title: 'Tierra de bosques y ríos', text: 'La región más extensa y húmeda. Ciudades como Iquitos y Pucallpa.', emoji: '🌳' },
  { year: 'Símbolos', title: 'Nuestros símbolos patrios', text: 'La bandera de rojo y blanco, el escudo y el Himno Nacional.', emoji: '🇵🇪' },
];

function grade1(): CourseLevel {
  return makeLevel(
    C,
    1,
    { title: 'Mi Perú, mi hogar', description: 'Las tres regiones, los símbolos patrios y nuestras tradiciones.', icon: '🇵🇪' },
    [
      makeLesson(C, 1, 1, 'Las tres regiones del Perú', '🗺️', g1[0]),
      makeLesson(C, 1, 2, 'Símbolos patrios', '🇵🇪', g1[1]),
      makeLesson(C, 1, 3, 'Fiestas y tradiciones', '🎉', g1[2]),
    ],
    timeline1,
  );
}

/* ───────────────────────── 2.° grado ───────────────────────── */

const g2: Exercise[][] = [
  [
    choose('¿Cómo se llamaban los grupos que viajaban de un lugar a otro buscando alimento?', 'Nómadas', ['Sedentarios', 'Agricultores', 'Arquitectos']),
    choose('¿Qué cambió cuando los humanos aprendieron a cultivar la tierra?', 'Se volvieron sedentarios y formaron aldeas', ['Viajaron más que antes', 'Dejaron de comer', 'Empezaron a navegar por el océano']),
    match('Une cada grupo con su forma de vida', [
      ['Nómadas', 'Viajaban para conseguir alimento'],
      ['Sedentarios', 'Vivían en aldeas junto a sus cultivos'],
      ['Cazadores', 'Usaban lanzas y flechas'],
      ['Pescadores', 'Usaban redes y anzuelos'],
    ]),
    choose('¿Cuál fue uno de los primeros animales domesticados en los Andes?', 'La llama', ['El elefante', 'El tigre', 'El delfín']),
    order('Ordena los pasos hacia el sedentarismo', [
      'Recolectaban y cazaban',
      'Descubrieron que las semillas germinaban',
      'Cultivaron plantas cerca de sus aldeas',
      'Construyeron casas y se quedaron a vivir',
    ]),
    choose('¿Qué significa «sedentario»?', 'Que vive en un lugar fijo', ['Que viaja siempre', 'Que vive en el mar', 'Que no come']),
  ],
  [
    choose('¿Dónde se encuentra Caral?', 'En el valle de Supe, al norte de Lima', ['En el Cusco', 'En el lago Titicaca', 'En la selva de Iquitos']),
    choose('¿Cuántos años de antigüedad tiene Caral, aproximadamente?', '5 000 años', ['500 años', '1 000 años', '10 millones de años']),
    choose('¿Qué construcción destaca en Caral?', 'La Pirámide Mayor y sus plazas ceremoniales', ['La Fortaleza del Real Felipe', 'Las líneas de Nazca', 'El templo de Chavín']),
    match('Une cada elemento de Caral con lo que era', [
      ['Pirámide Mayor', 'Edificio ceremonial'],
      ['Plazas circulares', 'Lugares de reunión'],
      ['Altar del Fuego Sagrado', 'Espacio ritual'],
      ['Flautas de hueso', 'Instrumentos musicales'],
    ]),
    choose('¿Por qué Caral es tan importante?', 'Es la ciudad más antigua conocida de América', ['Fue la capital del Imperio Inca', 'Fue fundada por los españoles', 'Es la ciudad más poblada del Perú']),
    choose('¿Qué actividad fue clave para construir Caral?', 'La agricultura y el trabajo organizado', ['La minería de oro', 'La navegación a vapor', 'La industria']),
  ],
  [
    choose('¿Cuál de estos fue uno de los primeros cultivos del antiguo Perú?', 'El algodón', ['El trigo', 'La soya', 'El café'], {
      explanation: 'El algodón se cultivó hace miles de años en los Andes y servía para redes y tejidos.',
    }),
    choose('¿Para qué usaban el algodón los pobladores de Caral?', 'Para hacer redes de pesca y tejidos', ['Para fabricar vidrio', 'Para hacer herramientas de metal', 'Para construir barcos de acero']),
    choose('El trueque consiste en...', 'intercambiar un producto por otro', ['comprar con dinero del banco', 'regalar todo sin recibir nada', 'guardar monedas de oro']),
    match('Une cada producto con su uso', [
      ['Algodón', 'Redes y tejidos'],
      ['Calabaza', 'Alimento'],
      ['Pescado', 'Comida de la costa'],
      ['Conchas marinas', 'Adornos e intercambio'],
    ]),
    choose('¿Qué cultivo andino es originario del Perú y hoy se come en muchos países?', 'La papa', ['El arroz', 'El trigo', 'La naranja']),
    choose('¿Qué podemos aprender de Caral y sus pobladores?', 'Que con organización y trabajo en equipo se logran grandes obras', ['Que no hay que colaborar', 'Que solo importa el oro', 'Que la agricultura no sirve']),
  ],
];

const timeline2: TimelineEvent[] = [
  { year: 'Hace 12 000 años', title: 'Primeros pobladores', text: 'Cazaban, pescaban y recolectaban frutos; eran nómadas.', emoji: '🚶' },
  { year: 'Hace 5 000 años', title: 'Ciudad Sagrada de Caral', text: 'En el valle de Supe se levantó la ciudad más antigua de América.', emoji: '🏛️' },
  { year: 'Hace 4 500 años', title: 'Tejidos y trueque', text: 'Cultivaban algodón para redes e intercambiaban productos.', emoji: '🧶' },
  { year: '2009', title: 'Patrimonio Mundial', text: 'Caral fue declarada Patrimonio de la Humanidad por la UNESCO.', emoji: '🌎' },
];

function grade2(): CourseLevel {
  return makeLevel(
    C,
    2,
    { title: 'Primeros pobladores y Caral', description: 'Nómadas, sedentarios y la ciudad sagrada de Caral.', icon: '🏛️' },
    [
      makeLesson(C, 2, 1, 'Nómadas y sedentarios', '🚶', g2[0]),
      makeLesson(C, 2, 2, 'Caral, la ciudad más antigua de América', '🏛️', g2[1]),
      makeLesson(C, 2, 3, 'Primeros cultivos y tejidos', '🌽', g2[2]),
    ],
    timeline2,
  );
}

/* ───────────────────────── 3.° grado ───────────────────────── */

const g3: Exercise[][] = [
  [
    choose('¿Dónde se construyó el templo de Chavín de Huántar?', 'En la sierra de Áncash', ['En la costa de Ica', 'En el Cusco', 'En la selva de Loreto']),
    choose('¿Qué escultura de piedra es el símbolo de Chavín?', 'El Lanzón monolítico', ['El torito de Pucará', 'La Portada del Sol', 'Las líneas de Nazca']),
    choose('¿Qué elaboraron los paracas con gran habilidad?', 'Mantos y textiles bordados', ['Espadas de acero', 'Barcos de hierro', 'Relojes de oro']),
    choose('¿Por qué son famosos los mantos de Paracas?', 'Por sus colores vivos y bordados complejos', ['Porque eran de plástico', 'Porque tenían mapas de Europa', 'Porque pesaban 100 kilos']),
    match('Une cada cultura con su ubicación principal', [
      ['Chavín', 'Áncash'],
      ['Paracas', 'Ica'],
      ['Moche', 'La Libertad'],
      ['Nazca', 'Pampas de Nazca'],
    ]),
    choose('Las culturas Chavín y Paracas se desarrollaron...', 'antes que los incas', ['después de los incas', 'en el siglo XXI', 'al mismo tiempo que los españoles']),
  ],
  [
    choose('¿Qué caracteriza a la cerámica moche?', 'Sus huacos retrato, con rostros muy realistas', ['Solo figuras geométricas', 'Estaba hecha de vidrio', 'Se pintaba solo de blanco']),
    choose('¿Dónde se encontró la tumba del Señor de Sipán?', 'En la costa norte del Perú', ['En la selva', 'En el Cusco', 'En el lago Titicaca']),
    choose('¿Qué son las líneas de Nazca?', 'Dibujos gigantes hechos en el desierto', ['Caminos incas en la montaña', 'Puentes colgantes', 'Textiles bordados']),
    choose('Uno de los geoglifos más famosos de Nazca representa...', 'un colibrí', ['un elefante', 'un pingüino', 'un oso polar']),
    match('Une cada cultura con su rasgo', [
      ['Moche', 'Huacos retrato y Señor de Sipán'],
      ['Nazca', 'Líneas y geoglifos en el desierto'],
      ['Chavín', 'Lanzón y arte en piedra'],
      ['Paracas', 'Mantos bordados'],
    ]),
    choose('¿Por qué los moches construyeron canales de riego?', 'Para llevar agua a sus cultivos en la costa desértica', ['Para navegar hasta Europa', 'Para hacer piscinas', 'Para apagar incendios forestales']),
  ],
  [
    choose('¿Cuál fue el primer gran imperio que se expandió por los Andes antes de los incas?', 'Wari', ['Nazca', 'Paracas', 'Chavín']),
    choose('¿Dónde estuvo el centro principal de Wari?', 'En Ayacucho', ['En Iquitos', 'En Lima', 'En Tacna']),
    choose('¿Qué construcción famosa pertenece a Tiahuanaco?', 'La Portada del Sol', ['Machu Picchu', 'La Pirámide Mayor de Caral', 'El Lanzón de Chavín']),
    match('Une cada cultura con un dato', [
      ['Wari', 'Primer imperio andino, con centro en Ayacucho'],
      ['Tiahuanaco', 'Cerca del lago Titicaca, con la Portada del Sol'],
      ['Moche', 'Señor de Sipán'],
      ['Nazca', 'Colibrí gigante en el desierto'],
    ]),
    choose('¿Qué tienen en común Wari y Tiahuanaco?', 'Ambas fueron grandes culturas andinas anteriores a los incas', ['Ambas estuvieron en la selva', 'Ambas fueron fundadas por españoles', 'Ambas construyeron barcos a vapor']),
    choose('El lago Titicaca, relacionado con Tiahuanaco, es...', 'el lago navegable más alto del mundo', ['el río más largo de América', 'un volcán activo', 'un desierto de arena']),
  ],
];

const timeline3: TimelineEvent[] = [
  { year: '≈ 1200 a. C.', title: 'Chavín', text: 'Templo de Chavín de Huántar y su arte en piedra.', emoji: '🗿' },
  { year: '≈ 700 a. C.', title: 'Paracas', text: 'Mantos bordados y necrópolis en la costa sur.', emoji: '🧵' },
  { year: '≈ 100 a. C. – 650 d. C.', title: 'Nazca', text: 'Geoglifos y cerámica policroma en la costa sur.', emoji: '🐒' },
  { year: '≈ 100 – 800 d. C.', title: 'Moche', text: 'Huacas, cerámica escultórica y el Señor de Sipán.', emoji: '🏺' },
  { year: '≈ 600 – 1100 d. C.', title: 'Wari y Tiahuanaco', text: 'Grandes ciudades y expansión por los Andes.', emoji: '🌄' },
];

function grade3(): CourseLevel {
  return makeLevel(
    C,
    3,
    { title: 'Culturas preincas', description: 'Chavín, Paracas, Moche, Nazca, Wari y Tiahuanaco.', icon: '🏺' },
    [
      makeLesson(C, 3, 1, 'Chavín y Paracas', '🗿', g3[0]),
      makeLesson(C, 3, 2, 'Moche y Nazca', '🏺', g3[1]),
      makeLesson(C, 3, 3, 'Wari y Tiahuanaco', '🌄', g3[2]),
    ],
    timeline3,
  );
}

/* ───────────────────────── 4.° grado ───────────────────────── */

const g4: Exercise[][] = [
  [
    choose('¿Dónde se originó el Imperio Inca?', 'En el valle del Cusco', ['En el valle de Supe', 'En el lago Titicaca', 'En la costa de Ica']),
    choose('¿Cómo se llamaba el imperio de los incas?', 'Tahuantinsuyo', ['Virreinato del Perú', 'República del Cusco', 'Reino de Quito']),
    choose('¿Qué significa «Tahuantinsuyo»?', 'Las cuatro regiones del mundo', ['La ciudad de oro', 'El ejército del Sol', 'La tierra de los españoles']),
    choose('¿Qué inca inició la gran expansión del imperio?', 'Pachacútec', ['Manco Cápac', 'Atahualpa', 'Túpac Amaru II'], {
      explanation: 'Pachacútec venció a los chancas y organizó el Tahuantinsuyo.',
    }),
    match('Une cada nombre con su significado o función', [
      ['Sapa Inca', 'Máximo gobernante'],
      ['Cusco', 'Capital del imperio'],
      ['Chancas', 'Pueblo rival vencido por Pachacútec'],
      ['Inti', 'Dios del Sol'],
    ]),
    order('Ordena los hechos de la expansión inca', [
      'Los incas se establecen en el Cusco',
      'Pachacútec vence a los chancas',
      'El Tahuantinsuyo se expande por los Andes',
      'Huáscar y Atahualpa luchan por el trono',
    ]),
  ],
  [
    choose('¿Quién era la máxima autoridad del Tahuantinsuyo?', 'El Sapa Inca', ['El curaca', 'El chasqui', 'El virrey']),
    choose('¿Qué era el Qhapaq Ñan?', 'La gran red de caminos de los incas', ['Un templo del Sol', 'Un tipo de papa', 'Un libro de cuentas']),
    choose('¿Para qué usaban los incas los quipus?', 'Para registrar cuentas y datos con nudos', ['Para escribir poemas en español', 'Para cocinar alimentos', 'Para medir la lluvia']),
    choose('¿Quiénes eran los chasquis?', 'Mensajeros que corrían por los caminos para llevar noticias', ['Sacerdotes del templo', 'Artesanos de cerámica', 'Soldados españoles']),
    match('Une cada palabra con su significado', [
      ['Quipu', 'Cuerda con nudos para registrar datos'],
      ['Qhapaq Ñan', 'Red de caminos incas'],
      ['Chasqui', 'Mensajero inca'],
      ['Ayni', 'Trabajo recíproco entre familias'],
    ]),
    choose('¿Cómo se organizaba el trabajo en el imperio?', 'Con el ayni y la minka, ayudándose en comunidad', ['Con máquinas industriales', 'Solo con esclavos traídos de África', 'Pagando con billetes']),
  ],
  [
    choose('¿Qué técnica agrícola inca permitió cultivar en las laderas de las montañas?', 'Las andenes (terrazas)', ['Los invernaderos de plástico', 'Los tractores', 'Los puquios de Nazca']),
    choose('¿Cuál de estos alimentos fue domesticado en los Andes?', 'La quinua', ['El arroz', 'El trigo', 'La soya']),
    choose('¿Qué ciudadela inca es hoy Patrimonio de la Humanidad y maravilla del mundo?', 'Machu Picchu', ['Chan Chan', 'Caral', 'Nazca']),
    match('Une cada saber inca con su descripción', [
      ['Andenes', 'Terrazas para cultivar en la montaña'],
      ['Quipus', 'Cuerdas con nudos para contar'],
      ['Tejidos', 'Ropa con diseños andinos'],
      ['Puentes colgantes', 'Hechos de fibras vegetales para cruzar ríos'],
    ]),
    choose('¿Qué lengua originaria se fortaleció con el Tahuantinsuyo y se habla hasta hoy?', 'El quechua', ['El inglés', 'El francés', 'El alemán']),
    choose('Los muros incas como los de Machu Picchu se caracterizan por...', 'encajar sus piedras sin mortero con gran precisión', ['estar pegados con cemento moderno', 'ser de ladrillo cocido', 'ser de madera']),
  ],
];

const timeline4: TimelineEvent[] = [
  { year: '≈ 1200 d. C.', title: 'Origen en el Cusco', text: 'Los incas se establecen en el valle del Cusco.', emoji: '🏔️' },
  { year: '1438', title: 'Pachacútec inicia la expansión', text: 'Vence a los chancas y organiza el Tahuantinsuyo.', emoji: '👑' },
  { year: 'Siglo XV', title: 'Máximo esplendor', text: 'El imperio se extiende por gran parte de Sudamérica.', emoji: '🛤️' },
  { year: '1532 – 1533', title: 'Guerra civil y llegada europea', text: 'Huáscar y Atahualpa luchan por el trono; los españoles capturan a Atahualpa.', emoji: '⚔️' },
  { year: '1911', title: 'Machu Picchu para el mundo', text: 'Hiram Bingham da a conocer la ciudadela al mundo.', emoji: '🏞️' },
];

function grade4(): CourseLevel {
  return makeLevel(
    C,
    4,
    { title: 'El Imperio Inca', description: 'Origen, organización, caminos y saberes del Tahuantinsuyo.', icon: '☀️' },
    [
      makeLesson(C, 4, 1, 'Origen y expansión', '👑', g4[0]),
      makeLesson(C, 4, 2, 'Organización y caminos', '🛤️', g4[1]),
      makeLesson(C, 4, 3, 'Saberes y legados', '🌽', g4[2]),
    ],
    timeline4,
  );
}

/* ───────────────────────── 5.° grado ───────────────────────── */

const g5: Exercise[][] = [
  [
    choose('¿Qué fue el Virreinato del Perú?', 'El gobierno español que administró gran parte de Sudamérica desde Lima', ['Un imperio andino', 'Una república independiente', 'Una cultura preinca']),
    choose('¿En qué año se creó el Virreinato del Perú?', '1542', ['1492', '1821', '1879']),
    choose('¿Qué virrey organizó el virreinato con leyes llamadas Ordenanzas?', 'Francisco de Toledo', ['José de San Martín', 'Ramón Castilla', 'Túpac Amaru II']),
    choose('¿Cómo estaba organizada la sociedad colonial?', 'En grupos con distintos derechos según su origen', ['Todos tenían los mismos derechos', 'Solo había una clase social', 'No existía la desigualdad']),
    choose('¿Quién lideró la gran rebelión contra el dominio español en 1780?', 'Túpac Amaru II', ['Pachacútec', 'Simón Bolívar', 'Miguel Grau']),
    choose('¿Qué recurso fue muy importante para la economía del virreinato?', 'La minería de la plata, sobre todo en Potosí', ['El petróleo', 'La industria automotriz', 'El internet']),
  ],
  [
    choose('¿Quién proclamó la Independencia del Perú el 28 de julio de 1821?', 'José de San Martín', ['Simón Bolívar', 'Ramón Castilla', 'Túpac Amaru II']),
    choose('¿En qué plaza de Lima se proclamó la independencia?', 'En la Plaza Mayor', ['En el Parque de la Reserva', 'En la Costa Verde', 'En el Estadio Nacional']),
    choose('¿Qué batallas sellaron la independencia del Perú y de Sudamérica?', 'Junín y Ayacucho', ['Tarapacá y Arica', 'San Juan y Miraflores', 'Chavín y Caral'], {
      explanation: 'La batalla de Ayacucho (9 de diciembre de 1824) consolidó la independencia.',
    }),
    choose('¿Quién fue el libertador que dirigió la campaña final desde el norte?', 'Simón Bolívar', ['José de San Martín', 'Ramón Castilla', 'Andrés Avelino Cáceres']),
    match('Une cada personaje con su rol en la independencia', [
      ['José de San Martín', 'Proclamó la independencia en 1821'],
      ['Simón Bolívar', 'Dirigió la campaña de Junín y Ayacucho'],
      ['Micaela Bastidas', 'Líder indígena junto a Túpac Amaru II'],
      ['José Olaya', 'Pescador y mártir de la independencia'],
    ]),
    order('Ordena los hechos de la independencia', [
      'Rebelión de Túpac Amaru II (1780)',
      'Proclamación de la independencia (1821)',
      'Batalla de Ayacucho (1824)',
    ]),
  ],
  [
    choose('¿Qué significa que el Perú sea una república?', 'Que sus autoridades son elegidas por la ciudadanía y hay leyes para todos', ['Que gobierna un rey español', 'Que no existen leyes', 'Que solo vota una persona']),
    choose('¿Qué presidente abolió la esclavitud y consolidó la República en el siglo XIX?', 'Ramón Castilla', ['José de San Martín', 'Simón Bolívar', 'Miguel Grau']),
    choose('¿En qué guerra destacaron Miguel Grau y Francisco Bolognesi?', 'En la Guerra del Pacífico (1879–1883)', ['En la Guerra de la Independencia', 'En la Primera Guerra Mundial', 'En la conquista española']),
    choose('¿Qué héroe peruano comandó el monitor Huáscar?', 'Miguel Grau', ['Francisco Bolognesi', 'Andrés Avelino Cáceres', 'Túpac Amaru II']),
    choose('¿Por qué es valioso que el Perú sea un país diverso?', 'Porque convive una gran riqueza de culturas, lenguas y tradiciones que debemos respetar', ['Porque todos deben hablar una sola lengua', 'Porque la diversidad causa problemas', 'Porque solo una cultura es importante']),
    choose('¿Cuál es un derecho de todos los niños y niñas del Perú?', 'Ir a la escuela y ser protegidos', ['Trabajar en lugar de estudiar', 'No tener nombre', 'Ser discriminados']),
  ],
];

const timeline5: TimelineEvent[] = [
  { year: '1532', title: 'Llegada de los españoles', text: 'Francisco Pizarro funda San Miguel de Piura y captura a Atahualpa en Cajamarca.', emoji: '⛵' },
  { year: '1542', title: 'Se crea el Virreinato del Perú', text: 'El rey de España crea el virreinato con capital en Lima.', emoji: '👑' },
  { year: '1780', title: 'Rebelión de Túpac Amaru II', text: 'El cacique de Tinta se levanta contra el abuso colonial.', emoji: '✊' },
  { year: '28 de julio de 1821', title: 'Proclamación de la Independencia', text: 'José de San Martín proclama la independencia en Lima.', emoji: '🎉' },
  { year: '9 de diciembre de 1824', title: 'Batalla de Ayacucho', text: 'Con la victoria de Ayacucho se consolida la independencia.', emoji: '⚔️' },
  { year: '1879 – 1883', title: 'Guerra del Pacífico', text: 'El Perú enfrenta a Chile; destacan Miguel Grau y Francisco Bolognesi.', emoji: '🚢' },
  { year: 'Hoy', title: 'Un país diverso y democrático', text: 'El Perú republicano celebra su diversidad cultural y trabaja por la igualdad.', emoji: '🇵🇪' },
];

function grade5(): CourseLevel {
  return makeLevel(
    C,
    5,
    { title: 'Virreinato, Independencia y República', description: 'Del Virreinato del Perú a la República de hoy.', icon: '📜' },
    [
      makeLesson(C, 5, 1, 'El Virreinato del Perú', '👑', g5[0]),
      makeLesson(C, 5, 2, 'La Independencia', '🗽', g5[1]),
      makeLesson(C, 5, 3, 'El Perú republicano y diverso', '🇵🇪', g5[2]),
    ],
    timeline5,
  );
}

export const historia: Record<Grade, CourseLevel> = {
  1: grade1(),
  2: grade2(),
  3: grade3(),
  4: grade4(),
  5: grade5(),
};
