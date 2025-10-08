"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import {
  Scale,
  Building2,
  Users,
  FileText,
  Home,
  Briefcase,
  ArrowRight,
  Award,
  Shield,
  Heart,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function HomePage() {
  const { t } = useLanguage()
  const valuesRef = useRef(null)
  const practiceRef = useRef(null)
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" })
  const practiceInView = useInView(practiceRef, { once: true, margin: "-100px" })

  const practiceAreas = [
    {
      icon: Building2,
      title: t("कर्पोरेट र व्यवसाय कानून", "Corporate & Business Law"),
      description: t(
        "व्यवसाय दर्ता, कम्पनी गठन र कर्पोरेट कानूनी सल्लाह",
        "Business registration, company formation, and corporate legal advice",
      ),
    },
    {
      icon: Scale,
      title: t("दिवानी र फौजदारी मुद्दा", "Civil & Criminal Litigation"),
      description: t("अदालतमा प्रतिनिधित्व र कानूनी बहस", "Court representation and legal advocacy"),
    },
    {
      icon: Home,
      title: t("पारिवारिक र सम्पत्ति कानून", "Family & Property Law"),
      description: t("सम्पत्ति हस्तान्तरण, विवाह र पारिवारिक विवाद", "Property transfer, marriage, and family disputes"),
    },
    {
      icon: FileText,
      title: t("सम्झौता र दर्ता सेवा", "Contract & Registration"),
      description: t("कानूनी कागजात तयारी र नोटरी सेवा", "Legal document preparation and notary services"),
    },
    {
      icon: Users,
      title: t("श्रम र अध्यागमन", "Labor & Immigration"),
      description: t("रोजगार कानून र भिसा परामर्श", "Employment law and visa consultation"),
    },
    {
      icon: Briefcase,
      title: t("व्यावसायिक परामर्श", "Business Consultation"),
      description: t("व्यवसाय योजना र कानूनी रणनीति", "Business planning and legal strategy"),
    },
  ]

  const values = [
    {
      icon: Shield,
      title: t("इमान्दारिता", "Integrity"),
      description: t("हामी सधैं इमान्दार र पारदर्शी सेवा प्रदान गर्छौं", "We always provide honest and transparent service"),
    },
    {
      icon: Award,
      title: t("अनुभव", "Experience"),
      description: t("३० वर्षको कानूनी अनुभव र विशेषज्ञता", "30 years of legal experience and expertise"),
    },
    {
      icon: Heart,
      title: t("ग्राहक सन्तुष्टि", "Client Satisfaction"),
      description: t("तपाईंको सन्तुष्टि हाम्रो प्राथमिकता हो", "Your satisfaction is our priority"),
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 mandala-pattern">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{
              duration: 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-24 sm:py-32 lg:px-8 relative">
          <motion.div className="text-center" initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div
              variants={itemVariants}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 backdrop-blur-sm shadow-lg shadow-primary/5"
            >
              <Award className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">{t("३० वर्षको अनुभव", "30 Years of Experience")}</span>
              <Sparkles className="h-3 w-3 text-secondary" />
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance leading-tight"
            >
              {t("उत्सर्ग एण्ड एसोसिएट्स कानून फर्ममा स्वागत छ", "Welcome to Utsarga and Associates Law Firm")}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto text-pretty"
            >
              {t(
                "३० वर्षको अनुभव सहित तपाईंको विश्वसनीय कानूनी साझेदार। हामी नेपालमा न्याय, विश्वास र सेवाको लागि प्रतिबद्ध छौं।",
                "Your trusted legal partner with over 30 years of experience. We are committed to justice, trust, and service in Nepal.",
              )}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-10 flex items-center justify-center gap-4 flex-wrap">
              <Button
                asChild
                size="lg"
                className="gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              >
                <Link href="/contact">
                  {t("सम्पर्क गर्नुहोस्", "Contact Us")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="backdrop-blur-sm hover:bg-background/80 transition-all duration-300 bg-transparent"
              >
                <Link href="/about">{t("थप जान्नुहोस्", "Learn More")}</Link>
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30 transition-all duration-300"
                onClick={() => window.open('https://wa.me/9779861466941', '_blank')}
              >
                {t("व्हाट्सएप परामर्श", "WhatsApp Consultation")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 bg-gradient-to-br from-secondary/5 via-background to-primary/5 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 backdrop-blur-sm">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">{t("संस्थापक र वरिष्ठ साझेदार", "Founder & Senior Partner")}</span>
              </div>
              
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {t("उमेश अधिकारी", "Umesh Adhikari")}
              </h2>
              
              <p className="text-lg text-primary font-semibold mb-4">
                {t("३० वर्षको कानूनी अनुभव", "30 Years of Legal Experience")}
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  "नेपालको कानूनी क्षेत्रमा ३० वर्ष भन्दा बढीको अनुभव राख्ने उमेश अधिकारीले हजारौं ग्राहकहरूलाई उनीहरूका कानूनी समस्याहरू समाधान गर्न मद्दत गरेका छन्। उहाँको विशेषज्ञता कर्पोरेट कानून, दिवानी मुद्दा र सम्पत्ति कानूनमा छ।",
                  "With over 30 years of experience in Nepal's legal field, Umesh Adhikari has helped thousands of clients solve their legal problems. His expertise lies in corporate law, civil litigation, and property law."
                )}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                >
                  <Link href="/about">
                    {t("थप जान्नुहोस्", "Learn More")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm hover:bg-background/80 transition-all duration-300 bg-transparent"
                  onClick={() => window.open('https://wa.me/9779861466941', '_blank')}
                >
                  <Link href="#">
                    {t("व्यक्तिगत परामर्श", "Personal Consultation")}
                  </Link>
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="/owner-photo.png" 
                    alt="Umesh Adhikari - Founder & Senior Partner"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                  {t("३० वर्ष अनुभव", "30 Years Experience")}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-16 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

        <div className="mx-auto max-w-7xl px-4 lg:px-8 relative">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-3xl font-bold text-foreground">{t("हाम्रा मूल्यहरू", "Our Values")}</h2>
            <p className="mt-4 text-muted-foreground">
              {t("हामीले के विश्वास गर्छौं र कसरी सेवा प्रदान गर्छौं", "What we believe in and how we serve")}
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate={valuesInView ? "visible" : "hidden"}
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={cardVariants}>
                <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group backdrop-blur-sm bg-card/80 h-full">
                  <CardContent className="pt-6">
                    <motion.div
                      className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <value.icon className="h-7 w-7 text-primary" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Practice Areas Section */}
      <section ref={practiceRef} className="py-16 relative">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={practiceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-3xl font-bold text-foreground">{t("हाम्रो सेवा क्षेत्रहरू", "Our Practice Areas")}</h2>
            <p className="mt-4 text-muted-foreground">
              {t(
                "हामी विभिन्न कानूनी क्षेत्रमा विशेषज्ञ सेवा प्रदान गर्छौं",
                "We provide expert services across various legal areas",
              )}
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate={practiceInView ? "visible" : "hidden"}
          >
            {practiceAreas.map((area, index) => (
              <motion.div key={index} variants={cardVariants}>
                <Card className="border-border/50 hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/5 group h-full backdrop-blur-sm bg-card/80 hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <motion.div
                      className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 group-hover:from-secondary/20 group-hover:to-secondary/10 transition-all duration-300 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <area.icon className="h-7 w-7 text-secondary" />
                    </motion.div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-secondary transition-colors duration-300">
                      {area.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={practiceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button
              asChild
              variant="outline"
              size="lg"
              className="hover:bg-background/80 transition-all duration-300 bg-transparent"
            >
              <Link href="/practice-areas">{t("सबै सेवाहरू हेर्नुहोस्", "View All Services")}</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center relative">
          <motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {t("कानूनी सहायता चाहिन्छ?", "Need Legal Assistance?")}
          </motion.h2>

          <motion.p
            className="text-lg mb-8 text-primary-foreground/90"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t(
              "हामीलाई आज सम्पर्क गर्नुहोस् र तपाईंको कानूनी समस्याको समाधान पाउनुहोस्",
              "Contact us today and get solutions to your legal problems",
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="gap-2 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
            >
              <Link href="/contact">
                {t("निःशुल्क परामर्श लिनुहोस्", "Get Free Consultation")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
