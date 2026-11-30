import Terminal from './components/Terminal'
import TerminalWindow from './components/TerminalWindow'

export default function App() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-zinc-950 p-4 sm:items-center">
      <TerminalWindow>
        <p className="text-zinc-400">$ whoami</p>

        <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
          <img
            src="/profile.jpeg"
            alt="Md. Mahmud Hossain"
            className="h-32 w-32 rounded-full border-2 border-green-500 object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold text-white">Md. Mahmud Hossain</h1>
            <p className="mt-1 text-green-400">
              Developer | Data Analyst | Designer | Researcher
            </p>
            <p className="mt-3 max-w-md text-zinc-300">
            </p>
            <p className="mt-3 max-w-md text-zinc-300">
              Write two short sentences about who you are and what you build.
            </p>
          </div>
        </div>

        <p className="mt-6 text-zinc-400">
          Type <span className="text-green-400">help</span> to see commands.
        </p>
        <Terminal />
      </TerminalWindow>
    </main>
  )
}