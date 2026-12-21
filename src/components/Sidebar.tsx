import {
  Box,
  Gauge,
  House,
  Info,
  Settings,
  Shirt,
  UserRound,
  ChevronRight,
} from "lucide-react"
import markTileUrl from "../assets/brand/mark-tile.svg"
import { ROUTES, type RouteId } from "../types"
import { useLauncherStore } from "../store/launcher"

const ICONS: Record<RouteId, typeof House> = {
  home: House,
  clients: Box,
  accounts: UserRound,
  skins: Shirt,
  performance: Gauge,
  settings: Settings,
  about: Info,
}

export const Sidebar = () => {
  const route = useLauncherStore((state) => state.route)
  const snapshot = useLauncherStore((state) => state.snapshot)
  const setRoute = useLauncherStore((state) => state.setRoute)
  const username = snapshot?.auth.accounts[0]?.username ?? "No account"
  const status = snapshot?.accountStatus ?? "Sign in required"
  const ready = status === "Ready"

  const handleSelect = (id: RouteId) => {
    setRoute(id)
  }

  return (
    <aside className="flex w-[var(--vl-sidebar-width)] shrink-0 flex-col border-r border-[var(--vl-border)] bg-[var(--vl-sidebar)]">
      <div className="flex items-center gap-3 px-4 py-4">
        <img src={markTileUrl} alt="" width={32} height={32} className="h-8 w-8 rounded-[8px]" />
        <div>
          <p className="text-[14px] font-bold text-[var(--vl-text)]">Verlise</p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            Game Launcher
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-5 px-3" aria-label="Launcher">
        <NavGroup
          eyebrow="Workspace"
          items={ROUTES.filter((item) => item.group === "workspace")}
          active={route}
          onSelect={handleSelect}
        />
        <NavGroup
          eyebrow="Preferences"
          items={ROUTES.filter((item) => item.group === "preferences")}
          active={route}
          onSelect={handleSelect}
        />
      </nav>

      <button
        type="button"
        className="mx-3 mb-3 flex items-center gap-3 rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-card)] p-3 text-left hover:border-[var(--vl-border-hover)]"
        onClick={() => handleSelect("accounts")}
        aria-label="Open account switcher"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--vl-interactive)] text-[var(--vl-muted)]">
          <UserRound size={16} strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-[var(--vl-text)]">
            {username}
          </span>
          <span className="block text-[11px] text-[var(--vl-muted)]">Microsoft Account</span>
          <span className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--vl-muted)]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${ready ? "bg-[var(--vl-success)]" : "bg-[var(--vl-warning)]"}`}
              aria-hidden="true"
            />
            {status}
          </span>
        </span>
        <ChevronRight size={16} strokeWidth={1.75} className="text-[var(--vl-muted)]" />
      </button>
    </aside>
  )
}

type NavGroupProps = {
  eyebrow: string
  items: typeof ROUTES
  active: RouteId
  onSelect: (id: RouteId) => void
}

const NavGroup = ({ eyebrow, items, active, onSelect }: NavGroupProps) => {
  return (
    <div>
      <p className="mb-2 px-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
        {eyebrow}
      </p>
      <ul className="flex flex-col gap-1">
        {items.map((item) => {
          const Icon = ICONS[item.id]
          const current = item.id === active
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`relative flex w-full items-center gap-2 rounded-[8px] px-2 py-2 text-left text-[13px] ${
                  current
                    ? "bg-[var(--vl-interactive)] text-[var(--vl-text)]"
                    : "text-[var(--vl-muted)] hover:bg-[var(--vl-interactive)] hover:text-[var(--vl-text)]"
                }`}
                aria-current={current ? "page" : undefined}
                onClick={() => onSelect(item.id)}
              >
                {current ? (
                  <span
                    className="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-full bg-[var(--vl-cta)]"
                    aria-hidden="true"
                  />
                ) : null}
                <Icon size={16} strokeWidth={1.75} />
                {item.label}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
