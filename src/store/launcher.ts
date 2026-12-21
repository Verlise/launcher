import { create } from "zustand"
import { clearConsole, loadSnapshot } from "../lib/bridge"
import { pathFromRoute, routeFromPath } from "../lib/route"
import type { LauncherSnapshot, RouteId } from "../types"

type LauncherStore = {
  route: RouteId
  snapshot: LauncherSnapshot | null
  error: string | null
  consoleFilter: string
  load: () => Promise<void>
  setRoute: (route: RouteId) => void
  setConsoleFilter: (value: string) => void
  clearConsoleLines: () => Promise<void>
}

const readRoute = (): RouteId => {
  if (typeof window === "undefined") {
    return "home"
  }
  const hash = window.location.hash.replace(/^#/, "")
  return routeFromPath(hash || "/")
}

export const useLauncherStore = create<LauncherStore>((set, get) => ({
  route: "home",
  snapshot: null,
  error: null,
  consoleFilter: "",
  load: async () => {
    try {
      const snapshot = await loadSnapshot()
      set({ snapshot, error: null, route: readRoute() })
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not load launcher state."
      set({ error: message })
    }
  },
  setRoute: (route) => {
    const path = pathFromRoute(route)
    if (typeof window !== "undefined") {
      window.location.hash = path
    }
    set({ route })
  },
  setConsoleFilter: (value) => {
    set({ consoleFilter: value })
  },
  clearConsoleLines: async () => {
    await clearConsole()
    const current = get().snapshot
    if (!current) {
      return
    }
    set({
      snapshot: { ...current, consoleLines: [] },
      consoleFilter: "",
    })
  },
}))
