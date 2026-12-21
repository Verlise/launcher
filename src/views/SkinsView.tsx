import { Card, Screen } from "../components/Screen"
import { useLauncherStore } from "../store/launcher"

export const SkinsView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  if (!snapshot) {
    return null
  }

  return (
    <Screen eyebrow="Workspace" title="Skins" subtitle="Preview and apply a skin for the signed-in account.">
      <div className="grid grid-cols-[280px_1fr] gap-4">
        <Card className="flex min-h-[320px] items-center justify-center">
          <p className="text-center text-[13px] text-[var(--vl-muted)]">
            The 3D viewer stays empty until an account is signed in.
          </p>
        </Card>
        <Card>
          <p className="text-[14px]">{snapshot.skins.blockedReason}</p>
          <h2 className="mt-4 text-[18px] font-semibold">Local library</h2>
          <p className="mt-2 text-[14px] text-[var(--vl-muted)]">No local skins are stored yet.</p>
          <button
            type="button"
            className="mt-4 rounded-[12px] bg-[var(--vl-cta)] px-4 py-2 text-[14px] font-semibold text-[var(--vl-cta-ink)] disabled:opacity-50"
            disabled
          >
            Apply skin
          </button>
        </Card>
      </div>
    </Screen>
  )
}
