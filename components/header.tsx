"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Scale } from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { motion, AnimatePresence } from "framer-motion"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()

  const navigation = [
    { name: t("मुखपृष्ठ", "Home"), href: "/" },
    { name: t("हाम्रो बारेमा", "About Us"), href: "/about" },
    { name: t("हाम्रो सेवा क्षेत्रहरू", "Practice Areas"), href: "/practice-areas" },
    { name: t("कानूनी जानकारी", "Insights"), href: "/insights" },
    { name: t("कानूनी स्रोतहरू", "Legal Resources"), href: "/legal-resources" },
    { name: t("सम्पर्क गर्नुहोस्", "Contact"), href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        <motion.div
          className="flex lg:flex-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.6, ease: "easeInOut" }}>
              <Scale className="h-8 w-8 text-primary" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-primary group-hover:text-primary/80 transition-colors">
                {t("उत्सर्ग एण्ड एसोसिएट्स", "Utsarga & Associates")}
              </span>
              <span className="text-xs text-muted-foreground">{t("कानून फर्म", "Law Firm")}</span>
            </div>
          </Link>
        </motion.div>

        <div className="flex lg:hidden gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="text-xs hover:bg-primary/10 transition-colors"
          >
            {language === "ne" ? "English" : "नेपाली"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hover:bg-primary/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        <motion.div
          className="hidden lg:flex lg:gap-x-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {navigation.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
            >
              <Link
                href={item.href}
                className="relative text-sm font-medium leading-6 text-foreground hover:text-primary transition-colors group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="hidden lg:flex lg:flex-1 lg:justify-end"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button variant="ghost" size="sm" onClick={toggleLanguage} className="hover:bg-primary/10 transition-colors">
            {language === "ne" ? "English" : "नेपाली"}
          </Button>
        </motion.div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="lg:hidden border-t border-border backdrop-blur-xl bg-background/95"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-1 px-4 pb-3 pt-2">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-primary transition-all duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
