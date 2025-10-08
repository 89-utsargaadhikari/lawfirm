"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "ne" | "en"

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (ne: string, en: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ne")

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ne" ? "en" : "ne"))
  }

  const t = (ne: string, en: string) => {
    return language === "ne" ? ne : en
  }

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
