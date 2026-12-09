import { awards, profile, scholarships } from '../data'
import { Icon } from '../components/Icons'

export default function AwardsPage() {
  const rgUrl = profile.socials.find((s) => s.name === 'ResearchGate')?.url
  const ghUrl = profile.socials.find((s) => s.name === 'GitHub')?.url

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:pt-14">
      <p className="eyebrow">— Awards &amp; Scholarships</p>
      <h1 className="display-1 mt-3 text-3xl text-ink sm:text-5xl">
        Academic Excellence &amp; Recognition
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Consistent Merit-Based Scholarship recipient across 8 consecutive semesters in the
        Department of Computer Science and Engineering at Southeast University, alongside
        competitive tech awards.
      </p>

      {/* Competition Award */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {awards.map((award) => (
          <div key={award.title} className="card-line card-sheen min-w-0 rounded-2xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-accent">
                  <Icon name="award" className="h-6 w-6" />
                </div>
                <div>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {award.badge}
                  </span>
                  <h2 className="display-2 mt-2.5 text-2xl text-ink">{award.title}</h2>
                  <p className="mt-1 text-sm text-muted">{award.organizer}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Merit-Based Scholarships Grid */}
      <div className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">— Southeast University · Dept. of CSE</p>
            <h2 className="display-2 mt-2 text-2xl text-ink sm:text-3xl">
              Merit-Based Scholarships (8 Semesters)
            </h2>
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs text-accent">
            7× 4.00 / 4.00
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scholarships.map((item) => {
            const isPerfect = item.score.startsWith('4.00')
            return (
              <div
                key={item.semester}
                className="card-line card-sheen rounded-2xl p-5 transition hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{item.semester}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                      isPerfect
                        ? 'border border-cyan-400/30 bg-cyan-400/10 text-accent'
                        : 'border border-line bg-abyss text-muted'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                <p className="display-2 mt-4 text-3xl text-ink">{item.score}</p>
                <p className="mt-2 text-xs font-medium text-ink/90">Merit-Based Scholarship</p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Dept. of CSE · Southeast University
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* ResearchGate & GitHub Banners */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {rgUrl && (
          <div className="card-line card-sheen flex flex-col justify-between gap-4 rounded-2xl p-6">
            <div>
              <p className="eyebrow">— Research Profile</p>
              <h3 className="display-2 mt-2 text-xl text-ink">ResearchGate</h3>
              <p className="mt-1.5 text-sm text-muted">
                Follow my academic profile, ongoing CSE research interests, and technical work.
              </p>
            </div>
            <div>
              <a
                href={rgUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-abyss px-4 py-2.5 text-xs font-medium text-ink transition hover:border-cyan-400/40"
              >
                <Icon name="researchgate" className="h-4 w-4 text-accent" />
                View ResearchGate
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {ghUrl && (
          <div className="card-line card-sheen flex flex-col justify-between gap-4 rounded-2xl p-6">
            <div>
              <p className="eyebrow">— Open Source</p>
              <h3 className="display-2 mt-2 text-xl text-ink">GitHub Repositories</h3>
              <p className="mt-1.5 text-sm text-muted">
                Explore source code for my full-stack, JavaFX, Python, and frontend builds.
              </p>
            </div>
            <div>
              <a
                href={ghUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-void"
              >
                <Icon name="github" className="h-4 w-4" />
                View GitHub
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
