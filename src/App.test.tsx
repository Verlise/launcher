import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import App from "./App"

describe("launcher shell", () => {
  it("keeps Play disabled and shows the sign-in reason", async () => {
    render(<App />)
    const play = await screen.findByRole("button", { name: "Play now" })
    expect(play).toHaveAttribute("aria-disabled", "true")
    expect(
      screen.getByText("Sign in with a Microsoft account that owns the game."),
    ).toBeInTheDocument()
  })

  it("moves across sidebar screens with the keyboard", async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole("button", { name: "Play now" })
    await user.tab()
    await user.tab()
    await user.tab()
    await user.tab()
    const clients = screen.getByRole("button", { name: "My Clients" })
    clients.focus()
    await user.keyboard("{Enter}")
    expect(await screen.findByRole("heading", { name: "My Clients" })).toBeInTheDocument()
  })
})
