/* Mi Entreno - datos: implementos, grupos musculares y ejercicios */

const EQUIPO = [
  { id: 'manc', n: 'Mancuernas', i: 'ti-barbell' },
  { id: 'barra', n: 'Barra y discos', i: 'ti-barbell' },
  { id: 'kb', n: 'Kettlebell', i: 'ti-weight' },
  { id: 'tubo', n: 'Bandas con manijas', i: 'ti-line-dashed' },
  { id: 'mini', n: 'Mini bandas', i: 'ti-circle-dashed' },
  { id: 'cuerda', n: 'Cuerda de saltar', i: 'ti-jump-rope' },
  { id: 'saco', n: 'Saco de boxeo', i: 'ti-ball-boxing' },
  { id: 'mat', n: 'Colchoneta', i: 'ti-rectangle' },
  { id: 'bloques', n: 'Bloques de yoga', i: 'ti-box' },
  { id: 'banco', n: 'Banco o step', i: 'ti-armchair' },
  { id: 'silla', n: 'Silla firme o escalón', i: 'ti-stairs' },
  { id: 'dom', n: 'Barra de dominadas', i: 'ti-grip-horizontal' }
];

const GRUPOS = {
  pecho: 'Pecho', dorsal: 'Dorsal', trapecio: 'Trapecio', hombros: 'Hombros',
  biceps: 'Bíceps', triceps: 'Tríceps', antebrazos: 'Antebrazos',
  abdomen: 'Abdomen', oblicuos: 'Oblicuos', lumbar: 'Lumbar',
  gluteos: 'Glúteos', cuadriceps: 'Cuádriceps', isquios: 'Isquiotibiales',
  aductores: 'Aductores', gemelos: 'Gemelos', cardio: 'Cardio y funcional'
};

/* req: implementos necesarios (todos). 'alto' = banco o silla/escalón.
   d: dificultad 1 a 3. opts: u:'lado' (reps por lado), r: texto fijo de reps, nm: n.º de mancuernas */
const EJERCICIOS = [];
function E(id, n, g, req, d, musc, pasos, errores, opts) {
  EJERCICIOS.push(Object.assign({
    id, n, g, req, d, musc,
    pasos: pasos.split('|'), errores: errores.split('|')
  }, opts || {}));
}

/* PECHO */
E('flex_rod', 'Flexiones con rodillas apoyadas', 'pecho', [], 1, 'Pecho, hombros y tríceps',
  'Apoya las manos bajo los hombros y las rodillas en la colchoneta o el suelo|Mantén el cuerpo en línea recta de rodillas a cabeza|Baja el pecho hacia el suelo doblando los codos|Empuja para volver arriba sin bloquear los codos',
  'Dejar caer la cadera|Abrir los codos a los lados en vez de llevarlos a unos 45 grados del cuerpo');
E('flex_inc', 'Flexiones inclinadas con manos en superficie firme', 'pecho', ['alto'], 1, 'Pecho, hombros y tríceps',
  'Apoya las manos en el borde de una superficie firme que no se mueva|Estira el cuerpo en línea recta con los pies atrás|Baja el pecho hacia el borde y empuja para subir',
  'Usar una superficie inestable|Encoger los hombros hacia las orejas');
E('flex', 'Flexiones de brazos', 'pecho', [], 2, 'Pecho, hombros y tríceps',
  'Manos bajo los hombros, cuerpo recto desde la cabeza a los talones|Aprieta abdomen y glúteos|Baja el pecho casi hasta el suelo|Empuja hasta estirar los brazos sin bloquear los codos',
  'Hundir la cadera o subirla demasiado|Bajar solo medio recorrido');
E('flex_bloq', 'Flexiones con manos sobre bloques de yoga', 'pecho', ['bloques'], 3, 'Pecho, hombros y tríceps',
  'Pon los bloques firmes sobre la colchoneta, a la anchura de los hombros|Apoya las manos y estira el cuerpo en línea recta|Baja el pecho entre los bloques con control|Empuja para subir',
  'Bloques que se resbalan: usa colchoneta antideslizante|Dejar caer la cadera');
E('press_suelo', 'Press de pecho en el suelo con mancuernas', 'pecho', ['manc'], 1, 'Pecho, hombros y tríceps',
  'Acuéstate boca arriba con rodillas dobladas y las mancuernas sobre el pecho|Baja los codos hasta que toquen suavemente el suelo|Empuja las mancuernas hacia arriba hasta estirar los brazos|Baja con control',
  'Rebotar los codos contra el suelo|Arquear mucho la espalda', { nm: 2 });
E('press_banco', 'Press de pecho con mancuernas en banco', 'pecho', ['manc', 'banco'], 3, 'Pecho, hombros y tríceps',
  'Acuéstate en el banco con los pies firmes en el suelo|Parte con las mancuernas sobre el pecho y los brazos estirados|Baja hasta que los codos queden a la altura del pecho|Empuja hacia arriba sin chocar las mancuernas',
  'Levantar la cadera del banco|Usar más peso del que controlas sin ayuda', { nm: 2 });
E('aper_suelo', 'Aperturas con mancuernas en el suelo', 'pecho', ['manc'], 2, 'Pecho',
  'Acuéstate con las rodillas dobladas y las mancuernas arriba, codos apenas flexionados|Abre los brazos hasta que los codos toquen el suelo|Junta las mancuernas arriba como si abrazaras un árbol',
  'Estirar del todo los codos|Usar mucho peso: es un ejercicio de control', { nm: 2 });
E('press_banda', 'Press de pecho con banda', 'pecho', ['tubo'], 1, 'Pecho, hombros y tríceps',
  'Pasa la banda por la espalda, bajo las axilas, con una manija en cada mano|Parte con los codos doblados a la altura del pecho|Empuja las manos hacia delante hasta estirar los brazos|Vuelve despacio',
  'Soltar la banda de golpe al volver|Encoger los hombros');
E('press_barra_suelo', 'Press de suelo con barra', 'pecho', ['barra'], 3, 'Pecho, hombros y tríceps',
  'Acuéstate con las rodillas dobladas y la barra con discos al alcance|Toma la barra con agarre algo más ancho que los hombros|Baja hasta que los codos toquen el suelo|Empuja hacia arriba',
  'Cargar peso que no puedes sostener sin ayudante|No asegurar bien los discos en la barra');

/* DORSAL */
E('remo_inc', 'Remo inclinado con mancuernas', 'dorsal', ['manc'], 1, 'Dorsal, trapecio y bíceps',
  'De pie, dobla las rodillas e inclina el torso con la espalda recta|Deja las mancuernas colgando bajo los hombros|Lleva los codos hacia atrás, hacia las costillas|Baja con control',
  'Redondear la espalda|Tirar con los brazos en vez de con la espalda', { nm: 2 });
E('remo_uni', 'Remo a una mano apoyada en superficie firme', 'dorsal', ['manc', 'alto'], 2, 'Dorsal y bíceps',
  'Apoya una mano en la superficie firme y adelanta ese lado del cuerpo|Con la otra mano toma la mancuerna con el brazo estirado|Lleva el codo hacia la cadera|Baja despacio y cambia de lado',
  'Girar el torso al subir|Apoyarse en una superficie inestable', { u: 'lado', nm: 1 });
E('remo_banda', 'Remo sentada con banda', 'dorsal', ['tubo'], 1, 'Dorsal, trapecio y bíceps',
  'Siéntate con las piernas estiradas y pasa la banda por las plantas de los pies|Toma las manijas con la espalda recta|Tira los codos hacia atrás juntando los omóplatos|Vuelve despacio',
  'Echar el cuerpo hacia atrás|Encoger los hombros');
E('remo_barra', 'Remo con barra', 'dorsal', ['barra'], 3, 'Dorsal, trapecio y lumbar',
  'Con la barra delante, dobla rodillas y cadera con la espalda recta|Agarra la barra un poco más ancho que los hombros|Lleva la barra hacia el abdomen|Baja con control',
  'Redondear la espalda|Impulsarte con la cadera');
E('remo_kb', 'Remo con kettlebell', 'dorsal', ['kb'], 1, 'Dorsal y bíceps',
  'Inclina el torso con la espalda recta y apoya una mano en el muslo|Toma la kettlebell con la otra mano|Lleva el codo hacia atrás, cerca del cuerpo|Baja y cambia de lado',
  'Girar el cuerpo al subir|Subir el hombro hacia la oreja', { u: 'lado', nm: 1 });
E('dominadas', 'Dominadas', 'dorsal', ['dom'], 3, 'Dorsal y bíceps',
  'Cuélgate con agarre algo más ancho que los hombros|Aprieta el abdomen|Tira hasta que el mentón pase la barra|Baja hasta estirar los brazos',
  'Columpiarte para tomar impulso|No bajar del todo');
E('pullover', 'Pullover con mancuerna en el suelo', 'dorsal', ['manc'], 2, 'Dorsal y pecho',
  'Acuéstate con las rodillas dobladas y sostén una mancuerna con las dos manos sobre el pecho|Con los codos algo doblados, llévala hacia atrás por encima de la cabeza|Vuelve con control hasta el pecho',
  'Arquear la espalda|Bajar tanto que sientas molestia en los hombros', { nm: 1 });

/* TRAPECIO */
E('enc_manc', 'Encogimientos de hombros con mancuernas', 'trapecio', ['manc'], 1, 'Trapecio',
  'De pie, con una mancuerna en cada mano a los lados|Sube los hombros hacia las orejas sin doblar los codos|Mantén un instante y baja despacio',
  'Girar los hombros en círculos|Usar impulso de las piernas', { nm: 2 });
E('enc_banda', 'Encogimientos de hombros con banda', 'trapecio', ['tubo'], 1, 'Trapecio',
  'Pisa la banda con ambos pies y toma las manijas a los lados|Sube los hombros hacia las orejas|Baja despacio',
  'Doblar los codos|Inclinar la cabeza hacia delante');
E('enc_barra', 'Encogimientos de hombros con barra', 'trapecio', ['barra'], 2, 'Trapecio',
  'De pie, sostén la barra delante de los muslos con los brazos estirados|Sube los hombros hacia las orejas|Baja con control',
  'Doblar los codos|Echar la cabeza hacia delante');

/* HOMBROS */
E('press_mil', 'Press militar con mancuernas', 'hombros', ['manc'], 1, 'Hombros y tríceps',
  'De pie o sentado, lleva las mancuernas a la altura de los hombros|Aprieta el abdomen|Empuja hacia arriba hasta estirar los brazos|Baja hasta los hombros',
  'Arquear la zona lumbar|Dejar que los codos se vayan muy atrás', { nm: 2 });
E('elev_lat', 'Elevaciones laterales con mancuernas', 'hombros', ['manc'], 1, 'Hombros (parte lateral)',
  'De pie, mancuernas a los lados con los codos un poco doblados|Sube los brazos hacia los lados hasta la altura de los hombros|Baja despacio',
  'Subir más arriba de los hombros|Balancear el cuerpo para tomar impulso', { nm: 2 });
E('elev_front', 'Elevaciones frontales con mancuernas', 'hombros', ['manc'], 1, 'Hombros (parte frontal)',
  'De pie, mancuernas delante de los muslos|Sube un brazo estirado hasta la altura del hombro|Baja y alterna',
  'Echar el cuerpo hacia atrás|Subir por encima de los hombros', { u: 'lado', nm: 1 });
E('pajaro', 'Pájaros: elevaciones posteriores inclinada', 'hombros', ['manc'], 2, 'Hombros (parte posterior) y espalda alta',
  'Inclina el torso hacia delante con la espalda recta y las mancuernas colgando|Abre los brazos hacia los lados con los codos algo doblados|Junta los omóplatos arriba y baja despacio',
  'Redondear la espalda|Subir con impulso', { nm: 2 });
E('press_hom_banda', 'Press de hombros con banda', 'hombros', ['tubo'], 1, 'Hombros y tríceps',
  'Pisa la banda con ambos pies y lleva las manijas a la altura de los hombros|Empuja hacia arriba hasta estirar los brazos|Baja despacio',
  'Arquear la zona lumbar|Soltar la banda de golpe');
E('elev_lat_banda', 'Elevaciones laterales con banda', 'hombros', ['tubo'], 1, 'Hombros (parte lateral)',
  'Pisa la banda con ambos pies y toma las manijas a los lados|Sube los brazos hacia los lados hasta los hombros|Baja despacio',
  'Subir por encima de los hombros|Encoger los hombros');
E('pike', 'Flexiones en pica (pike)', 'hombros', [], 3, 'Hombros y tríceps',
  'Desde el suelo, sube la cadera formando una V invertida con manos y pies apoyados|Dobla los codos llevando la cabeza hacia el suelo entre las manos|Empuja para volver a la V',
  'Bajar con la cabeza muy rápido|Apoyarte en el cuello');
E('press_barra', 'Press militar con barra', 'hombros', ['barra'], 3, 'Hombros y tríceps',
  'De pie, lleva la barra a la altura de los hombros|Aprieta abdomen y glúteos|Empuja la barra hacia arriba pasando cerca de la cara|Baja con control',
  'Arquear la espalda|Cargar más peso del que controlas');

/* BÍCEPS */
E('curl', 'Curl de bíceps con mancuernas', 'biceps', ['manc'], 1, 'Bíceps',
  'De pie, mancuernas a los lados con las palmas hacia delante|Sube doblando los codos, sin moverlos del costado|Baja despacio hasta estirar los brazos',
  'Balancear el cuerpo|Subir los codos hacia delante', { nm: 2 });
E('curl_mart', 'Curl martillo con mancuernas', 'biceps', ['manc'], 1, 'Bíceps y antebrazos',
  'De pie, mancuernas a los lados con las palmas mirándose|Sube doblando los codos, sin moverlos|Baja despacio',
  'Balancear el cuerpo|Mover los hombros', { nm: 2 });
E('curl_barra', 'Curl de bíceps con barra', 'biceps', ['barra'], 2, 'Bíceps',
  'De pie, sostén la barra con agarre a la anchura de los hombros|Sube doblando los codos pegados al cuerpo|Baja con control',
  'Impulsarte con la espalda|Dejar caer la barra');
E('curl_banda', 'Curl de bíceps con banda', 'biceps', ['tubo'], 1, 'Bíceps',
  'Pisa la banda con ambos pies, manijas a los lados|Sube doblando los codos pegados al cuerpo|Baja despacio',
  'Balancear el cuerpo|Soltar la banda de golpe');

/* TRÍCEPS */
E('frances', 'Press francés con mancuernas en el suelo', 'triceps', ['manc'], 2, 'Tríceps',
  'Acuéstate con las rodillas dobladas, mancuernas con los brazos estirados sobre el pecho|Dobla solo los codos para llevar las mancuernas hacia la frente|Estira los brazos de nuevo',
  'Abrir los codos|Bajar con impulso', { nm: 2 });
E('ext_sobre', 'Extensión de tríceps sobre la cabeza', 'triceps', ['manc'], 1, 'Tríceps',
  'De pie, sostén una mancuerna con las dos manos sobre la cabeza|Dobla los codos llevándola detrás de la cabeza|Estira los brazos hacia arriba',
  'Abrir los codos hacia los lados|Arquear la espalda', { nm: 1 });
E('patada', 'Patada de tríceps con mancuerna', 'triceps', ['manc'], 1, 'Tríceps',
  'Inclina el torso con la espalda recta y el codo pegado al costado|Estira el brazo hacia atrás|Vuelve despacio y cambia de lado',
  'Mover el codo|Balancear el cuerpo', { u: 'lado', nm: 1 });
E('fondos', 'Fondos de tríceps en superficie firme', 'triceps', ['alto'], 2, 'Tríceps y hombros',
  'Apoya las manos en el borde de una superficie firme, con los pies adelante|Baja doblando los codos hacia atrás|Empuja hasta estirar los brazos',
  'Usar una superficie que se mueva|Bajar tanto que molesten los hombros');
E('ext_banda', 'Extensión de tríceps con banda sobre la cabeza', 'triceps', ['tubo'], 1, 'Tríceps',
  'Pisa un extremo de la banda y lleva la manija detrás de la cabeza con las dos manos|Estira los brazos hacia arriba|Vuelve despacio',
  'Abrir los codos|Arquear la espalda');
E('flex_diam', 'Flexiones diamante', 'triceps', [], 3, 'Tríceps y pecho',
  'En posición de flexión, junta las manos bajo el pecho formando un rombo|Baja con los codos cerca del cuerpo|Empuja para subir',
  'Abrir los codos|Dejar caer la cadera');

/* ANTEBRAZOS */
E('curl_muneca', 'Curl de muñeca con mancuerna', 'antebrazos', ['manc'], 1, 'Antebrazos',
  'Sentada, apoya el antebrazo sobre el muslo con la mano al borde y la palma hacia arriba|Dobla la muñeca subiendo la mancuerna|Baja despacio',
  'Mover el antebrazo|Usar demasiado peso', { u: 'lado', nm: 1 });
E('curl_inv', 'Curl inverso con mancuernas', 'antebrazos', ['manc'], 1, 'Antebrazos y bíceps',
  'De pie con las palmas hacia abajo|Sube doblando los codos pegados al cuerpo|Baja despacio',
  'Balancear el cuerpo|Doblar las muñecas', { nm: 2 });

/* ABDOMEN */
E('crunch', 'Abdominal corto (crunch)', 'abdomen', [], 1, 'Abdomen',
  'Acuéstate con las rodillas dobladas y las manos junto a las sienes|Sube los hombros del suelo contrayendo el abdomen|Baja sin apoyar del todo la cabeza',
  'Tirar del cuello con las manos|Subir todo el torso');
E('dead_bug', 'Bicho muerto (dead bug)', 'abdomen', [], 1, 'Abdomen profundo',
  'Acuéstate con los brazos arriba y las rodillas dobladas sobre la cadera|Baja a la vez un brazo y la pierna contraria sin despegar la espalda del suelo|Vuelve y cambia',
  'Arquear la espalda|Mover rápido', { u: 'lado' });
E('elev_pierna', 'Elevación de piernas tendida', 'abdomen', [], 2, 'Abdomen bajo',
  'Acuéstate con la espalda pegada al suelo y las piernas estiradas|Sube las piernas hasta la vertical|Baja despacio sin tocar el suelo',
  'Arquear la zona lumbar|Bajar con impulso');
E('bici', 'Bicicleta abdominal', 'abdomen', [], 1, 'Abdomen y oblicuos',
  'Acuéstate con las manos junto a las sienes y las piernas elevadas|Lleva un codo hacia la rodilla contraria mientras estiras la otra pierna|Alterna con control',
  'Tirar del cuello|Ir demasiado rápido', { u: 'lado' });
E('plancha_toque', 'Plancha con toque de hombro', 'abdomen', [], 2, 'Abdomen, hombros y core',
  'En posición de plancha alta con los pies algo separados|Toca el hombro contrario con una mano sin girar la cadera|Alterna',
  'Balancear la cadera|Hundir la zona lumbar', { u: 'lado' });
E('escalador', 'Escaladores (mountain climbers)', 'abdomen', [], 2, 'Abdomen y cardio',
  'En plancha alta, lleva una rodilla hacia el pecho|Cambia de pierna sin subir la cadera|Mantén el abdomen firme',
  'Subir demasiado la cadera|Perder el control por la velocidad', { u: 'lado' });

/* OBLICUOS */
E('giro_ruso', 'Giro ruso con mancuerna', 'oblicuos', ['manc'], 2, 'Oblicuos',
  'Siéntate con las rodillas dobladas y el torso inclinado hacia atrás|Sostén la mancuerna con las dos manos|Gira el torso hacia un lado y luego al otro',
  'Redondear la espalda|Mover solo los brazos y no el torso', { u: 'lado', nm: 1 });
E('giro_ruso_pc', 'Giro ruso sin peso', 'oblicuos', [], 1, 'Oblicuos',
  'Siéntate con las rodillas dobladas y el torso inclinado hacia atrás|Junta las manos|Gira el torso hacia un lado y luego al otro',
  'Redondear la espalda|Mover solo los brazos', { u: 'lado' });
E('toque_talon', 'Toque alterno de talones tendida', 'oblicuos', [], 1, 'Oblicuos',
  'Acuéstate con las rodillas dobladas y los pies en el suelo|Lleva la mano derecha hacia el talón derecho flexionando el costado|Vuelve al centro y cambia',
  'Tirar del cuello|Levantar los pies', { u: 'lado' });
E('lenador', 'Leñador con mancuerna', 'oblicuos', ['manc'], 2, 'Oblicuos y hombros',
  'De pie con la mancuerna sostenida con las dos manos junto a una cadera|Llévala en diagonal por encima del hombro contrario girando el torso|Vuelve con control y cambia de lado',
  'Girar solo los brazos|Hacerlo con impulso', { u: 'lado', nm: 1 });

/* LUMBAR */
E('superman', 'Superman', 'lumbar', [], 1, 'Lumbar y glúteos',
  'Acuéstate boca abajo con los brazos estirados adelante|Sube a la vez brazos y piernas del suelo|Baja despacio',
  'Subir demasiado y tensar el cuello|Mirar hacia delante en vez del suelo');
E('bird_dog', 'Perro de caza (bird-dog)', 'lumbar', [], 1, 'Lumbar, glúteos y core',
  'En cuatro apoyos con la espalda recta|Estira a la vez un brazo y la pierna contraria|Vuelve y cambia de lado',
  'Girar la cadera|Arquear la espalda', { u: 'lado' });
E('buenos_dias', 'Buenos días con barra liviana', 'lumbar', ['barra'], 3, 'Lumbar e isquiotibiales',
  'De pie con la barra liviana sobre los hombros|Lleva la cadera atrás con la espalda recta hasta sentir los muslos tensos|Vuelve a estar de pie',
  'Redondear la espalda|Usar demasiado peso');
E('buenos_dias_banda', 'Buenos días con banda', 'lumbar', ['tubo'], 2, 'Lumbar e isquiotibiales',
  'Pisa la banda y pasa el otro extremo sobre los hombros|Lleva la cadera atrás con la espalda recta|Vuelve arriba empujando la cadera adelante',
  'Redondear la espalda|Doblar mucho las rodillas');

/* GLÚTEOS */
E('puente', 'Puente de glúteo', 'gluteos', [], 1, 'Glúteos e isquiotibiales',
  'Acuéstate con las rodillas dobladas y los pies apoyados|Sube la cadera apretando los glúteos|Baja despacio sin apoyar del todo',
  'Arquear la zona lumbar|Empujar con los dedos de los pies');
E('puente_peso', 'Puente de glúteo con mancuerna o disco', 'gluteos', ['manc'], 1, 'Glúteos e isquiotibiales',
  'Acuéstate con las rodillas dobladas y una mancuerna sobre la cadera|Sujétala con las manos|Sube la cadera apretando los glúteos|Baja con control',
  'Arquear la zona lumbar|Dejar que el peso ruede', { nm: 1 });
E('puente_uni', 'Puente de glúteo a una pierna', 'gluteos', [], 2, 'Glúteos e isquiotibiales',
  'Acuéstate con una pierna doblada y la otra estirada en el aire|Sube la cadera apretando el glúteo|Baja despacio y cambia de pierna',
  'Girar la cadera|Perder la altura al subir', { u: 'lado' });
E('hip_thrust', 'Hip thrust con hombros en banco o step', 'gluteos', ['manc', 'banco'], 3, 'Glúteos',
  'Apoya la parte alta de la espalda en el banco con los pies firmes en el suelo|Pon una mancuerna sobre la cadera|Sube la cadera hasta formar una línea recta|Baja con control',
  'Arquear la zona lumbar arriba|Banco que se mueve', { nm: 1 });
E('patada_glut', 'Patada de glúteo en cuatro apoyos', 'gluteos', [], 1, 'Glúteos',
  'En cuatro apoyos con la espalda recta|Sube una pierna doblada hacia el techo|Baja sin apoyar la rodilla y repite',
  'Arquear la espalda|Girar la cadera', { u: 'lado' });
E('patada_mini', 'Patada de glúteo con mini banda', 'gluteos', ['mini'], 1, 'Glúteos',
  'En cuatro apoyos con la mini banda sobre las rodillas|Sube una pierna doblada contra la resistencia|Baja despacio',
  'Arquear la espalda|Girar la cadera', { u: 'lado' });
E('cam_lat', 'Caminata lateral con mini banda', 'gluteos', ['mini'], 1, 'Glúteos medios',
  'De pie con la mini banda sobre las rodillas y las rodillas algo dobladas|Da pasos laterales manteniendo la tensión|Cambia de dirección en la siguiente serie',
  'Juntar los pies entre pasos|Inclinar el torso', { u: 'lado', r: '12 pasos' });

/* CUÁDRICEPS */
E('sent', 'Sentadilla con peso corporal', 'cuadriceps', [], 1, 'Cuádriceps y glúteos',
  'Pies a la anchura de los hombros|Lleva la cadera atrás y abajo como si te sentaras|Baja hasta donde mantengas la espalda recta|Empuja con los talones para subir',
  'Despegar los talones|Meter las rodillas hacia dentro');
E('sent_copa', 'Sentadilla copa con mancuerna', 'cuadriceps', ['manc'], 1, 'Cuádriceps y glúteos',
  'Sostén la mancuerna con las dos manos contra el pecho|Baja con la espalda recta y las rodillas hacia fuera|Empuja con los talones para subir',
  'Redondear la espalda|Despegar los talones', { nm: 1 });
E('sent_kb', 'Sentadilla copa con kettlebell', 'cuadriceps', ['kb'], 1, 'Cuádriceps y glúteos',
  'Sostén la kettlebell por las asas contra el pecho|Baja con la espalda recta y las rodillas hacia fuera|Empuja con los talones para subir',
  'Redondear la espalda|Dejar caer los codos', { nm: 1 });
E('sent_banda', 'Sentadilla con banda bajo los pies', 'cuadriceps', ['tubo'], 2, 'Cuádriceps y glúteos',
  'Pisa la banda con ambos pies y sostén las manijas a la altura de los hombros|Baja con la espalda recta|Empuja para subir',
  'Meter las rodillas hacia dentro|Soltar la banda de golpe');
E('sent_mini', 'Sentadilla con mini banda sobre las rodillas', 'cuadriceps', ['mini'], 1, 'Cuádriceps y glúteos',
  'Coloca la mini banda sobre las rodillas|Baja empujando las rodillas hacia fuera contra la banda|Sube empujando con los talones',
  'Dejar que las rodillas se junten|Despegar los talones');
E('estoc', 'Estocadas alternadas', 'cuadriceps', [], 1, 'Cuádriceps y glúteos',
  'De pie, da un paso largo hacia delante|Baja la rodilla de atrás hacia el suelo sin tocarlo|Empuja con la pierna de delante para volver|Alterna',
  'Pasos demasiado cortos|Que la rodilla de delante pase mucho de los dedos del pie', { u: 'lado' });
E('estoc_manc', 'Estocadas con mancuernas', 'cuadriceps', ['manc'], 2, 'Cuádriceps y glúteos',
  'De pie con una mancuerna en cada mano a los lados|Da un paso largo hacia delante y baja la rodilla de atrás|Empuja para volver y alterna',
  'Inclinar el torso|Pasos muy cortos', { u: 'lado', nm: 2 });
E('bulgara', 'Sentadilla búlgara con el pie trasero en superficie firme', 'cuadriceps', ['alto'], 2, 'Cuádriceps y glúteos',
  'Pon el empeine de un pie sobre la superficie firme detrás de ti|Da un paso adelante con la otra pierna|Baja doblando la rodilla de delante|Sube empujando con el pie de delante',
  'Pie delantero demasiado cerca|Superficie inestable', { u: 'lado' });
E('bulgara_manc', 'Sentadilla búlgara con mancuernas', 'cuadriceps', ['alto', 'manc'], 3, 'Cuádriceps y glúteos',
  'Pon el empeine de un pie sobre la superficie firme detrás de ti y sostén mancuernas a los lados|Baja doblando la rodilla de delante|Sube empujando con el pie de delante',
  'Inclinar el torso|Superficie inestable', { u: 'lado', nm: 2 });
E('subida', 'Subidas a escalón', 'cuadriceps', ['alto'], 1, 'Cuádriceps y glúteos',
  'Párate frente a un escalón firme|Sube con un pie apoyando todo el pie|Sube el otro pie arriba y baja con control',
  'Empujar con el pie de abajo|Escalón que se mueve', { u: 'lado' });
E('subida_manc', 'Subidas a escalón con mancuernas', 'cuadriceps', ['alto', 'manc'], 2, 'Cuádriceps y glúteos',
  'Sostén una mancuerna en cada mano a los lados|Sube con un pie apoyando todo el pie en el escalón firme|Baja con control y alterna',
  'Empujar con el pie de abajo|Inclinar el torso', { u: 'lado', nm: 2 });
E('sent_barra', 'Sentadilla con barra liviana', 'cuadriceps', ['barra'], 3, 'Cuádriceps y glúteos',
  'Apoya la barra liviana sobre la parte alta de la espalda, no sobre el cuello|Baja con la espalda recta y las rodillas hacia fuera|Empuja con los talones para subir',
  'Cargar demasiado sin soporte ni ayudante|Redondear la espalda');
E('sent_salto', 'Sentadilla con salto', 'cuadriceps', [], 3, 'Cuádriceps, glúteos y cardio',
  'Baja a una sentadilla con la espalda recta|Salta hacia arriba con fuerza|Aterriza suave con las rodillas flexionadas',
  'Aterrizar con las rodillas rígidas|Meter las rodillas hacia dentro');

/* ISQUIOTIBIALES */
E('pm_rum_manc', 'Peso muerto rumano con mancuernas', 'isquios', ['manc'], 1, 'Isquiotibiales y glúteos',
  'De pie con una mancuerna en cada mano frente a los muslos|Lleva la cadera atrás con las rodillas algo dobladas y la espalda recta|Baja las mancuernas pegadas a las piernas|Vuelve empujando la cadera adelante',
  'Redondear la espalda|Doblar mucho las rodillas', { nm: 2 });
E('pm_rum_pc', 'Bisagra de cadera sin peso', 'isquios', [], 1, 'Isquiotibiales y glúteos',
  'De pie con los pies a la anchura de la cadera y las rodillas algo dobladas|Lleva la cadera hacia atrás con la espalda recta y las manos deslizando por los muslos|Siente el estiramiento atrás de las piernas y vuelve empujando la cadera adelante',
  'Redondear la espalda|Doblar mucho las rodillas como en una sentadilla');
E('pm_banda', 'Peso muerto con banda', 'isquios', ['tubo'], 1, 'Isquiotibiales y glúteos',
  'Pisa la banda con ambos pies y toma las manijas frente a los muslos|Lleva la cadera atrás con la espalda recta|Sube empujando la cadera adelante',
  'Redondear la espalda|Tirar con los brazos');
E('pm_barra', 'Peso muerto con barra', 'isquios', ['barra'], 3, 'Isquiotibiales, glúteos y lumbar',
  'Pies bajo la barra, agarre a la anchura de los hombros|Espalda recta y pecho arriba|Empuja el suelo con las piernas hasta quedar de pie|Baja la barra pegada a las piernas',
  'Redondear la espalda|Tirar con los brazos');
E('pm_uni', 'Peso muerto a una pierna sin peso', 'isquios', [], 2, 'Isquiotibiales, glúteos y equilibrio',
  'De pie sobre una pierna con la rodilla algo doblada|Inclina el torso mientras llevas la otra pierna hacia atrás|Vuelve a estar de pie',
  'Girar la cadera|Redondear la espalda', { u: 'lado' });
E('pm_uni_manc', 'Peso muerto a una pierna con mancuerna', 'isquios', ['manc'], 3, 'Isquiotibiales, glúteos y equilibrio',
  'Sostén una mancuerna con la mano contraria a la pierna de apoyo|Inclina el torso llevando la otra pierna hacia atrás|Vuelve a estar de pie',
  'Girar la cadera|Redondear la espalda', { u: 'lado', nm: 1 });
E('pm_kb', 'Peso muerto con kettlebell', 'isquios', ['kb'], 1, 'Isquiotibiales y glúteos',
  'Con la kettlebell entre los pies, lleva la cadera atrás con la espalda recta|Toma las asas|Empuja el suelo hasta quedar de pie|Baja con la espalda recta',
  'Redondear la espalda|Tirar con los brazos', { nm: 1 });
E('puente_isq', 'Puente de isquiotibiales con talones en superficie firme', 'isquios', ['alto'], 2, 'Isquiotibiales y glúteos',
  'Acuéstate y apoya los talones en una superficie firme con las rodillas algo dobladas|Sube la cadera empujando con los talones|Baja despacio',
  'Superficie que se mueve|Arquear la zona lumbar');
E('swing_kb', 'Swing con kettlebell', 'isquios', ['kb'], 3, 'Glúteos, isquiotibiales y cardio',
  'Con la kettlebell frente a ti, lleva la cadera atrás con la espalda recta|Empuja la cadera adelante con fuerza: la kettlebell sube por el impulso|Deja que vuelva entre las piernas y repite',
  'Levantar con los brazos|Redondear la espalda', { nm: 1 });

/* ADUCTORES */
E('sent_sumo', 'Sentadilla sumo sin peso', 'aductores', [], 1, 'Aductores y glúteos',
  'Pies más anchos que los hombros con las puntas hacia fuera|Baja con la espalda recta y las rodillas hacia fuera|Sube apretando los glúteos',
  'Meter las rodillas hacia dentro|Inclinar el torso');
E('sent_sumo_manc', 'Sentadilla sumo con mancuerna', 'aductores', ['manc'], 2, 'Aductores y glúteos',
  'Pies más anchos que los hombros con las puntas hacia fuera|Sostén la mancuerna con las dos manos frente a ti|Baja con la espalda recta|Sube apretando los glúteos',
  'Meter las rodillas hacia dentro|Inclinar el torso', { nm: 1 });
E('aducc', 'Elevación de pierna inferior tendida de lado', 'aductores', [], 1, 'Aductores',
  'Acuéstate de lado con la pierna de arriba doblada y apoyada por delante|Sube la pierna de abajo estirada|Baja despacio',
  'Rotar la cadera hacia delante|Subir con impulso', { u: 'lado' });
E('estoc_lat', 'Estocada lateral', 'aductores', [], 2, 'Aductores, cuádriceps y glúteos',
  'De pie, da un paso grande hacia un lado|Dobla esa rodilla llevando la cadera atrás y deja la otra pierna estirada|Empuja para volver al centro',
  'Despegar el talón|Inclinar el torso', { u: 'lado' });

/* GEMELOS */
E('talones', 'Elevación de talones', 'gemelos', [], 1, 'Gemelos',
  'De pie con los pies a la anchura de la cadera|Sube sobre las puntas de los pies|Baja despacio',
  'Rebotar|Doblar las rodillas');
E('talones_manc', 'Elevación de talones con mancuernas', 'gemelos', ['manc'], 2, 'Gemelos',
  'De pie con una mancuerna en cada mano a los lados|Sube sobre las puntas de los pies|Baja despacio',
  'Rebotar|Doblar las rodillas', { nm: 2 });
E('talones_uni', 'Elevación de talones a una pierna', 'gemelos', [], 2, 'Gemelos',
  'De pie sobre una pierna, apoyándote con una mano en la pared|Sube sobre la punta del pie|Baja despacio y cambia de pierna',
  'Rebotar|Apoyarte mucho en la pared', { u: 'lado' });

/* CARDIO Y FUNCIONAL */
E('cuerda', 'Saltos con cuerda', 'cardio', ['cuerda'], 1, 'Cardio y gemelos',
  'Sostén la cuerda con las manos a la altura de la cadera|Gira con las muñecas, no con los brazos|Salta con saltos cortos y aterriza suave en la punta del pie',
  'Saltar muy alto|Hacer girar la cuerda con los hombros', { r: '40 saltos' });
E('jacks', 'Jumping jacks', 'cardio', [], 1, 'Cardio de cuerpo completo',
  'De pie con los pies juntos|Salta abriendo piernas y brazos por encima de la cabeza|Salta de nuevo para volver',
  'Aterrizar con las rodillas rígidas|Encoger los hombros', { r: '30' });
E('rodillas_altas', 'Rodillas altas en el lugar', 'cardio', [], 1, 'Cardio y cuádriceps',
  'De pie, sube una rodilla hasta la cadera|Cambia rápido de pierna moviendo los brazos|Mantén el torso erguido',
  'Inclinarte hacia atrás|Aterrizar con fuerza', { r: '30' });
E('saco', 'Golpes al saco: jab y cruzado', 'cardio', ['saco'], 1, 'Hombros, core y cardio',
  'Ponte los guantes y colócate a un brazo de distancia del saco|Golpea con el jab (mano delantera) y el cruzado (mano trasera) girando la cadera|Vuelve la guardia tras cada golpe',
  'Golpear sin guantes ni vendas|Estirar del todo el codo al golpear', { r: '20 golpes' });
E('burpee', 'Burpees', 'cardio', [], 3, 'Cardio de cuerpo completo',
  'De pie, baja las manos al suelo y lleva los pies atrás a plancha|Haz una flexión si puedes|Trae los pies hacia las manos y salta hacia arriba',
  'Hundir la zona lumbar en la plancha|Aterrizar con las rodillas rígidas', { r: '8 a 12' });
E('thruster', 'Sentadilla con press de mancuernas', 'cardio', ['manc'], 2, 'Piernas, hombros y cardio',
  'Con una mancuerna en cada mano a la altura de los hombros, baja a una sentadilla|Al subir, empuja las mancuernas por encima de la cabeza|Baja las mancuernas a los hombros y repite',
  'Arquear la espalda al empujar|Pasar de la sentadilla al press sin control', { nm: 2 });
E('estoc_press', 'Estocada con press de mancuernas', 'cardio', ['manc'], 2, 'Piernas, hombros y core',
  'Con las mancuernas en los hombros, da una estocada hacia delante|Al subir, empuja las mancuernas sobre la cabeza|Baja las mancuernas y alterna la pierna',
  'Arquear la espalda|Pasos muy cortos', { u: 'lado', nm: 2 });

/* Estiramientos por grupo (se mantienen 20 a 30 segundos, sin rebotar) */
const ESTIRAR = {
  pecho: 'Pecho: apoya el antebrazo en el marco de una puerta y gira el cuerpo suavemente',
  dorsal: 'Dorsal: postura del niño sobre la colchoneta, brazos estirados al frente',
  trapecio: 'Trapecio: inclina la oreja hacia el hombro, sin forzar',
  hombros: 'Hombros: lleva un brazo cruzado sobre el pecho y sujeta con la otra mano',
  biceps: 'Bíceps: brazo estirado atrás con la palma apoyada en la pared',
  triceps: 'Tríceps: codo detrás de la cabeza, empújalo suavemente con la otra mano',
  antebrazos: 'Antebrazos: brazo estirado con la palma hacia arriba, tira suave de los dedos hacia ti',
  abdomen: 'Abdomen: acostada boca abajo, empuja el pecho hacia arriba con los brazos',
  oblicuos: 'Oblicuos: de pie, estira un brazo por encima de la cabeza inclinando el cuerpo al lado',
  lumbar: 'Lumbar: acostada boca arriba, abraza las rodillas contra el pecho',
  gluteos: 'Glúteos: acostada, cruza un tobillo sobre la rodilla contraria y acerca la pierna',
  cuadriceps: 'Cuádriceps: de pie, lleva el talón hacia el glúteo sujetándote del pie',
  isquios: 'Isquiotibiales: sentada con una pierna estirada, inclínate hacia el pie; un bloque de yoga bajo la mano ayuda',
  aductores: 'Aductores: sentada con las plantas juntas (mariposa), rodillas hacia el suelo',
  gemelos: 'Gemelos: de pie, apoya las manos en la pared y lleva un talón atrás hacia el suelo',
  cardio: 'Cardio: camina despacio 2 minutos y respira profundo'
};
const CALENTAR = [
  'Camina o trota en el lugar 2 minutos',
  'Círculos de brazos: 10 hacia delante y 10 hacia atrás',
  'Rotación de cadera y de tronco: 10 por lado',
  'Una serie liviana del primer ejercicio, con poco o ningún peso'
];
