import { getCurrentWindow } from "@tauri-apps/api/window"
import markUrl from "../assets/brand/mark.svg"

const isTauri = (): boolean => {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window
}

export const TitleBar = () => {
  const handleMinimize = async () => {
    if (!isTauri()) {
      return
    }
    await getCurrentWindow().minimize()
  }

  const handleMaximize = async () => {
    if (!isTauri()) {
      return
    }
    await getCurrentWindow().toggleMaximize()
  }

  const handleClose = async () => {
    if (!isTauri()) {
      return
    }
    await getCurrentWindow().close()
  }

  return (
    <header
      className="flex h-[var(--vl-titlebar-height)] shrink-0 items-center justify-between border-b border-[var(--vl-border)] bg-[var(--vl-chrome)] px-4"
      data-tauri-drag-region
    >
      <div className="flex items-center gap-2" data-tauri-drag-region>
        <img src={markUrl} alt="" width={16} height={16} className="h-4 w-4" />
        <p
          className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-text)]"
          data-tauri-drag-region
        >
          Verlise Launcher
        </p>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--vl-muted)] hover:bg-[var(--vl-interactive)] hover:text-[var(--vl-text)]"
          aria-label="Minimize"
          onClick={handleMinimize}
        >
          <span className="block h-px w-3 bg-current" />
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--vl-muted)] hover:bg-[var(--vl-interactive)] hover:text-[var(--vl-text)]"
          aria-label="Maximize"
          onClick={handleMaximize}
        >
          <span className="block h-2.5 w-2.5 border border-current" />
        </button>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--vl-muted)] hover:bg-[var(--vl-interactive)] hover:text-[var(--vl-error)]"
          aria-label="Close"
          onClick={handleClose}
        >
          <span className="relative block h-3 w-3">
            <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        </button>
      </div>
    </header>
  )
}
