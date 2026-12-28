import type { LocaleBundle } from "./types";

export const ES_BUNDLE: LocaleBundle = {
  ui: {
    code: "es",
    langTag: "es",
    nativeName: "Español",
    shortLabel: "ES",
    homeLabel: "Inicio",
    freeBadge: "Generador gratis al instante · Sin registro",
    modeLabels: {
      character: "Personaje",
      relationship: "Ship / Pareja",
      oc: "OC Original",
    },
    firstLabel: {
      character: "Nombre del personaje",
      relationship: "Primer personaje",
      oc: "Nombre de tu OC",
    },
    secondLabel: "Segundo personaje",
    fandomLabel: "Fandom o historia (opcional)",
    firstPlaceholder: {
      character: "Ej. Gojo Satoru",
      relationship: "Ej. Gojo Satoru",
      oc: "Ej. Valeria",
    },
    secondPlaceholder: "Ej. Geto Suguru",
    fandomPlaceholder: "Ej. Jujutsu Kaisen, Genshin Impact",
    rollButton: "Generar 2 headcanons gratis",
    aiUpsellButton: "5 ideas con IA en inglés · 1 crédito",
    ideaPrefix: "Idea gratis",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    savePngLabel: "Guardar tarjeta PNG",
    lockedTitle: "3 ideas IA extra a medida",
    lockedHints: [
      "Escena personalizada con contexto exacto del fandom",
      "Diálogo corto y reacción fiel a la personalidad",
      "Giro emocional o cómico listo para tu fanfic",
    ],
    lockedCta: "Generar 5 ideas en inglés con IA",
    toolsSectionTitle: "Generadores gratis en español",
    toolsSectionSubtitle:
      "Elige una herramienta específica para ships, parejas, OCs, fluff, angst o universos alternos (AU).",
    tipsSectionTitle: "Consejos para escribir mejores headcanons",
    faqSectionTitle: "Preguntas frecuentes",
    moreToolsTitle: "Más generadores de headcanons en español",
    englishVersionLabel: "Ver versión en inglés",
    cardBadge: {
      character: "HEADCANON",
      relationship: "SHIP HEADCANON",
      oc: "OC HEADCANON",
    },
    sceneGuide: {
      heading: "Cómo convertir un headcanon en una escena completa",
      intro:
        "Una buena frase inicial es solo el punto de partida. Sigue estos cuatro pasos prácticos para transformar cualquier resultado del generador en diálogo natural, notas de roleplay o el borrador de un capítulo.",
      steps: [
        {
          title: "1. Ancla el detalle en un objeto real",
          body: "Sustituye los adjetivos vagos por algo visible: una chaqueta prestada, una taza rota, una nota en la cocina o un reloj atrasado. Los objetos permiten mostrar emociones sin explicarlo todo.",
        },
        {
          title: "2. Introduce una interrupción o un testigo",
          body: "Un hábito privado se vuelve interesante en cuanto alguien lo descubre por accidente o cambia la rutina. Haz que el segundo personaje pregunte por el detalle o reaccione de forma inesperada.",
        },
        {
          title: "3. Mantén la voz fiel al personaje",
          body: "Evita que un personaje reservado haga una confesión larga de golpe. Déjalo cambiar de tema, buscar una excusa práctica o responder con un gesto pequeño coherente con su personalidad.",
        },
        {
          title: "4. Cierra en un pequeño cambio",
          body: "No hace falta resolver toda la relación en una sola escena. Termina justo cuando algo cambia un grado: una mirada distinta, un favor aceptado o una pregunta que queda abierta.",
        },
      ],
      canonNoteTitle: "Límite entre canon, headcanon y AU",
      canonNoteBody:
        "Recuerda que un headcanon es una interpretación creativa del fandom y no un hecho oficial de la obra original. Si tu escena contradice un evento confirmado del canon o cambia de universo, indícalo al inicio para que tus lectores sepan qué versión de los personajes están leyendo.",
    },
  },
  home: {
    metaTitle: "Generador de Headcanons Gratis en Español (Personajes, Ships y OCs)",
    metaDescription:
      "Crea headcanons gratis al instante para personajes, ships, parejas y OCs en español. Genera ideas para fanfiction, roleplay y descarga tarjetas PNG sin registro.",
    eyebrow: "Generador de headcanons en español",
    h1: "Generador de Headcanons Gratis para Personajes, Ships y OCs",
    intro:
      "Escribe un nombre, elige entre personaje, ship o OC y obtén headcanons originales en español al instante. Copia el texto o guarda tarjetas PNG 4:5 listas para TikTok, Pinterest, X o Tumblr.",
    generatorHeading: "Prueba el generador de headcanons gratis",
    generatorSubheading:
      "Sin crear cuenta ni iniciar sesión. Cambia de modo y genera nuevas combinaciones ilimitadas.",
    prompts: {
      character: [
        "{a} siempre guarda servilletas, boletos o envolturas de días buenos dentro de un libro viejo y jura que solo son separadores.",
        "{a} finge no prestar atención a las conversaciones del grupo, pero recuerda exactamente cómo toma el café cada persona.",
        "{a} ensaya discusiones enteras en su cabeza antes de dormir y aun así se queda sin palabras cuando alguien le hace un cumplido sincero.",
        "{a} tiene una playlist secreta para caminar bajo la lluvia y cambia de canción al instante si alguien intenta escuchar.",
        "{a} siempre revisa que las puertas estén cerradas dos veces, aunque asegura con orgullo que nunca se pone nervioso.",
        "{a} repara objetos rotos con una paciencia infinita, pero pierde la calma en tres segundos si se le enreda un cable.",
        "{a} anota ideas a las tres de la mañana con una letra tan caótica que al día siguiente ni siquiera puede descifrarlas.",
        "{a} promete que solo descansará cinco minutos después de un día pesado y termina durmiéndose con la luz encendida.",
      ],
      relationship: [
        "{a} siempre pide comida extra porque sabe que {b} dirá que no tiene hambre y terminará robando la mitad del plato.",
        "{a} reconoce los pasos de {b} desde el otro lado del pasillo y baja la guardia antes siquiera de abrir la puerta.",
        "Cuando llueve, {a} le cede el paraguas a {b} sin decir nada, aunque ambos terminan caminando tan cerca que se mojan igual.",
        "{a} y {b} tienen una mirada secreta para escapar de reuniones aburridas en menos de dos minutos.",
        "{a} guarda las notas mal escritas que deja {b} en la cocina, incluso cuando solo dicen que falta leche.",
        "{b} finge molestarse por las bromas constantes de {a}, pero se preocupa de inmediato el primer día que {a} está demasiado callado.",
        "{a} siempre se queda dormido apoyado en el hombro de {b}, y {b} prefiere aguantar el calambre antes que despertarlo.",
        "{a} intenta cocinar algo especial para {b}, casi quema la sartén y {b} se lo come todo diciendo que es su plato favorito.",
      ],
      oc: [
        "{a} conserva un objeto pequeño y desgastado de su primer hogar y lo toca sin darse cuenta cada vez que tiene que mentir.",
        "{a} sabe imitar el acento o los gestos de casi cualquiera, pero nunca logra ocultar cuándo algo le importa de verdad.",
        "{a} lleva una libreta llena de mapas mal dibujados, listas de deudas viejas y notas sobre lugares a los que quiere volver.",
        "{a} evita hacer promesas grandes porque cumple cada palabra al pie de la letra, incluso cuando le cuesta caro.",
        "{a} prefiere levantarse antes del amanecer solo para disfrutar diez minutos de silencio antes de que el mundo pida explicaciones.",
        "{a} tiene una cicatriz o manía cotidiana con una historia ridículamente común, pero inventa una leyenda distinta cada vez que preguntan.",
        "{a} recuerda los nombres de todos los animales del barrio antes que los nombres de las personas importantes.",
        "{a} siempre deja una salida planeada en cada habitación, aunque esté rodeado de amigos en los que confía.",
      ],
    },
    guideSections: [
      {
        title: "¿Qué es un headcanon?",
        body: "Un headcanon es una idea personal que imaginas sobre un personaje, una pareja o una historia cuando la obra original no lo confirma. Puede ser una manía cotidiana, un recuerdo oculto o una dinámica entre dos personajes que enriquece tu fanfic o partida de rol.",
      },
      {
        title: "Cómo convertir un headcanon en escena",
        body: "Elige un detalle pequeño, añade un testigo inesperado y define cómo reacciona el personaje al ser descubierto. Un simple paraguas prestado o una taza olvidada suele generar diálogos mucho más naturales que un gran discurso.",
      },
      {
        title: "Ideal para fanfiction, roleplay y redes sociales",
        body: "Puedes copiar cualquier resultado con un clic o descargar una tarjeta PNG vertical en formato 4:5 para compartir tus headcanons en TikTok, Pinterest, Tumblr o servidores de Discord.",
      },
    ],
    faqs: [
      {
        q: "¿El generador de headcanons en español es gratis?",
        a: "Sí. Puedes generar headcanons ilimitados en español para personajes, ships y OCs y descargar tarjetas PNG sin registrarte ni pagar.",
      },
      {
        q: "¿Qué diferencia hay entre el generador gratis y el generador con IA?",
        a: "El generador gratis combina plantillas curadas al instante en tu navegador. Si quieres cinco ideas escritas a medida con contexto profundo de un fandom y una escena exacta, puedes usar el generador IA con créditos sin suscripción.",
      },
      {
        q: "¿Sirve para ships de anime, videojuegos y OCs propios?",
        a: "Sí. Solo escribe los nombres que quieras (de anime, videojuegos, libros, series o personajes originales) y añade el fandom opcional si deseas incluirlo en tu tarjeta PNG.",
      },
      {
        q: "¿Los headcanons generados son canon oficial?",
        a: "No. Todos los resultados son ideas creativas hechas para fanfiction y roleplay, no hechos oficiales de ninguna obra.",
      },
    ],
  },
  tools: {
    "ship-headcanon-generator": {
      slug: "ship-headcanon-generator",
      mode: "relationship",
      title: "Generador de Headcanons de Ships",
      metaTitle: "Generador de Headcanons de Ships y OTP Gratis en Español",
      metaDescription:
        "Genera headcanons de ships, dinámicas románticas, slow burn y escenas tiernas para tus parejas favoritas gratis y al instante en español.",
      eyebrow: "Ships, OTP y dinámicas de pareja",
      intro:
        "Escribe los nombres de tu ship favorito para generar dinámicas de slow burn, miradas cómplices, gestos cotidianos y tarjetas PNG gratis sin registro.",
      prompts: [
        "{a} siempre se sienta del lado más expuesto de la mesa sin explicarle a {b} que es puro instinto protector.",
        "{b} roba la chaqueta de {a} con la excusa de que le queda más cómoda, y {a} empezó a comprar una talla más grande a propósito.",
        "Todos en el grupo saben que {a} y {b} están enamorados menos ellos dos, que discuten seriamente si compartir postre cuenta como cita.",
        "{a} guarda en su teléfono una foto borrosa de {b} riéndose y la mira cada vez que tiene un día terrible.",
        "{b} siempre nota cuando {a} finge estar bien porque su risa suena medio segundo más corta de lo normal.",
        "Durante un viaje largo, {a} finge quedarse dormido solo para ver si {b} le acomoda la manta en silencio.",
        "{a} y {b} nunca dicen 'te extraño' en voz alta; en su lugar se mandan fotos de cosas tontas que les recuerdan al otro.",
        "Cuando alguien critica a {b}, {a} pasa de estar completamente relajado a defenderlo con una seriedad que asusta a todos.",
      ],
      tips: [
        {
          title: "Usa gestos en lugar de confesiones",
          body: "El slow burn funciona mejor cuando el cariño aparece en pequeños hábitos repetidos que ambos niegan o minimizan.",
        },
        {
          title: "Contrasta sus temperamentos",
          body: "Deja que uno exprese cuidado con bromas o quejas y el otro con acciones silenciosas para crear tensión inmediata.",
        },
      ],
      faqs: [
        {
          q: "¿Puedo usar este generador para cualquier ship de anime o libros?",
          a: "Sí. Funciona con ships de anime, videojuegos, libros, series y parejas de OCs.",
        },
        {
          q: "¿Necesito cuenta para generar headcanons de ships?",
          a: "No. Puedes generar ideas ilimitadas y descargar tarjetas PNG gratis sin iniciar sesión.",
        },
        {
          q: "¿Sirve para enemigos a amantes (enemies to lovers)?",
          a: "Sí. Muchas dinámicas encajan tanto en amigos a amantes como en rivales que todavía no admiten lo que sienten.",
        },
      ],
    },
    "couple-headcanon-generator": {
      slug: "couple-headcanon-generator",
      mode: "relationship",
      title: "Generador de Headcanons de Parejas",
      metaTitle: "Generador de Headcanons de Parejas Gratis en Español",
      metaDescription:
        "Crea headcanons domésticos, citas improvisadas y rutinas tiernas para parejas establecidas. Gratis, instantáneo y con exportación a tarjeta PNG.",
      eyebrow: "Rutinas domésticas y citas",
      intro:
        "Ideal para parejas ya establecidas: mañanas lentas, discusiones absurdas en el supermercado, noches de película y cariño cotidiano.",
      prompts: [
        "{a} y {b} convierten cualquier ida rápida al supermercado en un debate serio sobre qué cereal merece volver a casa.",
        "{a} siempre prepara el desayuno con música baja mientras {b} lo abraza por la espalda medio dormido.",
        "{a} y {b} tienen una regla no escrita: quien pierde la apuesta de la semana elige la película del viernes sin derecho a quejas.",
        "{b} deja notas pequeñas escondidas en los bolsillos de {a} antes de un día difícil y finge no saber nada cuando las encuentra.",
        "{a} jura que no es celoso del gato o mascota de la casa, aunque compite abiertamente por la atención de {b} en el sofá.",
        "{a} y {b} siempre terminan hablando hasta las dos de la mañana en la cocina sobre planes futuros que cambian cada mes.",
        "{b} aprendió a preparar la bebida favorita de {a} exactamente como le gusta solo observándolo durante semanas.",
        "Cuando {a} llega agotado, {b} no hace preguntas largas: simplemente sirve algo caliente y pone su serie de confort.",
      ],
      tips: [
        {
          title: "Piensa en la convivencia real",
          body: "Una taza mal colocada o el control remoto perdido hace que una pareja suene viva y cercana.",
        },
        {
          title: "Mezcla comedia con ternura",
          body: "Las parejas más memorables discuten por tonterías y se apoyan sin dudar cuando importa.",
        },
      ],
      faqs: [
        {
          q: "¿Cuál es la diferencia entre ship y pareja establecida?",
          a: "Este generador se enfoca en parejas que ya están juntas y comparten rutinas domésticas, citas y complicidad diaria.",
        },
        {
          q: "¿Puedo descargar las ideas como imagen?",
          a: "Sí. Haz clic en Guardar tarjeta PNG debajo de cualquier resultado para descargar una imagen vertical 4:5.",
        },
        {
          q: "¿Es gratis y sin límite?",
          a: "Sí, puedes generar nuevas ideas todas las veces que quieras sin registro.",
        },
      ],
    },
    "relationship-headcanon-generator": {
      slug: "relationship-headcanon-generator",
      mode: "relationship",
      title: "Generador de Headcanons de Relaciones",
      metaTitle: "Generador de Headcanons de Relaciones, Amistad y Rivales",
      metaDescription:
        "Genera dinámicas entre dos personajes: mejores amigos, hermanos, rivales o parejas. Prompts gratis al instante en español para fanfic y rol.",
      eyebrow: "Amistad, rivalidad y química de dúos",
      intro:
        "No todas las grandes relaciones son románticas. Explora dinámicas para mejores amigos, compañeros de misión, rivales testarudos o familia elegida.",
      prompts: [
        "{a} y {b} pueden pasar horas sin hablar en la misma habitación y salir sintiendo que tuvieron la mejor conversación del mes.",
        "{a} siempre corrige los planes impulsivos de {b}, pero es la primera persona en seguirlo cuando todo se complica.",
        "{a} y {b} tienen una competencia silenciosa por ver quién llega primero a las reuniones, aunque ninguno admite que está compitiendo.",
        "{b} le prestó algo importante a {a} hace años y nunca pidió que se lo devolviera porque prefiere saber que lo conserva.",
        "Cuando un tercero subestima a {a}, {b} lo defiende incluso si cinco minutos antes estaban discutiendo entre ellos.",
        "{a} sabe exactamente cuándo {b} está mintiendo porque empieza a ordenar objetos cercanos sin darse cuenta.",
        "{a} y {b} comparten un chiste interno tan antiguo y absurdo que nadie más entiende por qué se ríen en los momentos más serios.",
        "{b} cubre los errores pequeños de {a} en silencio y solo se los recuerda semanas después para cobrar un favor.",
      ],
      tips: [
        {
          title: "Define el límite de confianza",
          body: "Pregúntate qué favor harían sin dudarlo y qué secreto todavía no se atreven a contarse.",
        },
        {
          title: "Da voz a ambos personajes",
          body: "Un buen headcanon de relación muestra la acción del primero y la reacción inesperada del segundo.",
        },
      ],
      faqs: [
        {
          q: "¿Sirve para amistades platónicas y familia elegida?",
          a: "Sí. Las plantillas funcionan perfectamente para mejores amigos, mentores, hermanos y rivales.",
        },
        {
          q: "¿Puedo usarlo para mis personajes de rol o D&D?",
          a: "Sí. Introduce los nombres de dos miembros de tu grupo para crear vínculos antes de la siguiente sesión.",
        },
        {
          q: "¿Puedo generar ideas más detalladas con IA?",
          a: "Sí, el botón de IA te lleva al generador principal con tus nombres prellenados para crear cinco ideas a medida.",
        },
      ],
    },
    "oc-headcanon-generator": {
      slug: "oc-headcanon-generator",
      mode: "oc",
      title: "Generador de Headcanons para OC",
      metaTitle: "Generador de Headcanons para OC Gratis en Español",
      metaDescription:
        "Desarrolla tus personajes originales (OC) con manías, contradicciones, recuerdos y hábitos únicos. Gratis al instante y con descarga en PNG.",
      eyebrow: "Desarrollo de personajes originales",
      intro:
        "Dale profundidad inmediata a tu OC sin escribir una biografía interminable. Descubre hábitos cotidianos, miedos ocultos y detalles memorables.",
      prompts: [
        "{a} colecciona llaves viejas, monedas o botones que encuentra en sus viajes, convencido de que algún día abrirán algo importante.",
        "{a} habla con absoluta seguridad frente a desconocidos, pero se queda en blanco si alguien le pregunta qué quiere para su cumpleaños.",
        "{a} aprende el horario de todos los sitios que frecuenta para evitar multitudes y siempre sabe dónde está la silla más cómoda.",
        "{a} nunca tira ropa reparada porque siente que cada costura cuenta una historia que no quiere olvidar.",
        "{a} tiene un talento inesperado para cocinar o reparar cosas, aunque en público prefiere que crean que es un desastre.",
        "{a} recuerda con precisión insultos de hace cinco años, pero olvida dónde dejó sus propias llaves hace diez minutos.",
        "{a} adopta gestos de las personas que admira sin darse cuenta hasta que alguien se lo señala.",
        "{a} escribe cartas que nunca envía para ordenar sus pensamientos cuando una decisión le quita el sueño.",
      ],
      tips: [
        {
          title: "Busca contradicciones",
          body: "Un OC serio con un gusto absurdo, o un OC caótico que es meticuloso con una sola cosa, resulta creíble de inmediato.",
        },
        {
          title: "Prueba el detalle en una escena",
          body: "Si un headcanon cambia cómo tu OC reacciona bajo presión, merece quedarse en su ficha.",
        },
      ],
      faqs: [
        {
          q: "¿Qué significa OC en escritura y rol?",
          a: "OC significa Original Character (personaje original), un personaje creado por ti para novelas, cómics, fanfiction o juegos de rol.",
        },
        {
          q: "¿Necesito tener la historia completa de mi OC para usar el generador?",
          a: "No. Incluso con solo un nombre provisional puedes generar hábitos que te ayuden a definir su personalidad.",
        },
        {
          q: "¿Puedo usar los resultados en mi novela o cómic?",
          a: "Sí. Usa las ideas como chispa creativa y adáptalas libremente a tu propio universo.",
        },
      ],
    },
    "oc-questions-generator": {
      slug: "oc-questions-generator",
      mode: "oc",
      title: "Generador de Preguntas para OC",
      metaTitle: "Generador de Preguntas para OC Gratis en Español",
      metaDescription:
        "Responde preguntas creativas y profundas sobre tu OC para descubrir su voz, valores, pasado y reacciones en escena. Gratis al instante.",
      eyebrow: "Cuestionario de desarrollo de OC",
      intro:
        "Conoce mejor a tu personaje original respondiendo preguntas inesperadas sobre sus miedos, lealtades, manías y decisiones difíciles.",
      prompts: [
        "¿Qué mentira piadosa repite {a} sobre sí mismo para que nadie haga demasiadas preguntas?",
        "Si {a} tuviera que abandonar su hogar en cinco minutos, ¿qué objeto sin valor económico se llevaría primero?",
        "¿Qué hábito ajeno irrita a {a} en segundos, aunque él mismo lo hace cuando está cansado?",
        "¿A quién llamaría {a} a las tres de la mañana si cometiera un error grave que no puede arreglar solo?",
        "¿Cuál es el cumplido que más incomoda a {a} porque siente que todavía no se lo merece?",
        "¿Qué promesa rompió {a} en el pasado y cómo intenta compensarla hoy sin mencionarla?",
        "¿Qué pequeña señal delata que {a} confía de verdad en alguien nuevo?",
        "Si {a} ganara un día completamente libre sin obligaciones ni peligros, ¿qué haría cuando nadie lo mire?",
      ],
      tips: [
        {
          title: "Responde desde la voz del personaje",
          body: "Prueba contestar primero con lo que tu OC diría en voz alta y luego con la verdad que oculta.",
        },
        {
          title: "Úsalo en grupos de rol",
          body: "Comparte una tarjeta PNG con una pregunta diaria para activar tu comunidad de escritores o Discord.",
        },
      ],
      faqs: [
        {
          q: "¿Cómo ayudan las preguntas para OC a escribir mejor?",
          a: "Te obligan a imaginar decisiones concretas en lugar de adjetivos genéricos, haciendo más coherente al personaje.",
        },
        {
          q: "¿Puedo guardar las preguntas como imagen?",
          a: "Sí, cada pregunta se puede exportar como tarjeta PNG 4:5 lista para compartir.",
        },
        {
          q: "¿Sirve para personajes de fantasía, ciencia ficción o vida cotidiana?",
          a: "Sí. Las preguntas están pensadas para adaptarse a cualquier género narrativo.",
        },
      ],
    },
    "oc-backstory-generator": {
      slug: "oc-backstory-generator",
      mode: "oc",
      title: "Generador de Pasado e Historia para OC",
      metaTitle: "Generador de Backstory e Historia para OC Gratis en Español",
      metaDescription:
        "Crea puntos de giro, secretos del pasado, viejas promesas y heridas emocionales para el backstory de tu OC gratis al instante.",
      eyebrow: "Backstory, giros y pasado",
      intro:
        "Construye un pasado que todavía tenga consecuencias en el presente: deudas pendientes, mentores desaparecidos y decisiones que marcaron a tu OC.",
      prompts: [
        "{a} asumió la culpa de un error ajeno hace años para proteger a alguien cercano, y esa persona nunca descubrió la verdad.",
        "Antes de su vida actual, {a} aprendió un oficio completamente distinto que todavía delata su origen cuando trabaja bajo presión.",
        "{a} conserva la mitad de un acuerdo o reliquia rota; la otra mitad está en manos de alguien a quien juró no volver a ver.",
        "Un fracaso público obligó a {a} a mudarse lejos y reconstruir su reputación desde cero con un nombre o estilo diferente.",
        "{a} creció rodeado de normas tan estrictas que hoy confunde pedir ayuda con rendirse.",
        "Alguien salvó a {a} en un momento crítico sin pedir nada a cambio, pero desapareció antes de que pudiera agradecerle.",
        "{a} abandonó una oportunidad soñada por lealtad familiar y todavía se pregunta qué habría pasado si hubiera dicho que sí.",
        "Existe una ciudad o barrio al que {a} evita regresar porque dejó una conversación a medias que aún le pesa.",
      ],
      tips: [
        {
          title: "Conecta el pasado con el presente",
          body: "Un buen backstory no solo explica de dónde viene tu OC: crea problemas y oportunidades en la trama actual.",
        },
        {
          title: "Deja preguntas abiertas",
          body: "No resuelvas todos los misterios antes de empezar; deja espacio para que se revelen en escena.",
        },
      ],
      faqs: [
        {
          q: "¿Un backstory tiene que ser trágico?",
          a: "No. Puede basarse en ambiciones frustradas, errores juveniles, mudanzas o promesas difíciles sin caer en clichés.",
        },
        {
          q: "¿Sirve para personajes de D&D y juegos de rol?",
          a: "Sí. Cada resultado ofrece un gancho narrativo que tu director de juego puede conectar con la campaña.",
        },
        {
          q: "¿Es gratuito?",
          a: "Sí, puedes generar ideas ilimitadas al instante sin iniciar sesión.",
        },
      ],
    },
    "random-headcanon-generator": {
      slug: "random-headcanon-generator",
      mode: "character",
      title: "Generador de Headcanons Aleatorios",
      metaTitle: "Generador de Headcanons Aleatorios Gratis en Español",
      metaDescription:
        "Obtén headcanons aleatorios, divertidos e inesperados para cualquier personaje al instante. Gratis, sin registro y con tarjetas PNG.",
      eyebrow: "Ideas sorpresa al instante",
      intro:
        "Rompe el bloqueo creativo en un clic con hábitos aleatorios, momentos caóticos y detalles sorprendentes para cualquier personaje.",
      prompts: [
        "{a} se toma increíblemente en serio los juegos de mesa y guarda rencor amistoso durante meses si alguien le gana por suerte.",
        "{a} tiene una opinión sorprendentemente apasionada sobre la temperatura exacta a la que debe servirse el té o el café.",
        "{a} siempre encuentra atajos imposibles por la ciudad, pero se pierde cada vez que intenta seguir un mapa oficial.",
        "{a} habla en voz baja con plantas, mascotas o máquinas averiadas y jura que así funcionan mejor.",
        "{a} nunca recuerda qué día de la semana es, pero sabe exactamente cuándo cumple años cada amigo cercano.",
        "{a} colecciona tazas desparejadas porque le da pena dejar sola la última en la tienda.",
        "{a} intenta mantenerse serio en fotos grupales y siempre sale parpadeando o riéndose justo al final.",
        "{a} lee primero la última página de un libro prestado solo para asegurarse de que no va a sufrir demasiado.",
      ],
      tips: [
        {
          title: "Acepta el contraste",
          body: "Los resultados más divertidos nacen cuando aplicas un detalle cotidiano a un personaje normalmente épico o serio.",
        },
        {
          title: "Haz tres intentos seguidos",
          body: "Combina dos resultados aleatorios en una misma escena para descubrir una personalidad inesperada.",
        },
      ],
      faqs: [
        {
          q: "¿Tengo que escribir un fandom obligatorio?",
          a: "No. Puedes escribir solo un nombre o incluso probar el generador con los ejemplos por defecto.",
        },
        {
          q: "¿Las ideas se repiten al hacer clic?",
          a: "El generador evita repetir las plantillas inmediatas para darte variedad en cada tirada.",
        },
        {
          q: "¿Puedo compartir los resultados en TikTok o X?",
          a: "Sí. Copia el texto o usa Guardar tarjeta PNG para descargar una imagen limpia y lista para publicar.",
        },
      ],
    },
    "fluff-headcanon-generator": {
      slug: "fluff-headcanon-generator",
      mode: "relationship",
      title: "Generador de Headcanons Fluff",
      metaTitle: "Generador de Headcanons Fluff y Escenas Tiernas en Español",
      metaDescription:
        "Genera headcanons fluff, acogedores y llenos de ternura para personajes, ships y OCs. Gratis al instante y con exportación PNG.",
      eyebrow: "Calidez, confort y escenas tiernas",
      intro:
        "Escenas suaves, tardes de lluvia, bebidas calientes y gestos de cuidado silencioso para darle un respiro tierno a tus personajes.",
      prompts: [
        "{a} siempre calienta la taza entre sus manos antes de pasársela a {b} en las mañanas frías.",
        "Cuando {b} se queda dormido leyendo, {a} marca la página con cuidado, apaga la lámpara y lo arropa sin hacer ruido.",
        "{a} aprende a tararear la canción favorita de {b} y termina cantándola distraídamente mientras cocina.",
        "En días de lluvia, {a} y {b} preparan chocolate caliente y se turnan para leer en voz alta junto a la ventana.",
        "{b} siempre guarda el último trozo del pan o postre para {a}, aunque {a} insista en partirlo exactamente a la mitad.",
        "{a} colecciona pequeños detalles que sabe que harán sonreír a {b}: una flor prensada, una pegatina o una piedra bonita.",
        "Después de una semana agotadora, {b} prepara un rincón lleno de mantas para {a} y prohíbe hablar de trabajo durante toda la tarde.",
        "{a} sonríe de forma distinta cuando escucha a {b} hablar con entusiasmo de su tema favorito, incluso si no entiende la mitad.",
      ],
      tips: [
        {
          title: "Usa detalles sensoriales",
          body: "El olor a pan recién hecho, una manta pesada o el sonido de la lluvia hacen que el fluff se sienta acogedor.",
        },
        {
          title: "Mantén las apuestas bajas",
          body: "No hace falta un gran drama; el encanto del fluff está en que los personajes por fin pueden descansar.",
        },
      ],
      faqs: [
        {
          q: "¿Qué significa fluff en fanfiction?",
          a: "Fluff se refiere a historias o headcanons cálidos, tiernos y reconfortantes con poco conflicto y mucho cariño.",
        },
        {
          q: "¿Funciona también para amistades tiernas?",
          a: "Sí. Casi todos los prompts funcionan igual de bien para parejas románticas o amigos inseparables.",
        },
        {
          q: "¿Es gratis?",
          a: "Sí, puedes generar ideas fluff ilimitadas sin registrarte.",
        },
      ],
    },
    "angst-headcanon-generator": {
      slug: "angst-headcanon-generator",
      mode: "relationship",
      title: "Generador de Headcanons Angst",
      metaTitle: "Generador de Headcanons Angst y Tensión Emocional en Español",
      metaDescription:
        "Crea headcanons de angst, malentendidos, lealtad a prueba y hurt/comfort para tus historias y ships. Gratis al instante en español.",
      eyebrow: "Tensión emocional y hurt/comfort",
      intro:
        "Explora promesas difíciles, verdades que llegan tarde y la vulnerabilidad que aparece cuando tus personajes ya no pueden fingir.",
      prompts: [
        "{a} sigue guardando un mensaje sin enviar dirigido a {b} porque nunca encontró la forma de pedir perdón sin romperlo todo.",
        "{b} sonríe y asegura que ya superó aquella discusión con {a}, pero todavía evita el lugar donde ocurrió.",
        "{a} protege a {b} a distancia sabiendo que, si {b} descubre el precio que pagó, jamás se lo perdonará.",
        "{a} y {b} recuerdan el mismo día como el momento en que todo cambió, pero cada uno cree que fue culpa suya.",
        "{a} solo admite cuánto miedo tenía cuando {b} ya está a salvo y la adrenalina desaparece por completo.",
        "{b} conserva un objeto roto que perteneció a {a} porque tirarlo significaría aceptar que aquel capítulo terminó.",
        "Cuando {a} por fin intenta decir la verdad, {b} lo interrumpe con una broma para no tener que escucharla.",
        "Aun en medio de su peor distanciamiento, {a} sigue recordando las alergias, horarios y miedos de {b} por pura memoria muscular.",
      ],
      tips: [
        {
          title: "Apoya el dolor en el cariño previo",
          body: "El angst duele de verdad cuando el lector siente cuánto les importa la relación a ambos personajes.",
        },
        {
          title: "Deja espacio para el consuelo",
          body: "Combinar angst con hurt/comfort crea escenas intensas pero emocionalmente satisfactorias.",
        },
      ],
      faqs: [
        {
          q: "¿Qué es el angst en fanfiction?",
          a: "Es el género centrado en la tensión emocional, los conflictos internos, los sacrificios y las conversaciones pendientes.",
        },
        {
          q: "¿Puedo usarlo para un solo personaje o solo parejas?",
          a: "Funciona para cualquier par (amigos, rivales, hermanos o ships) donde haya historia compartida.",
        },
        {
          q: "¿Necesito cuenta para usarlo?",
          a: "No. Puedes generar prompts gratis y descargar tarjetas PNG sin iniciar sesión.",
        },
      ],
    },
    "au-prompt-generator": {
      slug: "au-prompt-generator",
      mode: "relationship",
      title: "Generador de Prompts AU (Universo Alterno)",
      metaTitle: "Generador de Prompts AU (Universo Alterno) Gratis en Español",
      metaDescription:
        "Genera ideas de Coffee Shop AU, Soulmate AU, Realeza AU y universos alternos para tus personajes y ships gratis en español.",
      eyebrow: "Coffee Shop, Soulmate y Realeza AU",
      intro:
        "Saca a tus personajes de su mundo original y ponlos en cafeterías, cortes reales, hilos rojos del destino o librerías encantadas.",
      prompts: [
        "Coffee Shop AU: {a} trabaja en el turno de noche de una cafetería casi vacía y {b} siempre entra diez minutos antes del cierre pidiendo algo imposible.",
        "Soulmate AU: {a} y {b} escuchan la música que el otro tararea, pero pasan años creyendo que solo es imaginación.",
        "Realeza AU: {a} es el guardaespaldas que odia el protocolo y {b} es el heredero que se escapa por la ventana de la biblioteca.",
        "Librería AU: {a} y {b} llevan meses dejándose notas sarcásticas en los márgenes del mismo libro de segunda mano sin conocerse en persona.",
        "Fantasía Urbana AU: {a} dirige una tienda de objetos mágicos defectuosos y {b} es el inspector encargado de clausurarla.",
        "Universidad AU: {a} y {b} son rivales por la misma beca hasta que un apagón los deja encerrados en la biblioteca antes de la entrega final.",
        "Viaje en el Tiempo AU: {a} descubre que cada vez que intenta corregir un pequeño error, vuelve a cruzarse con {b} en una época distinta.",
        "Floristería y Tatuajes AU: {a} atiende la floristería soleada y {b} el estudio de tatuajes de enfrente; se comunican dejando café en la puerta.",
      ],
      tips: [
        {
          title: "Conserva el alma del personaje",
          body: "Un AU brilla cuando cambia el escenario pero las reacciones y valores de los personajes siguen siendo reconocibles.",
        },
        {
          title: "Empieza con un encuentro cotidiano",
          body: "No expliques todas las reglas del universo en el primer párrafo; muéstralas a través del primer cruce entre ambos.",
        },
      ],
      faqs: [
        {
          q: "¿Qué significa AU en fanfiction?",
          a: "AU significa Alternate Universe (Universo Alterno): colocar a personajes conocidos en una época, profesión o mundo distinto al canon.",
        },
        {
          q: "¿Qué tipos de AU incluye el generador?",
          a: "Incluye Coffee Shop AU, Soulmate AU, Realeza, Universidad, Fantasía Urbana, Librería y Viajes en el Tiempo.",
        },
        {
          q: "¿Puedo generar ideas AU gratis?",
          a: "Sí, sin registro ni límite de tiradas, con descarga de tarjeta PNG incluida.",
        },
      ],
    },
  },
};
