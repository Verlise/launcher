import { Card, Screen } from "../components/Screen"
import { useLauncherStore } from "../store/launcher"

export const PerformanceView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  if (!snapshot) {
    return null
  }

  return (
    <Screen
      eyebrow="Workspace"
      title="Performance"
      subtitle="Hardware snapshot from this machine. No FPS number is claimed."
    >
      <Card>
        <h2 className="text-[18px] font-semibold">This computer</h2>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-[14px]">
          <div>
            <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--vl-muted)]">CPU</dt>
            <dd>{snapshot.hardware.cpuBrand}</dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--vl-muted)]">
              Logical cores
            </dt>
            <dd>{snapshot.hardware.logicalCores}</dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--vl-muted)]">Memory</dt>
            <dd>{snapshot.hardware.totalMemoryMb} MB</dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--vl-muted)]">Java</dt>
            <dd>{snapshot.java.label}</dd>
          </div>
        </dl>
      </Card>
      <Card>
        <p className="text-[14px]">{snapshot.hardware.tunerBlockedReason}</p>
        <p className="mt-2 text-[13px] text-[var(--vl-muted)]">{snapshot.profiles.blockedReason}</p>
      </Card>
    </Screen>
  )
}
