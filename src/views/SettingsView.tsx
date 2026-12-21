import { Card, Screen } from "../components/Screen"
import { useLauncherStore } from "../store/launcher"

export const SettingsView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  if (!snapshot) {
    return null
  }

  return (
    <Screen
      eyebrow="Preferences"
      title="Settings"
      subtitle="Theme stays locked to Verlise dark for the first release."
    >
      <Card>
        <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
          Memory override
          <input
            className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2"
            disabled
            value="Automatic"
            readOnly
          />
        </label>
        <label className="mt-4 block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
          Theme
          <input
            className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2"
            disabled
            value="Verlise dark"
            readOnly
          />
        </label>
        <label className="mt-4 block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
          Game folder
          <input
            className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2 font-[family-name:var(--vl-font-mono)] text-[12px]"
            disabled
            value={snapshot.dataRoot}
            readOnly
          />
        </label>
        <div id="java-section" className="mt-4">
          <label className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            Java path
            <input
              className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2 font-[family-name:var(--vl-font-mono)] text-[12px]"
              disabled
              value={snapshot.java.path ?? "Automatic Temurin selection is not connected yet"}
              readOnly
            />
          </label>
          <p className="mt-2 text-[13px] text-[var(--vl-muted)]">{snapshot.java.detail}</p>
        </div>
        <p className="mt-4 text-[13px] text-[var(--vl-muted)]">
          Close-on-launch, tray, and updater controls stay disabled until those services are connected.
          Updater channel is stable only. {snapshot.updater.status}
        </p>
      </Card>
    </Screen>
  )
}
