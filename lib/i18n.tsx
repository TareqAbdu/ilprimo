"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type Locale = "en" | "ar"

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
  dir: "ltr" | "rtl"
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.security": "Security Systems",
    "nav.infrastructure": "Infrastructure & ELV",
    "nav.voip": "VOIP Solutions",
    "nav.led": "LED & Smart Film",
    "nav.support": "Support & Maintenance",
    "nav.solutions": "Solutions",
    "nav.about": "About Us",
    "nav.contact": "Contact Us",
    "nav.getQuote": "Get a Quote",
    
    // Company Info
    "company.name": "ILPRIMO For Tech",
    "company.slogan": "A Partner You Can Trust",
    "company.mainSlogan": "Integrated ELV & Security Systems Across the UAE",
    
    // Hero Section
    "hero.h1": "Integrated ELV & Security Systems Across the UAE",
    "hero.subheadline": "Professional ELV systems integrator delivering smart, scalable, and secure low-voltage solutions for commercial, industrial, and residential facilities across all seven Emirates.",
    "hero.description": "ILPRIMO For Tech is a leading ELV systems integrator in the UAE, specializing in comprehensive security and infrastructure solutions. From CCTV surveillance and access control to structured cabling, VOIP systems, and network infrastructure, we design, install, and maintain intelligent building systems that enhance safety, efficiency, and connectivity.",
    "hero.cta.survey": "Request Free Site Survey",
    "hero.cta.quote": "Get a Quotation",
    "hero.cta.whatsapp": "WhatsApp Consultation",
    
    // Services
    "services.title": "Our Services",
    "services.subtitle": "Comprehensive ELV & Security Solutions",
    "services.security.title": "Security Systems",
    "services.security.desc": "Smart CCTV surveillance, AI-powered analytics, biometric access control, ANPR, and intelligent video management systems designed to protect your property 24/7.",
    "services.infrastructure.title": "Infrastructure & ELV",
    "services.infrastructure.desc": "Professional structured cabling, fiber optic networks, PoE systems, and scalable infrastructure designed for today's connected buildings.",
    "services.voip.title": "VOIP Solutions",
    "services.voip.desc": "Advanced IP telephony, cloud PBX, SIP trunking, and unified communications for seamless business connectivity.",
    "services.led.title": "LED & Smart Film",
    "services.led.desc": "High-quality indoor/outdoor LED screens and Smart Film for instant privacy and modern aesthetics in offices, retail, and villas.",
    
    // Why Choose Us
    "why.title": "Why Choose ILPRIMO",
    "why.subtitle": "Your Trusted ELV Partner",
    "why.delivery.title": "End-to-End Delivery",
    "why.delivery.desc": "From initial consultation and system design to installation, commissioning, and ongoing support—we manage every phase of your ELV project.",
    "why.certified.title": "Certified & Compliant",
    "why.certified.desc": "All installations meet UAE regulations and international standards, including SIRA compliance for security systems in Dubai.",
    "why.support.title": "24/7 Technical Support",
    "why.support.desc": "Our local support team is available around the clock for emergencies, troubleshooting, and uninterrupted operations.",
    
    // Trust Indicators
    "trust.certified": "Certified ELV Systems Integrator",
    "trust.sira": "SIRA-Compliant",
    "trust.support": "24/7 Technical Support",
    "trust.delivery": "End-to-End Project Delivery",
    
    // Service Areas
    "areas.title": "Service Areas",
    "areas.desc": "We serve all Emirates",
    "areas.list": "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain",
    
    // Contact
    "contact.title": "Get in Touch",
    "contact.subtitle": "Ready to enhance your facility's security and connectivity?",
    "contact.cta": "Get in touch with ILPRIMO For Tech today for a free consultation and site survey.",
    "contact.phone": "Phone",
    "contact.mobile": "Mobile/WhatsApp",
    "contact.email": "Email",
    "contact.form.name": "Your Name",
    "contact.form.email": "Email Address",
    "contact.form.phone": "Phone Number",
    "contact.form.message": "Your Message",
    "contact.form.submit": "Send Message",
    
    // About
    "about.title": "Your Trusted ELV Systems Integrator in the UAE",
    "about.process.title": "End-to-End Service Delivery",
    "about.process.desc": "We handle everything from site survey and design, through installation and programming, to maintenance, with a professional approach that guarantees the best result.",
    "about.step1": "Free Site Survey",
    "about.step2": "Technical Design suitable for the location",
    "about.step3": "Professional Installation",
    "about.step4": "Programming and System Setup",
    "about.step5": "User Training",
    "about.step6": "Periodic Maintenance and Annual Maintenance Contracts (AMC)",
    
    // Footer
    "footer.rights": "All Rights Reserved",
    "footer.quickLinks": "Quick Links",
    "footer.services": "Our Services",
    "footer.contact": "Contact Info",
    
    // Common
    "common.learnMore": "Learn More",
    "common.viewAll": "View All",
    "common.readMore": "Read More",
    
    // Store
    "store.products": "Products",
    "store.cart": "Cart",
    "store.checkout": "Checkout",
    "store.myAccount": "My Account",
    "store.myOrders": "My Orders",
    "store.login": "Login",
    "store.register": "Register",
    "store.logout": "Logout",
    "store.addToCart": "Add to Cart",
    "store.buyNow": "Buy Now",
    "store.viewCart": "View Cart",
    "store.continueShopping": "Continue Shopping",
    "store.proceedToCheckout": "Proceed to Checkout",
    "store.placeOrder": "Place Order",
    "store.applyCoupon": "Apply Coupon",
    "store.removeCoupon": "Remove Coupon",
    "store.couponCode": "Coupon Code",
    "store.subtotal": "Subtotal",
    "store.discount": "Discount",
    "store.shipping": "Shipping",
    "store.total": "Total",
    "store.freeShipping": "Free Shipping",
    "store.freeShippingNote": "Free shipping on orders over AED 500",
    "store.emptyCart": "Your cart is empty",
    "store.emptyCartDesc": "Looks like you haven't added any items yet.",
    "store.filters": "Filters",
    "store.sortBy": "Sort By",
    "store.category": "Category",
    "store.brand": "Brand",
    "store.price": "Price",
    "store.rating": "Rating",
    "store.inStock": "In Stock",
    "store.onSale": "On Sale",
    "store.clearFilters": "Clear Filters",
    "store.noProducts": "No products found",
    "store.noProductsDesc": "Try adjusting your filters",
    "store.featured": "Featured",
    "store.newest": "Newest",
    "store.priceLowHigh": "Price: Low to High",
    "store.priceHighLow": "Price: High to Low",
    "store.topRated": "Top Rated",
    "store.nameAZ": "Name: A-Z",
    "store.nameZA": "Name: Z-A",
    "store.reviews": "Reviews",
    "store.specifications": "Specifications",
    "store.features": "Features",
    "store.relatedProducts": "Related Products",
    "store.quantity": "Quantity",
    "store.outOfStock": "Out of Stock",
    "store.loginRequired": "Please login to continue",
    "store.shippingAddress": "Shipping Address",
    "store.paymentMethod": "Payment Method",
    "store.orderSummary": "Order Summary",
    "store.orderPlaced": "Order Placed Successfully!",
    "store.orderNumber": "Order Number",
    "store.viewOrders": "View My Orders",
    "store.backToShop": "Back to Shop",
    "store.cashOnDelivery": "Cash on Delivery",
    "store.bankTransfer": "Bank Transfer",
    "store.creditCard": "Credit Card",
    "store.fullName": "Full Name",
    "store.phone": "Phone Number",
    "store.address": "Address",
    "store.city": "City",
    "store.emirate": "Emirate",
    "store.email": "Email",
    "store.password": "Password",
    "store.confirmPassword": "Confirm Password",
    "store.rememberMe": "Remember me",
    "store.forgotPassword": "Forgot password?",
    "store.noAccount": "Don't have an account?",
    "store.haveAccount": "Already have an account?",
    "store.orLoginWith": "Or login with",
    "store.verifyEmail": "Verify Email",
    "store.verifyPhone": "Verify Phone",
    "store.sendOTP": "Send OTP",
    "store.resendOTP": "Resend OTP",
    "store.enterOTP": "Enter OTP",
    "store.verified": "Verified",
    "store.notVerified": "Not Verified",
    "store.orderStatus": "Order Status",
    "store.orderDate": "Order Date",
    "store.items": "Items",
    "store.pending": "Pending",
    "store.processing": "Processing",
    "store.shipped": "Shipped",
    "store.delivered": "Delivered",
    "store.cancelled": "Cancelled",
    "store.noOrders": "No orders yet",
    "store.noOrdersDesc": "You haven't placed any orders yet.",
    "store.startShopping": "Start Shopping",
    "store.accountSettings": "Account Settings",
    "store.personalInfo": "Personal Information",
    "store.updateProfile": "Update Profile",
    "store.changePassword": "Change Password",
    "store.backToAccount": "Back to Account",
    "store.shopNow": "Shop Now",
    "nav.store": "Store",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.services": "خدماتنا",
    "nav.security": "أنظمة الأمن",
    "nav.infrastructure": "البنية التحتية والأنظمة خفيفة التيار",
    "nav.voip": "حلول VOIP",
    "nav.led": "شاشات LED والزجاج الذكي",
    "nav.support": "الدعم والصيانة",
    "nav.solutions": "الحلول",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",
    "nav.getQuote": "احصل على عرض سعر",
    
    // Company Info
    "company.name": "إل بريمو للتقنية",
    "company.slogan": "شريك يمكنك الوثوق به",
    "company.mainSlogan": "أنظمة ELV وأمن متكاملة في جميع أنحاء الإمارات",
    
    // Hero Section
    "hero.h1": "أنظمة ELV وأمن متكاملة في جميع أنحاء الإمارات",
    "hero.subheadline": "متكامل أنظمة ELV محترف يقدم حلولاً ذكية وقابلة للتوسع وآمنة للمنشآت التجارية والصناعية والسكنية في جميع الإمارات السبع.",
    "hero.description": "إل بريمو للتقنية هي شركة رائدة في تكامل أنظمة ELV في الإمارات، متخصصة في حلول الأمن والبنية التحتية الشاملة. من مراقبة CCTV والتحكم في الدخول إلى التمديدات المنظمة وأنظمة VOIP وبنية الشبكات التحتية، نقوم بتصميم وتركيب وصيانة أنظمة المباني الذكية التي تعزز السلامة والكفاءة والاتصال.",
    "hero.cta.survey": "طلب معاينة موقع مجانية",
    "hero.cta.quote": "الحصول على عرض سعر",
    "hero.cta.whatsapp": "استشارة عبر واتساب",
    
    // Services
    "services.title": "خدماتنا",
    "services.subtitle": "حلول ELV والأمن الشاملة",
    "services.security.title": "أنظمة الأمن",
    "services.security.desc": "مراقبة CCTV ذكية، تحليلات مدعومة بالذكاء الاصطناعي، تحكم في الدخول بالقياسات الحيوية، ANPR، وأنظمة إدارة فيديو ذكية مصممة لحماية منشأتك 24/7.",
    "services.infrastructure.title": "البنية التحتية والأنظمة خفيفة التيار",
    "services.infrastructure.desc": "تمديدات منظمة احترافية، شبكات ألياف ضوئية، أنظمة PoE، وبنية تحتية قابلة للتوسع مصممة للمباني المتصلة الحديثة.",
    "services.voip.title": "حلول VOIP",
    "services.voip.desc": "هواتف IP متقدمة، سنترال سحابي (Cloud PBX)، ربط SIP، واتصالات موحدة لاتصال سلس للأعمال.",
    "services.led.title": "شاشات LED والزجاج الذكي",
    "services.led.desc": "شاشات LED داخلية/خارجية عالية الجودة وسمارت فيلم للخصوصية الفورية والمظهر العصري في المكاتب، المحلات، والفلل.",
    
    // Why Choose Us
    "why.title": "لماذا تختار إل بريمو",
    "why.subtitle": "شريكك الموثوق في أنظمة ELV",
    "why.delivery.title": "تسليم مشاريع متكامل",
    "why.delivery.desc": "من الاستشارة الأولية وتصميم النظام إلى التركيب والتشغيل والدعم المستمر—ندير كل مرحلة من مراحل مشروع ELV الخاص بك.",
    "why.certified.title": "معتمد ومتوافق",
    "why.certified.desc": "جميع التركيبات تلبي لوائح الإمارات والمعايير الدولية، بما في ذلك توافق SIRA لأنظمة الأمن في دبي.",
    "why.support.title": "دعم فني 24/7",
    "why.support.desc": "فريق الدعم المحلي لدينا متاح على مدار الساعة للطوارئ، استكشاف الأخطاء وإصلاحها، والعمليات دون انقطاع.",
    
    // Trust Indicators
    "trust.certified": "متكامل أنظمة ELV معتمد",
    "trust.sira": "متوافق مع SIRA",
    "trust.support": "دعم فني 24/7",
    "trust.delivery": "تسليم مشاريع متكامل",
    
    // Service Areas
    "areas.title": "مناطق الخدمة",
    "areas.desc": "نخدم جميع الإمارات",
    "areas.list": "دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة، وأم القيوين",
    
    // Contact
    "contact.title": "تواصل معنا",
    "contact.subtitle": "جاهز لتعزيز أمن واتصال منشأتك؟",
    "contact.cta": "تواصل مع إل بريمو للتقنية اليوم للحصول على استشارة ومعاينة مجانية.",
    "contact.phone": "الهاتف",
    "contact.mobile": "الموبايل/واتساب",
    "contact.email": "البريد الإلكتروني",
    "contact.form.name": "اسمك",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.phone": "رقم الهاتف",
    "contact.form.message": "رسالتك",
    "contact.form.submit": "إرسال الرسالة",
    
    // About
    "about.title": "متكامل أنظمة ELV الموثوق به في الإمارات",
    "about.process.title": "خدمات متكاملة من البداية للنهاية",
    "about.process.desc": "نشتغل من المعاينة والتصميم، لين التركيب والبرمجة والصيانة، بأسلوب احترافي يضمن لك أفضل نتيجة.",
    "about.step1": "معاينة مجانية للموقع",
    "about.step2": "تصميم فني مناسب للمكان",
    "about.step3": "تركيب احترافي",
    "about.step4": "برمجة وضبط الأنظمة",
    "about.step5": "تدريب المستخدم",
    "about.step6": "صيانة دورية وعقود صيانة سنوية AMC",
    
    // Footer
    "footer.rights": "جميع الحقوق محفوظة",
    "footer.quickLinks": "روابط سريعة",
    "footer.services": "خدماتنا",
    "footer.contact": "معلومات التواصل",
    
    // Common
    "common.learnMore": "اعرف المزيد",
    "common.viewAll": "عرض الكل",
    "common.readMore": "اقرأ المزيد",
    
    // Store
    "store.products": "المنتجات",
    "store.cart": "السلة",
    "store.checkout": "إتمام الطلب",
    "store.myAccount": "حسابي",
    "store.myOrders": "طلباتي",
    "store.login": "تسجيل الدخول",
    "store.register": "تسجيل جديد",
    "store.logout": "تسجيل الخروج",
    "store.addToCart": "أضف للسلة",
    "store.buyNow": "اشتري الآن",
    "store.viewCart": "عرض السلة",
    "store.continueShopping": "متابعة التسوق",
    "store.proceedToCheckout": "إتمام الطلب",
    "store.placeOrder": "تأكيد الطلب",
    "store.applyCoupon": "تطبيق الكوبون",
    "store.removeCoupon": "إزالة الكوبون",
    "store.couponCode": "كود الخصم",
    "store.subtotal": "المجموع الفرعي",
    "store.discount": "الخصم",
    "store.shipping": "الشحن",
    "store.total": "الإجمالي",
    "store.freeShipping": "شحن مجاني",
    "store.freeShippingNote": "شحن مجاني للطلبات فوق 500 درهم",
    "store.emptyCart": "السلة فارغة",
    "store.emptyCartDesc": "يبدو أنك لم تضف أي منتجات بعد.",
    "store.filters": "الفلاتر",
    "store.sortBy": "ترتيب حسب",
    "store.category": "الفئة",
    "store.brand": "العلامة التجارية",
    "store.price": "السعر",
    "store.rating": "التقييم",
    "store.inStock": "متوفر",
    "store.onSale": "عروض",
    "store.clearFilters": "مسح الفلاتر",
    "store.noProducts": "لا توجد منتجات",
    "store.noProductsDesc": "جرب تعديل الفلاتر",
    "store.featured": "مميز",
    "store.newest": "الأحدث",
    "store.priceLowHigh": "السعر: من الأقل للأعلى",
    "store.priceHighLow": "السعر: من الأعلى للأقل",
    "store.topRated": "الأعلى تقييماً",
    "store.nameAZ": "الاسم: أ-ي",
    "store.nameZA": "الاسم: ي-أ",
    "store.reviews": "التقييمات",
    "store.specifications": "المواصفات",
    "store.features": "المميزات",
    "store.relatedProducts": "منتجات ذات صلة",
    "store.quantity": "الكمية",
    "store.outOfStock": "غير متوفر",
    "store.loginRequired": "الرجاء تسجيل الدخول للمتابعة",
    "store.shippingAddress": "عنوان الشحن",
    "store.paymentMethod": "طريقة الدفع",
    "store.orderSummary": "ملخص الطلب",
    "store.orderPlaced": "تم تأكيد الطلب بنجاح!",
    "store.orderNumber": "رقم الطلب",
    "store.viewOrders": "عرض طلباتي",
    "store.backToShop": "العودة للمتجر",
    "store.cashOnDelivery": "الدفع عند الاستلام",
    "store.bankTransfer": "تحويل بنكي",
    "store.creditCard": "بطاقة ائتمان",
    "store.fullName": "الاسم الكامل",
    "store.phone": "رقم الهاتف",
    "store.address": "العنوان",
    "store.city": "المدينة",
    "store.emirate": "الإمارة",
    "store.email": "البريد الإلكتروني",
    "store.password": "كلمة المرور",
    "store.confirmPassword": "تأكيد كلمة المرور",
    "store.rememberMe": "تذكرني",
    "store.forgotPassword": "نسيت كلمة المرور؟",
    "store.noAccount": "ليس لديك حساب؟",
    "store.haveAccount": "لديك حساب بالفعل؟",
    "store.orLoginWith": "أو سجل الدخول بواسطة",
    "store.verifyEmail": "تأكيد البريد",
    "store.verifyPhone": "تأكيد الهاتف",
    "store.sendOTP": "إرسال الرمز",
    "store.resendOTP": "إعادة إرسال الرمز",
    "store.enterOTP": "أدخل الرمز",
    "store.verified": "موثق",
    "store.notVerified": "غير موثق",
    "store.orderStatus": "حالة الطلب",
    "store.orderDate": "تاريخ الطلب",
    "store.items": "المنتجات",
    "store.pending": "قيد الانتظار",
    "store.processing": "قيد التجهيز",
    "store.shipped": "تم الشحن",
    "store.delivered": "تم التوصيل",
    "store.cancelled": "ملغي",
    "store.noOrders": "لا توجد طلبات",
    "store.noOrdersDesc": "لم تقم بأي طلبات بعد.",
    "store.startShopping": "ابدأ التسوق",
    "store.accountSettings": "إعدادات الحساب",
    "store.personalInfo": "المعلومات الشخصية",
    "store.updateProfile": "تحديث الملف الشخصي",
    "store.changePassword": "تغيير كلمة المرور",
    "store.backToAccount": "العودة للحساب",
    "store.shopNow": "تسوق الآن",
    "nav.store": "المتجر",
  },
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")
  
  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    document.documentElement.lang = newLocale
    document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr"
  }, [])
  
  const t = useCallback((key: string): string => {
    return translations[locale][key] || key
  }, [locale])
  
  const dir = locale === "ar" ? "rtl" : "ltr"
  
  return (
    <I18nContext.Provider value={{ locale, setLocale, t, dir }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
