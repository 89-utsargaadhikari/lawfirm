"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import { Award, Target, Eye, Users } from "lucide-react"

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 mandala-pattern">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {t("हाम्रो बारेमा", "About Us")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "३० वर्षको यात्रा र नेपालमा कानूनी उत्कृष्टताको प्रतिबद्धता",
                  "A 30-year journey and commitment to legal excellence in Nepal",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Award className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold text-foreground">{t("हाम्रो यात्रा", "Our Journey")}</h2>
              </div>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t(
                    "उत्सर्ग एण्ड एसोसिएट्स कानून फर्म नेपालमा ३० वर्ष भन्दा बढी समयदेखि विश्वसनीय कानूनी सेवा प्रदान गर्दै आएको छ। हामीले व्यक्तिगत ग्राहकहरू देखि ठूला कर्पोरेट संस्थाहरू सम्म सबैलाई उच्च गुणस्तरीय कानूनी सल्लाह र प्रतिनिधित्व प्रदान गरेका छौं।",
                    "Utsarga and Associates Law Firm has been providing trusted legal services in Nepal for over 30 years. We have provided high-quality legal advice and representation to everyone from individual clients to large corporate institutions.",
                  )}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t(
                    "हाम्रो फर्मको स्थापना न्याय, इमान्दारिता र ग्राहक सेवाको मूल्यमा आधारित छ। यी दशकहरूमा, हामीले नेपाली कानूनी प्रणालीमा महत्त्वपूर्ण योगदान दिएका छौं र हजारौं ग्राहकहरूलाई उनीहरूको कानूनी समस्याहरू समाधान गर्न मद्दत गरेका छौं।",
                    "Our firm is founded on the values of justice, integrity, and client service. Over these decades, we have made significant contributions to the Nepali legal system and helped thousands of clients solve their legal problems.",
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{t("हाम्रो मिशन", "Our Mission")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(
                      "हामी इमान्दार, पारदर्शी र व्यावहारिक कानूनी सल्लाह प्रदान गर्न प्रतिबद्ध छौं। हाम्रो लक्ष्य प्रत्येक ग्राहकलाई उनीहरूको कानूनी अधिकार र विकल्पहरू बुझ्न मद्दत गर्नु र उत्तम सम्भावित परिणाम प्राप्त गर्नु हो।",
                      "We are committed to providing honest, transparent, and practical legal advice. Our goal is to help each client understand their legal rights and options and achieve the best possible outcome.",
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                    <Eye className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{t("हाम्रो दृष्टिकोण", "Our Vision")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(
                      "नेपालमा सबैभन्दा विश्वसनीय र सम्मानित कानून फर्म बन्ने। हामी कानूनी सेवालाई सुलभ, प्रभावकारी र ग्राहक-केन्द्रित बनाउन चाहन्छौं, जहाँ प्रत्येक व्यक्ति र संस्थाले गुणस्तरीय कानूनी सहायता प्राप्त गर्न सक्छन्।",
                      "To become the most trusted and respected law firm in Nepal. We want to make legal services accessible, effective, and client-centered, where every individual and institution can receive quality legal assistance.",
                    )}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">{t("हाम्रा मूल्यहरू", "Our Values")}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("यी मूल्यहरूले हाम्रो काम र ग्राहक सेवाको मार्गदर्शन गर्छन्", "These values guide our work and client service")}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: t("इमान्दारिता", "Integrity"),
                  description: t("सधैं सत्य र नैतिकता", "Always truth and ethics"),
                },
                {
                  title: t("अनुभव", "Experience"),
                  description: t("३० वर्षको विशेषज्ञता", "30 years of expertise"),
                },
                {
                  title: t("पहुँच", "Accessibility"),
                  description: t("सबैका लागि कानूनी सेवा", "Legal services for all"),
                },
                {
                  title: t("ग्राहक सन्तुष्टि", "Client Satisfaction"),
                  description: t("तपाईंको सफलता हाम्रो लक्ष्य", "Your success is our goal"),
                },
              ].map((value, index) => (
                <Card key={index} className="border-border/50 text-center">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
