// Chapter step lists. Steps drive the universal ChapterScene.
// Text references point into the literal script in script.js.
import { CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8, CH9, CH10, CONTROLS } from './script.js';
import { PAL } from '../systems/Palette.js';

const RAINBOW = [
  { label: 'Rojo', color: 0xe14b4b },
  { label: 'Naranja', color: 0xf3923f },
  { label: 'Amarillo', color: 0xf3d24f },
  { label: 'Verde', color: 0x6cba5a },
  { label: 'Azul', color: 0x4f8df3 },
  { label: 'Añil', color: 0x5f4fb5 },
  { label: 'Violeta', color: 0x8b4fb5 }
];

const LIBROS = [
  { label: 'Rojo', color: 0xe14b4b },
  { label: 'Azul', color: 0x4f8df3 },
  { label: 'Verde', color: 0x6cba5a },
  { label: 'Amarillo', color: 0xf3d24f },
  { label: 'Naranja', color: 0xf3923f }
];

// =========================================================
// CHAPTER 1 - UN NUEVO COMIENZO
// =========================================================
const chapter1 = {
  data: CH1,
  room: {
    bg: PAL.warmBg,
    floor: PAL.cream,
    accent: PAL.sun,
    width: 1100,
    height: 700,
    props: [
      { type: 'mesa', x: 250, y: 200, label: 'Mesa' },
      { type: 'mesa', x: 400, y: 200 },
      { type: 'estanteria', x: 600, y: 120 },
      { type: 'caja', x: 800, y: 250, label: 'Juguetes' },
      { type: 'ventana', x: 900, y: 120, label: 'Ventana' },
      { type: 'mesa', x: 250, y: 500, label: 'Mural' }
    ],
    zones: {
      Biblioteca: { x: 600, y: 180 },
      'Rincón de Pintura': { x: 200, y: 350 },
      Juguetes: { x: 800, y: 290 },
      Ventana: { x: 900, y: 170 },
      Mural: { x: 250, y: 540 },
      Patio: { x: 950, y: 500 }
    },
    spawn: { x: 300, y: 400 }
  },
  steps: [
    { type: 'dialogue', lines: CH1.intro },
    { type: 'tutorial', lines: CONTROLS },
    {
      type: 'visit',
      title: 'Enseña el aula a Marwa',
      zones: CH1.zones.map(z => ({ name: z.name, dialogue: z.dialogue }))
    },
    { type: 'dialogue', lines: CH1.midCinematic },
    {
      type: 'collect',
      title: 'Reconstruye el mural — busca las 10 piezas',
      count: 10,
      perItemLine: CH1.piecesHint,
      lastLine: CH1.piecesLast
    },
    {
      type: 'puzzle',
      kind: 'jigsaw',
      title: 'Coloca las 10 piezas del mural',
      count: 10,
      hint: CH1.jigsawHint
    },
    { type: 'dialogue', lines: CH1.finalCinematic },
    { type: 'goTo', zone: 'Patio' },
    { type: 'dialogue', lines: CH1.patio },
    { type: 'memoryUnlock', memory: CH1.memory },
    { type: 'dialogue', lines: CH1.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 2: Primaria' }
  ]
};

// =========================================================
// CHAPTER 2 - LOS AÑOS DE PRIMARIA
// =========================================================
const chapter2 = {
  data: CH2,
  room: {
    bg: PAL.sky,
    floor: PAL.cream,
    accent: PAL.leaf,
    width: 1200,
    height: 760,
    props: [
      { type: 'estanteria', x: 200, y: 150, label: 'Biblioteca' },
      { type: 'mesa', x: 500, y: 200, label: 'Gimnasio' },
      { type: 'mesa', x: 800, y: 200, label: 'Aula' },
      { type: 'mesa', x: 300, y: 500, label: 'Comedor' },
      { type: 'mesa', x: 950, y: 500, label: 'Patio' },
      { type: 'banco', x: 700, y: 600, label: 'Banco' }
    ],
    zones: {
      Biblioteca: { x: 200, y: 220 },
      Gimnasio: { x: 500, y: 270 },
      Aula: { x: 800, y: 270 },
      Patio: { x: 950, y: 560 },
      Comedor: { x: 300, y: 560 },
      Banco: { x: 700, y: 660 }
    },
    spawn: { x: 500, y: 400 }
  },
  steps: [
    { type: 'dialogue', lines: CH2.intro },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Biblioteca — ordena los libros',
      items: LIBROS,
      subtitle: 'Cinco libros según el color del lomo. Rojo. Azul. Verde. Amarillo. Naranja.'
    },
    { type: 'dialogue', lines: CH2.campana.found },
    { type: 'puzzle', kind: 'cart', title: 'Gimnasio — circuito de saltos, red y colchonetas' },
    { type: 'dialogue', lines: CH2.trofeo.found },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Aula — caja de pinturas (arcoíris)',
      items: RAINBOW,
      subtitle: 'Rojo. Naranja. Amarillo. Verde. Azul. Añil. Violeta.'
    },
    {
      type: 'collect',
      title: 'Reloj del patio — encuentra los 3 engranajes',
      count: 3,
      perItemLine: { speaker: 'Marwa', text: '¡Mira! Aquí hay una.' }
    },
    { type: 'dialogue', lines: [CH2.llave.pista] },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Donde los niños descansan… pero no duermen.',
      options: ['🌳', '🪴', '🪑', '🛏️', '🛋️', '🚪'],
      correctIdx: 2
    },
    { type: 'dialogue', lines: CH2.finalCinematic },
    { type: 'goTo', zone: 'Banco' },
    { type: 'dialogue', lines: CH2.banco },
    { type: 'memoryUnlock', memory: CH2.memory },
    { type: 'dialogue', lines: CH2.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 3: El Bar de los Recuerdos' }
  ]
};

// =========================================================
// CHAPTER 3 - EL BAR
// =========================================================
const chapter3 = {
  data: CH3,
  room: {
    bg: PAL.peach,
    floor: PAL.cream,
    accent: PAL.coral,
    width: 1200,
    height: 720,
    props: [
      { type: 'mesa', x: 200, y: 200, label: 'Mesa 1' },
      { type: 'mesa', x: 380, y: 200, label: 'Mesa 2' },
      { type: 'mesa', x: 560, y: 200, label: 'Mesa 3' },
      { type: 'mesa', x: 740, y: 200, label: 'Mesa 4' },
      { type: 'mesa', x: 920, y: 200, label: 'Mesa 5' },
      { type: 'estanteria', x: 600, y: 90, label: 'Barra' },
      { type: 'caja', x: 1050, y: 500, label: 'Cocina' },
      { type: 'banco', x: 600, y: 600, label: 'Terraza' }
    ],
    zones: {
      Barra: { x: 600, y: 140 },
      Cocina: { x: 1050, y: 540 },
      Terraza: { x: 600, y: 640 },
      Almacen: { x: 150, y: 600 },
      Bordillo: { x: 1100, y: 650 }
    },
    spawn: { x: 600, y: 400 }
  },
  steps: [
    { type: 'dialogue', lines: CH3.intro },
    {
      type: 'collect',
      title: 'Limpia las 5 mesas',
      count: 5,
      perItemLine: CH3.limpiar.hint
    },
    { type: 'dialogue', lines: [CH3.limpiar.end] },
    {
      type: 'puzzle',
      kind: 'memoryOrders',
      pedidos: CH3.pedidos,
      wrongLine: CH3.pedidoIncorrecto
    },
    { type: 'dialogue', lines: CH3.luz.intro },
    { type: 'puzzle', kind: 'lights', title: 'Encuentra la palanca correcta' },
    { type: 'dialogue', lines: CH3.luz.end },
    { type: 'puzzle', kind: 'chaseCoin', title: '¡Atrapa la moneda!' },
    { type: 'dialogue', lines: CH3.moneda.end },
    { type: 'dialogue', lines: CH3.finalCinematic },
    { type: 'goTo', zone: 'Bordillo' },
    { type: 'dialogue', lines: CH3.bordillo },
    { type: 'memoryUnlock', memory: CH3.memory },
    { type: 'dialogue', lines: CH3.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 4: El SPAR' }
  ]
};

// =========================================================
// CHAPTER 4 - SPAR
// =========================================================
const chapter4 = {
  data: CH4,
  room: {
    bg: PAL.cream,
    floor: 0xf3edd9,
    accent: PAL.sea,
    width: 1300,
    height: 760,
    props: [
      { type: 'estanteria', x: 200, y: 150, label: 'Panadería' },
      { type: 'estanteria', x: 450, y: 150, label: 'Lácteos' },
      { type: 'estanteria', x: 700, y: 150, label: 'Chuches' },
      { type: 'estanteria', x: 950, y: 150, label: 'Conservas' },
      { type: 'estanteria', x: 1150, y: 350, label: 'Bebidas' },
      { type: 'caja', x: 650, y: 580, label: 'Caja final' }
    ],
    zones: {
      Panadería: { x: 200, y: 220 },
      Lácteos: { x: 450, y: 220 },
      Chuches: { x: 700, y: 220 },
      Conservas: { x: 950, y: 220 },
      Bebidas: { x: 1150, y: 420 },
      'Caja final': { x: 650, y: 640 }
    },
    spawn: { x: 650, y: 480 }
  },
  steps: [
    { type: 'dialogue', lines: CH4.intro },
    { type: 'goTo', zone: 'Panadería' },
    { type: 'dialogue', lines: CH4.panaderia.enter },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Panadería — ordena los panes por tamaño',
      items: [
        { label: 'Pequeño', color: PAL.peach },
        { label: 'Mediano', color: PAL.coral },
        { label: 'Grande', color: PAL.earth },
        { label: 'XL', color: PAL.rose }
      ],
      subtitle: 'De más pequeño a más grande.'
    },
    { type: 'goTo', zone: 'Lácteos' },
    { type: 'puzzle', kind: 'stealth', title: 'Lácteos — sigilo ligero', guardLine: CH4.lacteos.guardia.text },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Encuentra el yogur correcto',
      options: ['🥛', '🥛', '🍶', '🥛', '🍼', '🥛'],
      correctIdx: 2
    },
    { type: 'goTo', zone: 'Chuches' },
    { type: 'dialogue', lines: CH4.chuches.enter },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Chuches — recuerda las 3 de siempre',
      items: [
        { label: 'Gomi', color: PAL.coral },
        { label: 'Choco', color: PAL.earth },
        { label: 'Piruleta', color: PAL.rose }
      ],
      subtitle: 'Pulsa en este orden: Gomi · Choco · Piruleta.'
    },
    { type: 'dialogue', lines: [CH4.intermedia] },
    { type: 'goTo', zone: 'Conservas' },
    { type: 'puzzle', kind: 'sokoban', title: 'Conservas — empuja la caja al hueco' },
    { type: 'goTo', zone: 'Bebidas' },
    { type: 'puzzle', kind: 'cart', title: 'Bebidas — circuito con el carrito' },
    { type: 'goTo', zone: 'Caja final' },
    {
      type: 'subtitle',
      title: 'LISTA COMPLETA',
      lines: ['pan · leche · chuches · zumo · yogur · papel higiénico']
    },
    { type: 'dialogue', lines: CH4.finalCinematic },
    { type: 'memoryUnlock', memory: CH4.memory },
    { type: 'dialogue', lines: CH4.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 5: La guagua de los recuerdos' }
  ]
};

// =========================================================
// CHAPTER 5 - LA GUAGUA
// =========================================================
const chapter5 = {
  data: CH5,
  room: {
    bg: PAL.sky,
    floor: 0xa7c4d3,
    accent: PAL.sea,
    width: 1100,
    height: 700,
    props: [
      { type: 'silla', x: 220, y: 220, label: 'Sra. delantera' },
      { type: 'silla', x: 360, y: 320, label: 'Chico mochila' },
      { type: 'silla', x: 500, y: 220, label: 'Sra. 2' },
      { type: 'silla', x: 700, y: 320, label: 'NPC' },
      { type: 'silla', x: 900, y: 220, label: 'Panel' }
    ],
    zones: {
      'Sra. delantera': { x: 220, y: 270 },
      'Chico mochila': { x: 360, y: 370 },
      'Sra. 2': { x: 500, y: 270 },
      NPC: { x: 700, y: 370 },
      Panel: { x: 900, y: 270 },
      Asientos: { x: 550, y: 550 }
    },
    spawn: { x: 350, y: 450 }
  },
  steps: [
    { type: 'dialogue', lines: CH5.intro },
    { type: 'goTo', zone: 'Sra. delantera' },
    { type: 'dialogue', lines: [CH5.pasajeros[0]] },
    { type: 'goTo', zone: 'Chico mochila' },
    { type: 'dialogue', lines: [CH5.pasajeros[1]] },
    { type: 'goTo', zone: 'Sra. 2' },
    { type: 'dialogue', lines: [CH5.pasajeros[2]] },
    { type: 'goTo', zone: 'NPC' },
    { type: 'dialogue', lines: [CH5.pasajeros[3]] },
    { type: 'goTo', zone: 'Panel' },
    {
      type: 'puzzle',
      kind: 'select',
      title: 'Panel de rutas — elige la parada correcta',
      options: CH5.paradas,
      correctIdx: CH5.paradas.indexOf(CH5.correcta),
      subtitle: 'Pista del pasado: Colegio → inicio · Bar → rutina · SPAR → compras · Instituto → destino futuro.',
      wrongLines: CH5.mal,
      rightLines: CH5.bien
    },
    { type: 'goTo', zone: 'Asientos' },
    { type: 'dialogue', lines: CH5.emocional },
    { type: 'memoryUnlock', memory: CH5.memory },
    { type: 'dialogue', lines: CH5.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 6: La playa de los recuerdos' }
  ]
};

// =========================================================
// CHAPTER 6 - LA PLAYA
// =========================================================
const chapter6 = {
  data: CH6,
  room: {
    bg: PAL.sky,
    floor: PAL.sun,
    accent: PAL.sea,
    width: 1200,
    height: 760,
    props: [
      { type: 'banco', x: 200, y: 200, label: 'Orilla' },
      { type: 'caja', x: 450, y: 220, label: 'Arena' },
      { type: 'mesa', x: 700, y: 200, label: 'Agua' },
      { type: 'mesa', x: 950, y: 200, label: 'Toallas' },
      { type: 'mesa', x: 400, y: 500, label: 'Picnic' },
      { type: 'mesa', x: 800, y: 500, label: 'Mirador' }
    ],
    zones: {
      Orilla: { x: 200, y: 260 },
      Arena: { x: 450, y: 280 },
      Agua: { x: 700, y: 260 },
      Toallas: { x: 950, y: 260 },
      Picnic: { x: 400, y: 560 },
      Mirador: { x: 800, y: 560 }
    },
    spawn: { x: 600, y: 380 }
  },
  steps: [
    { type: 'dialogue', lines: CH6.intro },
    { type: 'goTo', zone: 'Orilla' },
    { type: 'dialogue', lines: CH6.orilla },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Encuentra la concha correcta',
      options: ['🐚', '🪨', '🐚', '🌟', '🐚', '🐚', '🪨', '🐚'],
      correctIdx: 3
    },
    { type: 'goTo', zone: 'Arena' },
    { type: 'dialogue', lines: CH6.arena },
    {
      type: 'puzzle',
      kind: 'jigsaw',
      title: 'Reconstruye el castillo de arena',
      count: 6
    },
    { type: 'goTo', zone: 'Agua' },
    { type: 'dialogue', lines: CH6.agua },
    {
      type: 'puzzle',
      kind: 'sequence',
      title: 'Sigue las luces bajo el agua',
      items: ['Luz 1', 'Luz 2', 'Luz 3']
    },
    { type: 'dialogue', lines: [CH6.intermedia] },
    { type: 'goTo', zone: 'Toallas' },
    { type: 'dialogue', lines: CH6.toallas },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Memoria visual — encuentra el objeto que se movió',
      options: ['🩴', '🕶️', '🧴', '🩴', '🩴', '🩴'],
      correctIdx: 1
    },
    { type: 'goTo', zone: 'Picnic' },
    { type: 'dialogue', lines: CH6.picnic },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Picnic — ordena la comida',
      items: [
        { label: 'Papas', color: PAL.sun },
        { label: 'Zumo', color: PAL.coral },
        { label: 'Bocadillos', color: PAL.earth },
        { label: 'Fruta', color: PAL.leaf }
      ],
      subtitle: 'En este orden: papas · zumo · bocadillos · fruta.'
    },
    { type: 'goTo', zone: 'Mirador' },
    { type: 'dialogue', lines: CH6.mirador },
    {
      type: 'puzzle',
      kind: 'sequence',
      title: 'Mirador — enciende los recuerdos en orden',
      items: ['llegar a la playa', 'bañarse', 'reír', 'comer', 'ver el atardecer']
    },
    { type: 'dialogue', lines: CH6.finalCinematic },
    { type: 'memoryUnlock', memory: CH6.memory },
    { type: 'dialogue', lines: CH6.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 7: La casa de los recuerdos' }
  ]
};

// =========================================================
// CHAPTER 7 - LA CASA DE ALEJANDRA
// =========================================================
const chapter7 = {
  data: CH7,
  room: {
    bg: PAL.rose,
    floor: PAL.cream,
    accent: PAL.coral,
    width: 1200,
    height: 760,
    props: [
      { type: 'mesa', x: 200, y: 180, label: 'Entrada' },
      { type: 'cama', x: 450, y: 180, label: 'Salón' },
      { type: 'mesa', x: 700, y: 180, label: 'Cocina' },
      { type: 'cama', x: 950, y: 180, label: 'Habitación' },
      { type: 'mesa', x: 300, y: 480, label: 'Escritorio' },
      { type: 'caja', x: 600, y: 480, label: 'Lavadero' },
      { type: 'caja', x: 900, y: 480, label: 'Caja juguetes' }
    ],
    zones: {
      Entrada: { x: 200, y: 240 },
      Salón: { x: 450, y: 240 },
      Cocina: { x: 700, y: 240 },
      Habitación: { x: 950, y: 240 },
      Escritorio: { x: 300, y: 540 },
      Lavadero: { x: 600, y: 540 },
      'Caja juguetes': { x: 900, y: 540 },
      Sofá: { x: 450, y: 320 }
    },
    spawn: { x: 600, y: 400 }
  },
  steps: [
    { type: 'dialogue', lines: CH7.intro },
    { type: 'goTo', zone: 'Entrada' },
    { type: 'dialogue', lines: CH7.entrada },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Encuentra la llave correcta',
      options: ['🔑', '🗝️', '🔑', '🔑', '🔐', '🗝️'],
      correctIdx: 1
    },
    { type: 'goTo', zone: 'Salón' },
    { type: 'dialogue', lines: CH7.salon },
    { type: 'puzzle', kind: 'tvChannels', title: 'Elige el canal que muestra el colegio' },
    { type: 'goTo', zone: 'Cocina' },
    { type: 'dialogue', lines: CH7.cocina },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Cocina — ordena los vasos por tamaño y color',
      items: [
        { label: 'Pequeño', color: PAL.sun },
        { label: 'Mediano', color: PAL.peach },
        { label: 'Grande', color: PAL.coral },
        { label: 'XL', color: PAL.rose }
      ]
    },
    { type: 'goTo', zone: 'Habitación' },
    { type: 'dialogue', lines: CH7.habitacion },
    {
      type: 'collect',
      title: 'Encuentra 3 objetos escondidos: diario, foto antigua, peluche',
      count: 3
    },
    { type: 'goTo', zone: 'Escritorio' },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Escritorio — ordena las páginas mezcladas',
      items: [
        { label: 'Pág. 1', color: PAL.peach },
        { label: 'Pág. 2', color: PAL.coral },
        { label: 'Pág. 3', color: PAL.rose },
        { label: 'Pág. 4', color: PAL.earth }
      ]
    },
    { type: 'goTo', zone: 'Lavadero' },
    { type: 'dialogue', lines: CH7.lavadero },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Encuentra el calcetín perdido',
      options: ['🧦', '🧣', '🧤', '👕', '🧦', '🩳'],
      correctIdx: 4
    },
    { type: 'goTo', zone: 'Caja juguetes' },
    {
      type: 'puzzle',
      kind: 'codeLock',
      title: 'Caja de juguetes — código por fechas',
      code: '20102015',
      subtitle: '2010 (inicio), 2015 (primaria avanzada), 2019 (instituto). Aquí: 2010-2015.'
    },
    { type: 'dialogue', lines: [CH7.intermedia] },
    { type: 'goTo', zone: 'Sofá' },
    { type: 'dialogue', lines: CH7.emocional },
    { type: 'dialogue', lines: CH7.finalCinematic },
    { type: 'memoryUnlock', memory: CH7.memory },
    { type: 'dialogue', lines: CH7.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 8: El instituto de los recuerdos' }
  ]
};

// =========================================================
// CHAPTER 8 - EL INSTITUTO
// =========================================================
const chapter8 = {
  data: CH8,
  room: {
    bg: PAL.cream,
    floor: 0xe0e6d3,
    accent: PAL.sea,
    width: 1300,
    height: 760,
    props: [
      { type: 'taquilla', x: 250, y: 150, label: 'Entrada' },
      { type: 'taquilla', x: 350, y: 150 },
      { type: 'taquilla', x: 450, y: 150 },
      { type: 'estanteria', x: 700, y: 150, label: 'Pasillo' },
      { type: 'mesa', x: 950, y: 150, label: 'Ciencias' },
      { type: 'estanteria', x: 1150, y: 350, label: 'Biblioteca' },
      { type: 'banco', x: 650, y: 600, label: 'Patio' }
    ],
    zones: {
      Entrada: { x: 350, y: 220 },
      Taquillas: { x: 350, y: 280 },
      Pasillo: { x: 700, y: 220 },
      Ciencias: { x: 950, y: 220 },
      Biblioteca: { x: 1150, y: 420 },
      Patio: { x: 650, y: 660 }
    },
    spawn: { x: 600, y: 480 }
  },
  steps: [
    { type: 'dialogue', lines: CH8.intro },
    { type: 'goTo', zone: 'Entrada' },
    { type: 'dialogue', lines: CH8.entrada },
    { type: 'puzzle', kind: 'mapConnect', title: 'Reconstruye el mapa conectando pasillos' },
    { type: 'goTo', zone: 'Taquillas' },
    {
      type: 'puzzle',
      kind: 'codeLock',
      title: 'Taquillas — combinación por fechas',
      code: '2010',
      subtitle: '2010 → inicio · 2013 → SPAR · 2015 → casa · 2019 → instituto.'
    },
    { type: 'goTo', zone: 'Pasillo' },
    { type: 'dialogue', lines: CH8.pasillo },
    { type: 'puzzle', kind: 'stealth', title: 'Pasillo de profesores — sigilo ligero', guardLine: 'Si te ven, vuelves al inicio del pasillo.' },
    { type: 'goTo', zone: 'Ciencias' },
    { type: 'dialogue', lines: CH8.ciencias },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Aula de ciencias — ordena los tubos por color',
      items: RAINBOW.slice(0, 5)
    },
    { type: 'goTo', zone: 'Biblioteca' },
    { type: 'dialogue', lines: CH8.biblioteca },
    {
      type: 'collect',
      title: 'Encuentra los 3 libros correctos con los horarios',
      count: 3
    },
    { type: 'goTo', zone: 'Patio' },
    {
      type: 'puzzle',
      kind: 'find',
      title: 'Patio — mini desafíos',
      options: ['🏃', '🪑', '🌳', '🪴', '🗣️', '🏃'],
      correctIdx: 0
    },
    { type: 'dialogue', lines: [CH8.intermedia] },
    { type: 'dialogue', lines: CH8.banco },
    { type: 'dialogue', lines: CH8.finalCinematic },
    { type: 'memoryUnlock', memory: CH8.memory },
    { type: 'dialogue', lines: CH8.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 9: La universidad de los recuerdos' }
  ]
};

// =========================================================
// CHAPTER 9 - BACHILLERATO FINAL
// =========================================================
const chapter9 = {
  data: CH9,
  room: {
    bg: 0xd9e1eb,
    floor: PAL.cream,
    accent: PAL.deep,
    width: 1200,
    height: 760,
    props: [
      { type: 'mesa', x: 220, y: 180, label: 'Exámenes' },
      { type: 'estanteria', x: 460, y: 180, label: 'Pasillo' },
      { type: 'estanteria', x: 700, y: 180, label: 'Biblioteca' },
      { type: 'mesa', x: 950, y: 180, label: 'Proyectos' },
      { type: 'caja', x: 350, y: 480, label: 'Tiempo' },
      { type: 'banco', x: 800, y: 540, label: 'Patio' }
    ],
    zones: {
      Exámenes: { x: 220, y: 240 },
      Pasillo: { x: 460, y: 240 },
      Biblioteca: { x: 700, y: 240 },
      Proyectos: { x: 950, y: 240 },
      Tiempo: { x: 350, y: 540 },
      Patio: { x: 800, y: 600 }
    },
    spawn: { x: 600, y: 420 }
  },
  steps: [
    { type: 'dialogue', lines: CH9.intro },
    { type: 'goTo', zone: 'Exámenes' },
    { type: 'dialogue', lines: CH9.examen },
    { type: 'puzzle', kind: 'exam', title: 'Examen final' },
    { type: 'goTo', zone: 'Pasillo' },
    {
      type: 'puzzle',
      kind: 'select',
      title: 'Pasillo del futuro — elige la puerta',
      options: ['Universidad', 'Quedarse', 'Mudanzas', 'Cambios de vida'],
      correctIdx: 0
    },
    { type: 'goTo', zone: 'Biblioteca' },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Biblioteca — ordena las decisiones',
      items: [
        { label: 'Estudiar', color: PAL.sea },
        { label: 'Descansar', color: PAL.leaf },
        { label: 'Salir', color: PAL.peach },
        { label: 'Juntas', color: PAL.coral }
      ],
      subtitle: 'Estudiar · Descansar · Salir · Seguir juntas.'
    },
    { type: 'goTo', zone: 'Proyectos' },
    { type: 'dialogue', lines: CH9.proyectos },
    { type: 'puzzle', kind: 'cooperation', title: 'Proyecto final — dividíos el trabajo' },
    { type: 'goTo', zone: 'Tiempo' },
    { type: 'puzzle', kind: 'sync', title: 'Sala del tiempo detenido — moveos sincronizadas' },
    { type: 'goTo', zone: 'Patio' },
    { type: 'dialogue', lines: CH9.patio },
    { type: 'dialogue', lines: CH9.finalCinematic },
    { type: 'memoryUnlock', memory: CH9.memory },
    { type: 'dialogue', lines: CH9.closing },
    { type: 'chapterEnd', nextLabel: 'Capítulo 10: El final de los recuerdos' }
  ]
};

// =========================================================
// CHAPTER 10 - UNIVERSIDAD (EL PRESENTE)
// =========================================================
const chapter10 = {
  data: CH10,
  room: {
    bg: PAL.sky,
    floor: PAL.cream,
    accent: PAL.sun,
    width: 1200,
    height: 760,
    props: [
      { type: 'mesa', x: 220, y: 200, label: 'Cafetería' },
      { type: 'estanteria', x: 470, y: 200, label: 'Biblioteca' },
      { type: 'mesa', x: 720, y: 200, label: 'Laboratorios' },
      { type: 'banco', x: 980, y: 200, label: 'Parada' },
      { type: 'banco', x: 600, y: 540, label: 'Descanso' }
    ],
    zones: {
      Cafetería: { x: 220, y: 260 },
      Biblioteca: { x: 470, y: 260 },
      Laboratorios: { x: 720, y: 260 },
      Parada: { x: 980, y: 260 },
      Descanso: { x: 600, y: 600 }
    },
    spawn: { x: 600, y: 400 }
  },
  steps: [
    { type: 'dialogue', lines: CH10.intro },
    { type: 'goTo', zone: 'Cafetería' },
    { type: 'dialogue', lines: CH10.cafeteria },
    { type: 'photoFinal', name: 'Primer día de amistad' },
    { type: 'goTo', zone: 'Biblioteca' },
    {
      type: 'puzzle',
      kind: 'sort',
      title: 'Biblioteca — ordena recuerdos en línea del tiempo',
      items: [
        { label: 'Infantil', color: PAL.coral },
        { label: 'Primaria', color: PAL.peach },
        { label: 'Bar', color: PAL.earth },
        { label: 'SPAR', color: PAL.sea },
        { label: 'Playa', color: PAL.sun },
        { label: 'Casa', color: PAL.rose },
        { label: 'Instituto', color: PAL.leaf },
        { label: 'Bachi', color: PAL.deep },
        { label: 'Uni', color: PAL.sky }
      ]
    },
    { type: 'photoFinal', name: 'Siempre juntas' },
    { type: 'goTo', zone: 'Laboratorios' },
    { type: 'dialogue', lines: CH10.laboratorios },
    { type: 'photoFinal', name: 'Bar de los sábados' },
    { type: 'goTo', zone: 'Parada' },
    { type: 'photoFinal', name: 'Trayectos juntas' },
    { type: 'goTo', zone: 'Descanso' },
    { type: 'dialogue', lines: CH10.descanso },
    { type: 'photoFinal', name: 'Casa / recuerdos cotidianos' },
    { type: 'dialogue', lines: CH10.finalCinematic },
    { type: 'ending' }
  ]
};

export const CHAPTERS_CONFIG = [
  chapter1, chapter2, chapter3, chapter4, chapter5,
  chapter6, chapter7, chapter8, chapter9, chapter10
];
