import { useState } from 'react'
import { skills } from '../data'
import { Icon } from '../components/Icons'

const categoryIcon = {
  Languages: 'code',
  'Frontend & UI': 'layers',
  'Backend & DB': 'database',
  'Data & ML': 'cpu',
  'Tools & Networking': 'server',
}

export default function StackPage() {
  const [filter, setFilter] = useState('All')

  const categories = [
    'All',
    'Languages',
    'Frontend & UI',
    'Backend & DB',
    'Data & ML',
    'Tools & Networking',
  ]
  const counts = Object.fromEntries(
    categories.map((cat) => [
      cat,
      cat === 'All' ? skills.length : skills.filter((s) => s.cat === cat).length,
    ])
  )

  const filtered = filter === 'All' ? skills : skills.filter((s) => s.cat === filter)

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:pt-14">
      <p className="eyebrow">— Tech Stack</p>
      <h1 className="display-1 mt-3 text-3xl text-ink sm:text-5xl">
        Tools I use to build real systems.
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        From C/C++ (OpenGL 3.3), 8086 Assembly, and Java OOP to React.JS, Express, PostgreSQL,
        Oracle PL/SQL, Machine Learning &amp; Deep Learning pipelines, and networking tools.
      </p>

      {/* Filter Pills */}
      <div className="mt-7 flex flex-wrap gap-2.5" role="group" aria-label="Filter tech stack">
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

      {/* 4-column Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((skill) => (
          <div
            key={skill.name}
            className="card-line card-sheen fade-up flex min-w-0 items-center gap-3.5 rounded-2xl p-4 transition hover:border-cyan-400/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-accent">
              <Icon name={categoryIcon[skill.cat] || 'code'} className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="break-words font-display text-base font-semibold text-ink">{skill.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                {skill.cat}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
