// ==========================================
// SITE CONFIGURATION
// Mito Plumbing Corporation — Hialeah, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Mito Plumbing Corporation",
    companySlug: "mito-plumbing-corporation",
    tagline: "Hialeah's Trusted Plumber",
    phone: "(786) 553-5003",
    phoneRaw: "7865535003",
    email: "mito@mitoplumbing.com",
    domain: "mitoplumbing.com",
    trade: "Plumbing Services",
    city: "Hialeah",
    state: "FL",
    address: "7879 NW 173rd St, Hialeah, FL 33015",
    fullAddress: "7879 NW 173rd St, Hialeah, FL 33015",
    hours: "Mon–Fri | Call for Hours",
    license: "Licensed • Insured • Bonded",
    logo: "assets/clients/active/logo.png",
    logoIcon: "droplet",
    favicon: "/favicon.ico",
    yearEstablished: "",
    googleBusinessUrl: "",
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#2D2D2D",
    primaryDark: "#1A1A1A",
    primaryLight: "#444444",
    accentColor: "#2BBCBC",
    accentDark: "#1F9A9A",
    accentLight: "#4DD4D4",
    gold: "#2BBCBC",
    green: "#28A745",
    gradientPrimary: "#2D2D2D",
    gradientAccent: "#2BBCBC",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "24 Hour Plumbing Service Available",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "4.2" },
      { name: "BBB", rating: "A+" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Mito Plumbing Corporation | Trusted Plumber in Hialeah, FL",
      description: "Hialeah's trusted plumber. 24-hour plumbing, drain cleaning, water heater repair & more. Licensed & insured. 4.2★ on Google. Call (786) 553-5003",
    },
    about: {
      title: "About Us | Mito Plumbing Corporation — Hialeah, FL",
      description: "Meet the Mito Plumbing Corporation team — serving Hialeah and Miami-Dade County and nearby areas with reliable, professional plumbing. 4.2 stars on Google with 5 reviews.",
    },
    services: {
      title: "Plumbing Services | Mito Plumbing Corporation — Hialeah, FL",
      description: "Complete plumbing services: drain cleaning, water heater repair, leak detection, pipe repair, and more in Hialeah and Miami-Dade County and nearby areas.",
    },
    contact: {
      title: "Contact | Mito Plumbing Corporation — Hialeah, FL",
      description: "Need a plumber in Hialeah? Call (786) 553-5003 or request a free estimate online. 24-hour service available.",
    },
    serviceArea: {
      title: "Service Areas | Mito Plumbing Corporation — Hialeah, FL",
      description: "Plumbing services in Hialeah, Miami, Miami Gardens, Doral, Opa-Locka, Miami Lakes, and all of Miami-Dade County and nearby areas.",
    },
    ourWork: {
      title: "Our Work | Mito Plumbing Corporation — Hialeah, FL",
      description: "See examples of recent plumbing projects in Hialeah and Miami-Dade County and nearby areas. Water heaters, drain cleaning, and more.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/hero.webp",
    about: "/assets/clients/active/about.webp",
    whyUs: "/assets/clients/active/why-us.webp",
    contact: "/assets/clients/active/contact.webp",
    og: "/assets/clients/active/hero.webp",
    favicon: "/favicon.ico",

    services: {
      "emergency-plumbing": "/assets/clients/active/services/emergency.webp",
      "drain-cleaning": "/assets/clients/active/services/drain-cleaning.webp",
      "water-heater": "/assets/clients/active/services/water-heater.webp",
      "leak-detection": "/assets/clients/active/services/leak-detection.webp",
      "pipe-repair": "/assets/clients/active/services/pipe-repair.webp",
      "fixture-install": "/assets/clients/active/services/fixture-install.webp",
      "backflow-testing": "/assets/clients/active/services/backflow-testing.webp",
      "gas-line": "/assets/clients/active/services/gas-line.webp",
      "commercial-plumbing": "/assets/clients/active/services/commercial.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real plumbing projects completed for Hialeah homeowners and businesses",
      items: [
        { src: "/assets/clients/active/projects/01.webp", alt: "Mito Plumbing Corporation service van on location" },
        { src: "/assets/clients/active/projects/02.webp", alt: "Mito Plumbing Corporation fleet at headquarters" },
      ],
    },
    fallback: "/assets/clients/active/fallback.webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Hialeah Plumbing Experts",
    badge: "Licensed • Insured • Bonded",
    headline: "Hialeah's Plumber",
    headlineAccent: "You Can Trust",
    subhead: "Complete plumbing service — from emergency repairs to routine maintenance. Quality work, fair prices, real results.",
    features: [
      "Free Estimates",
      "24-Hour Service",
      "Licensed & Insured"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "4.2 ★ Google Rating",
        "5+ Five-Star Reviews",
        "24-Hour Availability",
        "Serving All of Miami-Dade County and nearby areas",
      ],
    },
    guaranteeBadge: {
      enabled: false,
      text: "",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Quote",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Plumbing Quote",
    subtitle: "Tell us what's going on and we'll get back to you fast.",
    formTitle: "Get Your Free Quote",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Quote",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What's the issue? (leaking pipe, clogged drain, water heater problem, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(786) 553-5003", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "24-Hour Service Available",
      "Quality Work Guaranteed",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "users", text: "Full-Service Team" },
    { icon: "star", text: "4.2 Star Rated" },
    { icon: "clock", text: "24-Hour Service" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Plumbing Services",
    subtitle: "Complete plumbing service for Hialeah and Miami-Dade County and nearby areas homes and businesses",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "emergency-plumbing",
        title: "Emergency Plumbing",
        shortDesc: "24-hour emergency response for burst pipes, major leaks, and flooding.",
        fullDesc: "When a pipe bursts, you need someone fast. Our team responds around the clock — we'll stop the damage and fix the problem. Serving all of Miami-Dade County and nearby areas.",
        icon: "zap",
        image: "/assets/clients/active/services/emergency.webp",
        features: ["24-Hour Availability", "Burst Pipe Repair", "Flood Mitigation", "Fast Response Time"],
      },
      {
        id: "drain-cleaning",
        title: "Drain Cleaning & Unclogging",
        shortDesc: "Professional drain clearing for kitchens, bathrooms, and main lines.",
        fullDesc: "Slow drains, recurring clogs, and backed-up lines cleared fast with professional equipment. We find the blockage and remove it — not just push it further down.",
        icon: "droplet",
        image: "/assets/clients/active/services/drain-cleaning.webp",
        features: ["Kitchen & Bathroom Drains", "Main Line Clearing", "Camera Inspection", "Preventive Maintenance"],
      },
      {
        id: "water-heater",
        title: "Water Heater Repair & Installation",
        shortDesc: "Tank and tankless water heater service, repair, and replacement.",
        fullDesc: "No hot water? We diagnose and repair all water heater types. If replacement makes more sense, we'll give you a straight answer and a fair quote.",
        icon: "fire",
        image: "/assets/clients/active/services/water-heater.webp",
        features: ["Tank & Tankless", "Same-Day Installation", "Repair & Replacement", "Energy-Efficient Options"],
      },
      {
        id: "leak-detection",
        title: "Leak Detection & Repair",
        shortDesc: "Find and fix hidden leaks before they cause serious damage.",
        fullDesc: "Hidden leaks waste water and cause mold, rot, and structural damage. We use professional detection methods to pinpoint the source and fix it right the first time.",
        icon: "tool",
        image: "/assets/clients/active/services/leak-detection.webp",
        features: ["Non-Invasive Detection", "Slab Leak Repair", "Pipe Leak Repair", "Water Damage Prevention"],
      },
      {
        id: "pipe-repair",
        title: "Pipe Repair & Repiping",
        shortDesc: "Fix broken pipes or upgrade old plumbing throughout your home.",
        fullDesc: "From a single broken pipe to a full home repipe, we handle it all. We work with copper, PEX, and PVC — and always leave your home clean when we're done.",
        icon: "tool",
        image: "/assets/clients/active/services/pipe-repair.webp",
        features: ["Copper, PEX & PVC", "Whole-Home Repiping", "Frozen Pipe Repair", "Clean, Professional Work"],
      },
      {
        id: "fixture-install",
        title: "Fixture Installation & Repair",
        shortDesc: "Faucets, sinks, toilets, and fixture replacements done right.",
        fullDesc: "Whether it's a dripping faucet, a new kitchen sink, or a full bathroom fixture upgrade, we install and repair it all — clean work, fair price, no mess left behind.",
        icon: "wrench",
        image: "/assets/clients/active/services/fixture-install.webp",
        features: ["Faucet & Sink Install", "Toilet Repair & Install", "Garbage Disposals", "Fixture Upgrades"],
      },
      {
        id: "gas-line",
        title: "Gas Line Services",
        shortDesc: "Gas line installation, repair, and leak detection.",
        fullDesc: "From new gas line runs for appliances to leak detection and repair, our licensed team handles gas work safely and to code. Don't take chances with gas — call the pros.",
        icon: "settings",
        image: "/assets/clients/active/services/gas-line.webp",
        features: ["New Gas Line Runs", "Leak Detection & Repair", "Appliance Hookups", "Code-Compliant Work"],
      },
      {
        id: "commercial-plumbing",
        title: "Commercial Plumbing",
        shortDesc: "Plumbing services for businesses and commercial properties.",
        fullDesc: "We serve commercial clients throughout Miami-Dade County and nearby areas — from restaurants and retail to offices and HOAs. Reliable service with minimal disruption to your business.",
        icon: "home",
        image: "/assets/clients/active/services/commercial.webp",
        features: ["Restaurants & Retail", "Office Buildings", "HOA & Multi-Unit", "Preventive Maintenance"],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      { number: "1", title: "Call or Text Us", desc: "Tell us what's going on. We'll give you a straight answer and schedule a time that works for you." },
      { number: "2", title: "We Show Up Ready", desc: "One of our licensed plumbers arrives with a fully stocked vehicle, ready to diagnose and fix." },
      { number: "3", title: "Problem Solved", desc: "We fix it right, clean up, and make sure you're happy before we leave. Fair prices, no surprises." },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Choose Mito Plumbing Corporation",
    subtitle: "Quality work, fair prices, and professional results on every job.",
    image: null,
    items: [
      { icon: "users", title: "Full-Service Team", description: "A professional team with the equipment and experience to handle any plumbing job — residential or commercial." },
      { icon: "star", title: "4.2 Star Rating", description: "5 reviews on Google. Customers trust us for quality work and great service." },
      { icon: "clock", title: "24-Hour Service", description: "Plumbing emergencies don't wait for business hours. Call us anytime for fast, reliable service." },
      { icon: "check", title: "Fair Prices", description: "Honest quotes before we start. No surprise fees, no upselling — just fair pricing for quality work." },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and care we bring to every plumbing job.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "5+", label: "5-Star Reviews" },
    { value: "4.2", label: "Google Rating" },
    { value: "24hr", label: "Service Available" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Hialeah Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: {
      enabled: true,
      rating: 4.2,
      reviewCount: 5,
      url: "",
    },
    items: [
            { text: "Had a great experience with Mito plumbing, best company!!!", author: "Google Reviewer", location: "Hialeah, FL", rating: 5, avatar: null },
      { text: "Inreasonable price for small work.", author: "Google Reviewer", location: "Hialeah, FL", rating: 5, avatar: null },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Need a Plumber?",
    subtitle: "Call or text us — we're here to help.",
    buttonText: "Get a Free Quote",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      { question: "Do you offer 24-hour service?", answer: "Yes. We offer 24-hour plumbing service for emergencies like burst pipes, major leaks, and water heater failures. Call us anytime." },
      { question: "How fast can you get here?", answer: "For emergencies, we respond as quickly as possible. For scheduled work, we typically offer same-day or next-day appointments." },
      { question: "Do you give free estimates?", answer: "Yes. We'll diagnose the issue and give you an upfront price before we start any work. No surprises, no hidden fees." },
      { question: "What areas do you serve?", answer: "We serve Hialeah and all of Miami-Dade County and nearby areas including Miami, Miami Gardens, Doral, Opa-Locka, Miami Lakes." },
      { question: "Are you licensed and insured?", answer: "Yes. Mito Plumbing Corporation is fully licensed, insured, and bonded in the state of Florida." },
      { question: "What forms of payment do you accept?", answer: "We accept cash, all major credit cards, and most common payment methods for your convenience." },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Hialeah's trusted plumber. 24-hour plumbing, drain cleaning, water heater repair, and more. Serving Hialeah and all of Miami-Dade County and nearby areas.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Mito Plumbing Corporation",
    subtitle: "Complete plumbing service for Miami-Dade County and nearby areas",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Mito Plumbing Corporation is a full-service plumbing company based in Hialeah, Florida. We handle everything from emergency repairs and drain cleaning to water heater installation and commercial plumbing.",
        "With a team of licensed professionals and fully stocked service vehicles, we're equipped to take on any job — big or small. Our customers know us for quality work, reliable service, and fair pricing.",
        "With a 4.2-star rating on Google, our reputation speaks for itself. We don't cut corners, we don't upsell, and we always stand behind our work.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Mito Plumbing Corporation apart",
      items: [
        { icon: "users", title: "Professional Team", description: "Licensed plumbers with the training and equipment to handle any plumbing challenge." },
        { icon: "star", title: "Quality", description: "Professional equipment, quality parts, and work that lasts. We do it right the first time." },
        { icon: "check", title: "Trust", description: "4.2 stars on Google with 5+ reviews. Our customers trust us with their homes and businesses." },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The experts behind Mito Plumbing Corporation",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Need a plumber? We're a call or text away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114076.67693856837!2d-80.3!3d25.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9a4e77a12a90f%3A0xabb0327a8bddfc35!2sHialeah%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing question? We'd love to hear from you.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Friday", time: "Call for Hours" },
      { days: "Emergency Service", time: "24 Hours" },
    ],
    emergencyNote: "24-hour emergency service — call anytime",
    formTitle: "Request a Quote",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "What's the plumbing issue?", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Quote",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Plumbing services throughout Hialeah and Miami-Dade County and nearby areas",
    description: "We provide professional plumbing services throughout Miami-Dade County and nearby areas and surrounding communities. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114076.67693856837!2d-80.3!3d25.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9a4e77a12a90f%3A0xabb0327a8bddfc35!2sHialeah%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: ["Hialeah", "Miami", "Miami Gardens", "Doral"],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout Miami-Dade County and nearby areas",
      areas: ["Opa-Locka", "Miami Lakes", "Pembroke Pines", "Miramar"],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "hialeah",
      name: "Hialeah",
      slug: "hialeah",
      headline: "Plumbing Services in Hialeah, FL",
      description: "Professional plumbing services in Hialeah. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Hialeah+FL&output=embed",
    },
    {
      id: "miami",
      name: "Miami",
      slug: "miami",
      headline: "Plumbing Services in Miami, FL",
      description: "Professional plumbing services in Miami. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Miami+FL&output=embed",
    },
    {
      id: "miami-gardens",
      name: "Miami Gardens",
      slug: "miami-gardens",
      headline: "Plumbing Services in Miami Gardens, FL",
      description: "Professional plumbing services in Miami Gardens. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Miami+Gardens+FL&output=embed",
    },
    {
      id: "doral",
      name: "Doral",
      slug: "doral",
      headline: "Plumbing Services in Doral, FL",
      description: "Professional plumbing services in Doral. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Doral+FL&output=embed",
    },
    {
      id: "opa-locka",
      name: "Opa-Locka",
      slug: "opa-locka",
      headline: "Plumbing Services in Opa-Locka, FL",
      description: "Professional plumbing services in Opa-Locka. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Opa-Locka+FL&output=embed",
    },
    {
      id: "miami-lakes",
      name: "Miami Lakes",
      slug: "miami-lakes",
      headline: "Plumbing Services in Miami Lakes, FL",
      description: "Professional plumbing services in Miami Lakes. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Miami+Lakes+FL&output=embed",
    },
    {
      id: "pembroke-pines",
      name: "Pembroke Pines",
      slug: "pembroke-pines",
      headline: "Plumbing Services in Pembroke Pines, FL",
      description: "Professional plumbing services in Pembroke Pines. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Pembroke+Pines+FL&output=embed",
    },
    {
      id: "miramar",
      name: "Miramar",
      slug: "miramar",
      headline: "Plumbing Services in Miramar, FL",
      description: "Professional plumbing services in Miramar. Fast response, fair pricing, and quality work on every job.",
      features: ["Free estimates", "24-hour availability", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: [],
      mapEmbedUrl: "https://www.google.com/maps?q=Miramar+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Quote",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Quote",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "24-Hour Service",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
