"use client"

import Link from "next/link"
import Image from "next/image"
import { useI18n } from "@/lib/i18n"
import { Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { key: "nav.home", href: "/" },
  { key: "nav.services", href: "/#services" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
]

const serviceLinks = [
  { key: "nav.security", href: "/services/security" },
  { key: "nav.infrastructure", href: "/services/infrastructure" },
  { key: "nav.voip", href: "/services/voip" },
  { key: "nav.led", href: "/services/led-smartfilm" },
  { key: "nav.support", href: "/services/support" },
]

export function Footer() {
  const { t, dir, locale } = useI18n()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground" dir={dir}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo-white.png"
                alt="ILPRIMO For Tech - A Partner You Can Trust"
                width={100}
                height={100}
                className="object-contain"
              />
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {t("hero.subheadline")}
            </p>
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-3 py-1 bg-primary-foreground/10 rounded-full">
                {t("trust.sira")}
              </span>
              <span className="text-xs px-3 py-1 bg-primary-foreground/10 rounded-full">
                {t("trust.support")}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t("footer.quickLinks")}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t("footer.services")}</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t("footer.contact")}</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:048520012"
                  className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>048520012</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:0523380226"
                  className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>0523380226</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:sales@ilprimotech.com"
                  className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>sales@ilprimotech.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/80 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{t("areas.list")}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              &copy; {currentYear} ILPRIMO For Tech. {t("footer.rights")}.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-sm text-primary-foreground/60">
                {t("areas.desc")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
