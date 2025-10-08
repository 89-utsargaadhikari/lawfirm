"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { Download, FileText, BookOpen, Calculator, HelpCircle, Phone } from "lucide-react"

export default function LegalResourcesPage() {
  const { t } = useLanguage()

  const resources = [
    {
      icon: FileText,
      title: t("कानूनी फारमहरू", "Legal Forms"),
      description: t("नेपाल सरकारका वास्तविक कानूनी फारमहरू", "Official Nepal Government Legal Forms"),
      items: [
        {
          name: t("व्यवसाय दर्ता फारम", "Business Registration Form"),
          url: "https://ird.gov.np/",
          type: "Website"
        },
        {
          name: t("सम्पत्ति हस्तान्तरण फारम", "Property Transfer Form"),
          url: "https://land.gov.np/",
          type: "Website"
        },
        {
          name: t("विवाह दर्ता फारम", "Marriage Registration Form"),
          url: "https://citizenship.gov.np/",
          type: "Website"
        },
        {
          name: t("नागरिकता प्रमाणपत्र फारम", "Citizenship Certificate Form"),
          url: "https://citizenship.gov.np/",
          type: "Website"
        },
        {
          name: t("विलासी फारम", "Will Form"),
          url: "https://court.gov.np/",
          type: "Website"
        },
        {
          name: t("प्यान दर्ता फारम", "PAN Registration Form"),
          url: "https://ird.gov.np/",
          type: "Website"
        },
        {
          name: t("भ्याट दर्ता फारम", "VAT Registration Form"),
          url: "https://ird.gov.np/",
          type: "Website"
        },
        {
          name: t("कम्पनी दर्ता फारम", "Company Registration Form"),
          url: "https://ocmcm.gov.np/",
          type: "Website"
        }
      ]
    },
    {
      icon: BookOpen,
      title: t("कानूनी गाइडहरू", "Legal Guides"),
      description: t("विभिन्न कानूनी प्रक्रियाहरूका गाइडहरू", "Guides for various legal procedures"),
      items: [
        {
          name: t("व्यवसाय सुरु गर्ने गाइड", "Starting a Business Guide"),
          url: "https://ird.gov.np/",
          type: "Website"
        },
        {
          name: t("सम्पत्ति खरिद गर्ने गाइड", "Property Purchase Guide"),
          url: "https://land.gov.np/",
          type: "Website"
        },
        {
          name: t("अदालतमा मुद्दा दर्ता गर्ने गाइड", "Filing a Case Guide"),
          url: "https://court.gov.np/",
          type: "Website"
        },
        {
          name: t("विवाह प्रक्रिया गाइड", "Marriage Process Guide"),
          url: "https://citizenship.gov.np/",
          type: "Website"
        },
        {
          name: t("नागरिकता प्राप्त गर्ने गाइड", "Citizenship Application Guide"),
          url: "https://citizenship.gov.np/",
          type: "Website"
        },
        {
          name: t("कर दाखिला गर्ने गाइड", "Tax Filing Guide"),
          url: "https://ird.gov.np/",
          type: "Website"
        }
      ]
    },
    {
      icon: Calculator,
      title: t("कानूनी क्याल्कुलेटरहरू", "Legal Calculators"),
      description: t("विभिन्न कानूनी शुल्क र गणनाहरू", "Various legal fees and calculations"),
      items: [
        {
          name: t("अदालत शुल्क क्याल्कुलेटर", "Court Fee Calculator"),
          url: "/calculators/court-fee",
          type: "Calculator"
        },
        {
          name: t("सम्पत्ति कर क्याल्कुलेटर", "Property Tax Calculator"),
          url: "/calculators/property-tax",
          type: "Calculator"
        },
        {
          name: t("व्यवसाय कर क्याल्कुलेटर", "Business Tax Calculator"),
          url: "/calculators/business-tax",
          type: "Calculator"
        },
        {
          name: t("भरणपोषण क्याल्कुलेटर", "Alimony Calculator"),
          url: "/calculators/alimony",
          type: "Calculator"
        },
        {
          name: t("ब्याज दर क्याल्कुलेटर", "Interest Rate Calculator"),
          url: "/calculators/interest",
          type: "Calculator"
        }
      ]
    },
    {
      icon: HelpCircle,
      title: t("सामान्य प्रश्नहरू", "Frequently Asked Questions"),
      description: t("कानूनी सम्बन्धी सामान्य प्रश्नहरूका जवाफहरू", "Answers to common legal questions"),
      items: [
        {
          name: t("व्यवसाय दर्ता कसरी गर्ने?", "How to register a business?"),
          url: "/faq/business-registration",
          type: "FAQ"
        },
        {
          name: t("सम्पत्ति हस्तान्तरण कति समय लाग्छ?", "How long does property transfer take?"),
          url: "/faq/property-transfer",
          type: "FAQ"
        },
        {
          name: t("अदालतमा मुद्दा कति खर्च लाग्छ?", "How much does a court case cost?"),
          url: "/faq/court-costs",
          type: "FAQ"
        },
        {
          name: t("विवाह दर्ता कहाँ गर्ने?", "Where to register marriage?"),
          url: "/faq/marriage-registration",
          type: "FAQ"
        },
        {
          name: t("नागरिकता कति समयमा मिल्छ?", "How long to get citizenship?"),
          url: "/faq/citizenship",
          type: "FAQ"
        }
      ]
    }
  ]

  const quickActions = [
    {
      title: t("निःशुल्क परामर्श", "Free Consultation"),
      description: t("कानूनी समस्याको लागि निःशुल्क परामर्श", "Free consultation for legal problems"),
      action: t("अबै कल गर्नुहोस्", "Call Now"),
      phone: "9861466941"
    },
    {
      title: t("व्हाट्सएप सम्पर्क", "WhatsApp Contact"),
      description: t("तुरुन्त जवाफको लागि व्हाट्सएप", "WhatsApp for quick response"),
      action: t("व्हाट्सएपमा सन्देश", "Message on WhatsApp"),
      phone: "9861466941"
    },
    {
      title: t("इमेल सम्पर्क", "Email Contact"),
      description: t("विस्तृत जानकारीको लागि इमेल", "Email for detailed information"),
      action: t("इमेल पठाउनुहोस्", "Send Email"),
      email: "utsarga101@gmail.com"
    }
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
                {t("कानूनी स्रोतहरू", "Legal Resources")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "तपाईंको कानूनी आवश्यकताहरूका लागि उपयोगी स्रोतहरू र सामग्रीहरू",
                  "Useful resources and materials for your legal needs",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {resources.map((resource, index) => (
                <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <resource.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                    <ul className="space-y-2">
                      {resource.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center justify-between text-sm p-2 rounded-md hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span>{item.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                              {item.type}
                            </span>
                            {item.type === "PDF" ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(item.url, '_blank')}
                                className="h-7 px-2"
                              >
                                <Download className="h-3 w-3 mr-1" />
                                {t("डाउनलोड", "Download")}
                              </Button>
                            ) : item.type === "Calculator" ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(item.url, '_blank')}
                                className="h-7 px-2"
                              >
                                {t("क्याल्कुलेटर", "Calculator")}
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(item.url, '_blank')}
                                className="h-7 px-2"
                              >
                                {t("वेबसाइट", "Website")}
                              </Button>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {t("तुरुन्त सहायता", "Quick Help")}
              </h2>
              <p className="text-muted-foreground">
                {t("तपाईंको कानूनी समस्याको लागि तुरुन्त सम्पर्क गर्नुहोस्", "Contact us immediately for your legal problems")}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {quickActions.map((action, index) => (
                <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow text-center">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                      <Phone className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{action.description}</p>
                    <Button 
                      className="w-full" 
                      onClick={() => {
                        if (action.phone) {
                          window.open(`tel:${action.phone}`, '_self')
                        } else if (action.email) {
                          window.open(`mailto:${action.email}`, '_self')
                        }
                      }}
                    >
                      {action.action}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
          <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {t("कानूनी सहायता चाहिन्छ?", "Need Legal Assistance?")}
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90">
              {t(
                "हामीलाई आज सम्पर्क गर्नुहोस् र तपाईंको कानूनी समस्याको समाधान पाउनुहोस्",
                "Contact us today and get solutions to your legal problems",
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={() => window.open('tel:9861466941', '_self')}
                className="gap-2"
              >
                <Phone className="h-4 w-4" />
                {t("कल गर्नुहोस्", "Call Now")}
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => window.open('mailto:utsarga101@gmail.com', '_self')}
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                {t("इमेल गर्नुहोस्", "Send Email")}
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
