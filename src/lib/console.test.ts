import { describe, expect, it } from "vitest"
import { filterConsoleLines, redactConsoleLine } from "./console"

describe("redactConsoleLine", () => {
  it("hides token-like values before they reach the session console", () => {
    const line = "refresh_token=super-secret Authorization: Bearer abc.def"
    const redacted = redactConsoleLine(line)
    expect(redacted).not.toContain("super-secret")
    expect(redacted).not.toContain("abc.def")
    expect(redacted).toContain("[redacted]")
  })
})

describe("filterConsoleLines", () => {
  it("filters after redacting and matches case-insensitively", () => {
    const lines = ["Data root ready", "Java runtime missing", "access_token=leak"]
    expect(filterConsoleLines(lines, "java")).toEqual(["Java runtime missing"])
    expect(filterConsoleLines(lines, "leak")).toEqual([])
  })
})
