export type ProjectCategory = 'all' | 'games-2d' | 'games-3d' | 'web' | 'mobile';

export interface Project {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  tags: string[];
  mediaType: 'image';
  mediaSrc: string;
  gallery?: string[];
  galleryCaptions?: string[];
  demoUrl: string;
  ctaLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'casa-futurista',
    title: 'Casa Futurista',
    year: '2026',
    category: 'games-3d',
    summary:
      'Recorrido interactivo en 3D con estética futurista, iluminación ambiental y programación en C#.',
    tags: ['Unity', 'C#', '3D'],
    mediaType: 'image',
    mediaSrc: './media/casa.png',
    demoUrl: 'https://solblanc1978.itch.io/casa-futurista',
    ctaLabel: 'Jugar',
  },
  {
    id: 'robotino',
    title: 'Robotino: El Mecatrón Perdido',
    year: '2025',
    category: 'games-2d',
    summary:
      'Videojuego de plataformas y aventura 2D con mecánicas de exploración, obstáculos y diseño de niveles.',
    tags: ['Construct', '2D', 'Game Design'],
    mediaType: 'image',
    mediaSrc: './media/robotino.png',
    demoUrl: 'https://solblanc1978.itch.io/robotino-el-mecatron-perdido',
    ctaLabel: 'Jugar',
  },
  {
    id: 'aventura-papel',
    title: 'Aventura de Papel',
    year: '2025',
    category: 'games-2d',
    summary:
      'Juego 2D con estética ilustrada, lógica de eventos y niveles progresivos desarrollado en Construct.',
    tags: ['Construct', '2D', 'HTML5'],
    mediaType: 'image',
    mediaSrc: './media/coco.png',
    demoUrl: 'https://aventuradepapelv101.netlify.app/',
    ctaLabel: 'Jugar',
  },
  {
    id: 'galeria-virtual',
    title: 'Galería Virtual Fabio Allois',
    year: '2025',
    category: 'web',
    summary:
      'Exposición artística digital responsiva con navegación fluida y presentación optimizada de obras.',
    tags: ['Web', 'UI/UX', 'Netlify'],
    mediaType: 'image',
    mediaSrc: './media/fabio.png',
    demoUrl: 'https://galeriavirtualfabioallois.netlify.app/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'tienda-camisetas',
    title: 'Tienda de Camisetas',
    year: '2026',
    category: 'web',
    summary:
      'Prototipo de tienda web enfocada en indumentaria y básquet, con catálogo visual y navegación clara.',
    tags: ['Web', 'E-commerce', 'GitHub Pages'],
    mediaType: 'image',
    mediaSrc: './media/basquet.png',
    demoUrl: 'https://solangeblanc.github.io/tienda_de_camisetas/#',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'armonia-reiki',
    title: 'Armonía · Gestión Terapéutica',
    year: '2026',
    category: 'web',
    summary:
      'Aplicación de escritorio para gestión de consultantes, historial de sesiones (Reiki, Tarot, Flores de Bach), exportación PDF, WhatsApp Web y respaldo local en la nube.',
    tags: ['Python', 'CustomTkinter', 'Supabase SQL', 'FPDF'],
    mediaType: 'image',
    mediaSrc: './media/armonia.jpg',
    demoUrl: 'https://github.com/solangeblanc/Armonia_reiki_a_distancia.git',
    ctaLabel: 'Ver repositorio',
  },
  {
    id: 'taller-simulacion',
    title: 'Taller de Simulación',
    year: '2025',
    category: 'web',
    summary:
      'Proyecto académico que integra un simulador interactivo dentro de una plataforma educativa de aprendizaje con simuladores.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Simulación'],
    mediaType: 'image',
    mediaSrc: './media/simulador.png',
    demoUrl: 'https://solangeblanc.github.io/tallerdesimulacion2025/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'turnos-estetica',
    title: 'Sistema de Turnos Estética',
    year: '2025',
    category: 'web',
    summary:
      'Proyecto de cursada en Python para gestión de turnos, categorías y servicios, listado, modificación/cancelación, exportación CSV y estadísticas.',
    tags: ['Python', 'GUI', 'CSV', 'Cursada 2025'],
    mediaType: 'image',
    mediaSrc: './media/turnos.png',
    demoUrl: 'https://github.com/solangeblanc/turnero_estetica',
    ctaLabel: 'Ver repositorio',
  },
  {
    id: 'app-movil',
    title: 'App Móvil',
    year: '2026',
    category: 'mobile',
    summary:
      'Aplicación móvil con navegación por pantallas, registro de datos y vista detallada.',
    tags: ['Mobile', 'UI/UX', 'App'],
    mediaType: 'image',
    mediaSrc: './media/colon1.jpeg',
    gallery: [
      './media/colon1.jpeg',
      './media/colon2.jpeg',
      './media/colon3.jpeg',
      './media/colon4.jpeg',
    ],
    galleryCaptions: [
      'Pantalla 1',
      'Pantalla 2',
      'Pantalla 3',
      'Pantalla 4',
    ],
    demoUrl: 'https://github.com/solangeblanc',
    ctaLabel: 'Ver proyecto',
  },
];