"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/components/language-provider"

export default function PrivacyPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <h1 className="text-4xl font-bold mb-8">{t("गोपनीयता नीति", "Privacy Policy")}</h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  "उत्सर्ग एण्ड एसोसिएट्स कानून फर्म तपाईंको गोपनीयताको सम्मान गर्दछ। यो गोपनीयता नीतिले हामीले कसरी तपाईंको व्यक्तिगत जानकारी सङ्कलन, प्रयोग र सुरक्षित गर्छौं भन्ने बारेमा जानकारी प्रदान गर्दछ।",
                  "Utsarga and Associates Law Firm respects your privacy. This privacy policy provides information about how we collect, use, and protect your personal information.",
                )}
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">{t("जानकारी सङ्कलन", "Information Collection")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  "हामी तपाईंले प्रदान गर्नुभएको व्यक्तिगत जानकारी जस्तै नाम, इमेल, फोन नम्बर, र तपाईंको कानूनी समस्या सम्बन्धी विवरणहरू सङ्कलन गर्छौं।",
                  "We collect personal information that you provide such as name, email, phone number, and details about your legal matter.",
                )}
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">{t("जानकारीको प्रयोग", "Use of Information")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  "तपाईंको जानकारी केवल कानूनी सेवा प्रदान गर्न र तपाईंसँग सम्पर्क गर्नको लागि प्रयोग गरिन्छ। हामी तपाईंको जानकारी तेस्रो पक्षलाई बेच्दैनौं वा साझा गर्दैनौं।",
                  "Your information is used only to provide legal services and to contact you. We do not sell or share your information with third parties.",
                )}
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">{t("जानकारी सुरक्षा", "Information Security")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  "हामी तपाईंको व्यक्तिगत जानकारी सुरक्षित राख्न उचित सुरक्षा उपायहरू प्रयोग गर्छौं।",
                  "We use appropriate security measures to keep your personal information safe.",
                )}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
