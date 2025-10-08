"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { Calendar, ArrowRight } from "lucide-react"

export default function InsightsPage() {
  const { t } = useLanguage()

  const insights = [
    {
      title: t("व्यवसाय दर्ता गर्ने तरिका", "How to Register a Business"),
      excerpt: t(
        "नेपालमा व्यवसाय दर्ता गर्ने सम्पूर्ण प्रक्रिया र आवश्यक कागजातहरूको विस्तृत जानकारी।",
        "Complete process and required documents for business registration in Nepal.",
      ),
      date: t("२०२५ जनवरी १५", "January 15, 2025"),
      category: t("व्यवसाय कानून", "Business Law"),
    },
    {
      title: t("सम्पत्ति हक सम्बन्धी कानूनी जानकारी", "Legal Information on Property Rights"),
      excerpt: t(
        "नेपालमा सम्पत्ति हक, नामसारी, र सम्पत्ति हस्तान्तरण सम्बन्धी महत्त्वपूर्ण कानूनी जानकारी।",
        "Important legal information on property rights, title transfer, and property transactions in Nepal.",
      ),
      date: t("२०२५ जनवरी १०", "January 10, 2025"),
      category: t("सम्पत्ति कानून", "Property Law"),
    },
    {
      title: t("अदालतमा मुद्दा दर्ता गर्ने प्रक्रिया", "Process of Filing a Case in Court"),
      excerpt: t(
        "नेपाली अदालतमा मुद्दा दर्ता गर्ने प्रक्रिया, आवश्यक कागजात, र महत्त्वपूर्ण सुझावहरू।",
        "Process of filing a case in Nepali courts, required documents, and important tips.",
      ),
      date: t("२०२५ जनवरी ५", "January 5, 2025"),
      category: t("मुद्दा प्रक्रिया", "Litigation Process"),
    },
    {
      title: t("श्रम कानून र कर्मचारी अधिकार", "Labor Law and Employee Rights"),
      excerpt: t(
        "नेपालमा कर्मचारीहरूका अधिकार, श्रम कानून, र रोजगार सम्बन्धी महत्त्वपूर्ण जानकारी।",
        "Employee rights, labor laws, and important employment-related information in Nepal.",
      ),
      date: t("२०२४ डिसेम्बर २८", "December 28, 2024"),
      category: t("श्रम कानून", "Labor Law"),
    },
    {
      title: t("पारिवारिक विवाद समाधानका उपायहरू", "Solutions for Family Dispute Resolution"),
      excerpt: t(
        "पारिवारिक विवाद समाधान गर्ने कानूनी उपायहरू र मध्यस्थताको महत्त्व।",
        "Legal remedies for family dispute resolution and the importance of mediation.",
      ),
      date: t("२०२४ डिसेम्बर २०", "December 20, 2024"),
      category: t("पारिवारिक कानून", "Family Law"),
    },
    {
      title: t("सम्झौता तयार गर्दा ध्यान दिनुपर्ने कुराहरू", "Things to Consider When Drafting Contracts"),
      excerpt: t(
        "कानूनी रूपमा बलियो सम्झौता तयार गर्न ध्यान दिनुपर्ने महत्त्वपूर्ण बुँदाहरू।",
        "Important points to consider when drafting legally strong contracts.",
      ),
      date: t("२०२४ डिसेम्बर १५", "December 15, 2024"),
      category: t("सम्झौता कानून", "Contract Law"),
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
                {t("कानूनी जानकारी", "Legal Insights")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "नेपाली नागरिकहरूका लागि उपयोगी कानूनी जानकारी र सल्लाह",
                  "Useful legal information and advice for Nepali citizens",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Insights Grid */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {insights.map((insight, index) => (
                <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow flex flex-col">
                  <CardContent className="pt-6 flex flex-col flex-1">
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                        {insight.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-balance">{insight.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{insight.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{insight.date}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1">
                        {t("पढ्नुहोस्", "Read")}
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">{t("कानूनी जानकारी प्राप्त गर्नुहोस्", "Get Legal Updates")}</h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t(
                "नयाँ कानूनी जानकारी र सल्लाह प्राप्त गर्न हाम्रो न्यूजलेटर सदस्यता लिनुहोस्।",
                "Subscribe to our newsletter to receive new legal information and advice.",
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder={t("तपाईंको इमेल", "Your email")}
                className="flex-1 px-4 py-2 rounded-md border border-input bg-background"
              />
              <Button>{t("सदस्यता लिनुहोस्", "Subscribe")}</Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
