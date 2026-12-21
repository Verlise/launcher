export type PlayInputs = {
  signedIn: boolean
  ownsGame: boolean
  javaReady: boolean
  instanceReady: boolean
}

export const playBlockReason = (inputs: PlayInputs): string | null => {
  if (!inputs.signedIn) {
    return "Sign in with a Microsoft account that owns the game."
  }
  if (!inputs.ownsGame) {
    return "This account does not own Minecraft: Java Edition."
  }
  if (!inputs.javaReady) {
    return "Install or select a Java runtime before playing."
  }
  if (!inputs.instanceReady) {
    return "Install a client before playing."
  }
  return null
}

export const selectedInstanceLabel = (
  instances: { id: string; name: string }[],
  selectedId: string | null,
): string => {
  if (instances.length === 0) {
    return "No clients installed"
  }
  const selected = instances.find((instance) => instance.id === selectedId)
  if (!selected) {
    return instances[0]?.name ?? "No clients installed"
  }
  return selected.name
}
