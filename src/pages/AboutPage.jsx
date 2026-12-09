import { education, profile, workflowSteps } from '../data'
import { Icon } from '../components/Icons'

const pillars = [
  {
    icon: 'layers',
    title: 'End-to-End Full Stack',
    desc: 'Connecting responsive React.JS & Next.JS interfaces with FastAPI, PHP, Express, and PostgreSQL / MySQL / Oracle databases.',
  },
  {
    icon: 'graduation',
    title: 'Academic Rigor & Mentoring',
    desc: 'CSE undergraduate (Batch 66) and Teaching Assistant at Southeast University with 7 semesters at a perfect 4.00/4.00 GPA/CGPA.',
  },
  {
    icon: 'cpu',
    title: 'Systems & Data Intelligence',
    desc: 'Strong foundations in C/C++ and Java alongside Python data analysis and machine learning via Pandas, NumPy, and Scikit-Learn.',
  },
]

const domains = [
  'FULL STACK WEB',
  'REST APIS',
  'ACADEMIC PORTALS',
  'POS & INVENTORY',
  'DATA & ML',
  'RELATIONAL DATABASES',
]

export default function AboutPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:pt-14">
      <p className="eyebrow">— About</p>
      <h1 className="display-1 mt-3 max-w-4xl text-3xl text-ink sm:text-5xl">
        From core algorithms to production-ready full-stack software.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Engineering complete systems from relational database schemas and REST APIs up to responsive,
        human-centered interfaces.
      </p>

      {/* Hero Split with Larger Portrait */}
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
        {/* Large Framed Portrait Card */}
        <div className="card-line card-sheen glow-accent min-w-0 overflow-hidden rounded-3xl p-4 sm:p-5">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-abyss">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="aspect-[4/5] w-full object-cover object-top transition duration-500 hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-void/95 via-void/50 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="display-2 text-lg text-ink sm:text-2xl">{profile.name}</h2>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Full Stack Developer · TA
                </p>
              </div>
              <span className="rounded-full border border-cyan-400/35 bg-void/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent backdrop-blur">
                CSE Batch 66
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="map-pin" className="h-3.5 w-3.5 text-accent" />
              {profile.location}
            </span>
            <span className="text-accent">8× Merit Scholar</span>
          </div>
        </div>

        {/* Right Narrative + Pillars */}
        <div className="min-w-0 space-y-6">
          <div className="space-y-4 text-[15px] leading-relaxed text-muted">
            <p>
              I am <span className="font-medium text-ink">{profile.name}</span>, a Computer
              Science and Engineering undergraduate (Batch 66) and Teaching Assistant at{' '}
              <span className="font-medium text-ink">Southeast University</span>, focused on
              building complete, reliable full-stack software.
            </p>
            <p>
              Across web, desktop, and analytical applications, I work seamlessly across the entire
              stack — crafting responsive interfaces in{' '}
              <span className="text-ink">React.JS, Next.JS, and Tailwind CSS</span>, engineering
              APIs with <span className="text-ink">FastAPI and PHP</span>, and modeling relational
              data in <span className="text-ink">PostgreSQL, MySQL, and Oracle Database</span>.
            </p>
            <p>
              Alongside full-stack web engineering, I apply{' '}
              <span className="text-ink">C/C++, Java (JavaFX), and Python</span> (Pandas, NumPy,
              Scikit-Learn, Matplotlib) to build desktop systems and data-driven workflows.
            </p>
          </div>

          <blockquote className="border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink">
            Great software happens when algorithmic discipline, clean database architecture, and
            intuitive design work together as one system.
          </blockquote>

          <div className="flex flex-wrap gap-2">
            {domains.map((d) => (
              <span
                key={d}
                className="rounded-full border border-line bg-panel px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
              >
                {d}
              </span>
            ))}
          </div>

          <div className="grid gap-4 pt-2">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="card-line card-sheen flex items-start gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/35"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-accent">
                  <Icon name={p.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="display-2 text-lg text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card-line card-sheen flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div>
              <p className="eyebrow">Current Degree</p>
              <h3 className="display-2 mt-1.5 text-lg text-ink">{education[0].degree}</h3>
              <p className="mt-0.5 text-xs text-muted">
                {education[0].school} · {education[0].meta}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs text-accent transition hover:bg-cyan-400/20"
            >
              Education &amp; Leadership
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Engineering Workflow Panel */}
      <div className="card-line card-sheen mt-14 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">— Engineering Workflow</p>
            <h2 className="display-2 mt-2 text-2xl text-ink sm:text-3xl">
              Structured thinking. Clean execution.
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            NO SHORTCUTS ON FUNDAMENTALS
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {workflowSteps.map((step) => (
            <div key={step.num} className="rounded-xl border border-line bg-abyss/80 p-4">
              <p className="font-mono text-xs text-accent">{step.num}</p>
              <p className="mt-2 font-display text-base font-semibold text-ink">{step.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
