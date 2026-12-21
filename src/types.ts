export type RouteId =
  | "home"
  | "clients"
  | "accounts"
  | "skins"
  | "performance"
  | "settings"
  | "about"

export type AccountSummary = {
  id: string
  username: string
  uuid: string
}

export type AuthState = {
  accounts: AccountSummary[]
  selectedAccountId: string | null
  signedIn: boolean
  ownsGame: boolean
  signInBlockedReason: string
}

export type InstanceSummary = {
  id: string
  name: string
  minecraftVersion: string
  loader: string
}

export type SupportVersion = {
  minecraftVersion: string
  defaultLoader: string
  javaMajor: number
}

export type InstanceState = {
  instances: InstanceSummary[]
  selectedInstanceId: string | null
  installBlockedReason: string
  supportVersions: SupportVersion[]
}

export type JavaStatus = {
  available: boolean
  major: number | null
  path: string | null
  label: string
  detail: string
}

export type HardwareSummary = {
  cpuBrand: string
  logicalCores: number
  totalMemoryMb: number
  tunerBlockedReason: string
}

export type ProfilesState = {
  indexUrl: string
  blockedReason: string
}

export type SkinsState = {
  blockedReason: string
}

export type UpdaterState = {
  endpoint: string
  status: string
}

export type PlayGate = {
  canPlay: boolean
  reason: string | null
}

export type LauncherSnapshot = {
  version: string
  dataRoot: string
  auth: AuthState
  instances: InstanceState
  java: JavaStatus
  hardware: HardwareSummary
  profiles: ProfilesState
  skins: SkinsState
  updater: UpdaterState
  play: PlayGate
  accountStatus: string
  consoleLines: string[]
}

export const ROUTES: { id: RouteId; path: string; label: string; group: "workspace" | "preferences" }[] =
  [
    { id: "home", path: "/", label: "Home", group: "workspace" },
    { id: "clients", path: "/clients", label: "My Clients", group: "workspace" },
    { id: "accounts", path: "/accounts", label: "Accounts", group: "workspace" },
    { id: "skins", path: "/skins", label: "Skins", group: "workspace" },
    { id: "performance", path: "/performance", label: "Performance", group: "workspace" },
    { id: "settings", path: "/settings", label: "Settings", group: "preferences" },
    { id: "about", path: "/about", label: "About Verlise", group: "preferences" },
  ]

export const DISCLAIMER =
  "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT."
