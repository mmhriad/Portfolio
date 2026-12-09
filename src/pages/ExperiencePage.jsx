import { coCurricular, education, experience } from '../data'
import { Icon } from '../components/Icons'

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:pt-14">
      {/* Work Experience */}
      <p className="eyebrow">— Experience</p>
      <h1 className="display-1 mt-3 text-3xl text-ink sm:text-5xl">Where I&apos;ve worked.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Combining university teaching assistance in Computer Science and Engineering with hands-on
        full-stack software development and student leadership.
      </p>

      <div className="mt-8 grid gap-6">
        {experience.map((job) => (
          <div key={job.role} className="card-line card-sheen min-w-0 rounded-2xl p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-accent">
                  <Icon name="briefcase" className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {job.type}
                  </p>
                  <h2 className="display-2 mt-1 text-xl text-ink">{job.role}</h2>
                  <p className="mt-0.5 text-sm text-muted">{job.org}</p>
                </div>
              </div>
            </div>

            <p className="mt-4 font-mono text-xs text-faint">{job.period}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{job.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-abyss px-3 py-1 font-mono text-[11px] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-14">
        <p className="eyebrow">— Education</p>
        <h2 className="display-2 mt-2 text-2xl text-ink sm:text-3xl">Academic Background</h2>

        <div className="mt-6 space-y-4">
          {education.map((edu, idx) => (
            <div key={edu.degree} className="card-line card-sheen min-w-0 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-accent">
                    <Icon name="graduation" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      {idx === 0 ? 'UNDERGRADUATE' : idx === 1 ? 'HIGHER SECONDARY' : 'SECONDARY'}
                    </p>
                    <h3 className="display-2 mt-1 text-xl text-ink">{edu.degree}</h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {edu.school} · {edu.meta}
                    </p>
                    <p className="mt-2 text-xs text-ink/85">{edu.highlight}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-15">
                {edu.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-line bg-abyss px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Co-Curricular Activities */}
      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">— Co-Curricular &amp; Leadership</p>
            <h2 className="display-2 mt-2 text-2xl text-ink sm:text-3xl">
              Clubs, Societies &amp; Student Leadership
            </h2>
          </div>
          <span className="font-mono text-xs text-faint">{coCurricular.length} ROLES</span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {coCurricular.map((item) => (
            <div
              key={`${item.role}-${item.org}`}
              className="card-line card-sheen flex min-w-0 items-start gap-3.5 rounded-2xl p-5 transition hover:border-cyan-400/35"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-accent">
                <Icon name="users" className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base font-semibold text-ink">{item.role}</h3>
                <p className="mt-0.5 text-sm text-muted">{item.org}</p>
                <p className="mt-1.5 font-mono text-[11px] text-faint">{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
