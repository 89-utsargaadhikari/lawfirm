import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans, Noto_Serif } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/components/language-provider"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Toaster } from "@/components/ui/sonner"
import { Suspense } from "react"

const notoSans = Noto_Sans({
  subsets: ["latin", "devanagari"],
  variable: "--font-noto-sans",
  weight: ["400", "500", "600", "700"],
})

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-noto-serif",
  weight: ["400", "600", "700"],
})

export const metadata: Metadata = {
  title: "Utsarga and Associates Law Firm | उत्सर्ग एण्ड एसोसिएट्स कानून फर्म",
  description:
    "Trusted legal services in Nepal with over 30 years of experience | ३० वर्षको अनुभव सहित नेपालमा विश्वसनीय कानूनी सेवा",
  keywords: "Law Firm Nepal, Lawyers Kathmandu, Legal Services Nepal, कानून फर्म नेपाल, कानूनी सेवा",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ne" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>
          <LanguageProvider>{children}</LanguageProvider>
        </Suspense>
        <Analytics />
        <FloatingWhatsApp />
        <Toaster />
      </body>
    </html>
  )
}
