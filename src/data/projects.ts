export type ProjectCategory =
  | 'all'
  | 'games-2d'
  | 'games-3d'
  | 'blender'
  | 'fusion-360'
  | 'web'
  | 'mobile'
  | 'vanilla-js';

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
  demoUrl?: string;
  ctaLabel?: string;
  statusNote?: string;
}

export const PROJECTS: Project[] = [
  // --- 2026 ---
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
    demoUrl: 'https://solblanc1978.itch.io/prototipo-de-casa-futurista',
    ctaLabel: 'Jugar',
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
  },

  // --- Modelado 3D: Blender & Fusion 360 ---
  {
    id: 'hamburguesas-blender',
    title: 'Hamburguesas 3D en Blender',
    year: '2026',
    category: 'blender',
    summary:
      'Modelado 3D, materiales, iluminación y renders desarrollados en Blender.',
    tags: ['Blender', 'Modelado 3D', 'Render', 'Shading'],
    mediaType: 'image',
    mediaSrc: './media/hamburguesa_2.png',
    gallery: [
      './media/hamburguesa_2.png',
      './media/hamburguesa1_2.png',
      './media/ajedrez_2.png',
      './media/ajedrez1_2.png',
      './media/minion,png_2.png',
    ],
    galleryCaptions: [
      'Hamburguesa con sésamo — Blender',
      'Hamburguesa vista lateral — Blender',
      'Ajedrez — Vista 1',
      'Ajedrez — Vista 2',
      'Minion 3D',
    ],
  },
  {
    id: 'ajedrez-fusion-1',
    title: 'Ajedrez — Vista 1',
    year: '2026',
    category: 'fusion-360',
    summary:
      'Conjunto de piezas de ajedrez (rey, reina, alfil, caballo, torre y peón) modelado en Fusion 360.',
    tags: ['Fusion 360', 'CAD 3D', 'Ajedrez'],
    mediaType: 'image',
    mediaSrc: './media/ajedrez_2.png',
  },
  {
    id: 'ajedrez-fusion-2',
    title: 'Ajedrez — Vista 2',
    year: '2026',
    category: 'fusion-360',
    summary:
      'Segunda vista de las piezas de ajedrez modeladas en Fusion 360.',
    tags: ['Fusion 360', 'CAD 3D', 'Ajedrez'],
    mediaType: 'image',
    mediaSrc: './media/ajedrez1_2.png',
  },
  {
    id: 'minion-fusion',
    title: 'Minion 3D',
    year: '2026',
    category: 'fusion-360',
    summary:
      'Modelado 3D de personaje Minion con visor, correa y detalles en Fusion 360.',
    tags: ['Fusion 360', 'CAD 3D', 'Personaje 3D'],
    mediaType: 'image',
    mediaSrc: './media/minion,png_2.png',
  },

  // --- 2025 ---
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

  // --- 2023 (Mini Apps Vanilla JS) ---
  {
    id: 'pomodoro-js',
    title: 'PomodoroJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Temporizador de productividad desarrollado en Vanilla JS con bloques de enfoque de 25 minutos, descansos cortos y largos, seguimiento de ciclos y lista de tareas.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Productividad'],
    mediaType: 'image',
    mediaSrc: './media/pomodoro.png',
    demoUrl: 'https://solangeblanc.github.io/PomodoroJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'calculadora-js',
    title: 'CalculadoraJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Calculadora interactiva hecha con Vanilla JS modular, manejo de estado en pantalla y operaciones aritméticas en tiempo real.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'DOM'],
    mediaType: 'image',
    mediaSrc: './media/calculadora.png',
    demoUrl: 'https://solangeblanc.github.io/CalculadoraJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'piano-js',
    title: 'PianoJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Piano virtual interactivo en Vanilla JS con teclas bicolor, reproducción de notas musicales y respuesta visual al tacto.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Audio'],
    mediaType: 'image',
    mediaSrc: './media/piano.png',
    demoUrl: 'https://solangeblanc.github.io/PianoJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'licuadora-js',
    title: 'LicuadoraJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Aplicación interactiva en Vanilla JS con animaciones CSS, control de encendido/apagado y efectos de sonido sincronizados.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Animación'],
    mediaType: 'image',
    mediaSrc: './media/licuadora.png',
    demoUrl: 'https://solangeblanc.github.io/LicuadoraJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'hornito-js',
    title: 'HornitoJS',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Simulador interactivo en Vanilla JS con estados visuales dinámicos, eventos del DOM y retroalimentación sonora.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Interactivo'],
    mediaType: 'image',
    mediaSrc: './media/hornito.jpg',
    demoUrl: 'https://solangeblanc.github.io/HornitoJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'alta-mila',
    title: 'Alta Mila',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Sitio web frontend de catálogo y delivery con filtros por categoría, búsqueda en tiempo real, carrito lateral persistente en localStorage, cupones y selector de canal entre PedidosYa y Rappi.',
    tags: ['Vanilla JS', 'Tailwind CSS', 'HTML5', 'localStorage'],
    mediaType: 'image',
    mediaSrc: './media/altaMila.png',
    demoUrl: 'https://solangeblanc.github.io/AltaMila/',
    ctaLabel: 'Ver repositorio',
  },
  {
    id: 'tuttipizzas',
    title: 'TuttiPizzas',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Landing page y catálogo interactivo de pizzería artesanal con filtros por categoría, búsqueda, notas por producto, carrito persistente en localStorage, cupones, cuentas de usuario con hash SHA-256 y consulta de eventos.',
    tags: ['Vanilla JS', 'Bootstrap 5', 'HTML5', 'CSS3', 'localStorage'],
    mediaType: 'image',
    mediaSrc: './media/tuttiPizas.png',
    demoUrl: 'https://solangeblanc.github.io/Pizzeria/',
    ctaLabel: 'Visitar sitio',
  },
];
