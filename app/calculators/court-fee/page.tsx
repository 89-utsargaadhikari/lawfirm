"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"
import { Calculator, ArrowLeft } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function CourtFeeCalculator() {
  const { t } = useLanguage()
  const [caseValue, setCaseValue] = useState("")
  const [calculatedFee, setCalculatedFee] = useState(0)

  const calculateCourtFee = () => {
    const value = parseFloat(caseValue)
    if (isNaN(value) || value <= 0) {
      setCalculatedFee(0)
      return
    }

    let fee = 0
    if (value <= 10000) {
      fee = 200 // Minimum fee
    } else if (value <= 50000) {
      fee = 200 + (value - 10000) * 0.02
    } else if (value <= 100000) {
      fee = 1000 + (value - 50000) * 0.015
    } else if (value <= 500000) {
      fee = 1750 + (value - 100000) * 0.01
    } else {
      fee = 5750 + (value - 500000) * 0.005
    }

    setCalculatedFee(Math.ceil(fee))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <div className="text-center">
              <div className="mb-4 inline-flex items-center gap-2">
                <Link href="/legal-resources" className="text-primary hover:text-primary/80 transition-colors">
                  <ArrowLeft className="h-4 w-4" />
                  {t("कानूनी स्रोतहरूमा फर्कनुहोस्", "Back to Legal Resources")}
                </Link>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {t("अदालत शुल्क क्याल्कुलेटर", "Court Fee Calculator")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "तपाईंको मुद्दाको मूल्य अनुसार अदालत शुल्क गणना गर्नुहोस्",
                  "Calculate court fees based on your case value",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="py-16">
          <div className="mx-auto max-w-2xl px-4 lg:px-8">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Calculator className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold mb-4">
                  {t("मुद्दाको मूल्य राख्नुहोस्", "Enter Case Value")}
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="caseValue" className="block text-sm font-medium mb-2">
                      {t("मुद्दाको मूल्य (रुपैयाँमा)", "Case Value (in NPR)")}
                    </label>
                    <Input
                      id="caseValue"
                      type="number"
                      placeholder="100000"
                      value={caseValue}
                      onChange={(e) => setCaseValue(e.target.value)}
                      className="text-lg"
                    />
                  </div>
                  
                  <Button 
                    onClick={calculateCourtFee}
                    className="w-full"
                    size="lg"
                  >
                    {t("शुल्क गणना गर्नुहोस्", "Calculate Fee")}
                  </Button>
                  
                  {calculatedFee > 0 && (
                    <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <h3 className="text-lg font-semibold text-primary mb-2">
                        {t("गणना परिणाम", "Calculation Result")}
                      </h3>
                      <div className="text-2xl font-bold text-primary">
                        रु. {calculatedFee.toLocaleString()}
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {t("यो अदालत शुल्कको अनुमानित रकम हो। वास्तविक शुल्क फरक हुन सक्छ।", "This is an estimated court fee amount. Actual fees may vary.")}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Information Section */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">
              {t("अदालत शुल्क दरहरू", "Court Fee Rates")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-3">{t("दिवानी मुद्दा", "Civil Cases")}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• रु. १०,००० सम्म: रु. २००</li>
                    <li>• रु. १०,००१-५०,०००: २%</li>
                    <li>• रु. ५०,००१-१,००,०००: १.५%</li>
                    <li>• रु. १,००,००१-५,००,०००: १%</li>
                    <li>• रु. ५,००,००० भन्दा बढी: ०.५%</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-3">{t("फौजदारी मुद्दा", "Criminal Cases")}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• सामान्य अपराध: रु. १००</li>
                    <li>• गम्भीर अपराध: रु. ५००</li>
                    <li>• जमानत आवेदन: रु. २००</li>
                    <li>• अपील: रु. ३००</li>
                    <li>• रिट याचिका: रु. १,०००</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
