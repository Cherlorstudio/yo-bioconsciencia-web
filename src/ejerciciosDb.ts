export interface ExerciseStep {
  title: string;
  text: string;
}

export interface DailyExercise {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  durationMin: number;
  durationGroup: string;
  moment: string;
  bodyFocus: string;
  keywords: string[];
  intention: string;
  impulseBridge: string;
  steps: ExerciseStep[];
  reflectionPrompt: string;
}
/* ==========================================================================
   YO BIOCONSCIENCIA — Base de Datos de Prácticas Diarias
   ==========================================================================
   Prácticas diseñadas para entrenarse de forma preparada y voluntaria cada día:
   - Observador pasivo (pausa, observación y análisis antes del impulso)
   - Liberación emocional (descarga segura de tensión acumulada)
   - Entendimiento y enfoque (claridad mental y sentido emocional)
   - Conocimiento del cuerpo y ser (escucha somática y crecimiento personal)

   Para añadir nuevos ejercicios en el futuro, basta con duplicar uno de los
   objetos dentro de DAILY_EXERCISES manteniendo la misma estructura.
   ========================================================================== */

export const EXERCISE_CATEGORIES = [
  { id: 'todas', label: 'Todas las prácticas' },
  { id: 'observador', label: 'Observador pasivo' },
  { id: 'liberacion', label: 'Liberación emocional' },
  { id: 'entendimiento', label: 'Entendimiento y enfoque' },
  { id: 'cuerpo', label: 'Cuerpo y ser' },
];

export const DAILY_EXERCISES: DailyExercise[] = [
  /* ------------------------------------------------------------------------
     1. OBSERVADOR PASIVO (Pausa, observación y análisis antes del impulso)
     ------------------------------------------------------------------------ */
  {
    id: 'observador-pausa-90',
    title: 'La Pausa de los 90 Segundos',
    category: 'observador',
    categoryLabel: 'Observador pasivo',
    durationMin: 3,
    durationGroup: 'corto',
    moment: 'Ante un impulso o detonante',
    bodyFocus: 'Pecho, garganta y manos',
    keywords: ['impulso', 'reaccion', 'ira', 'pausa', 'observar', 'calma', '90 segundos', 'analisis'],
    intention:
      'Entrenar la capacidad de presenciar una ola emocional completa sin obedecer el impulso automático de responder, huir o defenderte.',
    impulseBridge:
      'Cuando surge la urgencia de contestar rápido, justificarte o cerrarte, esta práctica interpone observación y análisis antes de mover un músculo.',
    steps: [
      {
        title: 'Detén el gesto físico',
        text: 'Antes de hablar, escribir o actuar, apoya ambos pies en el suelo y abre las palmas de las manos sobre tus muslos. Señálale al cuerpo que no hay peligro inmediato.',
      },
      {
        title: 'Observa como testigo silencioso',
        text: 'Sin etiquetar la emoción como «buena» o «mala», registra solo datos físicos: ¿hay calor en la cara?, ¿latido rápido?, ¿presión en el estómago?, ¿ganas de hablar fuerte?',
      },
      {
        title: 'Analiza el impulso sin obedecerlo',
        text: 'Nómbralo por dentro: «Estoy notando el impulso de defenderme / atacar / escapar». Pregúntate qué intenta proteger ese impulso y si obedecerlo ahora te acercaría o te alejaría de tu paz.',
      },
      {
        title: 'Elige desde la claridad',
        text: 'Haz tres exhalaciones más largas que la inhalación. Solo cuando la sensación física baje un escalón, decide si responder ahora, pedir tiempo o simplemente dejarlo pasar.',
      },
    ],
    reflectionPrompt:
      '¿Qué impulso exacto notaste primero y en qué parte del cuerpo se manifestó antes de que tu mente inventara una historia?',
  },
  {
    id: 'observador-pantalla-interna',
    title: 'La Pantalla del Testigo',
    category: 'observador',
    categoryLabel: 'Observador pasivo',
    durationMin: 5,
    durationGroup: 'medio',
    moment: 'Al despertar o a media tarde',
    bodyFocus: 'Respiración, pecho y frente',
    keywords: ['testigo', 'observador', 'pensamientos', 'ruido mental', 'desapego', 'pasivo', 'mente'],
    intention:
      'Practicar en calma el hábito de mirar tus pensamientos y sensaciones como eventos que pasan por tu sistema, y no como órdenes que eres tú.',
    impulseBridge:
      'Al entrenar esta mirada cuando estás tranquilo, el cerebro aprende a activar al «observador pasivo» automáticamente cuando llegue una situación intensa.',
    steps: [
      {
        title: 'Adopta postura de observación',
        text: 'Siéntate con la espalda cómoda, sin rigidez. Relaja el entrecejo y deja que la lengua descanse suave en el paladar inferior.',
      },
      {
        title: 'Clasifica lo que aparece',
        text: 'Durante dos minutos, cada vez que surja algo en ti, etiquétalo en voz baja mentalmente con una sola palabra: «sensación», «pensamiento», «impulso» o «emoción».',
      },
      {
        title: 'Toma distancia consciente',
        text: 'Si un pensamiento se repite o genera urgencia, observa cómo cambia tu respiración al creerlo. Cambia «estoy ansioso» por «noto que mi cuerpo está gestionando alerta ahora».',
      },
      {
        title: 'Registra el aprendizaje',
        text: 'Cierra los ojos diez segundos más y agradece haber observado sin luchar ni suprimir nada. Nota cuánto espacio queda cuando no reaccionas al primer aviso.',
      },
    ],
    reflectionPrompt:
      '¿Cuál fue el pensamiento o impulso que más intentó atraparte hoy y cómo cambió al simplemente nombrarlo sin pelear con él?',
  },
  {
    id: 'observador-autopsia-impulso',
    title: 'Radiografía de un Impulso',
    category: 'observador',
    categoryLabel: 'Observador pasivo',
    durationMin: 6,
    durationGroup: 'medio',
    moment: 'Al cerrar el día',
    bodyFocus: 'Sistema nervioso y memoria corporal',
    keywords: ['analisis', 'impulso', 'habito', 'reaccion', 'noche', 'consciencia', 'aprender'],
    intention:
      'Analizar con curiosidad y sin culpa un impulso que sí apareció durante el día para entender su secuencia exacta y llegar mejor preparado mañana.',
    impulseBridge:
      'Incluso cuando el impulso ya se activó, detenerte a desarmarlo con serenidad transforma una reacción automática en conocimiento real de ti mismo.',
    steps: [
      {
        title: 'Elige una escena concreta de hoy',
        text: 'Trae a la mente un momento breve donde sentiste un tirón automático: contestar seco, comer sin hambre, revisar el teléfono, callarte o controlar algo.',
      },
      {
        title: 'Reconstruye la señal corporal previa',
        text: 'Antes de actuar, ¿qué ocurrió en tu cuerpo? Identifica la primera chispa física: nudo, prisa en el pecho, calor en el cuello o vacío en el estómago.',
      },
      {
        title: 'Separa necesidad de impulso',
        text: 'El impulso era el atajo rápido; debajo había una necesidad genuina (descanso, respeto, límite, certeza o afecto). Ponle nombre exacto a esa necesidad.',
      },
      {
        title: 'Ensaya tu próxima pausa',
        text: 'Imagina durante 20 segundos esa misma escena repetida mañana, pero viéndote pausar, sentir el aviso en el cuerpo y responder de forma voluntaria.',
      },
    ],
    reflectionPrompt:
      '¿Cuál fue la señal física más temprana del impulso de hoy y qué necesidad real estaba pidiendo atención debajo?',
  },

  /* ------------------------------------------------------------------------
     2. LIBERACIÓN EMOCIONAL (Soltar tensión retenida de forma segura)
     ------------------------------------------------------------------------ */
  {
    id: 'liberacion-suspiro-fisiologico',
    title: 'Descarga por Doble Inhalación',
    category: 'liberacion',
    categoryLabel: 'Liberación emocional',
    durationMin: 3,
    durationGroup: 'corto',
    moment: 'En medio del día',
    bodyFocus: 'Pulmones, diafragma y hombros',
    keywords: ['respiracion', 'alivio', 'estres', 'soltar', 'descarga', 'suspiro', 'pecho'],
    intention:
      'Liberar la carga acumulada en el sistema nervioso y bajar la activación física acumulada por horas de tensión silenciosa.',
    impulseBridge:
      'Cuando el cuerpo acumula presión, tiende a estallar por cosas pequeñas; descargar voluntariamente cada día evita llegar al límite.',
    steps: [
      {
        title: 'Percibe tu nivel de carga actual',
        text: 'Antes de respirar distinto, nota del 1 al 10 cuán apretados están tu pecho, tu abdomen y tus hombros. Solo mide sin corregir.',
      },
      {
        title: 'Inhala en dos tiempos por la nariz',
        text: 'Toma una inhalación profunda por la nariz y, justo antes de soltar, añade una segunda inhalación cortita para terminar de expandir el pecho.',
      },
      {
        title: 'Exhala largo y audible por la boca',
        text: 'Deja salir el aire despacio con un suspiro suave, permitiendo que los hombros caigan por su propio peso. Repite de 5 a 6 ciclos a tu ritmo.',
      },
      {
        title: 'Observa el eco en tu cuerpo',
        text: 'Quédate 30 segundos en silencio notando el cambio de temperatura, el espacio en el diafragma y la quietud que queda tras soltar.',
      },
    ],
    reflectionPrompt:
      '¿Qué cambió entre tu nivel de tensión inicial y cómo se siente tu pecho después de los ciclos de descarga?',
  },
  {
    id: 'liberacion-mandibula-garganta',
    title: 'Soltar lo Callado (Mandíbula y Garganta)',
    category: 'liberacion',
    categoryLabel: 'Liberación emocional',
    durationMin: 5,
    durationGroup: 'medio',
    moment: 'Después de una conversación tensa o al atardecer',
    bodyFocus: 'Mandíbula, lengua, cuello y garganta',
    keywords: ['garganta', 'mandibula', 'callar', 'nudo', 'voz', 'enojo', 'limites', 'soltar'],
    intention:
      'Aflojar la tensión muscular donde el cuerpo retiene palabras no dichas, frustración contenida o ganas de llorar retenidas.',
    impulseBridge:
      'Evita que lo no expresado se convierta en rigidez crónica o en un estallido desproporcionado más adelante.',
    steps: [
      {
        title: 'Escanea la zona sin forzar',
        text: 'Lleva tus manos tibias a los lados de la mandíbula y la base del cuello. Nota si tus dientes estaban tocándose sin que te dieras cuenta.',
      },
      {
        title: 'Masaje circular y bostezo libre',
        text: 'Haz círculos lentos con las yemas de los dedos sobre los músculos de la mandíbula mientras entreabres la boca. Si aparece un bostezo o suspiro, déjalo salir completo.',
      },
      {
        title: 'Vibración suave de descarga',
        text: 'Inhala por la nariz y exhala haciendo un sonido suave y largo («mmmm» o «aaaa») sintiendo la vibración aflojar la garganta y el pecho. Repite 4 veces.',
      },
      {
        title: 'Pon en palabras lo guardado',
        text: 'En privacidad (en voz baja o por escrito), completa esta frase sin censura: «Hoy me guardé las ganas de decir que…».',
      },
    ],
    reflectionPrompt:
      '¿Qué palabra o límite notaste retenido en tu garganta o mandíbula hoy, y qué te gustaría hacer con esa claridad?',
  },
  {
    id: 'liberacion-sacudida-somatica',
    title: 'Descarga Somática del Escudo Muscular',
    category: 'liberacion',
    categoryLabel: 'Liberación emocional',
    durationMin: 6,
    durationGroup: 'medio',
    moment: 'Al terminar la jornada',
    bodyFocus: 'Brazos, espalda, pelvis y piernas',
    keywords: ['cuerpo', 'sacudida', 'estres', 'espalda', 'mochila', 'energia', 'tension', 'movimiento'],
    intention:
      'Completar físicamente el ciclo de estrés que el cuerpo acumuló durante el día para que no se quede congelado en la espalda o el cuello.',
    impulseBridge:
      'Enseña al cuerpo que la alerta ya pasó, reduciendo la necesidad nocturna de rumiar pensamientos o buscar distracciones compulsivas.',
    steps: [
      {
        title: 'Ponte de pie con rodillas suaves',
        text: 'Separa los pies al ancho de tus caderas y desbloquea ligeramente las rodillas. Siente el peso completo cayendo hacia el suelo.',
      },
      {
        title: 'Sacudida progresiva (2 minutos)',
        text: 'Empieza sacudiendo suavemente las manos y muñecas como si soltaras agua; deja que el movimiento suba a los hombros, el torso y los talones con rebote ligero.',
      },
      {
        title: 'Quietud absoluta de observación',
        text: 'Detente de golpe y cierra los ojos durante un minuto completo. Observa el hormigueo, el calor, el pulso y el flujo de energía recorriendo tus extremidades.',
      },
      {
        title: 'Anclaje de seguridad',
        text: 'Lleva una mano al pecho y otra al abdomen. Dile internamente a tu cuerpo: «El día terminó. Aquí y ahora estamos a salvo para descansar».',
      },
    ],
    reflectionPrompt:
      'Al detener el movimiento y quedarte quieto, ¿en qué zona del cuerpo sentiste más liberación o calor?',
  },

  /* ------------------------------------------------------------------------
     3. ENTENDIMIENTO Y ENFOQUE (Claridad emocional y mental)
     ------------------------------------------------------------------------ */
  {
    id: 'entendimiento-hecho-historia',
    title: 'Separar el Hecho de la Historia',
    category: 'entendimiento',
    categoryLabel: 'Entendimiento y enfoque',
    durationMin: 5,
    durationGroup: 'medio',
    moment: 'Cuando la mente entra en bucle',
    bodyFocus: 'Cabeza, sienes y abdomen',
    keywords: ['mente', 'bucle', 'ansiedad', 'enfoque', 'claridad', 'pensamientos', 'analisis'],
    intention:
      'Desarmar la confusión mental diferenciando lo que realmente ocurrió de la interpretación catastrófica o herida que añadió la mente.',
    impulseBridge:
      'Frena el impulso de actuar basado en suposiciones o miedos proyectados, devolviéndote enfoque y serenidad.',
    steps: [
      {
        title: 'Identifica la sensación que dispara la historia',
        text: 'Antes de analizar ideas, ubica qué siente tu cuerpo ahora (opresión, inquietud, nudo). Reconoce que tu mente está buscando una explicación para ese malestar.',
      },
      {
        title: 'Escribe solo el hecho observable',
        text: 'Resume lo ocurrido como si lo hubiera grabado una cámara sin opinión: «Pasó X a tal hora», sin adjetivos ni suposiciones sobre intenciones ajenas.',
      },
      {
        title: 'Mira la historia que agregaste',
        text: 'Observa qué conclusión sacaste («no les importo», «va a salir mal», «es mi culpa»). Pregúntate: ¿tengo certeza absoluta de esto o es una herida vieja hablando?',
      },
      {
        title: 'Define un solo enfoque útil',
        text: 'Elige una única acción concreta y calmada que sí depende de ti hoy, y suelta el resto del escenario imaginario.',
      },
    ],
    reflectionPrompt:
      '¿Cuál era el hecho real sin adornos y cuál era la historia que más te estaba quitando paz?',
  },
  {
    id: 'entendimiento-brujula-emocion',
    title: 'Brújula de la Emoción (Qué Me Pide Hoy)',
    category: 'entendimiento',
    categoryLabel: 'Entendimiento y enfoque',
    durationMin: 6,
    durationGroup: 'medio',
    moment: 'A mitad del día o ante incomodidad',
    bodyFocus: 'Pecho y plexo solar',
    keywords: ['emocion', 'entendimiento', 'tristeza', 'miedo', 'rabia', 'necesidad', 'enfoque'],
    intention:
      'Traducir emociones incómodas en información clara y útil: la rabia señala un límite, el miedo pide preparación, la tristeza pide cuidado y soltar.',
    impulseBridge:
      'En lugar de tapar la emoción o descargarla contra otros, la conviertes en una guía serena para tomar decisiones conscientes.',
    steps: [
      {
        title: 'Nombra la emoción principal sin juicio',
        text: 'Haz una pausa breve y elige la palabra más honesta para lo que predomina hoy: rabia, miedo, tristeza, saturación, culpa o incertidumbre.',
      },
      {
        title: 'Escucha su función protectora',
        text: 'Recuerda que ninguna emoción aparece para castigarte. Pregúntale como a un mensajero: «¿De qué me estás intentando cuidar o avisar hoy?»',
      },
      {
        title: 'Distingue el mensaje de la exageración',
        text: 'Quédate con la parte sabia del mensaje (por ejemplo, «necesito decir que no a una carga extra») y deja ir el ruido dramático que la acompaña.',
      },
      {
        title: 'Traduce en un micro-acuerdo contigo',
        text: 'Cierra eligiendo un gesto pequeño y realista para honrar ese mensaje en las próximas horas.',
      },
    ],
    reflectionPrompt:
      '¿Qué emoción predominó hoy y cuál es el mensaje práctico que te deja cuando la escuchas sin pelea?',
  },
  {
    id: 'entendimiento-espejo-voluntario',
    title: 'Práctica Diaria del Espejo Consciente',
    category: 'entendimiento',
    categoryLabel: 'Entendimiento y enfoque',
    durationMin: 8,
    durationGroup: 'profundo',
    moment: 'Al cerrar el día',
    bodyFocus: 'Pecho, estómago y rostro',
    keywords: ['espejo', 'conflicto', 'relaciones', 'enojo', 'crecimiento', 'proyeccion', 'entendimiento'],
    intention:
      'Usar las fricciones cotidianas con otras personas como un laboratorio voluntario de autoconocimiento en lugar de resentimiento.',
    impulseBridge:
      'Cambia el impulso de culpar o rumiar una discusión por un análisis lúcido que fortalece tus límites y tu madurez emocional.',
    steps: [
      {
        title: 'Observa qué te detonó',
        text: 'Recuerda un gesto, comentario o actitud ajena que hoy te generó rechazo o irritación. Observa dónde se tensa tu cuerpo solo al recordarlo.',
      },
      {
        title: 'Indaga qué parte tuya se sintió tocada',
        text: 'Pregúntate con honestidad: ¿me dolió porque cruzó un límite real que no puse, porque me recordó algo no permitido en mí, o porque esperé que adivinaran lo que necesito?',
      },
      {
        title: 'Recupera tu centro',
        text: 'Reconoce qué parte le corresponde a la otra persona (que no puedes controlar) y qué parte te corresponde a ti (tu claridad, tu límite o tu cuidado).',
      },
      {
        title: 'Cierra sin cargar rencor',
        text: 'Exhala largo soltando la conversación mental repetitiva. Si hace falta hablar, planifica hacerlo desde la calma y no desde la herida.',
      },
    ],
    reflectionPrompt:
      '¿Qué descubriste sobre tus propios límites o necesidades al observar lo que hoy te incomodó en otra persona?',
  },

  /* ------------------------------------------------------------------------
     4. CONOCIMIENTO DEL CUERPO Y SER (Habitar el cuerpo y crecer)
     ------------------------------------------------------------------------ */
  {
    id: 'cuerpo-mapa-matutino',
    title: 'Mapa Corporal de la Mañana',
    category: 'cuerpo',
    categoryLabel: 'Cuerpo y ser',
    durationMin: 4,
    durationGroup: 'corto',
    moment: 'Al despertar',
    bodyFocus: 'De pies a cabeza',
    keywords: ['manana', 'escaner', 'cuerpo', 'presencia', 'despertar', 'conocimiento', 'habitar'],
    intention:
      'Conocer el estado base de tu cuerpo antes de mirar pantallas o urgencias, entrenando sensibilidad fina hacia tus propias señales.',
    impulseBridge:
      'Interrumpe el impulso automático de arrancar el día en modo alerta revisando notificaciones antes de escucharte a ti.',
    steps: [
      {
        title: 'Tres respiraciones antes del teléfono',
        text: 'Sentado al borde de la cama o de pie junto a una ventana, siente el contacto real de tus pies y toma tres respiraciones lentas sin prisa.',
      },
      {
        title: 'Recorre 5 estaciones del cuerpo',
        text: 'Pasa tu atención 15 segundos por cada zona: planta de los pies, abdomen, pecho, hombros/cuello y rostro. Nota pesadez, liviandad, calor o tensión.',
      },
      {
        title: 'Escucha tu ritmo de hoy',
        text: 'Pregúntate: «¿Cómo amanece mi energía hoy del 1 al 10 y qué necesita mi cuerpo para atravesar este día sin forzarse?»',
      },
      {
        title: 'Elige tu intención de presencia',
        text: 'Define una palabra guía para tu día (por ejemplo: calma, claridad, límite suave, paciencia) y llévala contigo en la primera hora.',
      },
    ],
    reflectionPrompt:
      '¿Qué zona de tu cuerpo pidió más atención esta mañana y con qué palabra eliges acompañarte hoy?',
  },
  {
    id: 'cuerpo-brujula-si-no',
    title: 'La Brújula Corporal del Sí y el No',
    category: 'cuerpo',
    categoryLabel: 'Cuerpo y ser',
    durationMin: 5,
    durationGroup: 'medio',
    moment: 'Antes de asumir un compromiso',
    bodyFocus: 'Estómago, pecho y espalda',
    keywords: ['limites', 'decision', 'si', 'no', 'intuicion', 'cuerpo', 'ser', 'coherencia'],
    intention:
      'Aprender a reconocer las señales físicas exactas con las que tu cuerpo dice «sí auténtico» frente a un «sí por compromiso o miedo».',
    impulseBridge:
      'Desactiva el impulso automático de decir «sí» al instante por agradar, dándote espacio para consultar primero a tu cuerpo.',
    steps: [
      {
        title: 'Calibra tu «sí» genuino',
        text: 'Recuerda una decisión reciente que te dio verdadera paz o entusiasmo. Observa qué hace tu cuerpo al recordarla: ¿se abre el pecho?, ¿se afloja el abdomen?, ¿se alarga la postura?',
      },
      {
        title: 'Calibra tu «no» corporal',
        text: 'Ahora recuerda una vez en que dijiste «sí» queriendo decir «no». Registra la huella física exacta: contracción, cansancio súbito, pesadez en hombros o garganta cerrada.',
      },
      {
        title: 'Prueba con una decisión actual',
        text: 'Trae a tu mente una invitación, tarea o decisión que tienes pendiente esta semana y observa qué respuesta somática aparece primero, antes de justificarte.',
      },
      {
        title: 'Honra el dato corporal',
        text: 'Ancla la frase «Déjame revisarlo y te aviso» como tu puente cotidiano para nunca volver a decidir contra tu cuerpo por prisa.',
      },
    ],
    reflectionPrompt:
      '¿Cómo se siente físicamente un «sí» honesto en tu cuerpo comparado con un «sí» por compromiso?',
  },
  {
    id: 'cuerpo-cierre-gratitud-ser',
    title: 'Integración Nocturna del Ser',
    category: 'cuerpo',
    categoryLabel: 'Cuerpo y ser',
    durationMin: 10,
    durationGroup: 'profundo',
    moment: 'Antes de dormir',
    bodyFocus: 'Todo el cuerpo y sistema nervioso',
    keywords: ['noche', 'dormir', 'descanso', 'crecimiento', 'ser', 'integracion', 'calma'],
    intention:
      'Cerrar el día integrando lo aprendido, soltando pendientes y reconociendo los avances silenciosos de tu proceso personal.',
    impulseBridge:
      'Disuelve el hábito nocturno de repasar errores en bucle y le enseña a tu sistema a cerrar el día desde la presencia y el cuidado.',
    steps: [
      {
        title: 'Suelta el peso sobre el colchón',
        text: 'Recuéstate boca arriba, deja caer los pies hacia afuera y suelta conscientemente el peso de la cabeza, la espalda y la pelvis como si la cama te sostuviera por completo.',
      },
      {
        title: 'Repasa sin juicio tres momentos',
        text: 'Recuerda: 1) un momento en que notaste tensión corporal, 2) un instante donde lograste observar o pausar aunque fuera un segundo, y 3) algo pequeño que hoy te dio alivio.',
      },
      {
        title: 'Suelta lo que no se resolvió hoy',
        text: 'Al exhalar, imagina que dejas los asuntos pendientes fuera de la habitación hasta mañana. Tu mente no necesita resolver la vida mientras duermes.',
      },
      {
        title: 'Descansa en el observador silencioso',
        text: 'Lleva tu atención al suave subir y bajar de tu abdomen durante diez respiraciones tranquilas, dejando que el cuerpo haga su trabajo natural de reparación.',
      },
    ],
    reflectionPrompt:
      '¿Qué pequeño momento de consciencia o autocuidado reconoces hoy en tu camino de crecimiento?',
  },
];
