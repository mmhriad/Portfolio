import { architectureLayers, profile, skills, socialIconName } from '../data'
import { Icon } from './Icons'

const layerIcons = ['code', 'server', 'cpu', 'layers', 'database']

export default function Hero({ onNavigate }) {
  const marqueeItems = [...skills, ...skills]

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          {/* Left Column */}
          <div className="min-w-0">
            {/* Pinging status badge */}
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 font-mono text-[10px] uppercase leading-snug tracking-[0.14em] text-accent sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="break-words">{profile.statusBadge}</span>
            </div>

            {/* Stacked Display Headline */}
            <h1 className="display-1 mt-6 text-[clamp(2.15rem,8.5vw,4.5rem)] leading-[1.06] text-ink">
              Think in <span className="text-outline">Systems.</span>
              <br />
              Ship with{' '}
              <span className="gradient-text font-serif text-[1.08em] font-normal italic tracking-normal">
                Precision.
              </span>
            </h1>

            {/* Terminal prompt + Name */}
            <p className="mt-6 font-mono text-xs text-muted">
              <span className="text-accent">$</span> whoami
            </p>
            <h2 className="display-2 mt-1.5 text-2xl text-ink sm:text-3xl">{profile.name}</h2>

            {/* Role Pills */}
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.roles.map((role, idx) => (
                <span
                  key={role}
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
                    idx === 0
                      ? 'border-cyan-400/30 bg-cyan-400/10 text-accent'
                      : 'border-line bg-panel text-muted'
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Bio with inline cyan chips */}
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              BSc in CSE student (Batch 66) and Teaching Assistant at{' '}
              <span className="font-medium text-ink">Southeast University</span>, engineering
              end-to-end full-stack applications and data-driven software with{' '}
              {profile.highlights.map((item, i) => (
                <span key={item}>
                  <code className="mx-0.5 inline-block rounded border border-cyan-400/25 bg-cyan-400/10 px-1.5 py-0.5 font-mono text-xs text-accent">
                    {item}
                  </code>
                  {i < profile.highlights.length - 1 ? ' ' : ''}
                </span>
              ))}
              .
            </p>

            {/* Left-bordered quote */}
            <blockquote className="mt-5 max-w-xl border-l-2 border-accent/70 pl-4 text-sm leading-relaxed text-ink/90">
              {profile.quote}
            </blockquote>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-void transition hover:brightness-110 sm:w-auto"
              >
                View My Projects
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-panel px-5 py-3 text-sm font-medium text-ink transition hover:border-cyan-400/40 sm:w-auto"
              >
                Let&apos;s Work Together
                <Icon name="arrow-up-right" className="h-4 w-4" />
              </button>
              <a
                href={profile.cvUrl}
                download={profile.cvFilename}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-accent transition hover:bg-cyan-400/20 sm:w-auto"
              >
                <Icon name="download" className="h-4 w-4" />
                Download CV
              </a>
            </div>

            {/* Social Row & Location */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
              {profile.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-accent"
                >
                  <Icon name={socialIconName(s.name)} className="h-3.5 w-3.5" />
                  {s.name}
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition hover:text-accent"
              >
                <Icon name="mail" className="h-3.5 w-3.5" />
                Email
              </a>
            </div>

            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-faint">
              <Icon name="map-pin" className="h-3.5 w-3.5" />
              {profile.location}
            </p>

            {/* KPI Metrics */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-2.5 border-t border-line pt-6 sm:gap-6">
              {profile.metrics.map((m) => (
                <div key={m.label} className="min-w-0">
                  <p className="display-2 text-xl text-ink sm:text-3xl">{m.value}</p>
                  <p className="mt-1 break-words font-mono text-[9px] uppercase leading-snug tracking-[0.08em] text-faint sm:text-[10px] sm:tracking-[0.16em]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: SYSTEM.ARCH Card */}
          <div className="card-line card-sheen glow-accent min-w-0 rounded-2xl p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
              <span className="text-muted">SYSTEM.ARCH</span>
              <span className="inline-flex items-center gap-1.5 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                active
              </span>
            </div>

            <div className="space-y-2.5">
              {architectureLayers.map((layer, idx) => (
                <div key={layer.title}>
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-abyss/80 px-3 py-3 transition hover:border-cyan-400/35 sm:px-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-accent">
                        <Icon name={layerIcons[idx]} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink">{layer.title}</p>
                        <p className="break-words font-mono text-[11px] leading-snug text-faint">
                          {layer.meta}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-line bg-panel2 px-2 py-0.5 font-mono text-[10px] text-muted">
                      {layer.tag}
                    </span>
                  </div>
                  {idx < architectureLayers.length - 1 && (
                    <div className="flex justify-start pl-8 text-faint/60">
                      <span className="font-mono text-xs leading-none">↓</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] px-3.5 py-2.5 font-mono text-[11px] text-accent">
              <Icon name="shield-check" className="h-4 w-4 shrink-0" />
              <span>SEU CSE Batch 66 · 8× Merit Scholar · Active TA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Marquee Strip */}
      <div className="overflow-hidden border-y border-line bg-abyss/60 py-3.5">
        <div className="animate-marquee items-center gap-6 font-mono text-xs uppercase tracking-[0.22em] text-muted">
          {marqueeItems.map((item, idx) => (
            <span key={`${item.name}-${idx}`} className="inline-flex items-center gap-6">
              <span className="whitespace-nowrap hover:text-ink">{item.name}</span>
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
