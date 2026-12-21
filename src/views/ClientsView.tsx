import { Card, Screen } from "../components/Screen"
import { useLauncherStore } from "../store/launcher"

export const ClientsView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  if (!snapshot) {
    return null
  }

  return (
    <Screen
      eyebrow="Workspace"
      title="My Clients"
      subtitle="Install, repair, and remove local game instances."
    >
      <Card>
        <p className="text-[14px] text-[var(--vl-text)]">{snapshot.instances.installBlockedReason}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            Minecraft version
            <select
              className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2 text-[14px] text-[var(--vl-text)]"
              disabled
              aria-label="Minecraft version"
            >
              {snapshot.instances.supportVersions.map((row) => (
                <option key={row.minecraftVersion} value={row.minecraftVersion}>
                  {row.minecraftVersion}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
            Loader
            <select
              className="mt-2 w-full rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2 text-[14px] text-[var(--vl-text)]"
              disabled
              aria-label="Loader"
            >
              <option>vanilla</option>
              <option>fabric</option>
              <option>quilt</option>
              <option>forge</option>
              <option>neoforge</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="rounded-[12px] bg-[var(--vl-cta)] px-4 py-2 text-[14px] font-semibold text-[var(--vl-cta-ink)] disabled:cursor-not-allowed disabled:opacity-50"
            disabled
          >
            Install
          </button>
          <button
            type="button"
            className="rounded-[12px] border border-[var(--vl-border)] px-4 py-2 text-[14px] disabled:opacity-50"
            disabled
          >
            Repair
          </button>
          <button
            type="button"
            className="rounded-[12px] border border-[var(--vl-border)] px-4 py-2 text-[14px] disabled:opacity-50"
            disabled
          >
            Remove
          </button>
        </div>
      </Card>
      <Card>
        <h2 className="text-[18px] font-semibold">Installed clients</h2>
        {snapshot.instances.instances.length === 0 ? (
          <p className="mt-2 text-[14px] text-[var(--vl-muted)]">
            No clients are installed on this machine.
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {snapshot.instances.instances.map((instance) => (
              <li
                key={instance.id}
                className="rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2"
              >
                <p className="font-semibold">{instance.name}</p>
                <p className="text-[12px] text-[var(--vl-muted)]">
                  {instance.minecraftVersion} / {instance.loader}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Card>
        <h2 className="text-[18px] font-semibold">Pinned support matrix</h2>
        <p className="mt-1 text-[13px] text-[var(--vl-muted)]">{snapshot.profiles.blockedReason}</p>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-[13px]">
          {snapshot.instances.supportVersions.map((row) => (
            <li key={row.minecraftVersion} className="text-[var(--vl-muted)]">
              {row.minecraftVersion} / {row.defaultLoader} / Java {row.javaMajor}
            </li>
          ))}
        </ul>
      </Card>
    </Screen>
  )
}
