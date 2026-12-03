import { navRoutes, profile, socialIconName } from '../data'
import { Icon } from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onNavigate }) {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="mt-16 border-t border-line bg-abyss/50">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6">
        {/* Giant translucent watermark */}
        <p className="display-1 gradient-text select-none text-[clamp(3.25rem,11vw,8rem)] leading-none opacity-25">
          Let&apos;s build.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
          {/* Left Identity */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-cyan-400/40"
              />
              <div>
                <p className="font-display text-base font-semibold text-ink">{profile.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {profile.shortRole}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted">
              Architecting scalable full-stack web applications, relational databases, and
              data-driven software.
            </p>
          </div>

          {/* Center Route Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:grid-cols-4">
            {navRoutes.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onNavigate(r.id)}
                className="text-left text-muted transition hover:text-accent"
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Right Icon Row */}
          <div className="flex flex-wrap items-center gap-2">
            {profile.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="card-line flex h-10 w-10 items-center justify-center rounded-xl text-muted transition hover:border-cyan-400/40 hover:text-accent"
              >
                <Icon name={socialIconName(s.name)} className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="card-line flex h-10 w-10 items-center justify-center rounded-xl text-muted transition hover:border-cyan-400/40 hover:text-accent"
            >
              <Icon name="mail" className="h-4 w-4" />
            </a>
            <a
              href={`tel:${profile.phoneHref}`}
              aria-label="Call"
              className="card-line flex h-10 w-10 items-center justify-center rounded-xl text-muted transition hover:border-cyan-400/40 hover:text-accent"
            >
              <Icon name="phone" className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="card-line flex h-10 w-10 items-center justify-center rounded-xl text-muted transition hover:border-cyan-400/40 hover:text-accent"
            >
              <Icon name="arrow-up" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-faint">
          <span>
            © {CURRENT_YEAR} {profile.name} · {profile.location}
          </span>
          <span>{profile.fullStackSummary}</span>
        </div>
      </div>
    </footer>
  )
}
