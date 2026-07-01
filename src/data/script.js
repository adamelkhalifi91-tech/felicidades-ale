// Todo el texto aqui esta COPIADO LITERALMENTE de GDD.md.
// No anadir, parafrasear ni resumir. Si una frase no esta en el GDD, no puede salir en el juego.

export const LOADING_PHRASES = [
  "Los mejores recuerdos nunca desaparecen.",
  "Algunas personas llegan para quedarse.",
  "Una amistad verdadera no entiende de distancia.",
  "Hay momentos que merecen revivirse una y otra vez."
];

export const INTRO = {
  star1: [
    "28 de junio de 2006.",
    "Nació una niña llamada Laura."
  ],
  star2: [
    "29 de junio de 2006.",
    "Nació una niña llamada Alejandra."
  ],
  voice: [
    "Dicen que las personas llegan a nuestra vida por casualidad.",
    "Pero algunas amistades parecen estar escritas desde mucho antes.",
    "Esta historia comenzó hace muchos años.",
    "Y todavía continúa."
  ],
  location: [
    "SEPTIEMBRE 2010",
    "EL TABLERO",
    "GRAN CANARIA"
  ]
};

export const MENU = {
  options: ["Continuar", "Nuevo juego", "Álbum", "Configuración", "Salir"]
};

export const CONTROLS = [
  "Moverse: WASD",
  "Mirar: Ratón",
  "Interactuar: E",
  "Correr: Shift",
  "Saltar: Espacio"
];

export const COMPANION_LINES = {
  tooFar: "Espera… ¡Voy detrás!",
  hint1: "Creo que hay algo raro en esa puerta.",
  hint2: "¿Y si probamos por allí?"
};

// =========================================================
// CAPITULO 1 - UN NUEVO COMIENZO
// =========================================================
export const CH1 = {
  id: 1,
  title: "Capítulo 1",
  name: "UN NUEVO COMIENZO",
  meta: "Septiembre de 2010 — Aula de Infantil (Colegio)",
  goal: "Ayudar a una compañera nueva a sentirse bienvenida y completar el primer día de clase.",
  intro: [
    { speaker: "Narrador", text: "Hay días que parecen iguales a cualquier otro…" },
    { speaker: "Narrador", text: "Pero algunos terminan cambiando una vida entera." },
    { speaker: "Profesora", text: "Buenos días, chicos." },
    { speaker: "Profesora", text: "Hoy tenemos una compañera nueva." },
    { speaker: "Profesora", text: "Se llama Marwa." },
    { speaker: "Profesora", text: "Espero que la ayudéis a sentirse como en casa." },
    { speaker: "Marwa", text: "Hola…" },
    { speaker: "Profesora", text: "Alejandra, ¿podrías enseñarle la clase mientras termino de preparar la actividad?" }
  ],
  zones: [
    {
      name: "Biblioteca",
      dialogue: [
        { speaker: "Alejandra", text: "Aquí leemos cuentos." },
        { speaker: "Marwa", text: "¿Cuál te gusta más?" },
        { speaker: "Alejandra", text: "El de los dinosaurios." },
        { speaker: "Marwa", text: "A mí también me gustan." }
      ]
    },
    {
      name: "Rincón de Pintura",
      dialogue: [
        { speaker: "Marwa", text: "¿Los habéis hecho vosotros?" },
        { speaker: "Alejandra", text: "Sí. Aunque algunos parecen hechos por un gato." }
      ]
    },
    {
      name: "Juguetes",
      dialogue: [
        { speaker: "Marwa", text: "Podemos construir una torre." },
        { speaker: "Alejandra", text: "Pero primero hay que terminar la clase." }
      ]
    },
    {
      name: "Ventana",
      dialogue: [
        { speaker: "Marwa", text: "¡Qué grande!" },
        { speaker: "Alejandra", text: "Espera al recreo. Es todavía mejor." }
      ]
    }
  ],
  midCinematic: [
    { speaker: "Profesora", text: "Muy bien." },
    { speaker: "Profesora", text: "Antes del recreo necesito vuestra ayuda." }
  ],
  piecesHint: { speaker: "Marwa", text: "¡Mira! Aquí hay una." },
  piecesLast: { speaker: "Alejandra", text: "Creo que ya están todas." },
  jigsawHint: { speaker: "Marwa", text: "Creo que esa pieza va en una esquina." },
  finalCinematic: [
    { speaker: "Profesora", text: "¡Qué bien ha quedado!" },
    { speaker: "Profesora", text: "Habéis trabajado muy bien juntas." },
    { speaker: "Marwa", text: "Ha sido divertido." },
    { speaker: "Alejandra", text: "Sí." },
    { speaker: "Alejandra", text: "¿Vienes?" },
    { speaker: "Marwa", text: "Claro." }
  ],
  patio: [
    { speaker: "Marwa", text: "Gracias por enseñarme el colegio." },
    { speaker: "Alejandra", text: "No ha sido nada." },
    { speaker: "Marwa", text: "Hoy estaba un poco nerviosa." },
    { speaker: "Alejandra", text: "Yo también me pongo nerviosa a veces." },
    { speaker: "Marwa", text: "Entonces… mañana nos volvemos a sentar juntas, ¿no?" },
    { speaker: "Alejandra", text: "Claro." }
  ],
  closing: [
    { speaker: "Narrador", text: "El primer recuerdo ha regresado." },
    { speaker: "Narrador", text: "Aún quedan muchos más por encontrar." }
  ],
  memory: {
    title: "El primer día",
    date: "Septiembre de 2010",
    desc: "Hay amistades que empiezan con un simple 'hola'. Sin saberlo, aquel primer día fue el comienzo de una historia que seguiría escribiéndose durante muchos años."
  }
};

// =========================================================
// CAPITULO 2 - LOS AÑOS DE PRIMARIA
// =========================================================
export const CH2 = {
  id: 2,
  title: "Capítulo 2",
  name: "LOS AÑOS DE PRIMARIA",
  meta: "2011–2016 — Colegio (Primaria)",
  goal: "Ayudar al colegio a preparar la Fiesta de Fin de Curso encontrando los \"5 Objetos Especiales\" que han desaparecido.",
  intro: [
    { speaker: "Narrador", text: "El tiempo pasó." },
    { speaker: "Narrador", text: "Las dos crecieron." },
    { speaker: "Narrador", text: "Cambiaron las mochilas…" },
    { speaker: "Narrador", text: "Cambiaron los libros…" },
    { speaker: "Narrador", text: "Pero había algo que seguía igual." },
    { speaker: "Marwa", text: "¡Aleee!" },
    { speaker: "Alejandra", text: "¡Buenos días!" },
    { speaker: "Marwa", text: "¿Lista para otro día de cole?" },
    { speaker: "Alejandra", text: "Siempre." },
    { speaker: "Directora", text: "¡Buenos días!" },
    { speaker: "Directora", text: "Esta tarde celebramos la Fiesta de Fin de Curso." },
    { speaker: "Directora", text: "Pero alguien ha escondido cinco objetos muy importantes." },
    { speaker: "Directora", text: "Sin ellos no podremos empezar." },
    { speaker: "Directora", text: "¿Podéis ayudarnos?" }
  ],
  campana: {
    found: [
      { speaker: "Marwa", text: "¡La encontramos!" },
      { speaker: "Alejandra", text: "Una menos." }
    ]
  },
  trofeo: {
    found: [
      { speaker: "Marwa", text: "Casi me caigo." },
      { speaker: "Alejandra", text: "Pero no lo hiciste." }
    ]
  },
  llave: {
    pista: { speaker: "Profesora", text: "Donde los niños descansan… pero no duermen." }
  },
  finalCinematic: [
    { speaker: "Profesora", text: "Gracias a vosotras hemos podido celebrar la fiesta." },
    { speaker: "Marwa", text: "Nos ha costado un poco…" },
    { speaker: "Alejandra", text: "Pero lo conseguimos." },
    { speaker: "Profesora", text: "Hacéis muy buen equipo." }
  ],
  banco: [
    { speaker: "Marwa", text: "¿Sabes una cosa?" },
    { speaker: "Alejandra", text: "¿Qué pasa?" },
    { speaker: "Marwa", text: "Siempre nos toca hacer los trabajos juntas." },
    { speaker: "Alejandra", text: "Será porque nadie quiere separarnos." },
    { speaker: "Marwa", text: "Espero que el año que viene sigamos en la misma clase." },
    { speaker: "Alejandra", text: "Seguro que sí." }
  ],
  closing: [
    { speaker: "Narrador", text: "Dos recuerdos han regresado." },
    { speaker: "Narrador", text: "Pero todavía faltan muchos." },
    { speaker: "Narrador", text: "El siguiente os espera fuera del colegio." }
  ],
  memory: {
    title: "Siempre juntas",
    date: "Primaria",
    desc: "Los años pasaban, los cursos cambiaban, pero había una costumbre que nunca desaparecía: llegar al colegio y buscar a la otra."
  }
};

// =========================================================
// CAPITULO 3 - EL BAR DE LOS RECUERDOS
// =========================================================
export const CH3 = {
  id: 3,
  title: "Capítulo 3",
  name: "EL BAR DE LOS RECUERDOS",
  meta: "2012 — El bar donde trabajaba la familia de Alejandra",
  goal: "Ayudar durante una mañana muy ocupada en el bar y conseguir que todos los clientes se marchen contentos.",
  intro: [
    { speaker: "Marwa", text: "¡Holaa!" },
    { speaker: "Alejandra", text: "¡Ya has llegado!" },
    { speaker: "Marwa", text: "¿Hay mucha gente hoy?" },
    { speaker: "Alejandra", text: "Muchísima." },
    { speaker: "Padre de Alejandra", text: "¡Buenos días, chicas! Hoy necesito dos ayudantes. ¿Os animáis?" },
    { speaker: "Alejandra", text: "¿Qué dices?" },
    { speaker: "Marwa", text: "¡Claro!" }
  ],
  limpiar: {
    hint: { speaker: "Marwa", text: "Creo que aquella mesa también necesita ayuda." },
    end: { speaker: "Padre", text: "¡Así da gusto!" }
  },
  pedidos: [
    { cliente: "Cliente 1", pedido: "Un cortado y una tostada" },
    { cliente: "Cliente 2", pedido: "Un zumo de naranja" },
    { cliente: "Cliente 3", pedido: "Un café con leche" },
    { cliente: "Cliente 4", pedido: "Un bocadillo y agua" },
    { cliente: "Cliente 5", pedido: "Un ColaCao" }
  ],
  pedidoIncorrecto: { speaker: "Cliente", text: "Creo que ese no era el mío." },
  luz: {
    intro: [
      { speaker: "Cliente", text: "¿Qué ha pasado?" },
      { speaker: "Padre", text: "Creo que han saltado los plomos." }
    ],
    end: [
      { speaker: "Padre", text: "¡Lo habéis conseguido!" },
      { speaker: "Alejandra", text: "Menos mal…" },
      { speaker: "Marwa", text: "Ya pensaba que hoy no desayunaba nadie." }
    ]
  },
  moneda: {
    end: [
      { speaker: "Cliente", text: "¡Qué reflejos!" },
      { speaker: "Marwa", text: "¡La tengo!" }
    ]
  },
  finalCinematic: [
    { speaker: "Padre", text: "Gracias por la ayuda. Hoy habéis trabajado como unas auténticas profesionales." },
    { speaker: "Alejandra", text: "Marwa también recoge las mesas muy bien." },
    { speaker: "Marwa", text: "Bueno… Me gusta ayudar." },
    { speaker: "Padre", text: "Pues cuando queráis volver… Aquí siempre tendréis un sitio." }
  ],
  bordillo: [
    { speaker: "Marwa", text: "Me gusta venir aquí." },
    { speaker: "Alejandra", text: "A mí también." },
    { speaker: "Marwa", text: "Cuando sea mayor… Quiero seguir viniendo." },
    { speaker: "Alejandra", text: "Entonces tendremos que seguir siendo amigas." },
    { speaker: "Marwa", text: "Eso está hecho." }
  ],
  closing: [
    { speaker: "Narrador", text: "Los recuerdos también se esconden en los lugares más cotidianos. A veces, una simple compra puede convertirse en una aventura." }
  ],
  memory: {
    title: "Los sábados en el bar",
    date: "2012",
    desc: "Entre platos, bandejas y mesas por recoger, descubrimos que hasta las tareas más sencillas eran divertidas si las hacíamos juntas."
  }
};

// =========================================================
// CAPITULO 4 - EL SPAR
// =========================================================
export const CH4 = {
  id: 4,
  title: "Capítulo 4",
  name: "EL SPAR DE LOS RECUERDOS",
  meta: "2013 — SPAR del barrio (El Tablero)",
  goal: "Recuperar la \"Lista Perdida de la Compra\", que contiene objetos clave de recuerdos cotidianos.",
  intro: [
    { speaker: "Narrador", text: "A veces los recuerdos más importantes no ocurren en lugares especiales… sino en los más normales." },
    { speaker: "Alejandra", text: "Hoy toca compra." },
    { speaker: "Marwa", text: "Pero… ¿quién hace la lista?" },
    { speaker: "Alejandra", text: "Creo que… nadie." },
    { speaker: "Voz misteriosa", text: "Un recuerdo se ha fragmentado aquí. Encuéntralo." }
  ],
  panaderia: {
    enter: [
      { speaker: "Marwa", text: "Huele a pan recién hecho…" },
      { speaker: "Alejandra", text: "Siempre comprábamos aquí después del cole." }
    ]
  },
  lacteos: {
    guardia: { speaker: "Guardia", text: "Chicas, cuidado con los carritos." }
  },
  chuches: {
    enter: [
      { speaker: "Marwa", text: "Siempre decíamos \"solo una cosa\"…" },
      { speaker: "Alejandra", text: "Y salíamos con tres bolsas." }
    ]
  },
  intermedia: { speaker: "Voz misteriosa", text: "Los recuerdos cotidianos son los más fáciles de olvidar… y los más importantes de recuperar." },
  listaCompleta: ["pan", "leche", "chuches", "zumo", "yogur", "papel higiénico"],
  finalCinematic: [
    { speaker: "Marwa", text: "Esta lista… la hacíamos siempre." },
    { speaker: "Alejandra", text: "Siempre se nos olvidaba algo." },
    { speaker: "Marwa", text: "Y siempre volvíamos juntas." }
  ],
  closing: [
    { speaker: "Narrador", text: "Incluso lo cotidiano puede guardar recuerdos importantes." },
    { speaker: "Narrador", text: "Pero el siguiente recuerdo… no está en un lugar cerrado. Está en movimiento." }
  ],
  memory: {
    title: "Las compras después del cole",
    date: "2013 aprox.",
    desc: "Lo que empezó como una simple compra siempre terminaba siendo una pequeña aventura entre pasillos, risas y cosas que nunca estaban en la lista."
  }
};

// =========================================================
// CAPITULO 5 - LA GUAGUA
// =========================================================
export const CH5 = {
  id: 5,
  title: "Capítulo 5",
  name: "LA GUAGUA DE LOS RECUERDOS",
  meta: "2014 — Guagua (autobús) por El Tablero / trayecto hacia el instituto",
  goal: "Encontrar la \"Ruta Correcta\" antes de que la guagua se pierda en los recuerdos.",
  intro: [
    { speaker: "Alejandra", text: "Hoy vamos al instituto… creo." },
    { speaker: "Marwa", text: "Creo no es muy tranquilizador." },
    { speaker: "Conductor", text: "Atención pasajeros… ruta no reconocida. Estamos entrando en \"zona de recuerdos\"." },
    { speaker: "Voz misteriosa", text: "Este trayecto no es normal. Es una memoria inestable." }
  ],
  pasajeros: [
    { speaker: "Señora delantera", text: "Antes siempre pasabais por la parada del parque…" },
    { speaker: "Chico con mochila", text: "No, no… la correcta era la del SPAR." },
    { speaker: "Señora 2", text: "Yo recuerdo que siempre os bajabais cerca del colegio." },
    { speaker: "Misterioso", text: "Cuando el camino se divide… la amistad elige la dirección." }
  ],
  paradas: ["Colegio", "SPAR", "Playa", "Parque", "Instituto"],
  correcta: "Instituto",
  mal: [
    { speaker: "Marwa", text: "Esto no es el camino…" },
    { speaker: "Alejandra", text: "Algo no encaja." }
  ],
  bien: [
    { speaker: "Alejandra", text: "Creo que ahora sí…" },
    { speaker: "Marwa", text: "Sí… ahora se siente bien." }
  ],
  emocional: [
    { speaker: "Marwa", text: "Hemos pasado mucho tiempo en guaguas…" },
    { speaker: "Alejandra", text: "Sí… y siempre juntas." },
    { speaker: "Marwa", text: "Da igual el sitio al que íbamos." },
    { speaker: "Alejandra", text: "Lo importante era ir contigo." }
  ],
  closing: [
    { speaker: "Narrador", text: "No todos los caminos son físicos. Algunos son decisiones. Y algunos… simplemente se recorren juntos." }
  ],
  memory: {
    title: "Los trayectos juntas",
    date: "2014 aprox.",
    desc: "Entre paradas, caminos y destinos, descubrimos que lo importante no era a dónde íbamos… sino con quién viajábamos."
  }
};

// =========================================================
// CAPITULO 6 - LA PLAYA
// =========================================================
export const CH6 = {
  id: 6,
  title: "Capítulo 6",
  name: "LA PLAYA DE LOS RECUERDOS",
  meta: "Veranos 2014–2018 — Playa (Canarias)",
  goal: "Recuperar los \"Fragmentos del Verano\", recuerdos dispersos en la playa antes de que el mar los borre.",
  intro: [
    { speaker: "Marwa", text: "Este sitio nunca cambia…" },
    { speaker: "Alejandra", text: "Sí cambia… pero solo un poco." },
    { speaker: "Voz misteriosa", text: "El tiempo aquí está fragmentado. Hay recuerdos que se han hundido en la arena." }
  ],
  orilla: [
    { speaker: "Marwa", text: "¿Te acuerdas de cuando veníamos aquí después del cole?" },
    { speaker: "Alejandra", text: "Claro… siempre con la mochila llena de arena después." }
  ],
  arena: [
    { speaker: "Marwa", text: "Siempre hacíamos castillos enormes…" },
    { speaker: "Alejandra", text: "Y el mar siempre los ganaba." }
  ],
  agua: [
    { speaker: "Marwa", text: "¡Esto es precioso!" }
  ],
  toallas: [
    { speaker: "Alejandra", text: "Siempre perdíamos las cosas aquí…" },
    { speaker: "Marwa", text: "Pero siempre las encontrábamos también." }
  ],
  picnic: [
    { speaker: "Marwa", text: "Esto siempre era lo mejor del día…" },
    { speaker: "Alejandra", text: "Comer después de bañarnos." }
  ],
  mirador: [
    { speaker: "Marwa", text: "Ojalá este momento no terminara nunca…" },
    { speaker: "Alejandra", text: "Pero si no terminara… no sería especial." }
  ],
  intermedia: { speaker: "Voz misteriosa", text: "El mar guarda todo lo que el tiempo no quiere recordar." },
  finalCinematic: [
    { speaker: "Marwa", text: "Este sitio tiene demasiados recuerdos…" },
    { speaker: "Alejandra", text: "Y todos buenos." },
    { speaker: "Marwa", text: "¿Sabes qué es lo mejor de la playa?" },
    { speaker: "Alejandra", text: "¿Qué?" },
    { speaker: "Marwa", text: "Que siempre volvemos." },
    { speaker: "Alejandra", text: "Siempre." }
  ],
  closing: [
    { speaker: "Narrador", text: "El verano siempre vuelve… pero hay un lugar donde los recuerdos se vuelven más personales. Un lugar donde todo empezó a sentirse como hogar." }
  ],
  memory: {
    title: "Los veranos infinitos",
    date: "Veranos varios (2014–2018 aprox.)",
    desc: "Entre arena, sal y sol descubrimos que los mejores días no necesitan planes… solo compañía."
  }
};

// =========================================================
// CAPITULO 7 - LA CASA DE ALEJANDRA
// =========================================================
export const CH7 = {
  id: 7,
  title: "Capítulo 7",
  name: "LA CASA DE ALEJANDRA",
  meta: "2015–2019 — Casa de Alejandra (El Tablero)",
  goal: "Recuperar los \"Objetos del Hogar\", recuerdos personales escondidos dentro de la casa.",
  intro: [
    { speaker: "Narrador", text: "Hay lugares que no son solo lugares. Son refugios." },
    { speaker: "Alejandra", text: "Bienvenida a mi casa." },
    { speaker: "Marwa", text: "Ya era hora de que me invitaras." },
    { speaker: "Voz misteriosa", text: "Este lugar guarda demasiados recuerdos. Por eso… están fragmentados." }
  ],
  entrada: [
    { speaker: "Marwa", text: "Siempre dejábamos las mochilas aquí." },
    { speaker: "Alejandra", text: "Y siempre las olvidábamos aquí también." }
  ],
  salon: [
    { speaker: "Marwa", text: "Siempre veíamos tonterías después del cole…" }
  ],
  cocina: [
    { speaker: "Alejandra", text: "Aquí siempre había comida…" }
  ],
  habitacion: [
    { speaker: "Marwa", text: "Este cuarto sí que lo conozco…" }
  ],
  lavadero: [
    { speaker: "Marwa", text: "Esto es típico…" }
  ],
  intermedia: { speaker: "Voz misteriosa", text: "Los hogares no olvidan. Solo esperan." },
  emocional: [
    { speaker: "Marwa", text: "Esta casa es como un segundo cole para mí." },
    { speaker: "Alejandra", text: "Creo que has pasado más tiempo aquí que en tu casa." },
    { speaker: "Marwa", text: "Y no cambiaría eso por nada." }
  ],
  finalCinematic: [
    { speaker: "Alejandra", text: "Nunca me di cuenta de cuántas cosas vivimos aquí…" },
    { speaker: "Marwa", text: "Porque cuando estás con alguien importante… no piensas en los lugares." },
    { speaker: "Alejandra", text: "Solo en la persona." }
  ],
  closing: [
    { speaker: "Narrador", text: "A veces crecer significa cambiar de lugar. Pero no de persona." }
  ],
  memory: {
    title: "Donde siempre volvíamos",
    date: "2015–2019 aprox.",
    desc: "Entre paredes conocidas y momentos cotidianos, descubrimos que un hogar también puede ser donde están tus personas favoritas."
  }
};

// =========================================================
// CAPITULO 8 - EL INSTITUTO
// =========================================================
export const CH8 = {
  id: 8,
  title: "Capítulo 8",
  name: "EL INSTITUTO",
  meta: "2019–2021 — Instituto",
  goal: "Recuperar los \"Horarios Perdidos\", porque el instituto ha mezclado todas las clases y no podéis encontrar vuestra aula… ni vuestra rutina juntas.",
  intro: [
    { speaker: "Narrador", text: "Crecer significa entrar en lugares más grandes… pero no siempre más fáciles de entender." },
    { speaker: "Marwa", text: "Esto es enorme…" },
    { speaker: "Alejandra", text: "Sí… y no sé dónde está mi clase." },
    { speaker: "Voz misteriosa", text: "Los recuerdos de esta etapa están desordenados. Tendréis que reconstruir vuestra rutina." }
  ],
  entrada: [
    { speaker: "Alejandra", text: "Esto parece un laberinto…" },
    { speaker: "Marwa", text: "Más o menos lo es." }
  ],
  pasillo: [
    { speaker: "Marwa", text: "No corras…" },
    { speaker: "Alejandra", text: "Estoy intentando…" }
  ],
  ciencias: [
    { speaker: "Alejandra", text: "Esto ya es demasiado…" },
    { speaker: "Marwa", text: "Tú puedes." }
  ],
  biblioteca: [
    { speaker: "Marwa", text: "Antes era todo más fácil…" },
    { speaker: "Alejandra", text: "No creo." }
  ],
  intermedia: { speaker: "Voz misteriosa", text: "Incluso el caos tiene orden… si sabes dónde mirar." },
  banco: [
    { speaker: "Marwa", text: "Da igual lo grande que sea esto…" },
    { speaker: "Alejandra", text: "Siempre nos encontramos." },
    { speaker: "Marwa", text: "Siempre." },
    { speaker: "Alejandra", text: "Nadie nos separa en clase." },
    { speaker: "Marwa", text: "Ni en la vida." }
  ],
  finalCinematic: [
    { speaker: "Profesor", text: "Ahora sí… todo en orden." },
    { speaker: "Marwa", text: "Creo que este ha sido el nivel más caótico." },
    { speaker: "Alejandra", text: "Pero también el más fácil…" },
    { speaker: "Marwa", text: "¿Por qué?" },
    { speaker: "Alejandra", text: "Porque estabas conmigo." }
  ],
  closing: [
    { speaker: "Narrador", text: "Cuando creces… los lugares cambian. Pero algunas personas siguen siendo el punto fijo." }
  ],
  memory: {
    title: "Nada nos separaba",
    date: "2019–2021 aprox.",
    desc: "Entre pasillos largos, horarios imposibles y días que parecían interminables, descubrimos que siempre terminábamos en el mismo sitio: juntas."
  }
};

// =========================================================
// CAPITULO 9 - BACHILLERATO FINAL
// =========================================================
export const CH9 = {
  id: 9,
  title: "Capítulo 9",
  name: "BACHILLERATO FINAL",
  meta: "2023–2024 — Instituto (Bachillerato final)",
  goal: "Recuperar los \"Fragmentos de Decisión\", recuerdos donde vuestra amistad empieza a definirse frente al futuro: seguir juntas o tomar caminos distintos.",
  intro: [
    { speaker: "Narrador", text: "Hay un momento en el que ya no estudias solo para aprobar… estudias para decidir quién vas a ser." },
    { speaker: "Alejandra", text: "Esto ya no es como antes…" },
    { speaker: "Marwa", text: "No…" },
    { speaker: "Marwa", text: "Ahora todo importa." },
    { speaker: "Voz misteriosa", text: "Las decisiones empiezan a crear caminos diferentes. Pero solo uno puede mantenerse intacto." }
  ],
  examen: [
    { speaker: "Marwa", text: "Respira…" },
    { speaker: "Alejandra", text: "No me da tiempo…" }
  ],
  proyectos: [
    { speaker: "Alejandra", text: "Sin ti esto sería imposible…" },
    { speaker: "Marwa", text: "Lo sé." }
  ],
  patio: [
    { speaker: "Marwa", text: "¿Te da miedo el futuro?" },
    { speaker: "Alejandra", text: "Un poco." },
    { speaker: "Marwa", text: "A mí también." },
    { speaker: "Alejandra", text: "Pero más miedo me daría hacerlo sin ti." },
    { speaker: "Marwa", text: "Entonces no lo hagas." }
  ],
  finalCinematic: [
    { speaker: "Alejandra", text: "Pase lo que pase…" },
    { speaker: "Marwa", text: "Pase lo que pase…" },
    { speaker: "LAS DOS", text: "No nos vamos a soltar." }
  ],
  closing: [
    { speaker: "Narrador", text: "Las decisiones cambian caminos… pero no cambian vínculos." }
  ],
  memory: {
    title: "Pase lo que pase",
    date: "2023–2024 aprox.",
    desc: "En medio de exámenes, decisiones y futuros inciertos, entendimos que había algo que no necesitaba planificación: seguir estando la una para la otra."
  }
};

// =========================================================
// CAPITULO 10 - UNIVERSIDAD (EL PRESENTE)
// =========================================================
export const CH10 = {
  id: 10,
  title: "Capítulo 10",
  name: "UNIVERSIDAD (PRESENTE)",
  meta: "2025–2026 — Universidad (Farmacia / etapa actual)",
  goal: "Reconstruir el \"Álbum Real\", juntando todos los recuerdos vividos antes de que el juego se cierre… pero ahora en el presente.",
  intro: [
    { speaker: "Narrador", text: "Llegasteis lejos. Sin daros cuenta… el camino se hizo más grande." },
    { speaker: "Alejandra", text: "Parece mentira que estemos aquí…" },
    { speaker: "Marwa", text: "Sí… Después de todo." },
    { speaker: "Voz misteriosa", text: "Todos los recuerdos han sido recuperados. Solo falta uno." }
  ],
  cafeteria: [
    { speaker: "Alejandra", text: "¿Te acuerdas del cole?" },
    { speaker: "Marwa", text: "A veces parece otra vida." }
  ],
  laboratorios: [
    { speaker: "Marwa", text: "Mira dónde estamos ahora…" },
    { speaker: "Alejandra", text: "Y pensamos que el colegio era difícil…" }
  ],
  descanso: [
    { speaker: "Marwa", text: "Hemos cambiado mucho…" },
    { speaker: "Alejandra", text: "Sí… Pero no lo importante." }
  ],
  finalCinematic: [
    { speaker: "Narrador", text: "Cada recuerdo no era un nivel… era un momento real." }
  ],
  // Mensaje final - LITERAL del GDD, palabra por palabra
  mensajeFinal: [
    "Alejandra…",
    "Desde aquel día en infantil hasta hoy…",
    "nunca fue solo el tiempo lo que nos unió.",
    "fueron todos los momentos pequeños:",
    "las risas, los sitios, las guaguas, el bar, el SPAR, la playa…",
    "pero sobre todo, fue estar ahí.",
    "No importa lo que cambie, ni lo lejos que estemos en algún momento…",
    "porque hay personas que no son parte de un recuerdo.",
    "son el recuerdo.",
    "Gracias por ser mi historia favorita.",
    "Y por seguir siéndolo."
  ],
  finFrase: "FIN… pero algunos recuerdos nunca terminan.",
  fotosFinal: [
    "Primer día de amistad",
    "Siempre juntas",
    "Bar de los sábados",
    "Trayectos juntas",
    "Casa / recuerdos cotidianos"
  ]
};

export const CHAPTERS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8, CH9, CH10];
