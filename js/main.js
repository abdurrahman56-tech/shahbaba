const PHONE_DISPLAY = "0300 601 1044";
const WHATSAPP_NUMBER = "923006011044";
const STORAGE_LANG = "shahbaba-lang";

const BACKGROUNDS = [
  "assets/services/simple-wedding-cards.jpg",
  "assets/services/luxury-wedding-cards.jpg",
  "assets/services/business-printing.jpg"
];

const SERVICES = [
  {
    id: "simple-wedding",
    category: "invitations",
    image: "assets/services/simple-wedding-cards.jpg",
    en: {
      kicker: "01 / Invitations",
      title: "Simple Wedding Cards",
      summary: "Elegant wedding invitations for classic celebrations.",
      items: ["Classic Wedding Invitations", "Floral Wedding Cards", "Traditional Urdu Cards"]
    },
    ur: {
      kicker: "۰۱ / دعوت نامے",
      title: "سادہ شادی کارڈز",
      summary: "روایتی تقریبات کے لیے خوبصورت شادی کے دعوت نامے۔",
      items: ["کلاسک شادی کارڈز", "پھولوں والے کارڈز", "روایتی اردو کارڈز"]
    }
  },
  {
    id: "luxury-wedding",
    category: "invitations",
    image: "assets/services/luxury-wedding-cards.jpg",
    en: {
      kicker: "02 / Premium",
      title: "Luxury Premier Cards",
      summary: "Premium gold foil and luxury boxed invitations.",
      items: ["Gold Foil Cards", "Embossed Invitations", "Luxury Box Cards"]
    },
    ur: {
      kicker: "۰۲ / پریمیم",
      title: "لگژری پریمیئر کارڈز",
      summary: "گولڈ فوائل اور لگژری باکس دعوت نامے۔",
      items: ["گولڈ فوائل کارڈز", "ابھار والے دعوت نامے", "لگژری باکس کارڈز"]
    }
  },
  {
    id: "business",
    category: "business",
    image: "assets/services/business-printing.jpg",
    en: {
      kicker: "03 / Business",
      title: "Business Printing",
      summary: "Professional stationery for shops and companies.",
      items: ["Business Cards", "Letterheads", "Envelopes", "Company Profiles"]
    },
    ur: {
      kicker: "۰۳ / بزنس",
      title: "بزنس پرنٹنگ",
      summary: "دکانوں اور کمپنیوں کے لیے پیشہ ورانہ اسٹیشنری۔",
      items: ["بزنس کارڈز", "لیٹر ہیڈز", "لفافے", "کمپنی پروفائلز"]
    }
  },
  {
    id: "stamps",
    category: "office",
    image: "assets/services/office-stamps.jpg",
    en: {
      kicker: "04 / Office",
      title: "Stamps",
      summary: "Clean, durable stamps for daily office use.",
      items: ["Company Stamps", "Self Inking Stamps", "Date Stamps"]
    },
    ur: {
      kicker: "۰۴ / آفس",
      title: "مہریں",
      summary: "دفتری استعمال کے لیے صاف اور مضبوط مہریں۔",
      items: ["کمپنی مہریں", "سیلف انکنگ مہریں", "ڈیٹ مہریں"]
    }
  },
  {
    id: "panaflex",
    category: "large",
    image: "assets/services/panaflex-printing.jpg",
    en: {
      kicker: "05 / Large Format",
      title: "Pana Flex Printing",
      summary: "Shop banners, promotions, and event backdrops.",
      items: ["Shop Banners", "Promotional Flex", "Event Backdrops"]
    },
    ur: {
      kicker: "۰۵ / بڑا پرنٹ",
      title: "پانا فلیکس پرنٹنگ",
      summary: "دکان کے بینرز، تشہیر اور ایونٹ بیک ڈراپس۔",
      items: ["شاپ بینرز", "پروموشنل فلیکس", "ایونٹ بیک ڈراپس"]
    }
  },
  {
    id: "coming-soon",
    category: "more",
    image: "assets/services/more-services.jpg",
    en: {
      kicker: "06 / More",
      title: "More Services",
      summary: "New print services are on the way.",
      items: ["T-Shirt Printing — Coming Soon", "Delivery — Coming Soon"]
    },
    ur: {
      kicker: "۰۶ / مزید",
      title: "مزید سروسز",
      summary: "نئی پرنٹنگ سروسز جلد آ رہی ہیں۔",
      items: ["ٹی شرٹ پرنٹنگ — جلد آ رہی ہے", "ڈیلیوری — جلد آ رہی ہے"]
    }
  }
];

const GALLERY = [
  { src: "assets/services/simple-wedding-cards.jpg", category: "invitations", en: "Wedding cards", ur: "شادی کارڈز" },
  { src: "assets/services/luxury-wedding-cards.jpg", category: "invitations", en: "Luxury invitations", ur: "لگژری دعوت نامے" },
  { src: "assets/services/business-printing.jpg", category: "business", en: "Business stationery", ur: "بزنس اسٹیشنری" },
  { src: "assets/services/office-stamps.jpg", category: "office", en: "Office stamps", ur: "آفس مہریں" },
  { src: "assets/services/panaflex-printing.jpg", category: "large", en: "Pana flex printing", ur: "پانا فلیکس پرنٹنگ" },
  { src: "assets/services/more-services.jpg", category: "more", en: "T-shirt printing", ur: "ٹی شرٹ پرنٹنگ" }
];

const I18N = {
  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.gallery": "Gallery",
    "nav.about": "About Us",
    "nav.contact": "Contact Us",
    "nav.quote": "Get a Quote",
    "brand.tag": "Pana Flex & Printers",
    "hero.eyebrow": "Print • Design • Elegance",
    "hero.title": "Make Every Moment <em>Unforgettable.</em>",
    "hero.text": "Premium wedding invitations, business stationery and creative printing — crafted with detail, finished with pride.",
    "hero.cta1": "Explore Services",
    "hero.cta2": "Contact Us",
    "hero.stat1": "Custom Design",
    "hero.stat1s": "Made for your occasion",
    "hero.stat2": "Premium Finish",
    "hero.stat2s": "Gold foil, emboss and more",
    "hero.stat3": "WhatsApp Orders",
    "hero.stat3s": "Fast reply on 0300 601 1044",
    "trust.1": "Premium Finish",
    "trust.2": "Custom Design",
    "trust.3": "Fine Details",
    "trust.4": "Personal Service",
    "home.services.kicker": "What we create",
    "home.services.title": "Signature printing services",
    "home.services.text": "From wedding invitations to shop banners, every job is designed and printed with care.",
    "home.about.kicker": "About Shah Baba",
    "home.about.title": "Crafted with care. Printed with pride.",
    "home.about.text": "We bring your ideas to life through thoughtful design and quality printing. From wedding invitations to business essentials, every detail matters.",
    "home.about.cta": "Read our story",
    "home.process.kicker": "How it works",
    "home.process.title": "A simple path from idea to print",
    "home.gallery.kicker": "Selected collection",
    "home.gallery.title": "A look at our work",
    "home.gallery.cta": "View full gallery",
    "cta.title": "Ready to print something beautiful?",
    "cta.text": "Share your design, quantity, and deadline. We will guide you on WhatsApp.",
    "cta.btn": "Request a quote",
    "process.1": "Share your idea",
    "process.1t": "Send your text, size, and reference on WhatsApp or the quote form.",
    "process.2": "Design and proof",
    "process.2t": "We prepare the layout and confirm the details before printing.",
    "process.3": "Print and finish",
    "process.3t": "Your order is printed with the selected paper, foil, or flex finish.",
    "process.4": "Collect your order",
    "process.4t": "Pick up from the shop. Delivery is coming soon.",
    "about.hero.kicker": "About us",
    "about.hero.title": "A print house built on detail",
    "about.hero.text": "Shah Baba Pana Flex & Printers creates wedding cards, business stationery, stamps, and large-format flex printing.",
    "about.story.kicker": "Our story",
    "about.story.title": "Printing that respects the occasion",
    "about.story.text": "Every invitation, banner, and business card carries a first impression. We focus on clean design, quality materials, and personal service so your print work feels complete.",
    "about.v1": "Occasion-ready design",
    "about.v1t": "Wedding cards and event prints are planned around the mood of the celebration.",
    "about.v2": "Business-ready finish",
    "about.v2t": "Stationery and stamps are made to look professional every day.",
    "about.v3": "Clear communication",
    "about.v3t": "You can confirm details quickly by phone or WhatsApp before we print.",
    "services.hero.kicker": "Services",
    "services.hero.title": "Printing for weddings, shops, and offices",
    "services.hero.text": "Browse the catalog, open a service, and send a quote request in one step.",
    "services.search": "Search services",
    "services.all": "All",
    "services.invitations": "Invitations",
    "services.business": "Business",
    "services.office": "Office",
    "services.large": "Large format",
    "services.more": "More",
    "services.empty": "No services match your search.",
    "services.quote": "Request this service",
    "gallery.hero.kicker": "Gallery",
    "gallery.hero.title": "Design inspiration from real print work",
    "gallery.hero.text": "Open any image to view it larger. Use the filters to browse by type.",
    "contact.hero.kicker": "Contact us",
    "contact.hero.title": "Let’s plan your next print",
    "contact.hero.text": "Call, WhatsApp, or send a quote request. We will reply with the next steps.",
    "contact.call": "Call the shop",
    "contact.whatsapp": "WhatsApp us",
    "contact.show": "Show contact number",
    "contact.form.title": "Request a quote",
    "contact.form.name": "Full name",
    "contact.form.phone": "Phone number",
    "contact.form.service": "Service",
    "contact.form.qty": "Quantity",
    "contact.form.details": "Order details",
    "contact.form.send": "Send on WhatsApp",
    "contact.form.note": "This form opens WhatsApp with your order details. No account is required.",
    "contact.faq.kicker": "FAQ",
    "contact.faq.title": "Common questions",
    "faq.1": "How do I place an order?",
    "faq.1a": "Send your details on WhatsApp or use the quote form. Include the service, quantity, and any design notes.",
    "faq.2": "Can you design the card or banner?",
    "faq.2a": "Yes. Share your text, colors, and references, and we will prepare a design for confirmation.",
    "faq.3": "Do you offer delivery?",
    "faq.3a": "Delivery is coming soon. For now, orders are collected from the shop.",
    "faq.4": "What is coming next?",
    "faq.4a": "T-shirt printing and delivery are coming soon.",
    "footer.about": "Premium wedding invitations, business printing, stamps, and pana flex work with a personal finish.",
    "footer.links": "Explore",
    "footer.services": "Services",
    "footer.s1": "Wedding Cards",
    "footer.s2": "Business Printing",
    "footer.s3": "Stamps",
    "footer.s4": "Pana Flex",
    "footer.contact": "Contact",
    "footer.hours": "Call or WhatsApp for shop timings.",
    "footer.copy": "Shah Baba Pana Flex & Printers",
    "admin.title": "Owner login",
    "admin.help": "Log in to add a new service with your own photo. Saved services appear for every visitor.",
    "admin.name": "New service name",
    "admin.desc": "Service description",
    "admin.add": "Add service",
    "admin.ok": "Service added to the website.",
    "admin.err": "Please enter service name and description.",
    "admin.email": "Owner email",
    "admin.password": "Password",
    "admin.login": "Log in",
    "admin.logout": "Log out",
    "admin.photo": "Service photo",
    "admin.category": "Category",
    "admin.loginErr": "Invalid email or password.",
    "admin.photoErr": "Please upload a photo for this service.",
    "admin.dbWait": "Connect Supabase in Vercel to save new services.",
    "form.err": "Please fill in your name, phone, and order details.",
    "modal.close": "Close",
    "quote.page": "Quote"
  },
  ur: {
    "nav.home": "ہوم",
    "nav.services": "سروسز",
    "nav.gallery": "گیلری",
    "nav.about": "ہمارے بارے میں",
    "nav.contact": "رابطہ",
    "nav.quote": "قیمت معلوم کریں",
    "brand.tag": "پانا فلیکس اینڈ پرنٹرز",
    "hero.eyebrow": "پرنٹنگ • ڈیزائن • نفاست",
    "hero.title": "ہر لمحے کو بنائیں <em>یادگار۔</em>",
    "hero.text": "شاندار شادی کارڈز، بزنس اسٹیشنری اور معیاری پرنٹنگ — تفصیل کے ساتھ، فخر کے ساتھ۔",
    "hero.cta1": "سروسز دیکھیں",
    "hero.cta2": "رابطہ کریں",
    "hero.stat1": "کسٹم ڈیزائن",
    "hero.stat1s": "آپ کی تقریب کے مطابق",
    "hero.stat2": "پریمیم فنش",
    "hero.stat2s": "گولڈ فوائل، ابھار اور مزید",
    "hero.stat3": "واٹس ایپ آرڈر",
    "hero.stat3s": "0300 601 1044 پر رابطہ کریں",
    "trust.1": "پریمیم فنش",
    "trust.2": "کسٹم ڈیزائن",
    "trust.3": "باریک تفصیل",
    "trust.4": "ذاتی سروس",
    "home.services.kicker": "ہم کیا بناتے ہیں",
    "home.services.title": "ہماری خاص پرنٹنگ سروسز",
    "home.services.text": "شادی کارڈز سے لے کر دکان کے بینرز تک، ہر کام توجہ سے ڈیزائن اور پرنٹ ہوتا ہے۔",
    "home.about.kicker": "شاہ بابا کے بارے میں",
    "home.about.title": "توجہ سے تیار۔ فخر سے پرنٹ۔",
    "home.about.text": "ہم آپ کے خیالات کو سوچے سمجھے ڈیزائن اور معیاری پرنٹنگ سے حقیقت بناتے ہیں۔ شادی کے دعوت ناموں سے بزنس کی ضروریات تک، ہر تفصیل اہم ہے۔",
    "home.about.cta": "ہماری کہانی پڑھیں",
    "home.process.kicker": "طریقہ کار",
    "home.process.title": "خیال سے پرنٹ تک آسان راستہ",
    "home.gallery.kicker": "منتخب مجموعہ",
    "home.gallery.title": "ہمارے کام کی جھلک",
    "home.gallery.cta": "پوری گیلری دیکھیں",
    "cta.title": "کچھ خوبصورت پرنٹ کروانا ہے؟",
    "cta.text": "اپنا ڈیزائن، تعداد اور وقت بتائیں۔ ہم واٹس ایپ پر رہنمائی کریں گے۔",
    "cta.btn": "قیمت معلوم کریں",
    "process.1": "اپنا خیال بتائیں",
    "process.1t": "متن، سائز اور نمونہ واٹس ایپ یا فارم پر بھیجیں۔",
    "process.2": "ڈیزائن اور تصدیق",
    "process.2t": "پرنٹ سے پہلے لے آؤٹ تیار کر کے تفصیل کنفرم کی جاتی ہے۔",
    "process.3": "پرنٹ اور فنش",
    "process.3t": "آپ کا آرڈر منتخب کاغذ، فوائل یا فلیکس پر تیار ہوتا ہے۔",
    "process.4": "آرڈر وصول کریں",
    "process.4t": "دکان سے وصول کریں۔ ڈیلیوری جلد آ رہی ہے۔",
    "about.hero.kicker": "ہمارے بارے میں",
    "about.hero.title": "تفصیل پر قائم پرنٹ ہاؤس",
    "about.hero.text": "شاہ بابا پانا فلیکس اینڈ پرنٹرز شادی کارڈز، بزنس اسٹیشنری، مہریں اور بڑے فلیکس پرنٹ تیار کرتا ہے۔",
    "about.story.kicker": "ہماری کہانی",
    "about.story.title": "ایسی پرنٹنگ جو موقع کا احترام کرے",
    "about.story.text": "ہر دعوت نامہ، بینر اور بزنس کارڈ پہلا تاثر ہوتا ہے۔ ہم صاف ڈیزائن، معیاری میٹریل اور ذاتی سروس پر توجہ دیتے ہیں تاکہ آپ کا پرنٹ مکمل محسوس ہو۔",
    "about.v1": "تقریب کے مطابق ڈیزائن",
    "about.v1t": "شادی کارڈز اور ایونٹ پرنٹس تقریب کے مزاج کے مطابق بنائے جاتے ہیں۔",
    "about.v2": "بزنس کے لیے موزوں فنش",
    "about.v2t": "اسٹیشنری اور مہریں روزمرہ پیشہ ورانہ نظر کے لیے تیار ہوتی ہیں۔",
    "about.v3": "واضح رابطہ",
    "about.v3t": "پرنٹ سے پہلے فون یا واٹس ایپ پر تفصیل کنفرم کی جا سکتی ہے۔",
    "services.hero.kicker": "سروسز",
    "services.hero.title": "شادی، دکان اور دفتر کی پرنٹنگ",
    "services.hero.text": "کیٹلاگ دیکھیں، سروس کھولیں، اور ایک قدم میں قیمت معلوم کریں۔",
    "services.search": "سروس تلاش کریں",
    "services.all": "تمام",
    "services.invitations": "دعوت نامے",
    "services.business": "بزنس",
    "services.office": "آفس",
    "services.large": "بڑا پرنٹ",
    "services.more": "مزید",
    "services.empty": "آپ کی تلاش سے کوئی سروس نہیں ملی۔",
    "services.quote": "اس سروس کی قیمت پوچھیں",
    "gallery.hero.kicker": "گیلری",
    "gallery.hero.title": "پرنٹ ورک سے ڈیزائن کی جھلک",
    "gallery.hero.text": "تصویر کھول کر بڑی دیکھیں۔ فلٹر سے قسم منتخب کریں۔",
    "contact.hero.kicker": "رابطہ",
    "contact.hero.title": "آئیے آپ کا اگلا پرنٹ پلان کریں",
    "contact.hero.text": "کال، واٹس ایپ یا کوٹ فارم استعمال کریں۔ ہم اگلا مرحلہ بتائیں گے۔",
    "contact.call": "دکان کو کال کریں",
    "contact.whatsapp": "واٹس ایپ کریں",
    "contact.show": "نمبر دکھائیں",
    "contact.form.title": "قیمت معلوم کریں",
    "contact.form.name": "پورا نام",
    "contact.form.phone": "فون نمبر",
    "contact.form.service": "سروس",
    "contact.form.qty": "تعداد",
    "contact.form.details": "آرڈر کی تفصیل",
    "contact.form.send": "واٹس ایپ پر بھیجیں",
    "contact.form.note": "یہ فارم آپ کی تفصیل کے ساتھ واٹس ایپ کھولتا ہے۔ اکاؤنٹ کی ضرورت نہیں۔",
    "contact.faq.kicker": "سوالات",
    "contact.faq.title": "عام سوالات",
    "faq.1": "آرڈر کیسے دیں؟",
    "faq.1a": "واٹس ایپ یا کوٹ فارم پر سروس، تعداد اور ڈیزائن نوٹس بھیجیں۔",
    "faq.2": "کیا آپ کارڈ یا بینر ڈیزائن کرتے ہیں؟",
    "faq.2a": "جی ہاں۔ متن، رنگ اور نمونہ بھیجیں، ہم تصدیق کے لیے ڈیزائن تیار کریں گے۔",
    "faq.3": "کیا ڈیلیوری ہے؟",
    "faq.3a": "ڈیلیوری جلد آ رہی ہے۔ فی الحال آرڈر دکان سے وصول کیا جاتا ہے۔",
    "faq.4": "آگے کیا آ رہا ہے؟",
    "faq.4a": "ٹی شرٹ پرنٹنگ اور ڈیلیوری جلد آ رہی ہیں۔",
    "footer.about": "شادی کارڈز، بزنس پرنٹنگ، مہریں اور پانا فلیکس کا ذاتی اور معیاری کام۔",
    "footer.links": "صفحات",
    "footer.services": "سروسز",
    "footer.s1": "شادی کارڈز",
    "footer.s2": "بزنس پرنٹنگ",
    "footer.s3": "مہریں",
    "footer.s4": "پانا فلیکس",
    "footer.contact": "رابطہ",
    "footer.hours": "دکان کے اوقات کے لیے کال یا واٹس ایپ کریں۔",
    "footer.copy": "شاہ بابا پانا فلیکس اینڈ پرنٹرز",
    "admin.title": "اونر لاگ ان",
    "admin.help": "نئی سروس اور اپنی تصویر شامل کرنے کے لیے لاگ ان کریں۔ محفوظ سروس ہر وزٹر کو نظر آئے گی۔",
    "admin.name": "نئی سروس کا نام",
    "admin.desc": "سروس کی تفصیل",
    "admin.add": "سروس شامل کریں",
    "admin.ok": "سروس ویب سائٹ پر شامل ہو گئی۔",
    "admin.err": "سروس کا نام اور تفصیل لکھیں۔",
    "admin.email": "اونر ای میل",
    "admin.password": "پاس ورڈ",
    "admin.login": "لاگ ان",
    "admin.logout": "لاگ آؤٹ",
    "admin.photo": "سروس کی تصویر",
    "admin.category": "قسم",
    "admin.loginErr": "ای میل یا پاس ورڈ غلط ہے۔",
    "admin.photoErr": "اس سروس کے لیے تصویر اپ لوڈ کریں۔",
    "admin.dbWait": "نئی سروس محفوظ کرنے کے لیے Vercel میں Supabase جوڑیں۔",
    "form.err": "نام، فون اور آرڈر کی تفصیل لکھیں۔",
    "modal.close": "بند کریں",
    "quote.page": "کوٹ"
  }
};

const state = {
  lang: localStorage.getItem(STORAGE_LANG) === "ur" ? "ur" : "en",
  slide: 0,
  filter: "all",
  query: ""
};

function t(key) {
  return I18N[state.lang][key] || I18N.en[key] || key;
}

function extraServices() {
  return window.remoteServices || [];
}

function mapRemoteService(row) {
  return {
    id: row.id,
    category: row.category || "more",
    image: row.image_url,
    en: { kicker: "New service", title: row.title, summary: row.description, items: [row.description] },
    ur: { kicker: "نئی سروس", title: row.title, summary: row.description, items: [row.description] }
  };
}

async function loadRemoteServices() {
  try {
    const response = await fetch("/api/services");
    const data = await response.json();
    window.remoteServices = (data.services || []).map(mapRemoteService);
  } catch {
    window.remoteServices = [];
  }
  renderServices();
  fillServiceSelect();
}

function allServices() {
  return SERVICES.concat(extraServices());
}

function serviceCopy(service) {
  return service[state.lang] || service.en;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ur" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
  });
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = state.lang === "ur" ? "English" : "اردو";
  renderServices();
  renderGallery();
  fillServiceSelect();
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });
}

function setupNav() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

function setupHero() {
  const bg = document.getElementById("heroBg");
  const dots = document.querySelectorAll(".dots button");
  if (!bg) return;

  const show = (index) => {
    state.slide = index;
    bg.style.backgroundImage = `url("${BACKGROUNDS[index]}")`;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  };

  dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  show(0);
  setInterval(() => show((state.slide + 1) % BACKGROUNDS.length), 6000);
}

function renderServices() {
  const grid = document.getElementById("serviceGrid");
  if (!grid) return;
  const limit = Number(grid.dataset.limit || 0);
  const query = state.query.trim().toLowerCase();
  let items = allServices().filter((service) => {
    const copy = serviceCopy(service);
    const matchesFilter = state.filter === "all" || service.category === state.filter;
    const haystack = `${copy.title} ${copy.summary}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });
  if (limit) items = items.slice(0, limit);

  if (!items.length) {
    grid.innerHTML = `<p class="empty-state">${t("services.empty")}</p>`;
    return;
  }

  grid.innerHTML = items.map((service) => {
    const copy = serviceCopy(service);
    return `
      <article class="service-card reveal" data-id="${service.id}">
        <img src="${service.image}" alt="${copy.title}" onerror="this.src='assets/services/luxury-wedding-cards.jpg'">
        <div class="service-body">
          <small>${copy.kicker}</small>
          <h3>${copy.title}</h3>
          <p>${copy.summary}</p>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("click", () => openService(card.dataset.id));
  });
  observeReveals();
}

function openService(id) {
  const service = allServices().find((item) => item.id === id);
  const modal = document.getElementById("serviceModal");
  if (!service || !modal) return;
  const copy = serviceCopy(service);
  modal.querySelector("[data-modal-kicker]").textContent = copy.kicker;
  modal.querySelector("[data-modal-title]").textContent = copy.title;
  modal.querySelector("[data-modal-summary]").textContent = copy.summary;
  modal.querySelector("[data-modal-list]").innerHTML = copy.items.map((item) => `<div>✦ ${item}</div>`).join("");
  const quote = modal.querySelector("[data-modal-quote]");
  quote.href = `contact.html?service=${encodeURIComponent(copy.title)}`;
  modal.classList.add("open");
}

function setupModal() {
  const modal = document.getElementById("serviceModal");
  if (!modal) return;
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close-modal]")) {
      modal.classList.remove("open");
    }
  });
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  const limit = Number(grid.dataset.limit || 0);
  let items = GALLERY.filter((item) => state.filter === "all" || item.category === state.filter);
  if (limit) items = items.slice(0, limit);
  grid.innerHTML = items.map((item, index) => `
    <figure class="gallery-item reveal" data-index="${index}">
      <img src="${item.src}" alt="${item[state.lang]}" onerror="this.src='assets/services/luxury-wedding-cards.jpg'">
      <span>${item[state.lang]}</span>
    </figure>
  `).join("");
  grid.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => openLightbox(item.querySelector("img").src, item.querySelector("img").alt));
  });
  observeReveals();
}

function openLightbox(src, alt) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  const img = lightbox.querySelector("img");
  img.src = src;
  img.alt = alt;
  lightbox.classList.add("open");
}

function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
}

function setupFilters() {
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((other) => {
        other.classList.toggle("active", other === btn);
      });
      renderServices();
      renderGallery();
    });
  });
  const search = document.getElementById("serviceSearch");
  if (search) {
    search.addEventListener("input", () => {
      state.query = search.value;
      renderServices();
    });
  }
}

function fillServiceSelect() {
  const select = document.getElementById("quoteService");
  if (!select) return;
  const selected = new URLSearchParams(location.search).get("service") || select.value;
  select.innerHTML = allServices().map((service) => {
    const title = serviceCopy(service).title;
    return `<option value="${title}">${title}</option>`;
  }).join("");
  if ([...select.options].some((option) => option.value === selected)) {
    select.value = selected;
  }
}

function setupQuoteForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value;
    const qty = form.qty.value.trim();
    const details = form.details.value.trim();
    const note = document.getElementById("formNote");
    if (!name || !phone || !details) {
      note.className = "error-note";
      note.textContent = t("form.err");
      return;
    }
    const message = [
      "Shah Baba quote request",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Quantity: ${qty || "-"}`,
      `Details: ${details}`
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  });
}

function setupContactReveal() {
  const btn = document.getElementById("showNumber");
  const number = document.getElementById("contactNumber");
  if (!btn || !number) return;
  btn.addEventListener("click", () => {
    number.hidden = false;
    btn.hidden = true;
  });
}

function setupFaq() {
  document.querySelectorAll(".faq-item button").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

function setupAdmin() {
  if (typeof window.setupOwnerAdmin === "function") window.setupOwnerAdmin();
}

function setupFloat() {
  const toTop = document.getElementById("toTop");
  if (!toTop) return;
  window.addEventListener("scroll", () => {
    toTop.classList.toggle("show", window.scrollY > 500);
  });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function observeReveals() {
  const items = [...document.querySelectorAll(".reveal:not(.visible)")];
  const show = (item) => item.classList.add("visible");

  items.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80 && rect.bottom > -40) show(item);
  });

  if (!("IntersectionObserver" in window)) {
    items.forEach(show);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        show(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "80px 0px" });

  items.forEach((item) => {
    if (!item.classList.contains("visible")) observer.observe(item);
  });

  window.setTimeout(() => {
    document.querySelectorAll(".reveal:not(.visible)").forEach(show);
  }, 1400);
}

function setupYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  setupNav();
  setupHero();
  setupModal();
  setupLightbox();
  setupFilters();
  setupQuoteForm();
  setupContactReveal();
  setupFaq();
  setupAdmin();
  setupFloat();
  setupYear();
  applyLanguage();
  observeReveals();
  loadRemoteServices();

  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      state.lang = state.lang === "ur" ? "en" : "ur";
      localStorage.setItem(STORAGE_LANG, state.lang);
      applyLanguage();
    });
  }
});
