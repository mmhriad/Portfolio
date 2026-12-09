import {
  awards,
  experience,
  projects,
  scholarships,
  services,
} from '../data'
import Hero from '../components/Hero'
import { Icon } from '../components/Icons'
import { FeaturedProjectCard, ProjectCard } from '../components/ProjectViews'

const serviceIcons = ['code', 'database', 'cpu']

export default function HomePage({ onNavigate, onOpenProject }) {
  const featured = projects.find((p) => p.featured) || projects[0]
  const others = projects.filter((p) => p.id !== featured.id).slice(0, 6)

  return (
    <div>
      <Hero onNavigate={onNavigate} />

      {/* Selected Projects Preview */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">— Selected Projects</p>
            <h2 className="display-2 mt-3 max-w-2xl text-3xl text-ink sm:text-4xl">
              Systems &amp; apps I&apos;ve designed and engineered.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-panel px-4 py-2 text-xs font-medium text-ink transition hover:border-cyan-400/40"
          >
            View All Projects
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 space-y-6">
          <FeaturedProjectCard project={featured} onOpen={onOpenProject} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
            ))}
          </div>
        </div>
      </section>

      {/* What I Build / Services Preview */}
      <section className="border-t border-line/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <p className="eyebrow">— What I Build</p>
          <h2 className="display-2 mt-3 text-3xl text-ink sm:text-4xl">Core Engineering Focus</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Combining modern frontend engineering, structured databases, and Python data science
            to deliver practical, maintainable software.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((svc, idx) => (
              <div key={svc.num} className="card-line card-sheen min-w-0 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-accent">
                    <Icon name={serviceIcons[idx]} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-faint">{svc.num}</span>
                </div>

                <h3 className="display-2 mt-5 text-xl text-ink">{svc.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{svc.desc}</p>

                <div className="my-5 h-px bg-line" />

                <ul className="space-y-2.5 text-xs text-muted">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Academic Excellence Snapshot */}
      <section className="border-t border-line/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Active Roles */}
            <div className="card-line card-sheen min-w-0 rounded-2xl p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <p className="eyebrow">— Experience</p>
                <button
                  type="button"
                  onClick={() => onNavigate('experience')}
                  className="font-mono text-xs text-accent hover:underline"
                >
                  Full timeline →
                </button>
              </div>
              <h3 className="display-2 mt-3 text-2xl text-ink">Current Role &amp; Teaching</h3>
              <div className="mt-5 space-y-4">
                {experience.map((item) => (
                  <div
                    key={item.role}
                    className="rounded-xl border border-line bg-abyss/80 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-base font-semibold text-ink">{item.role}</p>
                      <span className="font-mono text-[11px] text-accent">{item.period}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{item.org}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Honors & Awards */}
            <div className="card-line card-sheen min-w-0 rounded-2xl p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <p className="eyebrow">— Honors &amp; Awards</p>
                <button
                  type="button"
                  onClick={() => onNavigate('awards')}
                  className="font-mono text-xs text-accent hover:underline"
                >
                  All 8 terms →
                </button>
              </div>
              <h3 className="display-2 mt-3 text-2xl text-ink">Academic &amp; Tech Distinction</h3>

              <div className="mt-5 space-y-3">
                {awards.map((award) => (
                  <div
                    key={award.title}
                    className="rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      {award.badge}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-ink">
                      {award.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{award.organizer}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {scholarships.slice(0, 4).map((s) => (
                  <div
                    key={s.semester}
                    className="rounded-xl border border-line bg-abyss/80 p-3 text-center"
                  >
                    <p className="font-display text-sm font-bold text-ink">{s.score}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-accent">{s.semester}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="card-line card-sheen flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="display-2 text-2xl text-ink sm:text-3xl">
              Have a project or role in mind?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Open to full-stack engineering collaborations, end-to-end web systems, and academic or
              research initiatives.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-void transition hover:brightness-110"
          >
            Start a Conversation
            <Icon name="arrow-right" className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  )
}
