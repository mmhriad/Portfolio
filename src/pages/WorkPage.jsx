import { useState } from 'react'
import { projects } from '../data'
import { FeaturedProjectCard, ProjectCard } from '../components/ProjectViews'

export default function WorkPage({ onOpenProject }) {
  const [filter, setFilter] = useState('All')

  const categories = [
    'All',
    'Full-Stack',
    'ML & Research',
    'Desktop',
    'Systems & Graphics',
    'Database & Network',
    'Web',
  ]
  const counts = Object.fromEntries(
    categories.map((cat) => [
      cat,
      cat === 'All' ? projects.length : projects.filter((p) => p.cat === cat).length,
    ])
  )

  const filtered =
    filter === 'All' ? projects : projects.filter((project) => project.cat === filter)
  const featured = filtered.find((p) => p.featured)
  const gridItems = featured ? filtered.filter((p) => p.id !== featured.id) : filtered

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:pt-14">
      <p className="eyebrow">— Selected Projects</p>
      <h1 className="display-1 mt-3 text-3xl text-ink sm:text-5xl">Selected Projects</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Software engineering, research, and systems projects from my GitHub repositories — spanning
        full-stack web portals, ML/DL network intrusion detection, OpenGL 3D graphics, JavaFX
        desktop apps, Oracle PL/SQL, 8086 Assembly, and Cisco networking.
      </p>

      {/* Filter Pills */}
      <div className="mt-7 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {categories.map((cat) => {
          const active = filter === cat
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(cat)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                active
                  ? 'border-accent bg-accent text-void font-semibold'
                  : 'border-line bg-panel text-muted hover:border-cyan-400/40 hover:text-ink'
              }`}
            >
              <span>{cat}</span>
              <span className={active ? 'text-void/70' : 'text-faint'}>{counts[cat]}</span>
            </button>
          )
        })}
      </div>

      {/* Results */}
      <div className="mt-8 space-y-6">
        {featured && <FeaturedProjectCard project={featured} onOpen={onOpenProject} />}
        {gridItems.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridItems.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
