import { Card, Screen } from "../components/Screen"
import { openAllowedUrl } from "../lib/bridge"
import { DISCLAIMER } from "../types"
import { useLauncherStore } from "../store/launcher"

const LINKS = [
  { label: "Launcher source", url: "https://github.com/verlise/launcher" },
  { label: "Organization", url: "https://github.com/verlise" },
  { label: "Minecraft EULA", url: "https://www.minecraft.net/en-us/eula" },
  { label: "Usage guidelines", url: "https://www.minecraft.net/en-us/usage-guidelines" },
]

export const AboutView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  if (!snapshot) {
    return null
  }

  const handleOpen = (url: string) => {
    void openAllowedUrl(url)
  }

  return (
    <Screen eyebrow="Preferences" title="About Verlise" subtitle={`Version ${snapshot.version}`}>
      <Card>
        <p className="text-[14px]">{DISCLAIMER}</p>
        <p className="mt-3 text-[14px] text-[var(--vl-muted)]">
          Code and original Verlise art are licensed under MIT. Copyright (c) 2026 Verlise
          contributors.
        </p>
        <p className="mt-3 text-[14px] text-[var(--vl-muted)]">
          Third-party notices: Tauri, React, Lucide, Plus Jakarta Sans, and JetBrains Mono. Fonts
          ship under the SIL Open Font License 1.1 beside the font files.
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {LINKS.map((link) => (
            <li key={link.url}>
              <button
                type="button"
                className="text-[14px] text-[var(--vl-cta)]"
                onClick={() => handleOpen(link.url)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </Screen>
  )
}
