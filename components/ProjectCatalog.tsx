'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FolderGit2,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectAccent,
  type ProjectCategory,
} from '@/data/projects';

const ACCENT_STYLES: Record<
  ProjectAccent,
  {
    badge: string;
    borderHover: string;
    dot: string;
    glow: string;
  }
> = {
  crimson: {
    badge: 'border-[#e11d48]/40 bg-[#e11d48]/12 text-rose-300',
    borderHover: 'hover:border-[#e11d48]/45',
    dot: 'bg-[#e11d48]',
    glow: 'from-[#e11d48]/18 via-transparent to-transparent',
  },
  emerald: {
    badge: 'border-[#10b981]/40 bg-[#10b981]/12 text-emerald-300',
    borderHover: 'hover:border-[#10b981]/45',
    dot: 'bg-[#10b981]',
    glow: 'from-[#10b981]/18 via-transparent to-transparent',
  },
  gold: {
    badge: 'border-[#f59e0b]/40 bg-[#f59e0b]/12 text-amber-300',
    borderHover: 'hover:border-[#f59e0b]/45',
    dot: 'bg-[#f59e0b]',
    glow: 'from-[#f59e0b]/18 via-transparent to-transparent',
  },
};

const STATUS_BADGE: Record<Project['status'], string> = {
  Activo: 'border-[#10b981]/35 bg-[#10b981]/10 text-emerald-300',
  'En producción': 'border-[#f59e0b]/35 bg-[#f59e0b]/10 text-amber-300',
  'En desarrollo': 'border-slate-500/35 bg-slate-500/10 text-slate-300',
};

export function ProjectCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todos' | ProjectCategory
  >('Todos');
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: PROJECTS.length };
    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'Todos' || project.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!normalized) return true;

      const haystack = [
        project.id,
        project.title,
        project.tagline,
        project.description,
        project.category,
        project.aiWorkflow,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="proyectos"
      className="relative border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera de sección */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#e11d48]">
              01 // CATÁLOGO TÉCNICO
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Proyectos construidos con IA
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Herramientas interactivas de Valorant, integraciones en tiempo real
              para OBS y Twitch, y aplicaciones web desplegadas en Vercel. Fuente
              de datos centralizada en{' '}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-slate-200">
                data/projects.ts
              </code>
              .
            </p>
          </div>

          {/* Buscador instantáneo */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar proyecto o stack..."
              aria-label="Buscar proyectos"
              className="w-full rounded-lg border border-white/10 bg-[#0c1017] py-2.5 pr-3.5 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#e11d48]/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Filtros por categoría */}
        <div
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count = categoryCounts[category] ?? 0;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition ${
                  isSelected
                    ? 'border-[#e11d48]/60 bg-[#e11d48]/15 text-white shadow-[0_0_20px_-8px_rgba(225,29,72,0.8)]'
                    : 'border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    isSelected
                      ? 'bg-[#e11d48]/30 text-rose-100'
                      : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid de proyectos */}
        {filteredProjects.length === 0 ? (
          <div className="tactical-card mt-10 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              Sin coincidencias para &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Prueba con otra palabra clave o restablece el filtro de categoría.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setQuery('');
              }}
              className="mt-5 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs text-white transition hover:border-[#e11d48]/50"
            >
              Mostrar todos los proyectos
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const accent = ACCENT_STYLES[project.accent];
              const isExternalLive = project.links.live?.startsWith('http');

              return (
                <article
                  key={project.id}
                  className={`tactical-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition duration-300 ${accent.borderHover}`}
                >
                  {/* Brillo superior sutil */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${accent.glow} opacity-60 transition group-hover:opacity-100`}
                  />

                  <div className="relative">
                    {/* Fila superior de metadatos */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                          />
                          {project.category}
                        </span>

                        {project.featured && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#f59e0b]/35 bg-[#f59e0b]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#f59e0b]">
                            <Star className="h-3 w-3 fill-current" />
                            DESTACADO
                          </span>
                        )}
                      </div>

                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${STATUS_BADGE[project.status]}`}
                      >
                        {project.status} · {project.year}
                      </span>
                    </div>

                    {/* Título y subtítulo */}
                    <div className="mt-5">
                      <p className="font-mono text-[11px] text-slate-500">
                        /{project.id}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-slate-200">
                        {project.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>
                    </div>

                    {/* Nota de flujo con IA */}
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-white/6 bg-[#07090d]/70 px-3.5 py-2.5">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" />
                      <p className="text-xs leading-relaxed text-slate-300">
                        <span className="font-mono font-semibold text-[#f59e0b]">
                          IA:
                        </span>{' '}
                        {project.aiWorkflow}
                      </p>
                    </div>

                    {/* Highlights */}
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-400"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack y botones de acción */}
                  <div className="relative mt-6 border-t border-white/8 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target={isExternalLive ? '_blank' : undefined}
                          rel={isExternalLive ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#07090d] transition hover:bg-slate-200"
                        >
                          <span>Abrir Proyecto</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition hover:border-white/25 hover:text-white"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#10b981]" />
                          <span>Repositorio GitHub</span>
                          <ArrowUpRight className="h-3 w-3 opacity-70" />
                        </a>
                      )}

                      {!project.links.live && !project.links.github && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                          <Code2 className="h-3.5 w-3.5" />
                          En preparación
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
