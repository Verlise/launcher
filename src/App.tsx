import { useEffect } from "react"
import { Sidebar } from "./components/Sidebar"
import { TitleBar } from "./components/TitleBar"
import { routeFromPath } from "./lib/route"
import { useLauncherStore } from "./store/launcher"
import { AboutView } from "./views/AboutView"
import { AccountsView } from "./views/AccountsView"
import { ClientsView } from "./views/ClientsView"
import { HomeView } from "./views/HomeView"
import { PerformanceView } from "./views/PerformanceView"
import { SettingsView } from "./views/SettingsView"
import { SkinsView } from "./views/SkinsView"

const App = () => {
  const route = useLauncherStore((state) => state.route)
  const error = useLauncherStore((state) => state.error)
  const load = useLauncherStore((state) => state.load)
  useEffect(() => {
    void load()
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "") || "/"
      useLauncherStore.setState({ route: routeFromPath(hash) })
    }
    window.addEventListener("hashchange", handleHashChange)
    if (!window.location.hash) {
      window.location.hash = "/"
    } else {
      handleHashChange()
    }
    return () => {
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [load])


  return (
    <div className="flex h-full flex-col bg-[var(--vl-canvas)] text-[var(--vl-text)]">
      <TitleBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col">
          {error ? (
            <p className="p-6 text-[var(--vl-error)]" role="alert">
              {error}
            </p>
          ) : null}
          {route === "home" ? <HomeView /> : null}
          {route === "clients" ? <ClientsView /> : null}
          {route === "accounts" ? <AccountsView /> : null}
          {route === "skins" ? <SkinsView /> : null}
          {route === "performance" ? <PerformanceView /> : null}
          {route === "settings" ? <SettingsView /> : null}
          {route === "about" ? <AboutView /> : null}
        </main>
      </div>
    </div>
  )
}

export default App
