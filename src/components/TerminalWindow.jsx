export default function TerminalWindow({ children }) {
  return (
    <div className="fade-up w-full max-w-3xl overflow-hidden rounded-lg border border-green-500/30 bg-black shadow-2xl shadow-green-500/10">
      <div className="flex items-center gap-2 border-b border-green-500/30 bg-zinc-900 px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-3 font-mono text-sm text-zinc-400">
          visitor@portfolio: ~
        </span>
      </div>
      <div className="max-h-[75vh] overflow-y-auto p-4 font-mono text-green-400 sm:p-6">{children}</div>
    </div>
  )
}