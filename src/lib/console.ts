const TOKEN_KEYS = [
  "access_token",
  "refresh_token",
  "device_code",
  "code_verifier",
  "authorization_code",
  "RpsTicket",
  "identityToken",
]

export const redactConsoleLine = (input: string): string => {
  let output = input
  for (const key of TOKEN_KEYS) {
    const pattern = new RegExp(`(${key}\\s*[=:]\\s*)([^\\s&"']+)`, "gi")
    output = output.replace(pattern, "$1[redacted]")
  }
  output = output.replace(/(Bearer\s+)[^\s"']+/gi, "$1[redacted]")
  return output
}

export const filterConsoleLines = (lines: string[], query: string): string[] => {
  const needle = query.trim().toLowerCase()
  const redacted = lines.map(redactConsoleLine)
  if (needle.length === 0) {
    return redacted
  }
  return redacted.filter((line) => line.toLowerCase().includes(needle))
}
