import { useState, useRef, useEffect } from 'react'
import {
  about, skills, projects, research,
  education, experience, achievements, contact,
} from '../data'

const list = (items, format) =>
  items.length ? items.map(format).join('\n\n') : 'Nothing to show yet.'

const commands = {
  help: () => `Available commands:
  about         who I am
  skills        my tools and technologies
  projects      things I've built
  research      papers and research work
  education     where I studied
  experience    where I've worked
  achievements  awards and highlights
  contact       how to reach me
  clear         clear the terminal`,

  about: () => about,

  skills: () =>
    Object.entries(skills)
      .map(([group, items]) => `${group.padEnd(7)}: ${items.join(', ')}`)
      .join('\n'),

  projects: () =>
    list(projects, (p, i) =>
      `${i + 1}. ${p.name}\n   ${p.description}\n   Tech: ${p.tech.join(', ')}\n   ${p.link}`),

  research: () =>
    list(research, (r) => `${r.title}\n   ${r.venue}, ${r.year}`),

  education: () =>
    list(education, (e) => `${e.degree}\n   ${e.school}, ${e.years}`),

  experience: () =>
    list(experience, (e) =>
      `${e.role} @ ${e.company} (${e.years})\n${e.points.map((p) => `   - ${p}`).join('\n')}`),

  achievements: () =>
    achievements.length
      ? achievements.map((a) => `* ${a}`).join('\n')
      : 'Nothing to show yet.',

  contact: () =>
    `Email    : ${contact.email}\nGitHub   : ${contact.github}\nLinkedIn : ${contact.linkedin}`,
}

function Linkify({ text }) {
  return text
    .split(/(https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.-]+)/g)
    .map((part, i) => {
      const isUrl = /^https?:\/\//.test(part)
      const isEmail = !isUrl && /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(part)
      if (!isUrl && !isEmail) return part
      return (
        <a
          key={i}
          href={isEmail ? `mailto:${part}` : part}
          target="_blank"
          rel="noreferrer"
          className="text-green-400 underline"
        >
          {part}
        </a>
      )
    })
}

export default function Terminal() {
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'nearest' })
  }, [history])

  function runCommand(raw) {
    const typed = raw.trim()
    const cmd = typed.toLowerCase()

    if (cmd === 'clear') {
      setHistory([])
    } else if (cmd) {
      const run = commands[cmd]
      const output = run
        ? run()
        : `command not found: ${typed}. Type help to see commands.`
      setHistory((h) => [...h, { cmd: typed, output }])
    }
    setInput('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    runCommand(input)
  }

  return (
    <div className="mt-2" onClick={() => inputRef.current?.focus()}>
      <div className="mt-4 flex flex-wrap gap-2">
        {[...Object.keys(commands), 'clear'].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => runCommand(name)}
            className="rounded border border-green-500/40 px-2 py-1 text-sm text-green-400 hover:bg-green-500/10"
          >
            {name}
          </button>
        ))}
      </div>

      {history.map((item, i) => (
        <div key={i} className="fade-up mt-3">
          <p>
            <span className="text-zinc-400">$ </span>
            {item.cmd}
          </p>
          <pre className="whitespace-pre-wrap font-mono text-zinc-300">
            <Linkify text={item.output} />
          </pre>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <span className="text-zinc-400">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Terminal command"
          autoFocus
          autoComplete="off"
          spellCheck="false"
          className="flex-1 bg-transparent text-green-400 caret-green-400 outline-none"
        />
      </form>
      <div ref={bottomRef} />
    </div>
  )
}