import type { ChangeEvent } from "react"
import { Play, Copy, Filter } from "lucide-react"
import markUrl from "../assets/brand/mark.svg"
import { Card } from "../components/Screen"
import { filterConsoleLines } from "../lib/console"
import { selectedInstanceLabel } from "../lib/play"
import { useLauncherStore } from "../store/launcher"

export const HomeView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  const setRoute = useLauncherStore((state) => state.setRoute)
  const consoleFilter = useLauncherStore((state) => state.consoleFilter)
  const setConsoleFilter = useLauncherStore((state) => state.setConsoleFilter)
  const clearConsoleLines = useLauncherStore((state) => state.clearConsoleLines)

  if (!snapshot) {
    return (
      <section className="flex flex-1 items-center justify-center p-6 text-[var(--vl-muted)]">
        Loading launcher state.
      </section>
    )
  }

  const lines = filterConsoleLines(snapshot.consoleLines, consoleFilter)
  const instanceLabel = selectedInstanceLabel(
    snapshot.instances.instances,
    snapshot.instances.selectedInstanceId,
  )
  const playDisabled = !snapshot.play.canPlay

  const handlePlay = () => {
    if (playDisabled) {
      return
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(lines.join("\n"))
  }

  const handleClear = async () => {
    await clearConsoleLines()
  }

  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    setConsoleFilter(event.target.value)
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-5 overflow-auto p-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            Your space
          </p>
          <h1 className="mt-1 text-[28px] leading-[34px] font-bold tracking-[-0.02em]">
            Welcome back.
          </h1>
          <p className="mt-1 text-[14px] text-[var(--vl-muted)]">
            Your worlds are right where you left them.
          </p>
        </div>
        <button
          type="button"
          className="rounded-full border border-[var(--vl-border)] bg-[var(--vl-card)] px-3 py-1.5 text-[12px] text-[var(--vl-text)] hover:border-[var(--vl-border-hover)]"
          onClick={() => {
            setRoute("settings")
            window.setTimeout(() => {
              document.getElementById("java-section")?.scrollIntoView({ block: "start" })
            }, 0)
          }}
        >
          Java path: {snapshot.java.available ? `${snapshot.java.label} Ready` : snapshot.java.label}
        </button>
      </header>

      <article className="relative rounded-[20px] border border-[var(--vl-border)] bg-[var(--vl-card)] p-6">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-y-0 right-0 w-1/2"
            style={{
              background:
                "radial-gradient(circle at 80% 30%, var(--vl-glow-mid), var(--vl-glow-deep) 42%, transparent 70%)",
            }}
          />
          <img
            src={markUrl}
            alt=""
            className="absolute right-8 bottom-8 h-28 w-28 opacity-30"
          />
        </div>
        <div className="relative max-w-xl">
          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${playDisabled ? "bg-[var(--vl-warning)]" : "bg-[var(--vl-success)]"}`}
              aria-hidden="true"
            />
            Ready for your next session?
          </p>
          <h2 className="mt-3 text-[28px] leading-[34px] font-bold tracking-[-0.02em]">
            A new world is waiting.
          </h2>
          <p className="mt-2 text-[14px] text-[var(--vl-muted)]">
            {snapshot.instances.instances.length === 0
              ? "No instance is selected. Install a client before the first session."
              : `${instanceLabel} is selected.`}
          </p>
          <label className="mt-5 block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            Play with
            <select
              className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2 text-[14px] text-[var(--vl-text)]"
              value={snapshot.instances.selectedInstanceId ?? ""}
              onChange={() => undefined}
              aria-label="Installed instances"
            >
              {snapshot.instances.instances.length === 0 ? (
                <option value="">No clients installed</option>
              ) : (
                snapshot.instances.instances.map((instance) => (
                  <option key={instance.id} value={instance.id}>
                    {instance.name}
                  </option>
                ))
              )}
            </select>
          </label>
          <button
            type="button"
            className="mt-2 text-[13px] text-[var(--vl-cta)]"
            onClick={() => setRoute("clients")}
          >
            Open My Clients
          </button>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className={`inline-flex items-center gap-2 rounded-[12px] bg-[var(--vl-cta)] px-4 py-2 text-[14px] font-semibold text-[var(--vl-cta-ink)] ${
                playDisabled
                  ? "cursor-not-allowed opacity-50"
                  : "hover:bg-[var(--vl-cta-hover)] active:bg-[var(--vl-cta-active)]"
              }`}
              aria-disabled={playDisabled}
              aria-describedby={playDisabled ? "play-block-reason" : undefined}
              onClick={handlePlay}
            >
              <Play size={16} strokeWidth={1.75} />
              Play now
            </button>
            {snapshot.play.reason ? (
              <p id="play-block-reason" className="text-[13px] text-[var(--vl-text)]" role="status">
                {snapshot.play.reason}
              </p>
            ) : null}
          </div>
          <div className="mt-5">
            <div className="h-1.5 overflow-hidden rounded-full bg-[var(--vl-interactive)]">
              <div className="h-full w-0 bg-[var(--vl-mark)]" />
            </div>
            <p className="mt-2 flex items-center gap-2 text-[12px] text-[var(--vl-muted)]" aria-live="polite">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--vl-warning)]" aria-hidden="true" />
              Not installed
              <span className="font-[family-name:var(--vl-font-mono)]">0%</span>
            </p>
          </div>
          <p className="mt-6 text-right font-[family-name:var(--vl-font-mono)] text-[12px] text-[var(--vl-muted)]">
            01 -- EXPLORE
          </p>
        </div>
      </article>

      <div>
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
          At a glance / Your launcher
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[18px] leading-6 font-semibold">Session console</h2>
                <p className="text-[13px] text-[var(--vl-muted)]">Recent launcher activity</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <label className="relative flex-1">
                <span className="sr-only">Filter console</span>
                <Filter
                  size={14}
                  strokeWidth={1.75}
                  className="pointer-events-none absolute top-2.5 left-2 text-[var(--vl-muted)]"
                />
                <input
                  className="w-full rounded-[8px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] py-2 pr-2 pl-7 text-[12px]"
                  value={consoleFilter}
                  onChange={handleFilterChange}
                  placeholder="Filter"
                />
              </label>
              <button
                type="button"
                className="rounded-[8px] border border-[var(--vl-border)] px-2 py-2 text-[var(--vl-muted)]"
                aria-label="Copy console"
                onClick={handleCopy}
              >
                <Copy size={14} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="rounded-[8px] border border-[var(--vl-border)] px-2 py-2 text-[12px] text-[var(--vl-muted)]"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>
            <pre className="mt-3 h-40 overflow-auto whitespace-pre-wrap break-all rounded-[8px] bg-[var(--vl-chrome)] p-3 font-[family-name:var(--vl-font-mono)] text-[12px] leading-[18px] text-[var(--vl-text)]">
              {lines.length === 0 ? "No launcher activity yet." : lines.join("\n")}
            </pre>
          </Card>
          <Card>
            <h2 className="text-[18px] leading-6 font-semibold">Make it yours</h2>
            <p className="text-[13px] text-[var(--vl-muted)]">Fine-tune your setup</p>
            <button
              type="button"
              className="mt-4 flex w-full flex-col rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] p-3 text-left"
              onClick={() => setRoute("settings")}
            >
              <span className="text-[14px] font-semibold">Launcher settings</span>
              <span className="text-[12px] text-[var(--vl-muted)]">Memory, theme, game folder</span>
            </button>
            <button
              type="button"
              className="mt-2 flex w-full flex-col rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] p-3 text-left"
              onClick={() => setRoute("clients")}
            >
              <span className="text-[14px] font-semibold">Manage clients</span>
              <span className="text-[12px] text-[var(--vl-muted)]">
                Install, repair, or remove versions and performance profiles
              </span>
            </button>
          </Card>
        </div>
      </div>
    </section>
  )
}
