import type { CourseLevel, Exercise, Grade } from '../types';
import { choose, makeLesson, makeLevel, match, num, order } from './helpers';

const C = 'ciencias' as const;

/* ───────────────────────── 1.° grado ───────────────────────── */

const g1: Exercise[][] = [
  [
    match('Une cada sentido con la parte del cuerpo que lo hace posible', [
      ['Vista', 'Ojos'],
      ['Oído', 'Oídos'],
      ['Olfato', 'Nariz'],
      ['Gusto', 'Lengua'],
      ['Tacto', 'Piel'],
    ]),
    choose('¿Con qué parte del cuerpo escuchamos la música?', 'Con los oídos', ['Con los ojos', 'Con la nariz', 'Con la lengua']),
    choose('Si tocamos hielo y sentimos frío, usamos el sentido del...', 'tacto', ['gusto', 'olfato', 'oído']),
    choose('¿Con qué órgano vemos los colores?', 'Los ojos', ['Las manos', 'La piel', 'La lengua']),
    num('¿Cuántos sentidos tenemos?', 5, { hint: 'Vista, oído, olfato, gusto y tacto.' }),
  ],
  [
    choose('¿Cuál de estos es un ser vivo?', 'Un árbol', ['Una piedra', 'Una silla', 'Un lápiz'], {
      explanation: 'Los seres vivos nacen, crecen, se alimentan y se reproducen.',
    }),
    choose('¿Cuál de estos NO es un ser vivo?', 'Una nube', ['Un perro', 'Una planta', 'Un niño']),
    match('Une cada ser vivo con lo que necesita para vivir', [
      ['Planta', 'Agua y luz del sol'],
      ['Perro', 'Alimento y cariño'],
      ['Niño', 'Alimento, agua y descanso'],
      ['Pez', 'Agua limpia'],
    ]),
    choose('Los seres vivos crecen. ¿Cuál de estos crece?', 'Un gatito', ['Una pelota', 'Una cuchara', 'Un carro']),
    order('Ordena cómo crece una planta', ['Semilla', 'Brote', 'Planta con hojas', 'Flor']),
  ],
  [
    choose('¿Qué debes hacer antes de comer?', 'Lavarme las manos con agua y jabón', ['Correr', 'Mirar televisión', 'Comer dulces']),
    choose('¿Cuántas veces al día cepillamos nuestros dientes?', 'Al menos 2 veces', ['1 vez al mes', 'Nunca', 'Solo los domingos'], {
      explanation: 'Cepíllate después del desayuno y antes de dormir.',
    }),
    choose('¿Cuál es una comida saludable?', 'Frutas y verduras', ['Golosinas', 'Gaseosas', 'Papas fritas cada día']),
    match('Une cada hábito con su beneficio', [
      ['Lavarse las manos', 'Evita enfermedades'],
      ['Hacer deporte', 'Fortalece el cuerpo'],
      ['Comer frutas', 'Da vitaminas'],
      ['Dormir bien', 'Da energía'],
    ]),
    choose('Si me siento mal o tengo fiebre, debo...', 'Avisar a un adulto de confianza', ['Esconderlo', 'Seguir jugando sin decir nada', 'Tomar medicina sin permiso']),
  ],
];

function grade1(): CourseLevel {
  return makeLevel(C, 1, { title: 'Los seres vivos y yo', description: 'Mi cuerpo, los sentidos, los seres vivos y los hábitos saludables.', icon: '🌱' }, [
    makeLesson(C, 1, 1, 'Mi cuerpo y los sentidos', '👂', g1[0]),
    makeLesson(C, 1, 2, 'Seres vivos y no vivos', '🌳', g1[1]),
    makeLesson(C, 1, 3, 'Cuido mi cuerpo', '🧼', g1[2]),
  ]);
}

/* ───────────────────────── 2.° grado ───────────────────────── */

const g2: Exercise[][] = [
  [
    choose('¿Cuál es un animal doméstico?', 'El perro', ['El puma', 'El cóndor', 'El delfín rosado']),
    choose('¿Cuál es un animal silvestre del Perú?', 'El oso de anteojos', ['La vaca', 'El gallo', 'La oveja']),
    match('Une cada animal con lo que lo cubre', [
      ['Perro', 'Pelos'],
      ['Pez', 'Escamas'],
      ['Ave', 'Plumas'],
      ['Tortuga', 'Caparazón'],
    ]),
    choose('¿Qué necesitan los animales para vivir?', 'Alimento, agua y un lugar seguro', ['Solo juguetes', 'Dinero', 'Ropa']),
    num('¿Cuántas patas tiene un perro?', 4),
    choose('Los animales que nacen del vientre de su madre y toman leche se llaman...', 'mamíferos', ['aves', 'peces', 'insectos']),
  ],
  [
    match('Une cada parte de la planta con su función', [
      ['Raíz', 'Absorbe agua y sostiene'],
      ['Tallo', 'Transporta el agua'],
      ['Hoja', 'Fabrica el alimento'],
      ['Flor', 'Forma semillas y frutos'],
    ]),
    choose('¿Qué parte de la planta absorbe el agua del suelo?', 'La raíz', ['La flor', 'La hoja', 'El fruto']),
    choose('¿Qué necesitan las plantas para fabricar su alimento?', 'Luz del sol, agua y aire', ['Solo tierra seca', 'Dulces y galletas', 'Oscuridad total'], {
      explanation: 'Las plantas usan la luz del sol para fabricar su alimento.',
    }),
    order('Ordena el crecimiento de una planta de frijol', ['Semilla', 'Raíz', 'Tallo y hojas', 'Flores y vainas']),
    choose('¿Qué parte de la planta suele ser verde y atrapa la luz del sol?', 'La hoja', ['La raíz', 'La semilla', 'La corteza']),
    choose('Las plantas son seres vivos porque...', 'nacen, crecen, se alimentan y se reproducen', ['son de plástico', 'no cambian nunca', 'no necesitan agua']),
  ],
  [
    choose('¿Cuál de las 3R significa «volver a usar algo»?', 'Reutilizar', ['Reducir', 'Reciclar', 'Botar']),
    choose('Si llevo mi propia bolsa de tela al mercado, estoy...', 'Reduciendo la basura plástica', ['Contaminando más', 'Gastando más agua', 'Cortando árboles']),
    match('Une cada residuo con lo que podemos hacer con él', [
      ['Cáscara de plátano', 'Al compost'],
      ['Botella de plástico', 'A la recicladora'],
      ['Pila usada', 'Al contenedor especial'],
      ['Juguete en buen estado', 'A la caja de donaciones'],
    ]),
    choose('¿Qué hacemos para ahorrar agua al cepillarnos los dientes?', 'Cerrar el caño mientras nos cepillamos', ['Dejar el caño abierto', 'Usar más agua', 'Lavarnos con gaseosa']),
    choose('¿Cuál acción ayuda a cuidar los árboles?', 'Plantar y no quemar bosques', ['Prender fogatas en el bosque', 'Arrancar todas las hojas', 'Tirar basura en el río']),
    choose('¿Qué energía es limpia y viene del sol?', 'Energía solar', ['Petróleo', 'Carbón', 'Gasolina']),
  ],
];

function grade2(): CourseLevel {
  return makeLevel(C, 2, { title: 'Animales, plantas y ambiente', description: 'Animales, plantas y cómo cuidar nuestro ambiente.', icon: '🐾' }, [
    makeLesson(C, 2, 1, 'Animales domésticos y silvestres', '🐕', g2[0]),
    makeLesson(C, 2, 2, 'Plantas: partes y necesidades', '🌿', g2[1]),
    makeLesson(C, 2, 3, 'Cuidamos el ambiente', '♻️', g2[2]),
  ]);
}

/* ───────────────────────── 3.° grado ───────────────────────── */

const g3: Exercise[][] = [
  [
    choose('El hielo es agua en estado...', 'sólido', ['líquido', 'gaseoso', 'plasma'], { explanation: 'En estado sólido tiene forma y volumen propios.' }),
    choose('El vapor de agua que sale de una olla está en estado...', 'gaseoso', ['sólido', 'líquido', 'frío']),
    match('Une cada materia con su característica', [
      ['Piedra', 'Tiene forma propia'],
      ['Leche', 'Toma la forma del vaso'],
      ['Aire', 'Llena todo el espacio'],
    ]),
    choose('¿Qué le ocurre al agua cuando se congela?', 'Se convierte en hielo (sólido)', ['Se vuelve vapor', 'Desaparece', 'Se convierte en tierra']),
    choose('Al calentar agua líquida, se transforma en...', 'vapor de agua', ['hielo', 'arena', 'piedra']),
    choose('¿Cuál de estos materiales es sólido?', 'Una cuchara de metal', ['El jugo de naranja', 'El aire', 'La leche']),
  ],
  [
    choose('¿Cuál es una fuente natural de luz?', 'El Sol', ['Una linterna', 'Un foco', 'Una vela'], {
      explanation: 'El Sol es luz natural; la linterna, el foco y la vela son fuentes artificiales.',
    }),
    choose('¿Cómo viaja la luz?'  , 'En línea recta', ['Dando vueltas', 'Solo en círculos', 'No viaja']),
    choose('La sombra se forma cuando un objeto...', 'bloquea la luz', ['produce luz', 'es transparente', 'es muy pequeño']),
    choose('¿Cómo se produce el sonido?', 'Cuando un objeto vibra', ['Cuando un objeto se queda quieto', 'Cuando hace mucho frío', 'Cuando no hay aire']),
    match('Une cada objeto con su propiedad', [
      ['Espejo', 'Refleja la luz'],
      ['Ventana de vidrio', 'Deja pasar la luz'],
      ['Madera', 'No deja pasar la luz'],
      ['Tambor', 'Produce sonido al vibrar'],
    ]),
    order('Ordena cómo llega el sonido del tambor a tus oídos', ['El tambor vibra', 'El sonido viaja por el aire', 'Llega a tus oídos', 'Tu cerebro lo reconoce']),
  ],
  [
    choose('¿Qué máquina simple nos ayuda a levantar un objeto pesado con menos fuerza?', 'La palanca', ['La regla', 'El cuaderno', 'La esponja']),
    choose('Una rampa para subir una carretilla es un ejemplo de...', 'plano inclinado', ['palanca', 'torno', 'imán']),
    choose('¿Qué máquina simple usan las carretas para moverse más fácil?', 'La rueda', ['El imán', 'La vela', 'El espejo']),
    match('Une cada objeto con la máquina simple que usa', [
      ['Rampa', 'Plano inclinado'],
      ['Carretilla', 'Rueda y palanca'],
      ['Tornillo', 'Plano inclinado en espiral'],
      ['Polea de izaje', 'Polea'],
    ]),
    choose('¿Cuál herramienta funciona como una palanca para mover una piedra?', 'Una barra larga con un punto de apoyo', ['Una esponja', 'Un imán', 'Una cuerda sin apoyo']),
    choose('Si quieres diseñar una solución para transportar agua cuesta arriba, ¿qué haces primero?', 'Identificar el problema e imaginar varias ideas', ['Construir sin pensar', 'Rendirte', 'Copiar sin entender']),
  ],
];

function grade3(): CourseLevel {
  return makeLevel(C, 3, { title: 'Materia, luz y máquinas', description: 'Estados de la materia, luz, sonido y máquinas simples.', icon: '⚗️' }, [
    makeLesson(C, 3, 1, 'Estados de la materia', '🧊', g3[0]),
    makeLesson(C, 3, 2, 'La luz y el sonido', '💡', g3[1]),
    makeLesson(C, 3, 3, 'Máquinas simples', '🛠️', g3[2]),
  ]);
}

/* ───────────────────────── 4.° grado ───────────────────────── */

const g4: Exercise[][] = [
  [
    order('Ordena el recorrido de los alimentos', ['Boca', 'Esófago', 'Estómago', 'Intestino delgado', 'Intestino grueso']),
    choose('¿Dónde se absorben la mayoría de los nutrientes?', 'En el intestino delgado', ['En la boca', 'En el esófago', 'En el intestino grueso']),
    choose('¿Qué función tienen los dientes y la saliva?', 'Triturar y humedecer los alimentos', ['Absorber nutrientes', 'Transportar oxígeno', 'Producir insulina']),
    match('Une cada nutriente con un alimento rico en él', [
      ['Proteínas', 'Huevo y pescado'],
      ['Vitaminas', 'Frutas y verduras'],
      ['Carbohidratos', 'Papa y arroz'],
      ['Grasas saludables', 'Palta y aceitunas'],
    ]),
    choose('¿Cuál es un hábito que ayuda a una buena digestión?', 'Comer despacio y masticar bien', ['Comer corriendo', 'Tomar mucha gaseosa', 'Saltarse el desayuno']),
    choose('El estómago sirve para...', 'mezclar y digerir los alimentos con jugos gástricos', ['absorber el oxígeno', 'bombear la sangre', 'pensar']),
  ],
  [
    choose('¿Cuál es un ecosistema de la costa peruana?', 'Los manglares de Tumbes', ['El bosque de niebla', 'La puna', 'La selva baja']),
    choose('La puna, con pastos y lagunas de altura, pertenece a la región...', 'sierra', ['costa', 'selva', 'mar']),
    choose('¿Cuál es un ecosistema de la selva peruana?', 'La selva baja amazónica', ['El desierto costero', 'La puna', 'El mar frío']),
    order('Ordena la cadena alimenticia', ['Hojas de los árboles', 'Oruga', 'Pájaro', 'Halcón']),
    match('Une cada ser vivo con lo que hace en el ecosistema', [
      ['Planta', 'Produce su alimento'],
      ['Conejo', 'Come plantas'],
      ['Zorro', 'Come animales pequeños'],
      ['Hongo', 'Descompone restos'],
    ]),
    choose('¿Qué pasaría si desaparecieran los productores de un ecosistema?', 'Los consumidores no tendrían alimento', ['Habría más alimento', 'No cambiaría nada', 'Los animales fabricarían su alimento']),
  ],
  [
    choose('¿Qué energía obtenemos principalmente del Sol?', 'Energía solar (luz y calor)', ['Energía eléctrica del tomacorriente', 'Gasolina', 'Carbón']),
    choose('Una lámpara encendida transforma energía eléctrica en...', 'luz y calor', ['sonido y viento', 'agua', 'alimento']),
    choose('¿Cuál es una fuente de energía renovable?', 'El viento', ['El petróleo', 'El carbón', 'El gas natural']),
    match('Une cada objeto con la energía que usa', [
      ['Panel solar', 'Energía del Sol'],
      ['Molino de viento', 'Energía del viento'],
      ['Represa hidroeléctrica', 'Energía del agua'],
      ['Bicicleta', 'Energía de tu cuerpo'],
    ]),
    choose('¿Cuál acción ahorra energía eléctrica en casa?', 'Apagar las luces que no usamos', ['Dejar la TV encendida todo el día', 'Abrir la refrigeradora sin parar', 'Usar el ascensor para un piso']),
    choose('La energía no se crea ni se destruye, solo se...', 'transforma', ['desaparece para siempre', 'compra', 'inventa']),
  ],
];

function grade4(): CourseLevel {
  return makeLevel(C, 4, { title: 'Cuerpo, ecosistemas y energía', description: 'Sistema digestivo, ecosistemas del Perú y energía.', icon: '🌎' }, [
    makeLesson(C, 4, 1, 'Sistema digestivo y nutrición', '🥗', g4[0]),
    makeLesson(C, 4, 2, 'Ecosistemas del Perú', '🏞️', g4[1]),
    makeLesson(C, 4, 3, 'La energía y sus transformaciones', '⚡', g4[2]),
  ]);
}

/* ───────────────────────── 5.° grado ───────────────────────── */

const g5: Exercise[][] = [
  [
    choose('¿Cuántos planetas tiene el sistema solar?', '8', ['7', '9', '12'], {
      explanation: 'Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.',
    }),
    choose('¿Cuál es el movimiento que hace la Tierra alrededor del Sol?', 'Traslación', ['Rotación', 'Gravedad', 'Marea'], {
      explanation: 'La traslación dura aproximadamente 365 días y da origen a las estaciones.',
    }),
    choose('¿Cuánto tarda la Tierra en girar sobre su propio eje (rotación)?', 'Aproximadamente 24 horas', ['365 días', '30 días', '7 días']),
    choose('La rotación de la Tierra da origen a...', 'el día y la noche', ['las estaciones del año', 'la lluvia', 'los eclipses']),
    choose('¿Cuál es el planeta más cercano al Sol?', 'Mercurio', ['Venus', 'Tierra', 'Marte']),
    choose('La Luna es...', 'el satélite natural de la Tierra', ['un planeta enano', 'una estrella', 'un cometa']),
  ],
  [
    choose('¿Cuál es la unidad más pequeña de los seres vivos?', 'La célula', ['El órgano', 'El hueso', 'El átomo de hierro']),
    choose('¿Qué parte de la célula controla sus actividades y guarda la información genética?', 'El núcleo', ['La membrana', 'El citoplasma', 'La pared celular']),
    choose('¿Qué sistema transporta la sangre y el oxígeno por el cuerpo?', 'El sistema circulatorio', ['El sistema digestivo', 'El sistema óseo', 'El sistema nervioso']),
    match('Une cada órgano con su sistema', [
      ['Corazón', 'Circulatorio'],
      ['Pulmones', 'Respiratorio'],
      ['Estómago', 'Digestivo'],
      ['Cerebro', 'Nervioso'],
    ]),
    choose('¿Qué sistema nos permite mover el cuerpo gracias a los músculos y huesos?', 'El sistema locomotor', ['El sistema digestivo', 'El sistema circulatorio', 'El sistema reproductor']),
    choose('Las células se organizan formando...', 'tejidos, órganos y sistemas', ['solo rocas', 'nubes', 'minerales']),
  ],
  [
    choose('¿Qué gas retiene el calor en la atmósfera y aumenta con la quema de combustibles?', 'El dióxido de carbono (CO₂)', ['El oxígeno', 'El helio', 'El vapor de agua pura'], {
      explanation: 'El exceso de CO₂ y otros gases de efecto invernadero calienta el planeta.',
    }),
    choose('¿Cuál es una consecuencia del cambio climático en el Perú?', 'El derretimiento de los glaciares andinos', ['Más glaciares nuevos', 'Menos energía solar', 'Que desaparezca el viento']),
    choose('¿Cuál acción ayuda a frenar el cambio climático?', 'Usar transporte público, bicicleta o caminar', ['Quemar más bosques', 'Usar más autos individuales', 'Desperdiciar electricidad']),
    match('Une cada práctica con su beneficio', [
      ['Reciclar', 'Ahorra recursos y energía'],
      ['Sembrar árboles', 'Capturan CO₂ y dan sombra'],
      ['Ahorrar agua', 'Protege un recurso vital'],
      ['Usar energía solar', 'Reduce emisiones contaminantes'],
    ]),
    choose('El desarrollo sostenible busca...', 'satisfacer nuestras necesidades sin dañar a las futuras generaciones', ['usar todos los recursos ahora', 'prohibir la ciencia', 'crecer solo en las ciudades']),
    choose('Los glaciares de los Andes son importantes porque...', 'guardan agua dulce para muchas comunidades', ['producen petróleo', 'evitan los sismos', 'fabrican oxígeno']),
  ],
];

function grade5(): CourseLevel {
  return makeLevel(C, 5, { title: 'Tierra, vida y futuro', description: 'Sistema solar, célula y cambio climático.', icon: '🌍' }, [
    makeLesson(C, 5, 1, 'El sistema solar y la Tierra', '🪐', g5[0]),
    makeLesson(C, 5, 2, 'La célula y los sistemas del cuerpo', '🧬', g5[1]),
    makeLesson(C, 5, 3, 'Cambio climático y desarrollo sostenible', '🌳', g5[2]),
  ]);
}

export const ciencias: Record<Grade, CourseLevel> = {
  1: grade1(),
  2: grade2(),
  3: grade3(),
  4: grade4(),
  5: grade5(),
};
