import { cleanup, render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { afterEach, describe, expect, it } from "vitest"

import { HomePage } from "@/pages/home"

afterEach(() => {
  cleanup()
  localStorage.removeItem("language")
})

const examples = [
  {
    lang: "bm",
    heading: "Di mana masa pasukan anda habis setiap hari?",
    it: "Saya perlukan bantuan IT",
    itMessage: "Salam Duta Integra, saya perlukan bantuan IT untuk bisnes saya.",
    automation: "Saya mahu automasikan kerja",
    automationMessage: "Salam Duta Integra, saya mahu automasikan kerja manual.",
  },
  {
    lang: "en",
    heading: "Where does your team lose time every day?",
    it: "I need IT support",
    itMessage: "Hi Duta Integra, I need IT support for my business.",
    automation: "I want to automate a task",
    automationMessage: "Hi Duta Integra, I want to automate a manual task.",
  },
]

describe("homepage enquiry routes", () => {
  it.each(examples)("has two localized WhatsApp intents and keeps fallback routes ($lang)", (copy) => {
    localStorage.setItem("language", copy.lang)
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    expect(screen.getByRole("heading", { level: 1, name: copy.heading })).toBeTruthy()
    const hero = within(screen.getByRole("region", { name: copy.heading }))

    for (const [label, message] of [[copy.it, copy.itMessage], [copy.automation, copy.automationMessage]]) {
      const href = hero.getByRole("link", { name: label }).getAttribute("href")
      if (!href) throw new Error("Missing enquiry link")
      const url = new URL(href)
      expect(url.origin).toBe("https://wa.me")
      expect(url.pathname).toBe("/601154034051")
      expect(url.searchParams.get("text")).toBe(message)
    }
    const hrefs = hero.getAllByRole("link").map((link) => link.getAttribute("href"))
    expect(hrefs).toEqual(expect.arrayContaining([
      "/pks.html", "/digital-assessment", "/contact", "/products", "#pilot", "https://www.leish.my/artists",
    ]))
  })
})
