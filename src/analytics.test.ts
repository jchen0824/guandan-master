import { afterEach, describe, expect, it, vi } from "vitest"
import { inject } from "@vercel/analytics"
import { startAnalytics } from "./analytics"

vi.mock("@vercel/analytics", () => ({ inject: vi.fn<typeof inject>() }))

afterEach(() => vi.mocked(inject).mockClear())

describe("startAnalytics", () => {
  it("turns on Web Analytics in a build made on Vercel", () => {
    startAnalytics(true)
    expect(inject).toHaveBeenCalledWith({ framework: "vite" })
  })

  it("loads nothing anywhere else, where the script does not exist", () => {
    startAnalytics(false)
    expect(inject).not.toHaveBeenCalled()
  })

  it("is off in a build that did not run on Vercel", () => {
    startAnalytics()
    expect(inject).not.toHaveBeenCalled()
  })
})
