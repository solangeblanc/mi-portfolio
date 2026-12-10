import { useEffect, useState } from 'react';
import { PROJECTS, type Project, type ProjectCategory } from './data/projects';

type ActiveSection = 'projects' | 'about' | 'contact';

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  all: 'Todos',
  web: 'Web',
  desktop: 'Escritorio / Python',
  mobile: 'Móvil',
  'games-3d': 'Juegos 3D',
  'games-2d': 'Juegos 2D',
  blender: 'Blender',
  'fusion-360': 'Fusion 360',
  'vanilla-js': 'Vanilla JS',
};

function SunIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function CopyIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  const images =
    project.gallery && project.gallery.length > 0 ? project.gallery : [project.mediaSrc];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [project.id, images.length]);

  const isMobile = project.category === 'mobile';
  const isCompactShowcase =
    project.category === 'blender' || project.category === 'vanilla-js';
  const hasCarousel = images.length > 1;
  const currentSrc = images[index] ?? project.mediaSrc;
  const currentCaption = project.galleryCaptions?.[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="mb-4">
      <div
        className={`relative overflow-hidden rounded-xl border border-amber-500/25 ${
          isMobile
            ? 'flex h-64 items-center justify-center bg-slate-100/90 p-3 dark:bg-slate-900/90'
            : isCompactShowcase
              ? 'flex aspect-video items-center justify-center bg-slate-100/90 p-4 dark:bg-slate-900/90'
              : 'aspect-video bg-slate-100 dark:bg-slate-900'
        }`}
      >
        <img
          src={currentSrc}
          alt={currentCaption ? `${project.title} - ${currentCaption}` : project.title}
          loading="eager"
          className={
            isMobile
              ? 'h-full w-auto max-w-full rounded-lg object-contain shadow-sm'
              : isCompactShowcase
                ? 'max-h-40 w-auto max-w-[75%] rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03]'
                : 'h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
          }
        />

        {hasCarousel && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Imagen anterior de ${project.title}`}
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-amber-400/50 bg-white/90 text-sm font-semibold text-amber-700 shadow transition hover:bg-amber-50 dark:bg-slate-900/90 dark:text-amber-300 dark:hover:bg-slate-900"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Imagen siguiente de ${project.title}`}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-amber-400/50 bg-white/90 text-sm font-semibold text-amber-700 shadow transition hover:bg-amber-50 dark:bg-slate-900/90 dark:text-amber-300 dark:hover:bg-slate-900"
            >
              ›
            </button>

            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/75 px-2.5 py-1">
              {images.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Ver captura ${dotIndex + 1} de ${project.title}`}
                  className={`h-2 rounded-full transition-all ${
                    dotIndex === index
                      ? 'w-4 bg-amber-400'
                      : 'w-2 bg-amber-100/45 hover:bg-amber-200/75'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {hasCarousel && (
        <div className="mt-2 flex items-center justify-between text-xs text-amber-700/90 dark:text-amber-300/85">
          <span>{currentCaption ?? `Captura ${index + 1} de ${images.length}`}</span>
          <span>
            {index + 1} / {images.length}
          </span>
        </div>
      )}
    </div>
  );
}

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState<ActiveSection>('projects');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const email = 'solblanc47@gmail.com';

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [darkMode]);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedEmail(true);
    }
  };

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 sm:px-10">
        <header className="mb-10 flex flex-col items-center gap-4 border-b border-amber-500/25 pb-6 sm:flex-row sm:justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('projects');
              setSelectedCategory('all');
            }}
            className="text-xl font-semibold tracking-tight text-amber-700 dark:text-amber-400"
          >
            Solange Blanc
          </a>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
            {(
              [
                { id: 'projects', label: 'Proyectos' },
                { id: 'about', label: 'Sobre mí' },
                { id: 'contact', label: 'Contacto' },
              ] as const
            ).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-xs dark:bg-amber-400 dark:text-slate-950'
                      : 'text-amber-800 hover:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-400/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              title={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 text-amber-800 transition hover:bg-amber-500/10 dark:border-amber-400/40 dark:text-amber-300 dark:hover:bg-amber-400/10"
            >
              {darkMode ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </nav>
        </header>

        <main className="flex-1">
          {activeSection === 'projects' && (
            <section>
              <div className="mb-9 flex flex-col items-center text-center">
                <h1 className="mb-2 text-3xl font-bold tracking-tight text-amber-700 dark:text-amber-400 sm:text-4xl">
                  Proyectos
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                  Videojuegos 2D y 3D, prototipos web, simuladores y aplicaciones de escritorio y
                  móviles.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  {(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-4 py-1.5 text-xs font-medium transition sm:text-sm ${
                          active
                            ? 'bg-amber-500 text-slate-950 dark:bg-amber-400 dark:text-slate-950'
                            : 'border border-amber-500/35 bg-white text-amber-800 hover:bg-amber-500/10 dark:border-amber-400/35 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-amber-400/10'
                        }`}
                      >
                        {CATEGORY_LABELS[category]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between rounded-2xl border border-amber-500/25 bg-white p-5 shadow-xs transition hover:border-amber-500/50 hover:shadow-md dark:border-amber-400/20 dark:bg-slate-900/70 dark:hover:border-amber-400/45"
                  >
                    <div>
                      <ProjectMedia project={project} />

                      <div className="mb-2 flex items-baseline justify-between gap-3">
                        <h2 className="text-lg font-semibold text-amber-700 dark:text-amber-400">
                          {project.title}
                        </h2>
                        <span className="shrink-0 text-xs font-semibold text-amber-700/80 dark:text-amber-300/80">
                          {project.year}
                        </span>
                      </div>

                      <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>
                    </div>

                    <div>
                      <div
                        className={
                          project.demoUrl ? 'mb-4 flex flex-wrap gap-1.5' : 'flex flex-wrap gap-1.5'
                        }
                      >
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                        >
                          {project.ctaLabel ?? 'Ver proyecto'}
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeSection === 'about' && (
            <section className="mx-auto max-w-2xl text-center">
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-amber-700 dark:text-amber-400">
                Sobre mí
              </h1>
              <p className="mb-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Soy Solange Blanc, desarrolladora con formación en desarrollo web y experiencia
                construyendo prototipos web, simuladores interactivos, videojuegos 2D/3D y
                aplicaciones de escritorio con Python.
              </p>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Me gusta combinar funcionalidad, claridad visual y resolución práctica de problemas
                en cada proyecto.
              </p>
            </section>
          )}

          {activeSection === 'contact' && (
            <section className="mx-auto max-w-xl text-center">
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-amber-700 dark:text-amber-400">
                Contacto
              </h1>
              <p className="mb-6 text-base text-slate-600 dark:text-slate-300">
                ¿Querés consultarme por algún proyecto, colaboración o desarrollo? Escribime por
                correo:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  {email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar correo electrónico"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/45 bg-white px-4 py-3 text-sm font-medium text-amber-800 transition hover:bg-amber-500/10 dark:border-amber-400/45 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-amber-400/10"
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon className="h-4 w-4" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-4 w-4" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </section>
          )}
        </main>

        <footer className="mt-14 border-t border-amber-500/25 pt-8 text-center">
          <p className="text-xs font-medium text-amber-700/90 dark:text-amber-300/85">
            © 2026 Solange Blanc · Todos los derechos reservados
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;