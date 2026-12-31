/**
 * Bilingual copy for Huenuman Orfebrería.
 * Spanish is the source language; English mirrors it.
 * All original texts come from huenumanorfebreria.cl.
 */

export type Locale = 'es' | 'en';

export const locales: Locale[] = ['es', 'en'];

export interface GalleryPiece {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  title: Record<Locale, string>;
  term: string;
  body: Record<Locale, string>;
  span: 'wide' | 'tall' | 'std';
}

export interface GlossaryEntry {
  id: string;
  term: string;
  /** Icon key — matches the glyph component. */
  glyph: string;
  /** Gallery piece id this symbol is shown in. */
  ref: string;
  /** Bilingual short name, ordered per locale when rendered. */
  gloss: Record<Locale, string>;
  body: Record<Locale, string>;
}

export interface Site {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    oficio: string;
    gallery: string;
    symbolism: string;
    craft: string;
    contact: string;
    langSwitch: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    ctaGallery: string;
    ctaContact: string;
    scroll: string;
    imageAlt: string;
    caption: string;
  };
  manifesto: {
    label: string;
    heading: string;
    quote: string;
    body: string[];
    coop: string;
    sign: string;
    portraitAlt: string;
  };
  gallery: {
    label: string;
    heading: string;
    intro: string;
    open: string;
    close: string;
    next: string;
    prev: string;
    caption: string;
  };
  symbolism: {
    label: string;
    heading: string;
    intro: string;
    seePiece: string;
  };
  craft: {
    label: string;
    heading: string;
    intro: string;
    materials: { name: string; note: string }[];
    steps: { title: string; text: string }[];
  };
  pride: {
    label: string;
    heading: string;
    body: string;
    flag: string;
  };
  contact: {
    greeting: string;
    greetingGloss: string;
    label: string;
    heading: string;
    body: string;
    phone: string;
    email: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
    rights: string;
    credit: string;
  };
}

export const gallery: GalleryPiece[] = [
  {
    id: 'plateria',
    src: '/images/galeria/01.jpg',
    term: 'Platería',
    span: 'wide',
    alt: {
      es: 'Pieza de platería Mapuche en plata',
      en: 'Mapuche silver piece handcrafted in silver',
    },
    title: { es: 'La platería Mapuche', en: 'Mapuche silverwork' },
    body: {
      es: `Uno de los aspectos más llamativos de la cultura Mapuche, sin duda es su platería, esta es la manera tangible por medio de la cual el pueblo se comunicaba y se comunica, utilizando simbolismos y representaciones de la naturaleza, aspectos de su religiosidad y cosmovisión.
Las fotografías que a continuación comparto son solo algunas de la enorme variedad tanto de Chaway, Sikil y tupu que existen y que se pueden reproducir, estas prendas constituyen un significado profundo tomando aspectos centrales de la cultura como la fertilidad, la protección, la descendencia, religiosidad y la perpetuidad.`,
      en: `One of the most remarkable characteristics of Mapuche culture, is its work using silver. It was a tangible way by which our people utilized symbols and representations of nature to communicate aspects of their religion and worldview; a tradition that continues today.
The following pictures are a sample of the enormous variety of existing Chaway (earrings), Sikil (pectoral), Pendientes (pendants) and Tupu (pin) that we recreate. This pieces have profound significance, and reflect essential aspects of culture: fertility, protection, lineage, religion, and continuity.`,
    },
  },
  {
    id: 'kultrun',
    src: '/images/galeria/02.jpg',
    term: 'Kultrun',
    span: 'std',
    alt: {
      es: 'Kultrun, instrumento ceremonial Mapuche con la cosmovisión pintada en su base',
      en: 'Kultrun, Mapuche ceremonial drum painted with the worldview',
    },
    title: { es: 'El kultrun', en: 'The kultrun' },
    body: {
      es: `El kultrun es un instrumento musical/ceremonial, en cuya base se dibuja una serie de representaciones de la cosmovisión y religiosidad Mapuche, la mitad del universo, se encuentran los cuatro puntos cardinales con líneas a manera de cruz y sus extremos se ramifican en tres líneas más, representando las patas del choique, (Ñandú); dentro de los cuartos se dibujan las cuatro estaciones del año, sol y luna, o estrellas.`,
      en: `The kultrun is a ceremonial musical instrument, its head decorated with representations of the Mapuche worldview and religion. In the middle of the Mapuche world, the four cardinal points are represented as lines forming a cross, with ends branched into three lines, resembling the legs of the bird choique, (Ñandú); inside each quarter of the cross are images for the four seasons of the year, sun and moon, or stars.`,
    },
  },
  {
    id: 'gemil',
    src: '/images/galeria/03.jpg',
    term: 'Gemil',
    span: 'std',
    alt: {
      es: 'Gemil, cruz de bordes escalonados empleada en los textiles Mapuche',
      en: 'Gemil, stepped-edge cross used in Mapuche textiles',
    },
    title: { es: 'El gemil', en: 'The gemil' },
    body: {
      es: `El Gemil es utilizado en los textiles mapuche; es una especie de cruz con bordes escalonados, como la cruz chacana que utilizaban los pueblos precolombinos.
Nos encontramos con cuatro puntas que usualmente hacen referencia a las estaciones y al ir una junto a la otra también simbolizan perpetuidad.`,
      en: `The Gemil is used in Mapuche textiles; it is a sort of cross with stepped edges, like the Chacana cross used by the pre-Columbian peoples.
These four points usually refer to the seasons and the fact that they are next to each other, also symbolize perpetuity.`,
    },
  },
  {
    id: 'trapelacucha',
    src: '/images/galeria/Trapelacucha-2.jpg',
    term: 'Trapelacucha',
    span: 'tall',
    alt: {
      es: 'Trapelacucha, pectoral Mapuche de placas y discos unidos por eslabones',
      en: 'Trapelacucha, Mapuche pectoral of linked plates and discs',
    },
    title: { es: 'La trapelacucha', en: 'The trapelacucha' },
    body: {
      es: `La Trapelacucha es una de las joyas más usadas dentro de la indumentaria femenina, representa el mundo celestial y terrenal del hombre. La placa superior muestra una pareja de aves, en donde se manifiesta la dualidad entre lo femenino y masculino, sus eslabones son la conexión entre el cielo y la tierra, y los discos pueden ser deidades infraterrenales, la familia o el espíritu de los antepasados.`,
      en: `The Trapelacucha is one of the most used pieces of jewelry as part of women's attire. It represents the celestial and earthly world of mankind. The upper plate shows a pair of birds, manifesting the duality between the feminine and masculine, its links are the connection between heaven and earth, and the disks can be deities, the family, or the spirit of the ancestors.`,
    },
  },
  {
    id: 'chaway',
    src: '/images/galeria/05.jpg',
    term: 'Chaway',
    span: 'std',
    alt: {
      es: 'Chaway, aros Mapuche de plata con luna o dos lunas',
      en: 'Chaway, Mapuche silver hoops with one or two moons',
    },
    title: { es: 'Los chaway', en: 'The chaway' },
    body: {
      es: `La importancia de los chaway (aros) en la cultura Mapuche es mucha. Se comienza rompiendo la oreja en una ceremonia llamada Katan Pilun, marcando así la edad fértil de la mujer. Luego cuando ya es adulta si es soltera, usará aritos con una luna y si es casada Chaway epu kuyen (aros dos lunas).`,
      en: `The importance of the chaway (hoops) in the Mapuche culture is enormous. In a ceremony called Katan Pilun, marking the beginning of the fertile age of the woman, her earlobes are perforated, and she can start wearing earrings. When she reaches adulthood, if she is single, she will wear earrings with a single moon, and if she is married she will wear Chaway epu kuyen (two moons).`,
    },
  },
];

export const glossary: GlossaryEntry[] = [
  {
    id: 'chaway',
    term: 'Chaway',
    glyph: 'chaway',
    ref: 'chaway',
    gloss: { es: 'Aros', en: 'Earrings' },
    body: {
      es: 'El chaway son los aros de la cultura Mapuche. Marcan un rito de paso: la ceremonia Katan Pilun abre la oreja y con ella la edad fértil de la mujer. La luna única acompaña a quien es soltera; Chaway epu kuyen, los aros de dos lunas, a quien es casada.',
      en: 'The chaway are the earrings of Mapuche culture. They mark a rite of passage: the Katan Pilun ceremony pierces the ear and with it the fertile age of a woman. The single moon accompanies those who are single; Chaway epu kuyen, the two-moon earrings, those who are married.',
    },
  },
  {
    id: 'sikil',
    term: 'Sikil',
    glyph: 'sikil',
    ref: 'plateria',
    gloss: { es: 'Pectoral', en: 'Chest ornament' },
    body: {
      es: 'El sikil es el pectoral Mapuche, que se lleva sobre el pecho como amuleto y como declaración. Sus placas y discos ordenan el cielo y la tierra sobre el cuerpo de quien lo usa.',
      en: 'The sikil is the Mapuche chest ornament, worn over the chest as an amulet and as a statement. Its plates and discs order heaven and earth over the body of whoever wears it.',
    },
  },
  {
    id: 'tupu',
    term: 'Tupu',
    glyph: 'tupu',
    ref: 'plateria',
    gloss: { es: 'Horquilla', en: 'Garment pin' },
    body: {
      es: 'El tupu es la gran horquilla que sujeta la indumentaria femenina. De punta afilada y cabeza ornamental, es a la vez herramienta y joya: cierra la prenda y abre la conversación.',
      en: 'The tupu is the large pin that fastens women’s clothing. With a sharp point and an ornamental head, it is tool and jewel at once: it closes the garment and opens the conversation.',
    },
  },
  {
    id: 'trapelacucha',
    term: 'Trapelacucha',
    glyph: 'trapelacucha',
    ref: 'trapelacucha',
    gloss: { es: 'Pectoral enlazado', en: 'Linked pectoral' },
    body: {
      es: 'La trapelacucha es una de las joyas más usadas en la indumentaria femenina. La placa superior lleva una pareja de aves —la dualidad femenino/masculino—, los eslabones conectan cielo y tierra, y los discos guardan a los antepasados.',
      en: 'The trapelacucha is one of the most used pieces in women’s attire. The upper plate carries a pair of birds —the masculine/feminine duality—, the links connect heaven and earth, and the discs hold the ancestors.',
    },
  },
  {
    id: 'gemil',
    term: 'Gemil',
    glyph: 'gemil',
    ref: 'gemil',
    gloss: { es: 'Cruz escalonada', en: 'Stepped cross' },
    body: {
      es: 'El gemil es un cruce de bordes escalonados presente en los textiles, pariente de la chacana precolombina. Sus cuatro puntas aluden a las estaciones y, encadenadas entre sí, a la perpetuidad.',
      en: 'The gemil is a stepped-edge cross present in textiles, a cousin of the pre-Columbian chacana. Its four points refer to the seasons and, chained one to the next, to perpetuity.',
    },
  },
  {
    id: 'kultrun',
    term: 'Kultrun',
    glyph: 'kultrun',
    ref: 'kultrun',
    gloss: { es: 'Caja ceremonial', en: 'Ceremonial drum' },
    body: {
      es: 'El kultrun es el instrumento ceremonial cuya base dibuja el universo Mapuche: los cuatro puntos cardinales en cruz, cuyas puntas se ramifican como las patas del choique, y dentro de cada cuarto, las estaciones, el sol, la luna o las estrellas.',
      en: 'The kultrun is the ceremonial instrument whose face draws the Mapuche universe: the four cardinal points as a cross, its ends branching like the legs of the choique, and inside each quarter the seasons, the sun, the moon or the stars.',
    },
  },
];

const shared = {
  nav: {
    oficio: { es: 'La orfebre', en: 'The silversmith' },
    gallery: { es: 'Galería', en: 'Gallery' },
    symbolism: { es: 'Simbología', en: 'Symbolism' },
    craft: { es: 'El oficio', en: 'The craft' },
    contact: { es: 'Contacto', en: 'Contact' },
    langSwitch: { es: 'Switch to English', en: 'Cambiar a español' },
    skip: { es: 'Saltar al contenido', en: 'Skip to content' },
  },
  hero: {
    eyebrow: { es: 'Orfebrería Mapuche contemporánea', en: 'Contemporary Mapuche silversmith' },
    title: { es: 'Huenuman', en: 'Huenuman' },
    lead: {
      es: 'Piezas hechas a mano en plata y cobre que recogen la platería Mapuche antigua con aires de hoy. Entre chaway, sikil y tupu, una manera de volver a los ancestros.',
      en: 'Handmade silver and copper pieces that gather old Mapuche silverwork with a contemporary air. Among chaway, sikil and tupu, a way of returning to the ancestors.',
    },
    ctaGallery: { es: 'Ver las piezas', en: 'See the pieces' },
    ctaContact: { es: 'Escribir a Sandra', en: 'Write to Sandra' },
    scroll: { es: 'Desliza', en: 'Scroll' },
    imageAlt: {
      es: 'Colgantes y sortijas de plata con el gemil, junto a las tarjetas de Huenuman',
      en: 'Silver pendants and rings with the gemil, next to Huenuman cards',
    },
    caption: {
      es: 'Plata · Cobre · Fieltro',
      en: 'Silver · Copper · Felt',
    },
  },
  manifesto: {
    label: { es: 'La orfebre', en: 'The silversmith' },
    heading: {
      es: 'Sandra Huenumán León',
      en: 'Sandra Huenumán León',
    },
    quote: {
      es: 'Soy la primer orfebre de mi familia.',
      en: 'I am the first silversmith in my family.',
    },
    body: {
      es: [
        'Mi nombre es Sandra Huenumán León, nací en Santiago de Chile; soy la primer orfebre de mi familia. Mi emprendimiento obedece a la necesidad de conocer y acercarme a mis ancestros de manera refinada, por medio de este oficio que realizo hace cuatro años.',
        'Mis productos recogen aspectos de la platería Mapuche antigua, con aires contemporáneos hechos a mano en plata, cobre y aplicación de fieltro como elemento diferenciador en algunas piezas.',
      ],
      en: [
        'My name is Sandra Huenumán León, I was born in Santiago de Chile; I am the first silversmith in my family. My enterprise flows from the need to know and connect with my ancestors in a refined form, by means of this craft that I have been developing for the last four years.',
        'My creations gather aspects of old Mapuche silver work, infused with a contemporary look, handmade in silver, copper and often applying felt on some pieces as a differentiating element.',
      ],
    },
    coop: {
      es: 'Socia fundadora en la Cooperativa de Trabajo de Artistas Mapuche Kumelka.',
      en: 'Founding member of Kumelka, work cooperative of Mapuche artists.',
    },
    sign: { es: 'Orfebre · Santiago de Chile', en: 'Silversmith · Santiago de Chile' },
    portraitAlt: {
      es: 'Sandra Huenumán León, orfebre Mapuche, con un anillo de plata de su autoría',
      en: 'Sandra Huenumán León, Mapuche silversmith, wearing a silver ring of her own making',
    },
  },
  gallery: {
    label: { es: 'Galería', en: 'Gallery' },
    heading: { es: 'Piezas y sus significados', en: 'Pieces and their meanings' },
    intro: {
      es: 'Cada fotografía es una puerta a un símbolo. Toca una pieza para leer su historia completa.',
      en: 'Each photograph is a door to a symbol. Tap a piece to read its full story.',
    },
    open: { es: 'Abrir pieza', en: 'Open piece' },
    close: { es: 'Cerrar', en: 'Close' },
    next: { es: 'Siguiente', en: 'Next' },
    prev: { es: 'Anterior', en: 'Previous' },
    caption: { es: 'Pieza', en: 'Piece' },
  },
  symbolism: {
    label: { es: 'Simbología', en: 'Symbolism' },
    heading: { es: 'Un alfabeto de plata', en: 'An alphabet of silver' },
    intro: {
      es: 'La platería es la manera tangible por medio de la cual el pueblo Mapuche se comunicaba y se comunica: simbolismos y representaciones de la naturaleza, aspectos de su religiosidad y cosmovisión.',
      en: 'Silverwork is the tangible way in which the Mapuche people communicated and communicate: symbols and representations of nature, aspects of their religion and worldview.',
    },
    seePiece: { es: 'Ver la pieza', en: 'See the piece' },
  },
  craft: {
    label: { es: 'El oficio', en: 'The craft' },
    heading: { es: 'Plata, cobre y fieltro', en: 'Silver, copper and felt' },
    intro: {
      es: 'Trabajo manual, pieza por pieza. La plata abre el trazo, el cobre da el calor y el fieltro —elemento diferenciador— viste algunas piezas con la textura de la lana.',
      en: 'Handwork, piece by piece. Silver opens the line, copper brings the warmth and felt —the differentiating element— dresses some pieces with the texture of wool.',
    },
    materials: [
      { name: { es: 'Plata', en: 'Silver' }, note: { es: 'El trazo principal, pulido a mano.', en: 'The main line, polished by hand.' } },
      { name: { es: 'Cobre', en: 'Copper' }, note: { es: 'Calidez y contraste en cada montura.', en: 'Warmth and contrast in every setting.' } },
      { name: { es: 'Fieltro', en: 'Felt' }, note: { es: 'Textura de lana, elemento diferenciador.', en: 'Wool texture, the differentiating element.' } },
    ],
    steps: [
      { title: { es: 'Mirar', en: 'Look' }, text: { es: 'Partir de las piezas antiguas: chaway, sikil, tupu y sus proporciones.', en: 'Start from the old pieces: chaway, sikil, tupu and their proportions.' } },
      { title: { es: 'Trazar', en: 'Draw' }, text: { es: 'Dibujar el símbolo —gemil, luna, ave— respetando su lectura original.', en: 'Draw the symbol —gemil, moon, bird— keeping its original reading.' } },
      { title: { es: 'Forjar', en: 'Forge' }, text: { es: 'Cortar, dar forma y soldar en plata y cobre, a mano.', en: 'Cut, shape and solder in silver and copper, by hand.' } },
      { title: { es: 'Vestir', en: 'Dress' }, text: { es: 'Acabar con pulido y, en algunas piezas, aplicación de fieltro.', en: 'Finish with polishing and, on some pieces, applied felt.' } },
    ],
  },
  pride: {
    label: { es: 'Raíz', en: 'Roots' },
    heading: {
      es: 'Orgullo Mapuche, orgullo chileno',
      en: 'Mapuche pride, Chilean pride',
    },
    body: {
      es: 'Nacida y criada en Santiago de Chile, Sandra trabaja desde la capital para mantener viva una tradición que cruza la cordillera de la historia: la platería del pueblo Mapuche, patrimonio de Chile y de su gente.',
      en: 'Born and raised in Santiago de Chile, Sandra works from the capital to keep alive a tradition that crosses the cordillera of history: the silverwork of the Mapuche people, heritage of Chile and its people.',
    },
    flag: { es: 'Chile', en: 'Chile' },
  },
  contact: {
    greeting: { es: 'Mari mari', en: 'Mari mari' },
    greetingGloss: { es: 'Bienvenidos · Welcome', en: 'Welcome · Bienvenidos' },
    label: { es: 'Contacto', en: 'Contact' },
    heading: { es: 'Hablemos de una pieza', en: 'Let’s talk about a piece' },
    body: {
      es: 'Encargos, colaboraciones y visitas al taller. Escríbele directamente a Sandra.',
      en: 'Commissions, collaborations and studio visits. Write straight to Sandra.',
    },
    phone: { es: 'Teléfono', en: 'Phone' },
    email: { es: 'Correo', en: 'Email' },
    whatsapp: { es: 'WhatsApp', en: 'WhatsApp' },
    facebook: { es: 'Facebook', en: 'Facebook' },
    instagram: { es: 'Instagram', en: 'Instagram' },
    rights: {
      es: 'Huenuman Orfebrería Mapuche Contemporánea',
      en: 'Huenuman Contemporary Mapuche Silversmith',
    },
    credit: { es: 'Sandra Huenumán León · Orfebre', en: 'Sandra Huenumán León · Silversmith' },
  },
};

function pick(locale: Locale, map: Record<string, Record<Locale, string>>) {
  const out: Record<string, string> = {};
  for (const key of Object.keys(map)) out[key] = map[key][locale];
  return out;
}

export function getSite(locale: Locale): Site {
  return {
    meta: {
      title:
        locale === 'es'
          ? 'Huenuman Orfebrería Mapuche Contemporánea · Sandra Huenumán León'
          : 'Huenuman Contemporary Mapuche Silversmith · Sandra Huenumán León',
      description:
        locale === 'es'
          ? 'Orfebrería Mapuche contemporánea hecha a mano en plata, cobre y fieltro por Sandra Huenumán León, orfebre en Santiago de Chile.'
          : 'Contemporary Mapuche silversmith handcrafted in silver, copper and felt by Sandra Huenumán León, silversmith in Santiago de Chile.',
    },
    nav: pick(locale, shared.nav),
    hero: pick(locale, shared.hero),
    manifesto: {
      label: shared.manifesto.label[locale],
      heading: shared.manifesto.heading[locale],
      quote: shared.manifesto.quote[locale],
      body: shared.manifesto.body[locale],
      coop: shared.manifesto.coop[locale],
      sign: shared.manifesto.sign[locale],
      portraitAlt: shared.manifesto.portraitAlt[locale],
    },
    gallery: pick(locale, shared.gallery),
    symbolism: pick(locale, shared.symbolism),
    craft: {
      label: shared.craft.label[locale],
      heading: shared.craft.heading[locale],
      intro: shared.craft.intro[locale],
      materials: shared.craft.materials.map((m) => ({ name: m.name[locale], note: m.note[locale] })),
      steps: shared.craft.steps.map((s) => ({ title: s.title[locale], text: s.text[locale] })),
    },
    pride: pick(locale, shared.pride),
    contact: pick(locale, shared.contact),
  };
}
