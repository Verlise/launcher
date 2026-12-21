import { invoke } from "@tauri-apps/api/core"
import type { LauncherSnapshot } from "../types"

const isTauri = (): boolean => {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window
}

export const fallbackSnapshot = (): LauncherSnapshot => {
  return {
    version: "0.1.0",
    dataRoot: "",
    auth: {
      accounts: [],
      selectedAccountId: null,
      signedIn: false,
      ownsGame: false,
      signInBlockedReason:
        "Microsoft sign-in is not connected in this build. Sign in will be available after the authentication flow is implemented.",
    },
    instances: {
      instances: [],
      selectedInstanceId: null,
      installBlockedReason:
        "Game files are not downloaded in this build. Install stays blocked until the Mojang downloader is connected.",
      supportVersions: [],
    },
    java: {
      available: false,
      major: null,
      path: null,
      label: "Java missing",
      detail: "No Java runtime was found on PATH. Provisioning is not connected in this build.",
    },
    hardware: {
      cpuBrand: "Unknown CPU",
      logicalCores: 0,
      totalMemoryMb: 0,
      tunerBlockedReason:
        "Heap recommendation and JVM preset selection are not connected in this build.",
    },
    profiles: {
      indexUrl: "https://verlise.github.io/profiles/v1/index.json",
      blockedReason:
        "Curated packs cannot be installed until a client release and pack hashes are published.",
    },
    skins: {
      blockedReason:
        "Skin apply needs a signed-in Microsoft account. The skin manager is not connected in this build.",
    },
    updater: {
      endpoint: "https://github.com/verlise/launcher/releases/latest/download/latest.json",
      status: "No launcher update is published yet.",
    },
    play: {
      canPlay: false,
      reason: "Sign in with a Microsoft account that owns the game.",
    },
    accountStatus: "Sign in required",
    consoleLines: ["No launcher activity yet."],
  }
}

export const loadSnapshot = async (): Promise<LauncherSnapshot> => {
  if (!isTauri()) {
    return fallbackSnapshot()
  }
  return invoke<LauncherSnapshot>("get_launcher_snapshot")
}

export const clearConsole = async (): Promise<void> => {
  if (!isTauri()) {
    return
  }
  await invoke("clear_console_lines")
}

export const openAllowedUrl = async (url: string): Promise<void> => {
  if (!isTauri()) {
    window.open(url, "_blank", "noopener,noreferrer")
    return
  }
  await invoke("open_allowed_url", { url })
}
