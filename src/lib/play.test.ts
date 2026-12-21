import { describe, expect, it } from "vitest"
import { playBlockReason, selectedInstanceLabel } from "./play"

describe("playBlockReason", () => {
  it("asks for sign-in before any other launch requirement", () => {
    expect(
      playBlockReason({
        signedIn: false,
        ownsGame: false,
        javaReady: false,
        instanceReady: false,
      }),
    ).toBe("Sign in with a Microsoft account that owns the game.")
  })

  it("blocks launch when Java or an install is missing", () => {
    expect(
      playBlockReason({
        signedIn: true,
        ownsGame: true,
        javaReady: false,
        instanceReady: true,
      }),
    ).toBe("Install or select a Java runtime before playing.")
    expect(
      playBlockReason({
        signedIn: true,
        ownsGame: true,
        javaReady: true,
        instanceReady: false,
      }),
    ).toBe("Install a client before playing.")
  })

  it("returns no reason when every launch requirement is present", () => {
    expect(
      playBlockReason({
        signedIn: true,
        ownsGame: true,
        javaReady: true,
        instanceReady: true,
      }),
    ).toBeNull()
  })
})

describe("selectedInstanceLabel", () => {
  it("reports an empty install list", () => {
    expect(selectedInstanceLabel([], null)).toBe("No clients installed")
  })

  it("returns the selected instance name", () => {
    expect(
      selectedInstanceLabel(
        [
          { id: "a", name: "Vanilla" },
          { id: "b", name: "Fabric" },
        ],
        "b",
      ),
    ).toBe("Fabric")
  })
})
