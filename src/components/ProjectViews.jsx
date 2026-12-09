import { useEffect } from 'react'
import { Icon } from './Icons'

function MockBrowserPreview({ project }) {
  return (
    <div className="min-w-0 w-full overflow-hidden rounded-xl border border-line bg-abyss/90">
      {/* Window Bar */}
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-line bg-panel2/80 px-3 py-2 sm:px-3.5">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="min-w-0 truncate px-2 font-mono text-[10px] text-faint">{project.previewUrl}</span>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {project.live ? 'live' : 'repo'}
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-accent">
              <Icon name="layers" className="h-4 w-4" />
            </div>
            <div>
              <div className="h-2 w-24 rounded bg-white/15" />
              <div className="mt-1.5 h-1.5 w-14 rounded bg-white/10" />
            </div>
          </div>
          <span className="rounded border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] uppercase text-accent">
            {project.cat}
          </span>
        </div>

        {/* Stylized Bar Visualization */}
        <div className="mt-5 flex h-24 items-end gap-2 rounded-lg border border-line/70 bg-void/60 p-3">
          {project.accentBars.map((height, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t ${
                i % 2 === 0 ? 'bg-accent/80' : 'bg-white/15'
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {project.tech.slice(0, 3).map((t) => (
            <div
              key={t}
              className="truncate rounded border border-line bg-panel px-2 py-1 text-center font-mono text-[10px] text-muted"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function FeaturedProjectCard({ project, onOpen }) {
  return (
    <div className="card-line card-sheen rounded-2xl p-5 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Featured
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              {project.subtitle}
            </span>
          </div>

          <h3 className="display-2 mt-4 text-2xl text-ink sm:text-3xl">{project.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.shortDesc}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-line bg-abyss px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <ul className="mt-5 space-y-2 text-xs text-muted">
            {project.highlights.slice(0, 4).map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="btn-shine inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-void transition hover:brightness-110"
            >
              View Case Study
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </button>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-abyss px-4 py-2.5 text-xs font-medium text-ink transition hover:border-cyan-400/40"
              >
                Live Demo
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-abyss px-4 py-2.5 text-xs font-medium text-muted transition hover:border-cyan-400/40 hover:text-ink"
            >
              <Icon name="github" className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>

        <MockBrowserPreview project={project} />
      </div>
    </div>
  )
}

export function ProjectCard({ project, onOpen }) {
  return (
    <article className="card-line card-sheen flex min-w-0 flex-col justify-between rounded-2xl p-5 transition hover:border-cyan-400/35 sm:p-6">
      <div className="min-w-0">
        <MockBrowserPreview project={project} />

        <div className="mt-5 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {project.subtitle}
          </span>
        </div>

        <h3 className="display-2 mt-2 text-xl text-ink">{project.name}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.shortDesc}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-abyss px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="rounded-md border border-line bg-abyss px-2 py-0.5 font-mono text-[11px] text-faint">
              +{project.tech.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition hover:underline"
        >
          View case study
          <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open live site for ${project.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-abyss text-muted transition hover:border-cyan-400/40 hover:text-ink"
            >
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`GitHub repository for ${project.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-abyss text-muted transition hover:border-cyan-400/40 hover:text-ink"
          >
            <Icon name="github" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  )
}

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-line card-sheen fade-up max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{project.subtitle}</p>
            <h3 className="display-2 mt-2 text-2xl text-ink sm:text-3xl">{project.name}</h3>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-abyss text-muted transition hover:border-cyan-400/40 hover:text-ink"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted">{project.overview}</p>

        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
            Key Features &amp; Architecture
          </p>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-abyss/80 px-3.5 py-2.5 text-sm text-ink/90"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">Tech Stack</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs text-accent"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-shine inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-void"
            >
              <Icon name="github" className="h-4 w-4" />
              Source Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-abyss px-4 py-2.5 text-xs font-medium text-ink hover:border-cyan-400/40"
              >
                Live Deployment
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-line bg-abyss px-4 py-2.5 text-xs font-medium text-muted hover:text-ink"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
