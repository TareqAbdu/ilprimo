"use client"

import React from "react"

import { I18nProvider } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  )
}
