"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ShoppingCart, User, Menu, X, Globe } from "lucide-react"
import { useStore } from "@/lib/store/context"

const menuItems = [
  { key: "nav.home", href: "/" },
  { key: "nav.services", href: "/#services" },
  { key: "nav.solutions", href: "/solutions" },
  { key: "nav.store", href: "/store" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
]

const serviceItems = [
  { key: "nav.security", href: "/services/security" },
  { key: "nav.infrastructure", href: "/services/infrastructure" },
  { key: "nav.voip", href: "/services/voip" },
  { key: "nav.led", href: "/services/led-smartfilm" },
  { key: "nav.support", href: "/services/support" },
]

export function Header() {
  const { locale, setLocale, t, dir } = useI18n()
  const { cart, user } = useStore()
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const isRTL = dir === "rtl"
  
  // Only homepage has dark hero slider - all other pages need solid header
  const isHomepage = pathname === "/"
  const needsSolidHeader = !isHomepage

  useEffect(() => {
    if (needsSolidHeader) {
      setIsScrolled(true)
      return
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    // Check initial scroll position
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [needsSolidHeader])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  const toggleLanguage = () => {
    setLocale(locale === "en" ? "ar" : "en")
    setIsMenuOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        )}
        dir={dir}
      >
        <div className="container mx-auto px-4">
          <div className={cn(
            "flex items-center justify-between transition-all duration-300",
            isScrolled ? "h-16 lg:h-20" : "h-20 lg:h-24"
          )}>
            {/* Logo */}
            <Link href="/" className="relative z-50 flex items-center">
              <Image
                src={isScrolled ? "/images/logo.png" : "/images/logo-white.png"}
                alt="ILPRIMO For Tech"
                width={isScrolled ? 60 : 70}
                height={isScrolled ? 60 : 70}
                className="object-contain transition-all duration-300 w-12 h-12 sm:w-14 sm:h-14 lg:w-[70px] lg:h-[70px]"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {menuItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-2",
                    isScrolled 
                      ? "text-foreground hover:text-accent" 
                      : "text-white hover:text-accent",
                    pathname === item.href && "text-accent"
                  )}
                >
                  {t(item.key)}
                  {pathname === item.href && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Cart Icon */}
              <Link
                href="/store/cart"
                className={cn(
                  "relative p-2.5 rounded-full transition-colors",
                  isScrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white hover:bg-white/10"
                )}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {cartItemsCount > 99 ? "99+" : cartItemsCount}
                  </span>
                )}
              </Link>

              {/* User Account */}
              <Link
                href={user ? "/store/account" : "/store/auth/login"}
                className={cn(
                  "p-2.5 rounded-full transition-colors",
                  isScrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white hover:bg-white/10"
                )}
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className={cn(
                  "font-medium transition-colors gap-1.5",
                  isScrolled 
                    ? "text-foreground hover:text-accent hover:bg-muted" 
                    : "text-white hover:text-accent hover:bg-white/10"
                )}
              >
                <Globe className="w-4 h-4" />
                {locale === "en" ? "AR" : "EN"}
              </Button>
              
              {/* Get Quote Button */}
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold ms-2">
                <Link href="/contact">{t("nav.getQuote")}</Link>
              </Button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-1">
              {/* Mobile Cart */}
              <Link
                href="/store/cart"
                className={cn(
                  "relative p-2 rounded-full transition-colors",
                  isMenuOpen
                    ? "text-primary-foreground"
                    : isScrolled
                      ? "text-foreground hover:bg-muted"
                      : "text-white hover:bg-white/10"
                )}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartItemsCount > 99 ? "99+" : cartItemsCount}
                  </span>
                )}
              </Link>

              {/* Mobile Profile */}
              <Link
                href={user ? "/store/account" : "/store/auth/login"}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  isMenuOpen
                    ? "text-primary-foreground"
                    : isScrolled
                      ? "text-foreground hover:bg-muted"
                      : "text-white hover:bg-white/10"
                )}
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={cn(
                  "relative z-50 p-2 rounded-full transition-colors",
                  isMenuOpen
                    ? "text-primary-foreground"
                    : isScrolled
                      ? "text-foreground hover:bg-muted"
                      : "text-white hover:bg-white/10"
                )}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden transition-all duration-300",
          isMenuOpen ? "visible" : "invisible"
        )}
        dir={dir}
      >
        {/* Backdrop */}
        <div 
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity duration-300",
            isMenuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* Menu Panel */}
        <div
          className={cn(
            "absolute top-0 bottom-0 w-[85%] max-w-sm bg-primary shadow-2xl transition-transform duration-300 ease-out overflow-hidden",
            isRTL ? "right-0" : "left-0",
            isMenuOpen 
              ? "translate-x-0" 
              : isRTL ? "translate-x-full" : "-translate-x-full"
          )}
        >
          <div className="h-full flex flex-col">
            {/* Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-primary-foreground/10">
              <Image
                src="/images/logo-white.png"
                alt="ILPRIMO For Tech"
                width={50}
                height={50}
                className="object-contain"
              />
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
                {locale === "en" ? "العربية" : "English"}
              </button>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto py-4">
              {/* Main Navigation */}
              <nav className="px-4 space-y-1">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "flex items-center px-4 py-3 rounded-xl text-lg font-semibold transition-all duration-200",
                      pathname === item.href
                        ? "bg-accent text-accent-foreground"
                        : "text-primary-foreground hover:bg-primary-foreground/10"
                    )}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </nav>

              {/* Divider */}
              <div className="my-4 mx-4 h-px bg-primary-foreground/10" />

              {/* Services Section */}
              <div className="px-4">
                <p className="px-4 text-xs font-semibold text-primary-foreground/50 uppercase tracking-wider mb-2">
                  {t("nav.services")}
                </p>
                <div className="space-y-1">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center px-4 py-2.5 rounded-xl text-base text-primary-foreground/80 hover:bg-primary-foreground/10 transition-colors"
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="my-4 mx-4 h-px bg-primary-foreground/10" />

              {/* Quick Links */}
              <div className="px-4 space-y-1">
                <Link
                  href="/store/cart"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <ShoppingCart className="w-5 h-5" />
                    <span className="font-medium">{locale === "ar" ? "سلة التسوق" : "Shopping Cart"}</span>
                  </span>
                  {cartItemsCount > 0 && (
                    <span className="min-w-6 h-6 px-2 bg-accent text-accent-foreground text-sm font-bold rounded-full flex items-center justify-center">
                      {cartItemsCount}
                    </span>
                  )}
                </Link>
                <Link
                  href={user ? "/store/account" : "/store/auth/login"}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">{user ? (locale === "ar" ? "حسابي" : "My Account") : (locale === "ar" ? "تسجيل الدخول" : "Login")}</span>
                </Link>
              </div>
            </div>

            {/* Menu Footer */}
            <div className="p-4 border-t border-primary-foreground/10 bg-primary-foreground/5">
              <Button 
                asChild 
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-12 text-base"
              >
                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  {t("nav.getQuote")}
                </Link>
              </Button>
              <div className="mt-4 flex items-center justify-center gap-4 text-sm text-primary-foreground/60">
                <a href="tel:048520012" className="hover:text-accent transition-colors">
                  048520012
                </a>
                <span>|</span>
                <a href="mailto:sales@ilprimotech.com" className="hover:text-accent transition-colors">
                  sales@ilprimotech.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
