import type { Product, Coupon } from "./types"

export const categories = [
  { id: "cctv", nameEn: "CCTV Cameras", nameAr: "كاميرات المراقبة", icon: "📹" },
  { id: "access-control", nameEn: "Access Control", nameAr: "أنظمة التحكم في الدخول", icon: "🔐" },
  { id: "networking", nameEn: "Networking", nameAr: "معدات الشبكات", icon: "🌐" },
  { id: "voip", nameEn: "VOIP Equipment", nameAr: "معدات VOIP", icon: "📞" },
  { id: "led-displays", nameEn: "LED Displays", nameAr: "شاشات LED", icon: "📺" },
  { id: "cables", nameEn: "Cables & Accessories", nameAr: "الكابلات والإكسسوارات", icon: "🔌" },
]

export const brands = [
  "Hikvision",
  "Dahua",
  "ZKTeco",
  "Cisco",
  "Ubiquiti",
  "Grandstream",
  "Yealink",
  "Samsung",
  "LG",
  "APC",
]

export const products: Product[] = [
  {
    id: "cam-001",
    nameEn: "Hikvision 4MP IP Dome Camera",
    nameAr: "كاميرا هيكفيجن 4 ميجابكسل IP قبة",
    descriptionEn: "High-definition 4MP IP dome camera with night vision, motion detection, and remote viewing capabilities. Perfect for indoor surveillance.",
    descriptionAr: "كاميرا قبة IP عالية الدقة 4 ميجابكسل مع رؤية ليلية وكشف الحركة وإمكانيات المشاهدة عن بعد. مثالية للمراقبة الداخلية.",
    price: 299,
    originalPrice: 399,
    image: "/images/products/hikvision-dome.jpg",
    images: ["/images/products/hikvision-dome.jpg", "/images/products/hikvision-dome-2.jpg"],
    category: "cctv",
    categoryEn: "CCTV Cameras",
    categoryAr: "كاميرات المراقبة",
    brand: "Hikvision",
    rating: 4.8,
    reviews: 124,
    stock: 50,
    features: [
      { en: "4MP High Resolution", ar: "دقة عالية 4 ميجابكسل" },
      { en: "30m IR Night Vision", ar: "رؤية ليلية 30 متر" },
      { en: "IP67 Weatherproof", ar: "مقاوم للعوامل الجوية IP67" },
      { en: "H.265+ Compression", ar: "ضغط H.265+" },
    ],
    specifications: [
      { labelEn: "Resolution", labelAr: "الدقة", value: "4MP (2560x1440)" },
      { labelEn: "Lens", labelAr: "العدسة", value: "2.8mm" },
      { labelEn: "IR Range", labelAr: "مدى الأشعة تحت الحمراء", value: "30m" },
      { labelEn: "Power", labelAr: "الطاقة", value: "PoE / 12V DC" },
    ],
    isNew: false,
    isFeatured: true,
    discount: 25,
  },
  {
    id: "cam-002",
    nameEn: "Dahua 8MP PTZ Camera",
    nameAr: "كاميرا داهوا 8 ميجابكسل PTZ متحركة",
    descriptionEn: "Professional 8MP PTZ camera with 25x optical zoom, auto-tracking, and 360-degree rotation. Ideal for large area surveillance.",
    descriptionAr: "كاميرا PTZ احترافية 8 ميجابكسل مع تقريب بصري 25 ضعف وتتبع تلقائي ودوران 360 درجة. مثالية لمراقبة المساحات الكبيرة.",
    price: 1299,
    originalPrice: 1599,
    image: "/images/products/dahua-ptz.jpg",
    images: ["/images/products/dahua-ptz.jpg"],
    category: "cctv",
    categoryEn: "CCTV Cameras",
    categoryAr: "كاميرات المراقبة",
    brand: "Dahua",
    rating: 4.9,
    reviews: 89,
    stock: 15,
    features: [
      { en: "8MP Ultra HD", ar: "دقة فائقة 8 ميجابكسل" },
      { en: "25x Optical Zoom", ar: "تقريب بصري 25 ضعف" },
      { en: "Auto Tracking", ar: "تتبع تلقائي" },
      { en: "360° Rotation", ar: "دوران 360 درجة" },
    ],
    specifications: [
      { labelEn: "Resolution", labelAr: "الدقة", value: "8MP (3840x2160)" },
      { labelEn: "Zoom", labelAr: "التقريب", value: "25x Optical" },
      { labelEn: "Pan Range", labelAr: "نطاق الدوران", value: "360° Endless" },
      { labelEn: "Tilt Range", labelAr: "نطاق الإمالة", value: "-15° ~ 90°" },
    ],
    isNew: true,
    isFeatured: true,
    discount: 19,
  },
  {
    id: "acc-001",
    nameEn: "ZKTeco Face Recognition Terminal",
    nameAr: "جهاز التعرف على الوجه ZKTeco",
    descriptionEn: "Advanced facial recognition terminal with temperature screening, mask detection, and time attendance features.",
    descriptionAr: "جهاز تعرف على الوجه متقدم مع فحص الحرارة وكشف الكمامة وميزات الحضور والانصراف.",
    price: 899,
    image: "/images/products/zkteco-face.jpg",
    images: ["/images/products/zkteco-face.jpg"],
    category: "access-control",
    categoryEn: "Access Control",
    categoryAr: "أنظمة التحكم في الدخول",
    brand: "ZKTeco",
    rating: 4.7,
    reviews: 67,
    stock: 25,
    features: [
      { en: "Face Recognition", ar: "التعرف على الوجه" },
      { en: "Temperature Screening", ar: "فحص الحرارة" },
      { en: "Mask Detection", ar: "كشف الكمامة" },
      { en: "Time Attendance", ar: "الحضور والانصراف" },
    ],
    specifications: [
      { labelEn: "Face Capacity", labelAr: "سعة الوجوه", value: "10,000" },
      { labelEn: "Display", labelAr: "الشاشة", value: "7 inch Touch" },
      { labelEn: "Accuracy", labelAr: "الدقة", value: "99.7%" },
      { labelEn: "Recognition Speed", labelAr: "سرعة التعرف", value: "<0.3s" },
    ],
    isFeatured: true,
  },
  {
    id: "net-001",
    nameEn: "Ubiquiti UniFi 24 Port PoE Switch",
    nameAr: "سويتش يوبيكويتي يونيفاي 24 منفذ PoE",
    descriptionEn: "Enterprise-grade 24-port managed PoE+ switch with gigabit connectivity and advanced network management features.",
    descriptionAr: "سويتش مُدار 24 منفذ PoE+ بمواصفات مؤسسية مع اتصال جيجابت وميزات إدارة شبكة متقدمة.",
    price: 599,
    originalPrice: 749,
    image: "/images/products/ubiquiti-switch.jpg",
    images: ["/images/products/ubiquiti-switch.jpg"],
    category: "networking",
    categoryEn: "Networking",
    categoryAr: "معدات الشبكات",
    brand: "Ubiquiti",
    rating: 4.9,
    reviews: 156,
    stock: 30,
    features: [
      { en: "24 Gigabit Ports", ar: "24 منفذ جيجابت" },
      { en: "PoE+ (802.3at)", ar: "PoE+ (802.3at)" },
      { en: "Layer 2 Management", ar: "إدارة الطبقة الثانية" },
      { en: "VLAN Support", ar: "دعم VLAN" },
    ],
    specifications: [
      { labelEn: "Ports", labelAr: "المنافذ", value: "24x 1G + 2x 10G SFP+" },
      { labelEn: "PoE Budget", labelAr: "ميزانية PoE", value: "400W" },
      { labelEn: "Switching Capacity", labelAr: "سعة التبديل", value: "52 Gbps" },
      { labelEn: "Rack Mount", labelAr: "التركيب", value: "1U" },
    ],
    discount: 20,
  },
  {
    id: "voip-001",
    nameEn: "Yealink T54W IP Phone",
    nameAr: "هاتف يالينك T54W IP",
    descriptionEn: "Premium IP phone with 4.3 inch color display, built-in WiFi and Bluetooth, and HD voice quality.",
    descriptionAr: "هاتف IP متميز مع شاشة ملونة 4.3 بوصة وواي فاي وبلوتوث مدمج وجودة صوت عالية الدقة.",
    price: 249,
    image: "/images/products/yealink-t54w.jpg",
    images: ["/images/products/yealink-t54w.jpg"],
    category: "voip",
    categoryEn: "VOIP Equipment",
    categoryAr: "معدات VOIP",
    brand: "Yealink",
    rating: 4.6,
    reviews: 93,
    stock: 45,
    features: [
      { en: "4.3\" Color Display", ar: "شاشة ملونة 4.3 بوصة" },
      { en: "Built-in WiFi", ar: "واي فاي مدمج" },
      { en: "Bluetooth 4.2", ar: "بلوتوث 4.2" },
      { en: "HD Voice", ar: "صوت عالي الدقة" },
    ],
    specifications: [
      { labelEn: "Lines", labelAr: "الخطوط", value: "16 SIP Accounts" },
      { labelEn: "Display", labelAr: "الشاشة", value: "4.3\" 480x272" },
      { labelEn: "Ports", labelAr: "المنافذ", value: "2x GigE, USB" },
      { labelEn: "Audio", labelAr: "الصوت", value: "HD Voice, Opus" },
    ],
    isNew: true,
  },
  {
    id: "led-001",
    nameEn: "Samsung 55\" Commercial Display",
    nameAr: "شاشة سامسونج 55 بوصة تجارية",
    descriptionEn: "Professional-grade 55 inch 4K commercial display with built-in media player and 24/7 operation capability.",
    descriptionAr: "شاشة تجارية احترافية 55 بوصة 4K مع مشغل وسائط مدمج وإمكانية التشغيل على مدار الساعة.",
    price: 1499,
    originalPrice: 1899,
    image: "/images/products/samsung-display.jpg",
    images: ["/images/products/samsung-display.jpg"],
    category: "led-displays",
    categoryEn: "LED Displays",
    categoryAr: "شاشات LED",
    brand: "Samsung",
    rating: 4.8,
    reviews: 45,
    stock: 10,
    features: [
      { en: "4K UHD Resolution", ar: "دقة 4K فائقة الوضوح" },
      { en: "24/7 Operation", ar: "تشغيل 24/7" },
      { en: "Built-in Media Player", ar: "مشغل وسائط مدمج" },
      { en: "Slim Design", ar: "تصميم نحيف" },
    ],
    specifications: [
      { labelEn: "Size", labelAr: "الحجم", value: "55\"" },
      { labelEn: "Resolution", labelAr: "الدقة", value: "3840x2160" },
      { labelEn: "Brightness", labelAr: "السطوع", value: "500 nits" },
      { labelEn: "Connectivity", labelAr: "التوصيل", value: "HDMI, USB, LAN" },
    ],
    discount: 21,
  },
  {
    id: "cab-001",
    nameEn: "Cat6A Network Cable 305m",
    nameAr: "كابل شبكة Cat6A 305 متر",
    descriptionEn: "High-quality Cat6A UTP cable, 305m box, suitable for 10 Gigabit Ethernet, ideal for structured cabling installations.",
    descriptionAr: "كابل Cat6A UTP عالي الجودة، صندوق 305 متر، مناسب لإيثرنت 10 جيجابت، مثالي لتركيبات التمديدات المنظمة.",
    price: 199,
    image: "/images/products/cat6a-cable.jpg",
    images: ["/images/products/cat6a-cable.jpg"],
    category: "cables",
    categoryEn: "Cables & Accessories",
    categoryAr: "الكابلات والإكسسوارات",
    brand: "APC",
    rating: 4.5,
    reviews: 78,
    stock: 100,
    features: [
      { en: "10 Gigabit Support", ar: "دعم 10 جيجابت" },
      { en: "305m Box", ar: "صندوق 305 متر" },
      { en: "UTP Unshielded", ar: "غير محمي UTP" },
      { en: "LSZH Jacket", ar: "غلاف LSZH" },
    ],
    specifications: [
      { labelEn: "Category", labelAr: "الفئة", value: "Cat6A" },
      { labelEn: "Length", labelAr: "الطول", value: "305m" },
      { labelEn: "Speed", labelAr: "السرعة", value: "10 Gbps" },
      { labelEn: "Bandwidth", labelAr: "عرض النطاق", value: "500 MHz" },
    ],
  },
  {
    id: "cam-003",
    nameEn: "Hikvision 32CH NVR",
    nameAr: "مسجل هيكفيجن 32 قناة NVR",
    descriptionEn: "Professional 32-channel network video recorder with 4K output, RAID support, and intelligent video analysis.",
    descriptionAr: "مسجل فيديو شبكي احترافي 32 قناة مع إخراج 4K ودعم RAID وتحليل فيديو ذكي.",
    price: 1899,
    originalPrice: 2299,
    image: "/images/products/hikvision-nvr.jpg",
    images: ["/images/products/hikvision-nvr.jpg"],
    category: "cctv",
    categoryEn: "CCTV Cameras",
    categoryAr: "كاميرات المراقبة",
    brand: "Hikvision",
    rating: 4.9,
    reviews: 112,
    stock: 8,
    features: [
      { en: "32 Channel Recording", ar: "تسجيل 32 قناة" },
      { en: "4K HDMI Output", ar: "إخراج HDMI 4K" },
      { en: "RAID Support", ar: "دعم RAID" },
      { en: "AI Analytics", ar: "تحليلات الذكاء الاصطناعي" },
    ],
    specifications: [
      { labelEn: "Channels", labelAr: "القنوات", value: "32" },
      { labelEn: "Max Resolution", labelAr: "أقصى دقة", value: "12MP" },
      { labelEn: "HDD Bays", labelAr: "منافذ الأقراص", value: "4x SATA" },
      { labelEn: "Bandwidth", labelAr: "عرض النطاق", value: "320 Mbps" },
    ],
    discount: 17,
    isFeatured: true,
  },
]

export const coupons: Coupon[] = [
  {
    code: "WELCOME10",
    discountType: "percentage",
    discountValue: 10,
    minOrderValue: 100,
    maxDiscount: 50,
    usageLimit: 1000,
    usedCount: 234,
  },
  {
    code: "SAVE20",
    discountType: "percentage",
    discountValue: 20,
    minOrderValue: 500,
    maxDiscount: 200,
    usageLimit: 500,
    usedCount: 89,
  },
  {
    code: "FLAT50",
    discountType: "fixed",
    discountValue: 50,
    minOrderValue: 300,
    usageLimit: 200,
    usedCount: 45,
  },
  {
    code: "ILPRIMO15",
    discountType: "percentage",
    discountValue: 15,
    minOrderValue: 200,
    maxDiscount: 100,
    usageLimit: 1000,
    usedCount: 156,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured)
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew)
}

export function validateCoupon(code: string, orderTotal: number): { valid: boolean; coupon?: Coupon; message?: string } {
  const coupon = coupons.find((c) => c.code.toLowerCase() === code.toLowerCase())
  
  if (!coupon) {
    return { valid: false, message: "Invalid coupon code" }
  }
  
  if (coupon.minOrderValue && orderTotal < coupon.minOrderValue) {
    return { valid: false, message: `Minimum order value is AED ${coupon.minOrderValue}` }
  }
  
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return { valid: false, message: "Coupon has reached its usage limit" }
  }
  
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return { valid: false, message: "Coupon has expired" }
  }
  
  return { valid: true, coupon }
}

export function calculateDiscount(coupon: Coupon, subtotal: number): number {
  if (coupon.discountType === "percentage") {
    const discount = (subtotal * coupon.discountValue) / 100
    return coupon.maxDiscount ? Math.min(discount, coupon.maxDiscount) : discount
  }
  return coupon.discountValue
}
