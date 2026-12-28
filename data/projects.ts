export type ProjectCategory =
  | 'Valorant & Gaming'
  | 'OBS & Streaming'
  | 'Automatización & IA'
  | 'Web & Comunidad';

export type ProjectStatus = 'Activo' | 'En producción' | 'En desarrollo';

export type ProjectAccent = 'crimson' | 'emerald' | 'gold';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  accent: ProjectAccent;
  techStack: string[];
  aiWorkflow: string;
  highlights: string[];
  links: {
    live?: string;
    github?: string;
  };
}

export const PROJECT_CATEGORIES: readonly ('Todos' | ProjectCategory)[] = [
  'Todos',
  'Valorant & Gaming',
  'OBS & Streaming',
  'Automatización & IA',
  'Web & Comunidad',
] as const;

const VALORANT_CARDS_URL =
  process.env.NEXT_PUBLIC_VALORANT_CARDS_URL ||
  'https://cards.gutacrew.com';

export const PROJECTS: Project[] = [
  {
    id: 'valorant-cards',
    title: 'Valorant Cards',
    tagline: 'Tarjetas tácticas interactivas y perfiles competitivos de Valorant',
    description:
      'Aplicación web dedicada a la generación y exhibición de tarjetas tácticas inspiradas en Valorant para la comunidad GutaCrew. Estética obsidiana y carmesí con enfoque en velocidad, legibilidad y detalle visual.',
    category: 'Valorant & Gaming',
    status: 'Activo',
    featured: true,
    year: '2026',
    accent: 'crimson',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    aiWorkflow: 'Arquitectura UI y sistema de tarjetas interactivas iterados con IA',
    highlights: [
      'Tarjetas con estética táctica y badges competitivos',
      'Despliegue instantáneo optimizado para compartir en comunidad',
      'Diseño modular preparado para nuevos agentes y temporadas',
    ],
    links: {
      live: VALORANT_CARDS_URL,
      github: 'https://github.com/gutaardo/valorant-cards',
    },
  },
  {
    id: 'obs-valorant-twitch-alerts',
    title: 'OBS Valorant Twitch Alerts',
    tagline: 'Motor de alertas automatizadas en tiempo real para OBS, Valorant y Twitch',
    description:
      'Sistema de integración en directo que conecta eventos de partida de Valorant y actividad de Twitch con escenas y overlays de OBS Studio, diseñado para elevar la producción de los streams de @gutaardo16_.',
    category: 'OBS & Streaming',
    status: 'Activo',
    featured: true,
    year: '2026',
    accent: 'emerald',
    techStack: ['OBS Studio', 'Twitch API', 'Valorant Events', 'Automation'],
    aiWorkflow: 'Pipeline de eventos en tiempo real y depuración asistida con IA',
    highlights: [
      'Disparo automático de alertas y escenas en OBS',
      'Sincronización orientada a baja latencia en directo',
      'Repositorio público listo para inspección técnica',
    ],
    links: {
      github: 'https://github.com/gutaardo/obs-valorant-twitch-alerts',
    },
  },
  {
    id: 'gutacrew-hub',
    title: 'GutaCrew Hub',
    tagline: 'Portal principal híbrido: Comunidad @gutaardo16_ + Portafolio Técnico IA',
    description:
      'Centro de operaciones oficial de GutaCrew construido en Next.js App Router. Reúne el estado en directo de Twitch, el catálogo filtrable de proyectos y el lenguaje visual táctico de la marca.',
    category: 'Web & Comunidad',
    status: 'En producción',
    featured: false,
    year: '2026',
    accent: 'gold',
    techStack: ['Next.js 15', 'React 19', 'Tailwind v4', 'Twitch Helix', 'Vercel'],
    aiWorkflow: 'Diseño integral, integración API y optimización de rendimiento con IA',
    highlights: [
      'Estado en vivo de Twitch con caché en edge y fallback resiliente',
      'Catálogo filtrable por categoría y búsqueda instantánea',
      'Estética táctica obsidiana, carmesí, esmeralda y dorado',
    ],
    links: {
      live: 'https://gutacrew.com',
      github: 'https://github.com/gutaardo/gutacrew-hub',
    },
  },
  {
    id: 'obs-valorant-tracker',
    title: 'OBS Valorant Tracker',
    tagline: 'Automatización de arranque y telemetría de partidas con scripts Lua para OBS',
    description:
      'Herramienta de soporte para producción en directo con scripts Lua de autoarranque en OBS y seguimiento de estado de partida, reduciendo fricción manual durante sesiones competitivas.',
    category: 'Automatización & IA',
    status: 'En desarrollo',
    featured: false,
    year: '2026',
    accent: 'emerald',
    techStack: ['Lua', 'OBS Scripting', 'Telemetry', 'Workflow IA'],
    aiWorkflow: 'Prototipado de scripts Lua y automatización de flujos de stream con IA',
    highlights: [
      'Autoarranque silencioso integrado en OBS Studio',
      'Arquitectura ligera enfocada en cero impacto en FPS',
      'Diseñado para convivir con obs-valorant-twitch-alerts',
    ],
    links: {
      github: 'https://github.com/gutaardo',
    },
  },
];
