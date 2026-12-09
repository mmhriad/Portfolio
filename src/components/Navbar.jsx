import { useEffect, useState } from 'react'
import { navRoutes, profile } from '../data'
import { Icon } from './Icons'

export default function Navbar({ route, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      setProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [route])

  const go = (id) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="relative mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-2xl border border-line bg-void/80 px-4 py-2.5 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5"
        >
          {/* Left Identity */}
          <button
            type="button"
            onClick={() => go('home')}
            className="flex min-w-0 items-center gap-2.5 text-left transition hover:opacity-90 sm:gap-3"
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-9 w-9 shrink-0 rounded-full object-cover object-top ring-1 ring-cyan-400/40"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-sm font-semibold text-ink sm:text-[15px]">
                {profile.name}
              </p>
              <p className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:text-[10px] sm:tracking-[0.2em]">
                {profile.shortRole}
              </p>
            </div>
          </button>

          {/* Center Routes */}
          <div className="hidden items-center gap-1 lg:flex">
            {navRoutes.map((item) => {
              const active = route === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition ${
                    active
                      ? 'bg-white/[0.06] text-ink'
                      : 'text-muted hover:bg-white/[0.03] hover:text-ink'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-accent" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Right CTAs */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={profile.cvUrl}
              download={profile.cvFilename}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-panel px-3 py-2 text-[13px] font-medium text-muted transition hover:border-cyan-400/40 hover:text-ink"
            >
              <Icon name="download" className="h-3.5 w-3.5 text-accent" />
              CV
            </a>
            <a
              href={profile.socials[0].url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-panel text-muted transition hover:border-cyan-400/40 hover:text-ink"
            >
              <Icon name="github" className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => go('contact')}
              className="btn-shine inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-[13px] font-semibold text-void transition hover:brightness-110"
            >
              Let&apos;s Talk
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-panel text-ink lg:hidden"
          >
            <Icon name={open ? 'x' : 'menu'} className="h-4 w-4" />
          </button>

          {/* Bottom scroll progress indicator */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent to-accent2 transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </nav>
      </header>

      {/* Mobile Full-screen Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between gap-6 overflow-y-auto bg-void/95 p-5 backdrop-blur-xl sm:p-6 lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-cyan-400/40"
              />
              <span className="font-display text-sm font-semibold text-ink">{profile.name}</span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-ink"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>

          <div className="my-auto flex flex-col gap-2.5">
            {navRoutes.map((item, idx) => {
              const active = route === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                    active
                      ? 'border-cyan-400/40 bg-cyan-400/10 text-ink'
                      : 'border-line bg-panel/60 text-muted hover:text-ink'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg font-medium">{item.label}</span>
                  </span>
                  {active && <span className="h-2 w-2 rounded-full bg-accent" />}
                </button>
              )
            })}
          </div>

          <div className="flex gap-3">
            <a
              href={profile.cvUrl}
              download={profile.cvFilename}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 py-3 text-sm font-medium text-accent"
            >
              <Icon name="download" className="h-4 w-4" />
              CV
            </a>
            <a
              href={profile.socials[0].url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-panel py-3 text-sm font-medium text-ink"
            >
              <Icon name="github" className="h-4 w-4" />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => go('contact')}
              className="btn-shine flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-void"
            >
              Let&apos;s Talk
              <Icon name="arrow-up-right" className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
