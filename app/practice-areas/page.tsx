"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import {
  Building2,
  Scale,
  Home,
  FileText,
  Users,
  Briefcase,
  Gavel,
  FileCheck,
  Handshake,
  Globe,
  ShieldCheck,
  Landmark,
} from "lucide-react"

export default function PracticeAreasPage() {
  const { t } = useLanguage()

  const practiceAreas = [
    {
      icon: Building2,
      title: t("कर्पोरेट र व्यवसाय कानून", "Corporate and Business Law"),
      description: t(
        "कम्पनी दर्ता, व्यवसाय गठन, कर्पोरेट गभर्नेन्स, विलय र अधिग्रहण, शेयरधारक सम्झौता, र व्यावसायिक लेनदेनमा कानूनी सल्लाह।",
        "Company registration, business formation, corporate governance, mergers and acquisitions, shareholder agreements, and legal advice on business transactions.",
      ),
    },
    {
      icon: Scale,
      title: t("दिवानी मुद्दा", "Civil Litigation"),
      description: t(
        "सम्पत्ति विवाद, सम्झौता उल्लंघन, क्षतिपूर्ति दावी, र अन्य दिवानी मामिलामा अदालतमा प्रतिनिधित्व।",
        "Court representation in property disputes, contract breaches, compensation claims, and other civil matters.",
      ),
    },
    {
      icon: Gavel,
      title: t("फौजदारी मुद्दा", "Criminal Litigation"),
      description: t(
        "फौजदारी मामिलामा कानूनी प्रतिनिधित्व, जमानत आवेदन, र अदालतमा बहस।",
        "Legal representation in criminal cases, bail applications, and court advocacy.",
      ),
    },
    {
      icon: Home,
      title: t("पारिवारिक कानून", "Family Law"),
      description: t(
        "विवाह, सम्बन्ध विच्छेद, बाल हिरासत, भरणपोषण, र पारिवारिक विवाद समाधान।",
        "Marriage, divorce, child custody, alimony, and family dispute resolution.",
      ),
    },
    {
      icon: Landmark,
      title: t("सम्पत्ति कानून", "Property Law"),
      description: t(
        "जग्गा खरिद-बिक्री, सम्पत्ति हस्तान्तरण, नामसारी, बाटो हक, र सम्पत्ति विवाद।",
        "Land purchase and sale, property transfer, title registration, right of way, and property disputes.",
      ),
    },
    {
      icon: FileText,
      title: t("सम्झौता मस्यौदा र समीक्षा", "Contract Drafting and Review"),
      description: t(
        "व्यावसायिक सम्झौता, भाडा सम्झौता, रोजगार सम्झौता, र अन्य कानूनी कागजातहरूको मस्यौदा र समीक्षा।",
        "Drafting and review of business contracts, lease agreements, employment contracts, and other legal documents.",
      ),
    },
    {
      icon: FileCheck,
      title: t("व्यवसाय दर्ता सेवा", "Business Registration Services"),
      description: t(
        "कम्पनी, फर्म, संस्था दर्ता, प्यान र भ्याट दर्ता, र व्यवसाय लाइसेन्स प्राप्ति।",
        "Company, firm, organization registration, PAN and VAT registration, and business license acquisition.",
      ),
    },
    {
      icon: Users,
      title: t("श्रम र रोजगार कानून", "Labor and Employment Law"),
      description: t(
        "रोजगार सम्झौता, कर्मचारी अधिकार, श्रम विवाद, र कार्यस्थल कानूनी मामिला।",
        "Employment contracts, employee rights, labor disputes, and workplace legal matters.",
      ),
    },
    {
      icon: Globe,
      title: t("अध्यागमन र भिसा", "Immigration and Visa"),
      description: t(
        "भिसा आवेदन, कार्य अनुमति, नागरिकता, र अध्यागमन सम्बन्धी कानूनी सहायता।",
        "Visa applications, work permits, citizenship, and immigration-related legal assistance.",
      ),
    },
    {
      icon: Handshake,
      title: t("नोटरी सेवा", "Notary Services"),
      description: t(
        "कागजात प्रमाणीकरण, हस्ताक्षर प्रमाणीकरण, र नोटरी पब्लिक सेवा।",
        "Document authentication, signature verification, and notary public services.",
      ),
    },
    {
      icon: ShieldCheck,
      title: t("बौद्धिक सम्पत्ति", "Intellectual Property"),
      description: t(
        "ट्रेडमार्क, प्याटेन्ट, कपीराइट दर्ता र संरक्षण।",
        "Trademark, patent, copyright registration and protection.",
      ),
    },
    {
      icon: Briefcase,
      title: t("व्यावसायिक परामर्श", "Business Consultation"),
      description: t(
        "व्यवसाय योजना, कानूनी रणनीति, जोखिम व्यवस्थापन, र नियामक अनुपालन।",
        "Business planning, legal strategy, risk management, and regulatory compliance.",
      ),
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 mandala-pattern">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {t("हाम्रो सेवा क्षेत्रहरू", "Our Practice Areas")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "हामी विभिन्न कानूनी क्षेत्रमा व्यापक र विशेषज्ञ सेवा प्रदान गर्छौं",
                  "We provide comprehensive and expert services across various legal areas",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Practice Areas Grid */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {practiceAreas.map((area, index) => (
                <Card key={index} className="border-border/50 hover:border-primary/50 hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                      <area.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">{t("तपाईंको कानूनी आवश्यकता के हो?", "What is Your Legal Need?")}</h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t(
                "हामीलाई आज सम्पर्क गर्नुहोस् र तपाईंको कानूनी समस्याको समाधान पाउनुहोस्। हाम्रो अनुभवी टोली तपाईंलाई मद्दत गर्न तयार छ।",
                "Contact us today and get solutions to your legal problems. Our experienced team is ready to help you.",
              )}
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
