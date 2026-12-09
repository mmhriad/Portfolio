import { useState } from 'react'
import { profile, socialIconName } from '../data'
import { Icon } from '../components/Icons'

export default function ContactPage() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6 lg:pt-16">
      <div className="card-line card-sheen bg-grid-canvas relative overflow-hidden rounded-3xl px-5 py-10 text-center sm:px-12 sm:py-16">
        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="eyebrow">Contact</p>
          <h1 className="display-1 mt-4 text-4xl text-ink sm:text-5xl">
            Have a problem worth <span className="text-accent">solving?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Available for full-stack developer roles, end-to-end web systems, academic
            collaborations, and software engineering opportunities.
          </p>

          {/* Primary CTA */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-void transition hover:brightness-110 sm:w-auto"
            >
              <Icon name="mail" className="h-4 w-4" />
              Start a Conversation
            </a>
            <a
              href={profile.cvUrl}
              download={profile.cvFilename}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-accent transition hover:bg-cyan-400/20 sm:w-auto"
            >
              <Icon name="download" className="h-4 w-4" />
              Download CV
            </a>
          </div>

          {/* Social Link Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {profile.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-panel px-4 py-2 text-xs font-medium text-muted transition hover:border-cyan-400/40 hover:text-ink"
              >
                <Icon name={socialIconName(s.name)} className="h-3.5 w-3.5" />
                {s.name}
                <Icon name="arrow-up-right" className="h-3 w-3" />
              </a>
            ))}
          </div>

          {/* Copy Email Pill */}
          <div className="mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-3 rounded-2xl border border-line bg-void/80 px-4 py-2 sm:rounded-full">
            <span className="break-all font-mono text-xs text-ink">{profile.email}</span>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-accent transition hover:bg-cyan-400/20"
            >
              <Icon name={copied ? 'check' : 'copy'} className="h-3 w-3" />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-xs text-faint">
            <Icon name="map-pin" className="h-3.5 w-3.5" />
            {profile.location}
          </p>
        </div>
      </div>
    </div>
  )
}
