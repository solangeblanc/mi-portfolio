export type ProjectCategory =
  | 'all'
  | 'games-2d'
  | 'games-3d'
  | 'blender'
  | 'fusion-360'
  | 'web'
  | 'desktop'
  | 'mobile'
  | 'vanilla-js';

export interface Project {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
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
  // --- Proyectos destacados (Perfil Frontend / Desarrollo Web) ---
  {
    id: 'tuttipizzas',
    title: 'TuttiPizzas',
    year: '2025',
    category: 'web',
    featured: true,
    summary:
      'Catálogo interactivo de pizzería artesanal con filtros, búsqueda, notas por producto, carrito persistente, cupones y consulta de eventos. Stack: HTML5, CSS3, Bootstrap 5 y Vanilla JS. Decisión técnica: persistencia en localStorage y cuentas con hash SHA-256 sin depender de backend.',
    tags: ['Web', 'Vanilla JS', 'Bootstrap 5', 'localStorage', 'SHA-256'],
    mediaType: 'image',
    mediaSrc: './media/tuttiPizas.png',
    demoUrl: 'https://solangeblanc.github.io/Pizzeria/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'alta-mila',
    title: 'Alta Mila',
    year: '2025',
    category: 'web',
    featured: true,
    summary:
      'Sitio de catálogo y delivery con filtros por categoría, búsqueda en tiempo real, cupones y acceso directo a canales de entrega. Stack: HTML5, Tailwind CSS, Vanilla JS y localStorage. Decisión técnica: carrito lateral persistente en localStorage y selector entre PedidosYa y Rappi.',
    tags: ['Web', 'Tailwind CSS', 'Vanilla JS', 'localStorage'],
    mediaType: 'image',
    mediaSrc: './media/altaMila.png',
    demoUrl: 'https://solangeblanc.github.io/AltaMila/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'galeria-virtual',
    title: 'Galería Virtual Fabio Allois',
    year: '2026',
    category: 'web',
    featured: true,
    summary:
      'Exposición artística digital pensada para mostrar obras de forma limpia y adaptable a distintos tamaños de pantalla. Stack: HTML5, CSS3, JavaScript y Netlify. Decisión técnica: navegación visual simple y jerarquía centrada en la obra.',
    tags: ['Web', 'UI/UX', 'JavaScript', 'Netlify'],
    mediaType: 'image',
    mediaSrc: './media/fabio.png',
    demoUrl: 'https://galeriavirtualfabioallois.netlify.app/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'tienda-camisetas',
    title: 'Tienda de Camisetas',
    year: '2025',
    category: 'web',
    featured: true,
    summary:
      'Prototipo de tienda enfocada en indumentaria de básquet con catálogo visual y recorrido directo. Stack: HTML5, CSS3, JavaScript y GitHub Pages. Decisión técnica: grilla clara y navegación ágil para explorar productos.',
    tags: ['Web', 'E-commerce', 'GitHub Pages'],
    mediaType: 'image',
    mediaSrc: './media/basquet.png',
    demoUrl: 'https://solangeblanc.github.io/tienda_de_camisetas/#',
    ctaLabel: 'Visitar sitio',
  },

  // --- Simuladores, Web, Aplicaciones y 3D (2025 - 2026) ---
  {
    id: 'calculadora-cientifica',
    title: 'Calculadora Científica',
    year: '2026',
    category: 'web',
    summary:
      'Calculadora con funciones trigonométricas, logaritmos, potencias, factoriales y soporte de teclado. Stack: HTML5, CSS3 Grid y Vanilla JS. Decisión técnica: modo DEG/RAD y evaluación controlada de expresiones con validación matemática en lugar de eval().',
    tags: ['Web', 'Vanilla JS', 'CSS Grid', 'DEG/RAD'],
    mediaType: 'image',
    mediaSrc: './media/calculadora-cientifica.png',
    demoUrl: 'https://solangeblanc.github.io/Calculadoracientifica/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'taller-simulacion',
    title: 'Taller de Simulación',
    year: '2025',
    category: 'web',
    summary:
      'Trabajo práctico académico que reúne un simulador interactivo dentro de una propuesta educativa. Stack: HTML5, CSS3 y JavaScript. Decisión técnica: separar el entorno de aprendizaje del simulador para mantener el código modular.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Simulación'],
    mediaType: 'image',
    mediaSrc: './media/simulador.png',
    demoUrl: 'https://solangeblanc.github.io/tallerdesimulacion2025/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'armonia-reiki',
    title: 'Armonía · Gestión Terapéutica',
    year: '2026',
    category: 'desktop',
    summary:
      'Aplicación de escritorio para llevar registro de consultantes y sesiones de Reiki, Tarot y Flores de Bach, con exportación a PDF y acceso a WhatsApp Web. Stack: Python, CustomTkinter, Supabase SQL y FPDF. Decisión técnica: base SQL en la nube combinada con generación de reportes PDF.',
    tags: ['Python', 'CustomTkinter', 'Supabase SQL', 'FPDF'],
    mediaType: 'image',
    mediaSrc: './media/armonia.jpg',
    demoUrl: 'https://github.com/solangeblanc/Armonia_reiki_a_distancia.git',
    ctaLabel: 'Ver repositorio',
  },
  {
    id: 'turnos-estetica',
    title: 'Sistema de Turnos Estética',
    year: '2025',
    category: 'desktop',
    summary:
      'Trabajo práctico de cursada para gestionar turnos, categorías, servicios, modificaciones o bajas y estadísticas básicas. Stack: Python y CSV. Decisión técnica: exportación a CSV para revisar datos y resumir información operativa.',
    tags: ['Python', 'Desktop', 'CSV', 'Trabajo práctico'],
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
      'Diseño y flujo de aplicación móvil enfocado en carga de datos, navegación entre pantallas y consulta de detalle. Stack: interfaz móvil (UI/UX). Decisión técnica: recorrido directo por pantallas para mantener claro el registro y la vista detallada.',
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
  {
    id: 'casa-futurista',
    title: 'Casa Futurista',
    year: '2026',
    category: 'games-3d',
    summary:
      'Desafío: lograr un recorrido 3D con identidad visual coherente y buena lectura del espacio. Stack: Unity y C#. Decisión técnica: ambientación, iluminación y scripts en C# para sostener la interacción.',
    tags: ['Unity', 'C#', '3D'],
    mediaType: 'image',
    mediaSrc: './media/casa.png',
    demoUrl: 'https://solblanc1978.itch.io/prototipo-de-casa-futurista',
    ctaLabel: 'Jugar',
  },
  {
    id: 'robotino',
    title: 'Robotino: El Mecatrón Perdido',
    year: '2026',
    category: 'games-2d',
    summary:
      'Desafío: construir un plataformas 2D entretenido con ritmo de avance, obstáculos y exploración. Stack: Construct y HTML5. Decisión técnica: diseño gradual de niveles y ajuste de obstáculos por tramos.',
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
      'Desafío: mantener una estética ilustrada uniforme mientras sube la dificultad de los niveles. Stack: Construct y HTML5. Decisión técnica: lógica de eventos y progresión escalonada por etapas.',
    tags: ['Construct', '2D', 'HTML5'],
    mediaType: 'image',
    mediaSrc: './media/coco.png',
    demoUrl: 'https://aventuradepapelv101.netlify.app/',
    ctaLabel: 'Jugar',
  },
  {
    id: 'modelado-3d',
    title: 'Modelado 3D · Blender & Fusion 360',
    year: '2026',
    category: 'blender',
    summary:
      'Piezas y escenas modeladas y renderizadas combinando enfoque orgánico y geométrico. Stack: Blender y Fusion 360. Decisión técnica: trabajo complementario entre modelado en Fusion 360 y acabados/render en Blender.',
    tags: ['Blender', 'Fusion 360', 'Modelado 3D', 'Render'],
    mediaType: 'image',
    mediaSrc: './media/hamburguesa.png',
    gallery: [
      './media/hamburguesa.png',
      './media/hamburguesa1.png',
      './media/ajedrez.png',
      './media/ajedrez1.png',
      './media/minion,png.png',
    ],
    galleryCaptions: [
      'Hamburguesa con sésamo — Blender',
      'Hamburguesa vista lateral — Blender',
      'Ajedrez — Fusion 360 (Vista 1)',
      'Ajedrez — Fusion 360 (Vista 2)',
      'Minion — Fusion 360',
    ],
  },

  // --- Mini Apps Vanilla JS (2023) ---
  {
    id: 'pomodoro-js',
    title: 'PomodoroJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Temporizador de enfoque de 25 minutos con descansos cortos y largos, control de ciclos y lista de tareas. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: manejo de estados del temporizador y alternancia de bloques en el DOM.',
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
      'Calculadora básica con operaciones aritméticas en tiempo real y borrado/limpieza de pantalla. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: actualización directa del visor y control de estado al encadenar operaciones.',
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
      'Piano virtual con teclas bicolor, disparo de notas y respuesta visual al interactuar. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: sincronización entre eventos de usuario, audio y estados visuales.',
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
      'Simulador interactivo con encendido/apagado, movimiento y sonido. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: coordinación de animaciones CSS y efectos sonoros según el estado activo.',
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
      'Mini app interactiva con cambios de estado visual y respuesta sonora ante acciones del usuario. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: control de estados en el DOM combinado con feedback de audio.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Interactivo'],
    mediaType: 'image',
    mediaSrc: './media/hornito.jpg',
    demoUrl: 'https://solangeblanc.github.io/HornitoJs/',
    ctaLabel: 'Probar app',
  },
];