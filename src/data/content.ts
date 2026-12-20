export type Language = 'es' | 'en';

export type InterestOptionValue =
  | 'educativo_quijote'
  | 'comunitario_cafe'
  | 'comunitario_papeles'
  | 'corporativo_medida';

export type RepertoireCategory = 'all' | 'educational' | 'community';

export interface QuickAccessCard {
  id: string;
  title: string;
  highlight: string;
  description: string;
  targetSection: string;
  filterCategory?: RepertoireCategory;
  interestOption?: InterestOptionValue;
}

export interface TimelineEntry {
  year: string;
  place: string;
  title: string;
  detail: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  origin: string;
  image: string;
  imageAlt: string;
  credentials: string[];
  bio: string;
}

export interface TheaterTypeItem {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  interestOption: InterestOptionValue;
  ctaLabel: string;
}

export interface PlayItem {
  id: string;
  categoryKey: 'educational' | 'community';
  categoryLabel: string;
  title: string;
  credits: string;
  synopsis: string;
  image: string;
  imageAlt: string;
  stagingDetails: {
    format: string;
    language: string;
    audience: string;
  };
  interestOption: InterestOptionValue;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    links: {
      inicio: string;
      historia: string;
      liderazgo: string;
      tipos: string;
      repertorio: string;
      contacto: string;
    };
    cta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    quickCards: QuickAccessCard[];
  };
  history: {
    kicker: string;
    title: string;
    paragraphs: string[];
    timelineHeading: string;
    timeline: TimelineEntry[];
    pullQuote: string;
  };
  leadership: {
    kicker: string;
    title: string;
    subtitle: string;
    founders: FounderProfile[];
  };
  types: {
    kicker: string;
    title: string;
    subtitle: string;
    items: TheaterTypeItem[];
  };
  repertoire: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      educational: string;
      community: string;
    };
    bookPlayLabel: string;
    formatLabel: string;
    languageLabel: string;
    audienceLabel: string;
    plays: PlayItem[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    orgName: string;
    einLabel: string;
    phonesLabel: string;
    emailsLabel: string;
    websiteLabel: string;
    fundingNoteTitle: string;
    fundingNoteBody: string;
    formTitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      institution: string;
      institutionPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      interest: string;
      interestPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    interestOptions: { value: InterestOptionValue; label: string }[];
    submitButton: string;
    validation: {
      required: string;
      invalidEmail: string;
    };
    success: {
      title: string;
      body: string;
      summaryHeading: string;
      directEmailCta: string;
      resetButton: string;
    };
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    contactHeading: string;
    legal: string;
  };
}

export const IMAGES = {
  heroStage: '/src/assets/images/hero_theater_stage_1797182395434.jpg',
  gabrielVillegas: '/assets/aistudio/IMG_4870_1f022be7.jpeg',
  wildermanGarcia: '/assets/aistudio/IMG_4863_d33384be.jpeg',
  donQuijote: '/assets/aistudio/IMG_0937_f072b209.jpeg',
  reyDelCafe: '/assets/aistudio/IMG_1155_03dce4af.jpeg',
  meCasePorPapeles: '/assets/aistudio/IMG_1153_fb9e52fe.jpeg',
} as const;

export const OFFICIAL_INFO = {
  ein: '81-4825762',
  phones: ['918-206-1004', '918-206-1418'],
  emails: [
    'teatroforthesoul@gmail.com',
    'gabo@teatroforthesoul.com',
    'will@teatroforthesoul.com',
  ],
  website: 'www.teatroforthesoul.com',
} as const;

export const CONTENT: Record<Language, SiteContent> = {
  es: {
    meta: {
      title: 'Teatro for the Soul Inc. | Teatro en Español, Educación y Cultura',
      description:
        'Organización sin fines de lucro 501(c)(3) dedicada a promover el idioma español, nuestra cultura y el aprendizaje a través del teatro.',
    },
    nav: {
      brand: 'Teatro for the Soul Inc.',
      links: {
        inicio: 'Inicio',
        historia: 'Historia',
        liderazgo: 'Directores',
        tipos: 'Programas',
        repertorio: 'Cartelera',
        contacto: 'Contacto',
      },
      cta: 'Reservar',
      menuOpenLabel: 'Abrir menú',
      menuCloseLabel: 'Cerrar menú',
    },
    hero: {
      kicker: 'Organización sin fines de lucro 501(c)(3) · EIN 81-4825762',
      headline: 'Teatro en Español en los Estados Unidos',
      subtitle:
        'Obras y talleres de teatro en español para escuelas, empresas y comunidades.',
      primaryCta: 'Reservar Función',
      secondaryCta: 'Ver Cartelera',
      imageAlt: 'Escenario teatral iluminado con luz dorada y cortinas carmesí',
      quickCards: [
        {
          id: 'educativo',
          title: 'Teatro Educativo',
          highlight: 'Don Quijote en USA',
          description:
            'Llevamos la obra en español directo a su escuela o universidad, sin gastos de transporte.',
          targetSection: 'repertorio',
          filterCategory: 'educational',
          interestOption: 'educativo_quijote',
        },
        {
          id: 'comunidad',
          title: 'Teatro para la Comunidad',
          highlight: 'El Rey del Café y Me casé por papeles',
          description:
            'Obras en español sobre cultura hispana y la experiencia migrante.',
          targetSection: 'repertorio',
          filterCategory: 'community',
          interestOption: 'comunitario_cafe',
        },
        {
          id: 'corporativo',
          title: 'Teatro Corporativo',
          highlight: 'Talleres a la medida',
          description:
            'Capacitaciones prácticas con escenas reales para fortalecer el liderazgo y el trabajo en equipo.',
          targetSection: 'tipos',
          interestOption: 'corporativo_medida',
        },
      ],
    },
    history: {
      kicker: 'Acto I · Nuestra Historia',
      title: 'Dos Visiones, Un Mismo Escenario',
      paragraphs: [
        'Teatro for the Soul Inc. es una organización sin fines de lucro 501(c)(3) dedicada a promover el idioma español y la cultura hispanoamericana a través del teatro, la educación y la formación artística. Fundada en 2017 por el escritor y educador puertorriqueño Gabriel Villegas, nació para ofrecer teatro y enseñanza artística en español.',
        'En 2021, Gabriel Villegas se asoció con el actor y director colombiano Wilderman García. Juntos presentaron temporadas de Noches de Teatro en Orlando y fundaron el Conservatorio de Artes Escénicas de Orlando, donde cientos de niños, jóvenes y adultos han recibido formación teatral en su idioma.',
        'Su trabajo también se ha extendido fuera de Florida, con giras escolares por varios estados de Estados Unidos, programas de teatro corporativo en Bogotá, Colombia, y proyectos en Puerto Rico—donde fundaron la Academia de Cine y Teatro de Puerto Rico y colaboraron con la Universidad de Puerto Rico y el Centro Corazón Azul, dedicado a adultos con autismo.',
        'Hoy, con sede en Tulsa, Oklahoma, Gabriel Villegas y Wilderman García dirigen los programas de teatro educativo, comunitario y corporativo de la organización.',
      ],
      timelineHeading: 'Nuestra Gira y Trayectoria',
      timeline: [
        {
          year: '2017',
          place: 'Fundación',
          title: 'Nace Teatro for the Soul Inc.',
          detail:
            'Fundada por Gabriel Villegas para crear espacios de expresión artística y cultural en español.',
        },
        {
          year: '2021',
          place: 'Orlando, Florida',
          title: 'Noches de Teatro y Conservatorio',
          detail:
            'Unión con Wilderman García, temporadas en vivo y creación del Conservatorio de Artes Escénicas de Orlando.',
        },
        {
          year: '2022–2024',
          place: 'EE. UU. · Colombia · Puerto Rico',
          title: 'Expansión Internacional',
          detail:
            'Giras escolares por EE. UU., talleres corporativos en Bogotá y alianzas en Puerto Rico con la UPR y el Centro Corazón Azul.',
        },
        {
          year: 'Hoy',
          place: 'Tulsa, Oklahoma',
          title: 'Sede Actual',
          detail:
            'Impulsando funciones educativas, temporadas comunitarias y capacitación empresarial en todo el país.',
        },
      ],
      pullQuote:
        'Un escenario vivo donde el idioma español une historias, aulas y comunidades.',
    },
    leadership: {
      kicker: 'Acto II · Dirección y Elenco',
      title: 'Nuestros Cofundadores',
      subtitle:
        'Dirección académica, dramaturgia, actuación y dirección escénica.',
      founders: [
        {
          id: 'gabriel-villegas',
          name: 'Gabriel Villegas',
          role: 'Cofundador, Dramaturgo y Director Académico',
          origin: 'Puerto Rico · Dramaturgia y Educación',
          image: IMAGES.gabrielVillegas,
          imageAlt: 'Retrato de Gabriel Villegas, Cofundador, Dramaturgo y Director Académico',
          credentials: [
            'Doctorado en Educación (UCF) y Maestría en Artes en Español',
            'Certificación internacional ATD Master Instructional Designer',
            'Autor de Don Quijote en USA, El Rey del Café y Me casé por papeles',
          ],
          bio: 'Educador, auditor y escritor puertorriqueño con más de 20 años de experiencia en enseñanza y diseño de programas de aprendizaje. Posee un Doctorado en Educación por la University of Central Florida (UCF) y una Maestría en Artes en Español, además de la certificación ATD Master Instructional Designer. Fue profesor universitario y especialista en capacitación para el Department of Veterans Affairs. Es el autor de las obras originales del repertorio y dirige el diseño de las guías educativas y los talleres para empresas.',
        },
        {
          id: 'wilderman-garcia',
          name: 'Wilderman García',
          role: 'Cofundador, Director Escénico y Actor Principal',
          origin: 'Colombia · Dirección y Actuación',
          image: IMAGES.wildermanGarcia,
          imageAlt: 'Retrato de Wilderman García, Cofundador, Director Escénico y Actor Principal',
          credentials: [
            'Artes Escénicas · Universidad de Caldas | Posgrado en Gestión Cultural · UPR',
            'Reconocido con la Visa de Habilidad Extraordinaria (EB-1A) de EE. UU.',
            'Premio a Mejor Actor en los Madrid Film Awards · +300 producciones',
          ],
          bio: 'Actor, director y maestro de teatro colombiano con más de 30 años de carrera en cine, teatro y televisión, participando en más de 300 producciones. Graduado en Artes Escénicas de la Universidad de Caldas con posgrado en Gestión Cultural en la Universidad de Puerto Rico. Recibió la Visa de Habilidad Extraordinaria (EB-1A) de Estados Unidos y el premio a Mejor Actor en los Madrid Film Awards. Dirige las puestas en escena, protagoniza las obras unipersonales y forma a nuevos actores.',
        },
      ],
    },
    types: {
      kicker: 'Acto III · Áreas de Trabajo',
      title: 'Programas Teatrales',
      subtitle:
        'Opciones diseñadas para escuelas, comunidades y empresas.',
      items: [
        {
          index: '01',
          id: 'educativo',
          title: 'Teatro Educativo',
          subtitle: 'Escuelas y Universidades · Estándares ACTFL',
          description:
            'Funciones interactivas en español que llevamos directamente a su escuela o universidad, sin costos de transporte. Cumplen con los estándares ACTFL, incluyen guías para antes y después de la obra y charlas con los estudiantes. Elegibles para fondos culturales y federales (Títulos I–IV).',
          highlights: [
            'Vamos directo a su escuela sin costo de transporte',
            'Alineado a estándares ACTFL (elegible para Títulos I–IV)',
            'Guías de estudio y diálogo abierto con los alumnos',
          ],
          interestOption: 'educativo_quijote',
          ctaLabel: 'Cotizar para mi Escuela',
        },
        {
          index: '02',
          id: 'comunitario',
          title: 'Teatro para la Comunidad',
          subtitle: 'Teatros · Centros Culturales · Bibliotecas',
          description:
            'Obras en español pensadas para teatros, centros culturales, bibliotecas y festivales comunitarios, enfocadas en la cultura hispanoamericana y las experiencias de la comunidad.',
          highlights: [
            'Obras unipersonales adaptables a distintos espacios',
            'Promoción del idioma español y la cultura hispana',
            'Para teatros, bibliotecas, centros cívicos y festivales',
          ],
          interestOption: 'comunitario_cafe',
          ctaLabel: 'Programar en mi Comunidad',
        },
        {
          index: '03',
          id: 'corporativo',
          title: 'Teatro Corporativo',
          subtitle: 'Capacitación Práctica · Talleres a la Medida',
          description:
            'Capacitaciones dirigidas por Gabriel Villegas y Wilderman García usando escenas teatrales hechas a la medida de su empresa. Los equipos trabajan situaciones reales de liderazgo, trabajo en equipo, comunicación, ética y seguridad laboral.',
          highlights: [
            'Guiones creados según las metas de su empresa',
            'Escenas interactivas donde su equipo participa',
            'Liderazgo, comunicación, ética y seguridad laboral',
          ],
          interestOption: 'corporativo_medida',
          ctaLabel: 'Cotizar Taller Empresarial',
        },
      ],
    },
    repertoire: {
      kicker: 'Acto IV · En Cartelera',
      title: 'Nuestras Obras en Escena',
      subtitle:
        'Tres obras originales escritas por Gabriel Villegas e interpretadas por Wilderman García.',
      filters: {
        all: 'Todas las Obras',
        educational: 'Teatro Educativo',
        community: 'Teatro Comunitario',
      },
      bookPlayLabel: 'Solicitar esta obra',
      formatLabel: 'Formato',
      languageLabel: 'Idioma',
      audienceLabel: 'Ideal para',
      plays: [
        {
          id: 'don-quijote-en-usa',
          categoryKey: 'educational',
          categoryLabel: 'Teatro Educativo',
          title: 'Don Quijote en USA',
          credits: 'Escrita por Gabriel Villegas • Actuada y dirigida por Wilderman García.',
          synopsis:
            'Después de que queman su biblioteca, solo un libro se salva entre las cenizas: La Galatea. Guiado por esas páginas, Don Quijote viaja en el tiempo hasta Estados Unidos con la misión de volver a armarse caballero y desencantar a Dulcinea. En escena, invita al público a participar, eligiendo entre los asistentes a Sancho Panza y a su musa. Así, los estudiantes entienden de manera práctica y dinámica el clásico de Miguel de Cervantes.',
          image: IMAGES.donQuijote,
          imageAlt: 'Escena de Don Quijote en USA con libro antiguo bajo luz dorada teatral',
          stagingDetails: {
            format: 'Obra unipersonal interactiva + charla',
            language: 'Español (con guía didáctica ACTFL)',
            audience: 'Escuelas intermedias, secundarias y universidades',
          },
          interestOption: 'educativo_quijote',
        },
        {
          id: 'el-rey-del-cafe',
          categoryKey: 'community',
          categoryLabel: 'Teatro para la Comunidad',
          title: 'El Rey del Café',
          credits: 'Escrita por Gabriel Villegas • Actuada y dirigida por Wilderman García.',
          synopsis:
            'Ambientada en la zona cafetera de Colombia, esta obra cuenta la historia de Gonzalo Serrano, un caficultor dividido entre sus compromisos familiares y su ambición comercial. Gonzalo intenta cumplir la promesa de construirle una casa a su esposa, Rosita, mientras asume los riesgos y sacrificios de llevar su café al mercado internacional. La obra examina el costo de sus decisiones, el valor de la palabra y el trabajo agrícola.',
          image: IMAGES.reyDelCafe,
          imageAlt: 'Escena de El Rey del Café ambientada en la tradición cafetera colombiana',
          stagingDetails: {
            format: 'Obra unipersonal dramática',
            language: 'Español',
            audience: 'Teatros, centros culturales, bibliotecas y festivales',
          },
          interestOption: 'comunitario_cafe',
        },
        {
          id: 'me-case-por-papeles',
          categoryKey: 'community',
          categoryLabel: 'Teatro para la Comunidad',
          title: 'Me casé por papeles',
          credits: 'Escrita por Gabriel Villegas • Actuada y dirigida por Wilderman García.',
          synopsis:
            'Este monólogo retrata la experiencia migrante en Estados Unidos a través de Diego, un florista que necesita reunir veinte mil dólares para los quince años de su hija, y Nadia, una actriz que busca abrirse paso en las telenovelas. Ambos acuerdan un matrimonio por conveniencia para lograr sus metas, pero la convivencia y los problemas del sistema ponen a prueba su trato y muestran las consecuencias personales de buscar estabilidad fuera de su país.',
          image: IMAGES.meCasePorPapeles,
          imageAlt: 'Escena de Me casé por papeles en una florería al atardecer',
          stagingDetails: {
            format: 'Monólogo dramático contemporáneo',
            language: 'Español',
            audience: 'Público adulto, centros comunitarios y temporadas teatrales',
          },
          interestOption: 'comunitario_papeles',
        },
      ],
    },
    contact: {
      kicker: 'Acto V · Taquilla y Reservas',
      title: 'Reserve una Función o Taller',
      subtitle:
        'Escríbanos o llámenos para llevar nuestras obras a su escuela, comunidad o empresa.',
      infoTitle: 'Contacto Directo',
      orgName: 'Teatro for the Soul Inc. — 501(c)(3) Nonprofit Organization',
      einLabel: 'EIN: 81-4825762',
      phonesLabel: 'Teléfonos',
      emailsLabel: 'Correos Electrónicos',
      websiteLabel: 'Sitio Web',
      fundingNoteTitle: 'Fondos para Escuelas',
      fundingNoteBody:
        'Enviamos cotizaciones formales con alineación ACTFL para escuelas elegibles a fondos culturales y federales (Títulos I–IV).',
      formTitle: 'Solicitar Información o Cotización',
      fields: {
        name: 'Nombre',
        namePlaceholder: 'Su nombre completo',
        institution: 'Escuela, Organización o Empresa',
        institutionPlaceholder: 'Nombre de su institución',
        email: 'Correo Electrónico',
        emailPlaceholder: 'nombre@correo.com',
        phone: 'Teléfono',
        phonePlaceholder: '(918) 000-0000',
        interest: '¿Qué programa u obra le interesa?',
        interestPlaceholder: 'Seleccione una opción',
        message: 'Mensaje',
        messagePlaceholder:
          'Cuéntenos su ciudad, fechas tentativas y cuántas personas asistirían.',
      },
      interestOptions: [
        { value: 'educativo_quijote', label: 'Teatro Educativo: Don Quijote en USA' },
        { value: 'comunitario_cafe', label: 'Teatro Comunitario: El Rey del Café' },
        { value: 'comunitario_papeles', label: 'Teatro Comunitario: Me casé por papeles' },
        { value: 'corporativo_medida', label: 'Teatro Corporativo: Capacitación a la medida' },
      ],
      submitButton: 'Enviar Solicitud',
      validation: {
        required: 'Por favor complete todos los campos obligatorios.',
        invalidEmail: 'Por favor escriba un correo electrónico válido.',
      },
      success: {
        title: '¡Solicitud lista!',
        body: 'Gracias por escribirnos. Puede enviar este mensaje directo por correo a nuestro equipo o llamarnos a nuestros números oficiales.',
        summaryHeading: 'Resumen de su mensaje',
        directEmailCta: 'Enviar por Correo Ahora',
        resetButton: 'Hacer otra consulta',
      },
    },
    footer: {
      tagline:
        'Organización sin fines de lucro 501(c)(3) dedicada al teatro educativo, comunitario y corporativo en español.',
      navigationHeading: 'En el Escenario',
      contactHeading: 'Contacto Oficial',
      legal: '© Teatro for the Soul Inc. · 501(c)(3) Nonprofit Organization · EIN 81-4825762',
    },
  },
  en: {
    meta: {
      title: 'Teatro for the Soul Inc. | Spanish Theater, Education & Culture',
      description:
        'A 501(c)(3) nonprofit organization promoting the Spanish language, Hispanic culture, and live learning through theater.',
    },
    nav: {
      brand: 'Teatro for the Soul Inc.',
      links: {
        inicio: 'Home',
        historia: 'History',
        liderazgo: 'Leadership',
        tipos: 'Programs',
        repertorio: 'Playbill',
        contacto: 'Contact',
      },
      cta: 'Book Now',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
    },
    hero: {
      kicker: '501(c)(3) Nonprofit Organization · EIN 81-4825762',
      headline: 'Spanish-Language Theater in the United States',
      subtitle:
        'Spanish-language theater performances and training workshops for schools, businesses, and communities.',
      primaryCta: 'Book a Show',
      secondaryCta: 'See the Playbill',
      imageAlt: 'Classic theater stage illuminated by warm golden spotlight and crimson velvet curtains',
      quickCards: [
        {
          id: 'educativo',
          title: 'Educational Theater',
          highlight: 'Don Quijote en USA',
          description:
            'We bring live Spanish theater directly to your campus with zero student transportation costs.',
          targetSection: 'repertorio',
          filterCategory: 'educational',
          interestOption: 'educativo_quijote',
        },
        {
          id: 'comunidad',
          title: 'Community Theater',
          highlight: 'El Rey del Café & Me casé por papeles',
          description:
            'Spanish-language plays exploring Hispanic heritage and the immigrant experience.',
          targetSection: 'repertorio',
          filterCategory: 'community',
          interestOption: 'comunitario_cafe',
        },
        {
          id: 'corporativo',
          title: 'Corporate Theater',
          highlight: 'Custom Workshops',
          description:
            'Practical training using workplace dramatic scenes to build leadership and teamwork.',
          targetSection: 'tipos',
          interestOption: 'corporativo_medida',
        },
      ],
    },
    history: {
      kicker: 'Act I · Our Story',
      title: 'Two Visions, One Stage',
      paragraphs: [
        'Teatro for the Soul Inc. is a 501(c)(3) nonprofit organization dedicated to promoting the Spanish language and Hispanic American culture through theater, education, and artistic training. Founded in 2017 by Puerto Rican playwright and educator Gabriel Villegas, it began with the goal of offering theater and dramatic training in Spanish.',
        'In 2021, Gabriel Villegas partnered with Colombian actor and director Wilderman García. Together they produced seasons of Noches de Teatro in Orlando and founded the Orlando Conservatory of Performing Arts, where hundreds of children, youth, and adults have trained in Spanish.',
        'Their work also expanded beyond Florida with school tours across multiple U.S. states, corporate theater programs in Bogotá, Colombia, and projects in Puerto Rico—where they founded the Academy of Film and Theater of Puerto Rico and partnered with the University of Puerto Rico and Centro Corazón Azul for adults with autism.',
        'Today, based in Tulsa, Oklahoma, Gabriel Villegas and Wilderman García lead the organization’s educational, community, and corporate theater programs.',
      ],
      timelineHeading: 'Our Journey on Tour',
      timeline: [
        {
          year: '2017',
          place: 'Founding',
          title: 'Teatro for the Soul Inc. Begins',
          detail:
            'Founded by Gabriel Villegas to provide Spanish-language theater and cultural programming.',
        },
        {
          year: '2021',
          place: 'Orlando, Florida',
          title: 'Noches de Teatro & Conservatory',
          detail:
            'Partnership with Wilderman García, live seasons in Orlando, and launch of the Orlando Conservatory of Performing Arts.',
        },
        {
          year: '2022–2024',
          place: 'U.S. · Colombia · Puerto Rico',
          title: 'International Reach',
          detail:
            'U.S. school tours, corporate theater in Bogotá, and Puerto Rico partnerships with UPR and Centro Corazón Azul.',
        },
        {
          year: 'Today',
          place: 'Tulsa, Oklahoma',
          title: 'Home Base',
          detail:
            'Operating educational performances, community seasons, and custom corporate training nationwide.',
        },
      ],
      pullQuote: '',
    },
    leadership: {
      kicker: 'Act II · Direction & Cast',
      title: 'Our Co-Founders',
      subtitle:
        'Academic direction, playwriting, acting, and stage direction.',
      founders: [
        {
          id: 'gabriel-villegas',
          name: 'Gabriel Villegas',
          role: 'Co-Founder, Playwright & Academic Director',
          origin: 'Puerto Rico · Playwriting & Education',
          image: IMAGES.gabrielVillegas,
          imageAlt: 'Portrait of Gabriel Villegas, Co-Founder, Playwright and Academic Director',
          credentials: [
            'Doctorate in Education (UCF) & Master of Arts in Spanish',
            'ATD Master Instructional Designer international certification',
            'Author of Don Quijote en USA, El Rey del Café, and Me casé por papeles',
          ],
          bio: 'Puerto Rican educator, auditor, and writer with over 20 years of experience in teaching and learning design. He holds a Doctorate in Education from the University of Central Florida (UCF) and a Master of Arts in Spanish, plus the ATD Master Instructional Designer certification. He served as a university Spanish instructor and training specialist for the Department of Veterans Affairs. He writes the original plays in our repertoire and designs our school study guides and corporate workshops.',
        },
        {
          id: 'wilderman-garcia',
          name: 'Wilderman García',
          role: 'Co-Founder, Stage Director & Lead Actor',
          origin: 'Colombia · Directing & Acting',
          image: IMAGES.wildermanGarcia,
          imageAlt: 'Portrait of Wilderman García, Co-Founder, Stage Director and Lead Actor',
          credentials: [
            'Performing Arts · Universidad de Caldas | Cultural Management · UPR',
            'U.S. Extraordinary Ability Visa (EB-1A) recipient',
            'Best Actor Award at the Madrid Film Awards · 300+ productions',
          ],
          bio: 'Colombian actor, director, and theater teacher with over 30 years across film, stage, and television, appearing in more than 300 productions. A Performing Arts graduate of Universidad de Caldas with graduate studies in Cultural Management at the University of Puerto Rico, he earned the U.S. Extraordinary Ability Visa (EB-1A) and Best Actor at the Madrid Film Awards. He directs our shows, stars in the solo productions, and mentors emerging actors.',
        },
      ],
    },
    types: {
      kicker: 'Act III · Areas of Work',
      title: 'Theater Programs',
      subtitle:
        'Programs built for schools, communities, and organizations.',
      items: [
        {
          index: '01',
          id: 'educativo',
          title: 'Educational Theater',
          subtitle: 'Schools & Universities · ACTFL Standards',
          description:
            'Interactive Spanish performances brought right to your school or university—saving bus and travel costs. Aligned with ACTFL standards, with pre/post study guides and student Q&As. Eligible for cultural and federal grants (Titles I–IV).',
          highlights: [
            'We come to your campus with zero travel costs',
            'Aligned with ACTFL standards (Title I–IV eligible)',
            'Study guides and open talkbacks with students',
          ],
          interestOption: 'educativo_quijote',
          ctaLabel: 'Quote for My School',
        },
        {
          index: '02',
          id: 'comunitario',
          title: 'Community Theater',
          subtitle: 'Theaters · Cultural Centers · Libraries',
          description:
            'Spanish-language plays designed for theaters, cultural centers, libraries, and community festivals, focusing on Hispanic culture and community stories.',
          highlights: [
            'Adaptable solo productions for a wide range of venues',
            'Promotes the Spanish language and Hispanic culture',
            'Built for theaters, libraries, civic halls, and festivals',
          ],
          interestOption: 'comunitario_cafe',
          ctaLabel: 'Book for My Community',
        },
        {
          index: '03',
          id: 'corporativo',
          title: 'Corporate Theater',
          subtitle: 'Practical Training · Custom Workshops',
          description:
            'Training led by Gabriel Villegas and Wilderman García using custom dramatic scenes tailored to your workplace. Teams address real situations in leadership, teamwork, communication, ethics, and workplace safety.',
          highlights: [
            'Scripts written around your company’s goals',
            'Interactive scenes with active team participation',
            'Leadership, communication, ethics, and safety',
          ],
          interestOption: 'corporativo_medida',
          ctaLabel: 'Request Corporate Workshop',
        },
      ],
    },
    repertoire: {
      kicker: 'Act IV · Now Playing',
      title: 'Our Stage Playbill',
      subtitle:
        'Three original plays written by Gabriel Villegas and performed by Wilderman García.',
      filters: {
        all: 'All Plays',
        educational: 'Educational Theater',
        community: 'Community Theater',
      },
      bookPlayLabel: 'Book This Play',
      formatLabel: 'Format',
      languageLabel: 'Language',
      audienceLabel: 'Best For',
      plays: [
        {
          id: 'don-quijote-en-usa',
          categoryKey: 'educational',
          categoryLabel: 'Educational Theater',
          title: 'Don Quijote en USA',
          credits: 'Written by Gabriel Villegas • Performed and directed by Wilderman García.',
          synopsis:
            'After his library is burned, only one book survives the ashes: La Galatea. Guided by its pages, Don Quixote travels through time to the United States to be knighted again and break the spell on Dulcinea. Live on stage, he invites spectators to take part, casting Sancho Panza and his muse from the audience so students experience Miguel de Cervantes’s classic first-hand.',
          image: IMAGES.donQuijote,
          imageAlt: 'Scene from Don Quijote en USA featuring an antique book under warm theatrical light',
          stagingDetails: {
            format: 'Interactive solo show + talkback',
            language: 'Spanish (with ACTFL study guide)',
            audience: 'Middle schools, high schools, and universities',
          },
          interestOption: 'educativo_quijote',
        },
        {
          id: 'el-rey-del-cafe',
          categoryKey: 'community',
          categoryLabel: 'Community Theater',
          title: 'El Rey del Café',
          credits: 'Written by Gabriel Villegas • Performed and directed by Wilderman García.',
          synopsis:
            'Set in Colombia’s coffee region, this solo play follows Gonzalo Serrano, a coffee grower torn between family commitments and business ambition. He tries to keep his promise to build a home for his wife, Rosita, while facing the risks and sacrifices of taking his coffee to the international market. The play examines the personal cost of those choices, the weight of one’s word, and rural labor.',
          image: IMAGES.reyDelCafe,
          imageAlt: 'Scene from El Rey del Café evoked in the Colombian coffee highlands',
          stagingDetails: {
            format: 'Dramatic solo performance',
            language: 'Spanish',
            audience: 'Theaters, cultural centers, libraries, and festivals',
          },
          interestOption: 'comunitario_cafe',
        },
        {
          id: 'me-case-por-papeles',
          categoryKey: 'community',
          categoryLabel: 'Community Theater',
          title: 'Me casé por papeles',
          credits: 'Written by Gabriel Villegas • Performed and directed by Wilderman García.',
          synopsis:
            'This monologue portrays the immigrant experience in the United States through Diego, a florist working to save $20,000 for his daughter’s quinceañera, and Nadia, an actress hoping to break into telenovelas. They enter a marriage of convenience to reach their goals, only for daily life and systemic pressures to test their arrangement and reveal the personal cost of building stability abroad.',
          image: IMAGES.meCasePorPapeles,
          imageAlt: 'Scene from Me casé por papeles inside a flower shop at twilight',
          stagingDetails: {
            format: 'Contemporary dramatic monologue',
            language: 'Spanish',
            audience: 'Adult audiences, community venues, and theater seasons',
          },
          interestOption: 'comunitario_papeles',
        },
      ],
    },
    contact: {
      kicker: 'Act V · Box Office & Bookings',
      title: 'Book a Performance or Workshop',
      subtitle:
        'Write or call us to bring our plays to your school, community venue, or company.',
      infoTitle: 'Direct Contact',
      orgName: 'Teatro for the Soul Inc. — 501(c)(3) Nonprofit Organization',
      einLabel: 'EIN: 81-4825762',
      phonesLabel: 'Phone',
      emailsLabel: 'Email',
      websiteLabel: 'Website',
      fundingNoteTitle: 'School Funding Support',
      fundingNoteBody:
        'We provide formal quotes with ACTFL standards documentation for schools using cultural or federal grants (Titles I–IV).',
      formTitle: 'Request Information or Quote',
      fields: {
        name: 'Name',
        namePlaceholder: 'Your full name',
        institution: 'School, Organization, or Company',
        institutionPlaceholder: 'Name of your institution',
        email: 'Email Address',
        emailPlaceholder: 'name@email.com',
        phone: 'Phone',
        phonePlaceholder: '(918) 000-0000',
        interest: 'Program or Play of Interest',
        interestPlaceholder: 'Select an option',
        message: 'Message',
        messagePlaceholder:
          'Share your city, preferred dates, and estimated audience size.',
      },
      interestOptions: [
        { value: 'educativo_quijote', label: 'Educational Theater: Don Quijote en USA' },
        { value: 'comunitario_cafe', label: 'Community Theater: El Rey del Café' },
        { value: 'comunitario_papeles', label: 'Community Theater: Me casé por papeles' },
        { value: 'corporativo_medida', label: 'Corporate Theater: Custom Training' },
      ],
      submitButton: 'Send Request',
      validation: {
        required: 'Please fill out all required fields.',
        invalidEmail: 'Please enter a valid email address.',
      },
      success: {
        title: 'Request Ready!',
        body: 'Thank you for reaching out. You can send this message directly via email to our team or call our official phone lines.',
        summaryHeading: 'Your Inquiry Summary',
        directEmailCta: 'Send via Email Now',
        resetButton: 'Send another inquiry',
      },
    },
    footer: {
      tagline:
        '501(c)(3) nonprofit organization dedicated to educational, community, and corporate theater in Spanish.',
      navigationHeading: 'On Stage',
      contactHeading: 'Official Contact',
      legal: '© Teatro for the Soul Inc. · 501(c)(3) Nonprofit Organization · EIN 81-4825762',
    },
  },
};
