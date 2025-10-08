"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import emailjs from '@emailjs/browser'

export default function ContactPage() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate form
      if (!formData.name.trim()) {
        toast.error(t("कृपया आफ्नो नाम लेख्नुहोस्", "Please enter your name"))
        setIsSubmitting(false)
        return
      }
      if (!formData.email.trim()) {
        toast.error(t("कृपया आफ्नो इमेल लेख्नुहोस्", "Please enter your email"))
        setIsSubmitting(false)
        return
      }
      if (!formData.message.trim()) {
        toast.error(t("कृपया आफ्नो सन्देश लेख्नुहोस्", "Please enter your message"))
        setIsSubmitting(false)
        return
      }

      // Initialize EmailJS with public key
      emailjs.init("YOUR_PUBLIC_KEY") // You'll need to replace this with your actual EmailJS public key

      // Send email using EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        message: formData.message,
        to_email: "utsarga101@gmail.com"
      }

      await emailjs.send(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        templateParams
      )
      
      // Success message
      toast.success(t("सन्देश सफलतापूर्वक पठाइयो! हामी तुरुन्त जवाफ दिनेछौं।", "Message sent successfully! We will respond soon."))
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      })

    } catch (error) {
      console.error("EmailJS error:", error)
      toast.error(t("सन्देश पठाउनमा समस्या भयो। कृपया फेरि प्रयास गर्नुहोस्।", "Error sending message. Please try again."))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 mandala-pattern">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {t("सम्पर्क गर्नुहोस्", "Contact Us")}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t(
                  "हामीलाई सम्पर्क गर्नुहोस् र तपाईंको कानूनी समस्याको समाधान पाउनुहोस्",
                  "Contact us and get solutions to your legal problems",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information & Form */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* Contact Info Cards */}
              <div className="space-y-6">
                <Card className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{t("हाम्रो ठेगाना", "Our Address")}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(
                        "काठमाडौं, नेपाल\nन्यू बानेश्वर, काठमाडौं\nपोस्ट बक्स नं: १२३४५",
                        "Kathmandu, Nepal\nNew Baneshwor, Kathmandu\nP.O. Box: 12345",
                      )}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{t("फोन नम्बर", "Phone Number")}</h3>
                    <p className="text-sm text-muted-foreground">
                      +977-9861466941
                      <br />
                      {t("मुख्य फोन नम्बर", "Main Phone Number")}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{t("इमेल", "Email")}</h3>
                    <p className="text-sm text-muted-foreground">
                      utsarga101@gmail.com
                      <br />
                      {t("मुख्य इमेल ठेगाना", "Main Email Address")}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{t("कार्यालय समय", "Office Hours")}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t("आइतबार - शुक्रबार\n१० बजे - ५ बजे", "Sunday - Friday\n10:00 AM - 5:00 PM")}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-secondary/5">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                      <MessageSquare className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{t("व्हाट्सएप", "WhatsApp")}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {t("तुरुन्त जवाफको लागि व्हाट्सएपमा सम्पर्क गर्नुहोस्", "Contact us on WhatsApp for quick response")}
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full bg-transparent"
                      onClick={() => window.open('https://wa.me/9779861466941', '_blank')}
                    >
                      {t("व्हाट्सएपमा सन्देश पठाउनुहोस्", "Message on WhatsApp")}
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="border-border/50">
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-bold mb-6">{t("हामीलाई सन्देश पठाउनुहोस्", "Send Us a Message")}</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          {t("तपाईंको नाम", "Your Name")} *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 rounded-md border border-input bg-background"
                          placeholder={t("पूरा नाम", "Full Name")}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium mb-2">
                            {t("इमेल", "Email")} *
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2 rounded-md border border-input bg-background"
                            placeholder="example@email.com"
                          />
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium mb-2">
                            {t("फोन नम्बर", "Phone Number")}
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-2 rounded-md border border-input bg-background"
                            placeholder="+977-XXXXXXXXXX"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                          {t("तपाईंको सन्देश", "Your Message")} *
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-2 rounded-md border border-input bg-background resize-none"
                          placeholder={t(
                            "तपाईंको कानूनी समस्या वा प्रश्न यहाँ लेख्नुहोस्...",
                            "Write your legal problem or question here...",
                          )}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            {t("पठाइरहेको...", "Sending...")}
                          </>
                        ) : (
                          t("सन्देश पठाउनुहोस्", "Send Message")
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Map */}
                <Card className="border-border/50 mt-8">
                  <CardContent className="p-0">
                    <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.5267842!2d85.3240!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQzJzAyLjAiTiA4NcKwMTknMjYuNCJF!5e0!3m2!1sen!2snp!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={t("कार्यालय स्थान", "Office Location")}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
