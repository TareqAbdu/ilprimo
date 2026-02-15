import React from "react"
import type { Metadata, Viewport } from 'next'
import { Tajawal, Poppins, Noto_Sans_Arabic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ClientProviders } from '@/components/client-providers'

const tajawal = Tajawal({ 
  subsets: ["arabic", "latin"],
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  variable: '--font-tajawal',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const notoArabic = Noto_Sans_Arabic({ 
  subsets: ["arabic"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-arabic',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4A2C7A',
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ilprimotech.com'),
  title: 'ILPRIMO For Tech | ELV & Security Systems UAE',
  description: 'Leading ELV systems integrator in UAE. CCTV surveillance, access control, structured cabling, VOIP solutions, LED screens & Smart Film. SIRA-compliant, 24/7 support across Dubai, Abu Dhabi, Sharjah.',
  keywords: 'ELV systems UAE, security systems Dubai, CCTV installation, access control, structured cabling, VOIP solutions, Smart Film Dubai, LED screens UAE, SIRA compliant',
  authors: [{ name: 'ILPRIMO For Tech' }],
  creator: 'ILPRIMO For Tech',
  publisher: 'ILPRIMO For Tech',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    alternateLocale: 'ar_AE',
    url: 'https://ilprimotech.com',
    siteName: 'ILPRIMO For Tech',
    title: 'ILPRIMO For Tech | ELV & Security Systems UAE',
    description: 'Professional ELV systems integrator delivering smart, scalable, and secure low-voltage solutions across all seven Emirates.',
    images: [
      {
        url: '/images/whatsapp-20image-202026-01-26-20at-2020.jpeg',
        width: 1200,
        height: 630,
        alt: 'ILPRIMO For Tech - A Partner You Can Trust',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ILPRIMO For Tech | ELV & Security Systems UAE',
    description: 'Professional ELV systems integrator delivering smart, scalable, and secure low-voltage solutions across all seven Emirates.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth">
      <body className={`${tajawal.variable} font-sans antialiased`}>
        <ClientProviders>
          {children}
        </ClientProviders>
        <Analytics />
      </body>
    </html>
  )
}
