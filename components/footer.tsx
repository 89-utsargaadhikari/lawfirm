"use client"

import Link from "next/link"
import { Scale, Facebook, Linkedin, Instagram } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-primary">
                  {t("उत्सर्ग एण्ड एसोसिएट्स", "Utsarga & Associates")}
                </span>
                <span className="text-xs text-muted-foreground">{t("कानून फर्म", "Law Firm")}</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(
                "३० वर्षको अनुभव सहित नेपालमा विश्वसनीय कानूनी सेवा प्रदान गर्दै।",
                "Providing trusted legal services in Nepal with over 30 years of experience.",
              )}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">{t("द्रुत लिङ्कहरू", "Quick Links")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("हाम्रो बारेमा", "About Us")}
                </Link>
              </li>
              <li>
                <Link href="/practice-areas" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("सेवा क्षेत्रहरू", "Practice Areas")}
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("हाम्रो टोली", "Our Team")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("सम्पर्क", "Contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">{t("हामीलाई फलो गर्नुहोस्", "Follow Us")}</h3>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 {t("उत्सर्ग एण्ड एसोसिएट्स कानून फर्म", "Utsarga and Associates Law Firm")}.{" "}
            {t("सर्वाधिकार सुरक्षित।", "All rights reserved.")}
          </p>
          <div className="flex gap-4 text-sm">
            <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
              {t("गोपनीयता नीति", "Privacy Policy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
