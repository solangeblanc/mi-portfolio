import { useState, useMemo } from 'react';
import { PROJECTS, type Project, type ProjectCategory } from './data/projects';

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  all: 'Todos',
  'games-3d': 'Juegos 3D',
  'games-2d': 'Juegos 2D',
  blender: 'Blender',
  'fusion-360': 'Fusion 360',
  web: 'Web',
  mobile: 'Móvil',
  'vanilla-js': 'Vanilla JS',
};

const CATEGORIES: ProjectCategory[] = [
  'all',
  'games-3d',
  'games-2d',
  'blender',
  'fusion-360',
  'web',
  'mobile',
  'vanilla-js',
];

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const openModal = (project: Project) => {
    setActiveProject(project);
    setSlideIndex(0);
  };

  const closeModal = () => {
    setActiveProject(null);
    setSlideIndex(0);
  };

  const modalImages = activeProject?.gallery?.length
    ? activeProject.gallery
    : activeProject
      ? [activeProject.mediaSrc]
      : [];

  const prevSlide = () => {
    if (!modalImages.length) return;
    setSlideIndex((i) => (i - 1 + modalImages.length) % modalImages.length);
  };

  const nextSlide = () => {
    if (!modalImages.length) return;
    setSlideIndex((i) => (i + 1) % modalImages.length);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-neutral-800 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="./media/sb.svg" alt="Solange Blanc" className="h-8 w-8" />
            <h1 className="text-xl font-semibold tracking-tight">
              Solange Blanc — Portfolio
            </h1>
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar proyecto o etiqueta..."
            className="w-full max-w-xs rounded-lg border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-neutral-600 focus:outline-none"
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <nav className="mb-8 flex flex-wrap gap-2" aria-label="Categorías">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-neutral-100 text-neutral-950'
                    : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
                }`}
              >
                {CATEGORY_LABELS[category]}
              </button>
            );
          })}
        </nav>

        {filteredProjects.length === 0 ? (
          <p className="py-16 text-center text-neutral-400">
            No se encontraron proyectos con ese filtro.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => openModal(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/60 transition hover:border-neutral-600"
              >
                <div className="aspect-video w-full overflow-hidden bg-neutral-900">
                  <img
                    src={project.mediaSrc}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-neutral-400">
                      <span>{CATEGORY_LABELS[project.category]}</span>
                      <span>{project.year}</span>
                    </div>
                    <h2 className="mb-2 text-base font-semibold text-neutral-100">
                      {project.title}
                    </h2>
                    <p className="mb-3 text-sm leading-relaxed text-neutral-400">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300"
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
                        onClick={(e) => e.stopPropagation()}
                        className="inline-block text-sm font-medium text-neutral-200 underline underline-offset-4 hover:text-white"
                      >
                        {project.ctaLabel ?? 'Ver más'}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {activeProject && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900"
          >
            <div className="relative aspect-video w-full bg-neutral-950">
              <img
                src={modalImages[slideIndex]}
                alt={
                  activeProject.galleryCaptions?.[slideIndex] ??
                  activeProject.title
                }
                className="h-full w-full object-contain"
              />
              {modalImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Anterior"
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-neutral-900/85 px-3 py-1.5 text-sm text-white hover:bg-neutral-800"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Siguiente"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-neutral-900/85 px-3 py-1.5 text-sm text-white hover:bg-neutral-800"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <div className="p-5">
              <div className="mb-1 flex items-center justify-between gap-2 text-xs text-neutral-400">
                <span>
                  {activeProject.galleryCaptions?.[slideIndex] ??
                    CATEGORY_LABELS[activeProject.category]}
                </span>
                <span>
                  {modalImages.length > 1
                    ? `${slideIndex + 1} / ${modalImages.length}`
                    : activeProject.year}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {activeProject.title}
              </h3>
              <p className="mb-4 text-sm text-neutral-300">
                {activeProject.summary}
              </p>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-neutral-800 px-2.5 py-0.5 text-xs text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3">
                {activeProject.demoUrl ? (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-white"
                  >
                    {activeProject.ctaLabel ?? 'Abrir enlace'}
                  </a>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-200 hover:bg-neutral-800"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;