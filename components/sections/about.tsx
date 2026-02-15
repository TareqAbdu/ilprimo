"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { 
  ClipboardCheck, 
  PenTool, 
  Hammer, 
  Settings, 
  GraduationCap, 
  CalendarCheck
} from "lucide-react"

const steps = [
  { icon: ClipboardCheck, key: "about.step1" },
  { icon: PenTool, key: "about.step2" },
  { icon: Hammer, key: "about.step3" },
  { icon: Settings, key: "about.step4" },
  { icon: GraduationCap, key: "about.step5" },
  { icon: CalendarCheck, key: "about.step6" },
]

export function AboutSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden" dir={dir}>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image/Logo */}
          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
              
              {/* Logo */}
              <div className="relative flex items-center justify-center h-full">
                <Image
                  src="/images/whatsapp-20image-202026-01-26-20at-2020.jpeg"
                  alt="ILPRIMO For Tech"
                  width={400}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                  priority
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-2xl rotate-12" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full" />
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              {t("nav.about")}
            </span>
            <h2 className={cn(
              "text-3xl md:text-4xl font-bold text-foreground mb-6",
              locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
            )}>
              {t("about.title")}
            </h2>
            
            {/* Process Title */}
            <div className="mb-8">
              <h3 className={cn(
                "text-xl font-semibold text-primary mb-3",
                locale === "ar" ? "font-[var(--font-arabic)]" : ""
              )}>
                {t("about.process.title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.process.desc")}
              </p>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {steps.map((step, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-accent font-semibold">
                      {locale === "en" ? `Step ${index + 1}` : `الخطوة ${index + 1}`}
                    </span>
                    <p className="text-sm text-foreground font-medium">
                      {t(step.key)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
