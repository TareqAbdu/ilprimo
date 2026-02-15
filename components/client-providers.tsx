"use client"

import React from "react"

import { I18nProvider } from "@/lib/i18n"
import { StoreProvider } from "@/lib/store/context"
import { AppPreloader } from "@/components/app-preloader"

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <StoreProvider>
        <AppPreloader />
        {children}
      </StoreProvider>
    </I18nProvider>
  )
}
