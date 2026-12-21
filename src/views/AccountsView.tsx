import { Card, Screen } from "../components/Screen"
import { useLauncherStore } from "../store/launcher"

export const AccountsView = () => {
  const snapshot = useLauncherStore((state) => state.snapshot)
  if (!snapshot) {
    return null
  }

  return (
    <Screen
      eyebrow="Workspace"
      title="Accounts"
      subtitle="Microsoft account sign-in is required before launch."
    >
      <Card>
        <p className="text-[14px]">{snapshot.auth.signInBlockedReason}</p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="rounded-[12px] bg-[var(--vl-cta)] px-4 py-2 text-[14px] font-semibold text-[var(--vl-cta-ink)] disabled:opacity-50"
            disabled
          >
            Sign in with Microsoft
          </button>
          <button
            type="button"
            className="rounded-[12px] border border-[var(--vl-border)] px-4 py-2 text-[14px] disabled:opacity-50"
            disabled
          >
            Use device code
          </button>
        </div>
      </Card>
      <Card>
        <h2 className="text-[18px] font-semibold">Saved accounts</h2>
        {snapshot.auth.accounts.length === 0 ? (
          <p className="mt-2 text-[14px] text-[var(--vl-muted)]">
            No Microsoft account is stored on this machine.
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {snapshot.auth.accounts.map((account) => (
              <li
                key={account.id}
                className="rounded-[12px] border border-[var(--vl-border)] bg-[var(--vl-interactive)] px-3 py-2"
              >
                <p className="font-semibold">{account.username}</p>
                <p className="font-[family-name:var(--vl-font-mono)] text-[12px] text-[var(--vl-muted)]">
                  {account.uuid}
                </p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-[13px] text-[var(--vl-muted)]">
          There is no offline or cracked sign-in path.
        </p>
      </Card>
    </Screen>
  )
}
