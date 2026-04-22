// ==========================================
// SITE CONFIGURATION
// Spearhead Mechanical LLC — Pace, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Spearhead Mechanical LLC",
    companySlug: "spearhead-mechanical",
    tagline: "Plumbing, HVAC & Remodeling — Pace, FL",
    phone: "(850) 781-5282",
    phoneRaw: "8507815282",
    email: "info@spearheadmechanical.com",
    domain: "spearheadmechanical.com",
    trade: "Plumbing",
    tradeType: "Plumbing",
    city: "Pace",
    state: "FL",
    address: "4467 Swan Ave, Pace, FL 32571",
    fullAddress: "4467 Swan Ave, Pace, FL 32571",
    hours: "Open 24 Hours",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "wrench",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#2C3E50",
    primaryDark: "#1A252F",
    primaryLight: "#3D566E",
    accentColor: "#C67B30",
    accentDark: "#A86522",
    accentLight: "#D99344",
    gold: "#C67B30",
    green: "#28A745",
    gradientPrimary: "#2C3E50",
    gradientAccent: "#C67B30",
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
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "24/7 Plumbing, HVAC & Remodeling — Call Now",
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
      { name: "Google", rating: "5.0" },
      { name: "BBB", rating: null },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Spearhead Mechanical LLC | Plumber in Pace, FL | 24/7 Service",
      description: "Pace, FL plumbing, HVAC & remodeling contractor. Bathroom & kitchen remodels, water heaters, shower installs, pipe repair & 24/7 emergency service. 5.0★ rated. Call (850) 781-5282.",
    },
    about: {
      title: "About Spearhead Mechanical LLC | Pace, FL Plumber & Contractor",
      description: "Learn about Spearhead Mechanical LLC — your trusted local plumbing, HVAC, and remodeling contractor serving Pace and Santa Rosa County.",
    },
    services: {
      title: "Plumbing & Remodeling Services | Spearhead Mechanical | Pace, FL",
      description: "Full-service plumbing and remodeling in Pace, FL — bathroom remodels, kitchen renovations, water heaters, HVAC, shower installs, and 24/7 emergency service.",
    },
    contact: {
      title: "Contact Spearhead Mechanical LLC | Pace Plumber | (850) 781-5282",
      description: "Contact Spearhead Mechanical LLC for plumbing, HVAC, and remodeling in Pace, FL. Available 24/7. Call (850) 781-5282 or request a free estimate.",
    },
    serviceArea: {
      title: "Plumbing Services in {{area}} | Spearhead Mechanical LLC",
      description: "Professional plumbing and remodeling services in {{area}} from Spearhead Mechanical LLC. Bathrooms, kitchens, water heaters & 24/7 emergency plumbing. Call (850) 781-5282.",
    },
    ourWork: {
      title: "Our Work | Spearhead Mechanical LLC | Pace, FL",
      description: "Browse completed plumbing and remodeling projects by Spearhead Mechanical LLC — bathroom remodels, kitchen renovations, pipe work, and more in Pace and Santa Rosa County.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/rustic-kitchen.webp",
    about: "/assets/clients/active/kitchen-renovation.webp",
    whyUs: "/assets/clients/active/team-working.webp",
    contact: "/assets/clients/active/teal-bathroom.webp",
    og: "/assets/clients/active/rustic-kitchen.webp",
    favicon: "/favicon.svg",

    services: {
      "bathroom-remodeling": "/assets/clients/active/marble-shower-complete.webp",
      "kitchen-remodeling": "/assets/clients/active/rustic-kitchen.webp",
      "plumbing-repair": "/assets/clients/active/copper-pipe-work.webp",
      "water-heater-service": "/assets/clients/active/gas-leak-detection.webp",
      "shower-installation": "/assets/clients/active/marble-shower-install.webp",
      "fixture-installation": "/assets/clients/active/teal-bathroom.webp",
      "hvac-service": "/assets/clients/active/mini-split-install.webp",
      "emergency-plumbing": "/assets/clients/active/sewer-excavation.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real projects completed for homeowners across Santa Rosa County",
      items: [
        { src: "/assets/clients/active/rustic-kitchen.webp", alt: "Custom rustic kitchen with hickory cabinets and soapstone counters" },
        { src: "/assets/clients/active/marble-shower-complete.webp", alt: "Marble shower panel installation" },
        { src: "/assets/clients/active/kitchen-renovation.webp", alt: "Open concept kitchen renovation with island" },
        { src: "/assets/clients/active/teal-bathroom.webp", alt: "Bathroom remodel with pedestal sink and bronze fixtures" },
        { src: "/assets/clients/active/new-bathroom.webp", alt: "New bathroom with gray vanity and vaulted ceiling" },
        { src: "/assets/clients/active/marble-shower-install.webp", alt: "Owner inspecting marble shower installation" },
        { src: "/assets/clients/active/copper-pipe-work.webp", alt: "Copper pipe soldering and repair" },
        { src: "/assets/clients/active/kitchen-white-cabinets.webp", alt: "Kitchen renovation with white cabinets and hardwood floors" },
        { src: "/assets/clients/active/mini-split-install.webp", alt: "Mini-split HVAC installation in finished attic" },
        { src: "/assets/clients/active/sewer-excavation.webp", alt: "Commercial sewer excavation and plumbing" },
        { src: "/assets/clients/active/team-working.webp", alt: "Spearhead Mechanical team at work" },
        { src: "/assets/clients/active/gas-leak-detection.webp", alt: "Gas leak detection at water heater" },
      ],
    },
    fallback: "/assets/clients/active/rustic-kitchen.webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Pace's Trusted Mechanical Contractor",
    badge: "Licensed & Insured",
    headline: "Expert Plumbing & Remodeling",
    headlineAccent: "Available 24/7",
    subhead: "Spearhead Mechanical LLC delivers professional plumbing, HVAC, and remodeling services for Pace and all of Santa Rosa County. From stunning bathroom remodels to emergency pipe repair — we do it right.",
    features: [
      "Free Estimates",
      "24/7 Emergency Service",
      "Plumbing, HVAC & Remodeling"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "5.0 ★ Google Rating",
        "19 Google Reviews",
        "24/7 Availability",
        "Serving Santa Rosa County",
      ],
    },
    guaranteeBadge: {
      enabled: true,
      text: "100% Satisfaction Guaranteed",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Estimate",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Estimate",
    subtitle: "Tell us about your project and we'll get back to you fast.",
    formTitle: "Get Your Free Estimate",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Estimate",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What do you need? (bathroom remodel, plumbing repair, HVAC, kitchen renovation, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(850) 781-5282", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "Same-Day Service Available",
      "24/7 Emergency Availability",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "star", text: "5.0 Star Rated" },
    { icon: "shield", text: "Licensed & Insured" },
    { icon: "clock", text: "Open 24 Hours" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Services",
    subtitle: "Professional plumbing, HVAC, and remodeling for homes and businesses across Santa Rosa County",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "bathroom-remodeling",
        title: "Bathroom Remodeling",
        shortDesc: "Complete bathroom renovations — marble showers, vanities, fixtures, and full gut remodels.",
        fullDesc: "Transform your bathroom with Spearhead Mechanical. We handle everything from marble shower panel installations and custom vanities to full gut remodels with new plumbing, fixtures, and finishes. Our team delivers stunning results built to last.",
        icon: "tool",
        image: "/assets/clients/active/marble-shower-complete.webp",
        features: [
          "Marble Shower Installs",
          "Custom Vanities",
          "Full Gut Remodels",
          "Fixture Installation",
        ],
      },
      {
        id: "kitchen-remodeling",
        title: "Kitchen Remodeling",
        shortDesc: "Kitchen renovations with custom cabinets, countertops, plumbing, and appliance hookups.",
        fullDesc: "Spearhead Mechanical builds dream kitchens — from rustic custom cabinets with soapstone counters to modern open-concept designs with islands and pendant lighting. We handle plumbing, gas lines, appliance hookups, and all the finishing details.",
        icon: "tool",
        image: "/assets/clients/active/rustic-kitchen.webp",
        features: [
          "Custom Cabinetry",
          "Countertop Installation",
          "Plumbing & Gas Lines",
          "Appliance Hookups",
        ],
      },
      {
        id: "plumbing-repair",
        title: "Plumbing Repair",
        shortDesc: "Pipe repair, leak fixes, repiping, and copper pipe work for lasting results.",
        fullDesc: "From minor leak repairs to complete repiping, Spearhead Mechanical handles all pipe work with professional-grade materials. We fix burst pipes, replace corroded lines, and solder copper connections that are built to last.",
        icon: "wrench",
        image: "/assets/clients/active/copper-pipe-work.webp",
        features: [
          "Leak Repair",
          "Copper Pipe Work",
          "Repiping",
          "Burst Pipe Repair",
        ],
      },
      {
        id: "water-heater-service",
        title: "Water Heater Service",
        shortDesc: "Water heater installation, repair, and gas leak detection for safe operation.",
        fullDesc: "We install and repair all types of water heaters — tank and tankless. Our team performs thorough gas leak detection and safety inspections to ensure your water heater operates safely and efficiently. Quality work with quality materials.",
        icon: "fire",
        image: "/assets/clients/active/gas-leak-detection.webp",
        features: [
          "Tank & Tankless Units",
          "Gas Leak Detection",
          "Safety Inspections",
          "Energy-Efficient Options",
        ],
      },
      {
        id: "shower-installation",
        title: "Shower Installation",
        shortDesc: "Custom shower installations with marble panels, rain heads, and body jets.",
        fullDesc: "Upgrade your shower with Spearhead Mechanical. We install custom shower systems with marble wall panels, rain showerheads, body jets, and built-in niches. From demo to final plumbing connections — we handle every step.",
        icon: "droplet",
        image: "/assets/clients/active/marble-shower-install.webp",
        features: [
          "Marble Panel Showers",
          "Rain Showerheads",
          "Body Jet Systems",
          "Built-In Niches",
        ],
      },
      {
        id: "fixture-installation",
        title: "Fixture Installation",
        shortDesc: "Sinks, faucets, toilets, and bathroom fixtures — installed right the first time.",
        fullDesc: "Spearhead Mechanical installs all plumbing fixtures including pedestal sinks, vanities, faucets, toilets, and more. Every connection is tested and guaranteed leak-free. We work with all styles from classic to modern.",
        icon: "tool",
        image: "/assets/clients/active/teal-bathroom.webp",
        features: [
          "Pedestal Sinks",
          "Faucet Installation",
          "Toilet Installation",
          "Vanity Install",
        ],
      },
      {
        id: "hvac-service",
        title: "HVAC Service",
        shortDesc: "Mini-split installation, commercial HVAC, and climate control solutions.",
        fullDesc: "Stay comfortable year-round with HVAC services from Spearhead Mechanical. We install ductless mini-split systems, service commercial HVAC equipment, and provide climate control solutions for new construction and retrofits.",
        icon: "settings",
        image: "/assets/clients/active/mini-split-install.webp",
        features: [
          "Mini-Split Installation",
          "Commercial HVAC",
          "New Construction",
          "System Maintenance",
        ],
      },
      {
        id: "emergency-plumbing",
        title: "Emergency Plumbing",
        shortDesc: "24/7 emergency plumbing — burst pipes, major leaks, sewer backups, and more.",
        fullDesc: "Plumbing emergencies don't wait — and neither do we. Spearhead Mechanical is available 24/7 for burst pipes, major leaks, sewer backups, and any urgent plumbing situation in Pace and Santa Rosa County.",
        icon: "zap",
        image: "/assets/clients/active/sewer-excavation.webp",
        features: [
          "Available 24/7",
          "Burst Pipe Response",
          "Sewer Backup Service",
          "Emergency Leak Repair",
        ],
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
      {
        number: "1",
        title: "Call Spearhead Mechanical",
        desc: "Tell us about your project or plumbing problem. We'll ask a few questions and schedule a time that works — often the same day.",
      },
      {
        number: "2",
        title: "Get an Upfront Price",
        desc: "We come out, assess the job, and give you a clear price before any work begins — no hidden fees, no surprises.",
      },
      {
        number: "3",
        title: "Job Done Right",
        desc: "We complete the work with quality materials, clean up the job site, and make sure you're 100% satisfied with the results.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Santa Rosa County Trusts Spearhead Mechanical",
    subtitle: "Quality craftsmanship, honest pricing, and reliable service every time.",
    image: null,
    items: [
      {
        icon: "star",
        title: "Perfect 5.0-Star Rating",
        description: "19 Google reviews — all 5 stars. Our commitment to quality work and honest service shows in every project we complete.",
      },
      {
        icon: "clock",
        title: "24/7 Emergency Service",
        description: "Plumbing emergencies don't follow a schedule. We're available around the clock for urgent repairs and emergencies.",
      },
      {
        icon: "shield",
        title: "Licensed & Insured",
        description: "Fully licensed mechanical contractor with comprehensive insurance coverage. Every job is done to Florida code.",
      },
      {
        icon: "wrench",
        title: "Full-Service Contractor",
        description: "Plumbing, HVAC, and remodeling all under one roof. One contractor, one point of contact, quality results.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and craftsmanship we bring to every project.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "19", label: "Google Reviews" },
    { value: "5.0", label: "Google Rating" },
    { value: "24/7", label: "Emergency Service" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Our Customers Say",
    subtitle: "Real reviews from real Santa Rosa County homeowners",
    google: {
      enabled: true,
      rating: 5.0,
      reviewCount: 19,
      url: "",
    },
    items: [
      {
        text: "Spearhead Mechanical did an incredible job on our bathroom remodel. The marble shower they installed is absolutely stunning. Professional crew, clean work, and the price was fair. Highly recommend.",
        author: "Google Reviewer",
        location: "Pace, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Called them for a burst pipe on a Sunday morning and they were here within the hour. Fixed the pipe, cleaned up the mess, and the bill was reasonable. These guys are the real deal.",
        author: "Google Reviewer",
        location: "Milton, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Had Spearhead remodel our kitchen — custom cabinets, countertops, plumbing, the whole works. The quality of their work is outstanding. They treated our home like their own.",
        author: "Google Reviewer",
        location: "Pensacola, FL",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Ready to Start Your Project?",
    subtitle: "Spearhead Mechanical is here for all your plumbing, HVAC, and remodeling needs. Call today for a free estimate.",
    buttonText: "Get a Free Estimate",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Answers to common questions from Santa Rosa County homeowners.",
    items: [
      {
        question: "Do you offer free estimates?",
        answer: "Yes! We provide free estimates for all plumbing, HVAC, and remodeling work. Call (850) 781-5282 or fill out our contact form to get started.",
      },
      {
        question: "Are you available for emergencies?",
        answer: "Absolutely. We offer 24/7 emergency plumbing service throughout Santa Rosa County. Call anytime — day or night — and we'll respond fast.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Pace, Milton, Pensacola, Gulf Breeze, Navarre, Jay, Cantonment, and communities throughout Santa Rosa and Escambia Counties.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes. Spearhead Mechanical LLC is fully licensed and insured in the state of Florida. We carry comprehensive coverage for your peace of mind.",
      },
      {
        question: "Do you do kitchen and bathroom remodels?",
        answer: "Yes. We specialize in full kitchen and bathroom remodeling — from custom cabinets and marble showers to plumbing rough-ins and fixture installation. We handle the entire project.",
      },
      {
        question: "Do you service HVAC systems?",
        answer: "Yes. We install and service HVAC systems including ductless mini-splits, commercial units, and climate control for new construction and existing homes.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Spearhead Mechanical LLC provides professional plumbing, HVAC, and remodeling services for Pace and all of Santa Rosa County. Bathroom remodels, kitchen renovations, pipe repair, and 24/7 emergency service.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Spearhead Mechanical LLC",
    subtitle: "Your trusted mechanical contractor in Pace, FL",
    story: {
      title: "Our Story",
      image: "/assets/clients/active/team-working.webp",
      paragraphs: [
        "Spearhead Mechanical LLC is a full-service mechanical contractor based in Pace, Florida. We specialize in plumbing, HVAC, and remodeling — delivering quality craftsmanship for homeowners and businesses throughout Santa Rosa County.",
        "From stunning marble shower installations and custom kitchen renovations to copper pipe repairs and mini-split HVAC installs, our team handles projects of every size. We take pride in doing the job right, cleaning up after ourselves, and treating every home like our own.",
        "With a perfect 5.0-star rating on Google and 19 reviews, our reputation for quality and integrity speaks for itself. When you need a contractor you can trust, call Spearhead Mechanical.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Spearhead Mechanical apart",
      items: [
        {
          icon: "wrench",
          title: "Full-Service Contractor",
          description: "Plumbing, HVAC, and remodeling under one roof. One team, one point of contact, and quality results every time.",
        },
        {
          icon: "star",
          title: "Quality Craftsmanship",
          description: "From marble showers to copper piping — we take pride in delivering work that looks great and lasts for decades.",
        },
        {
          icon: "clock",
          title: "Always Available",
          description: "Open 24 hours for emergencies. We're here when you need us most — day or night, weekdays or weekends.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The professionals behind Spearhead Mechanical",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Get in touch for a free estimate or emergency service.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55000!2d-87.16!3d30.60!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8890bf6d0d0d0d0d%3A0x1234567890abcdef!2sPace%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a project in mind? We'd love to help.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Sunday", time: "Open 24 Hours" },
    ],
    emergencyNote: "Emergency? Call (850) 781-5282 now",
    formTitle: "Request an Estimate",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "Tell us about your project or plumbing issue", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Estimate",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Professional plumbing, HVAC, and remodeling throughout Santa Rosa County",
    description: "Spearhead Mechanical LLC provides professional services throughout Pace and all of Santa Rosa and Escambia Counties. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220000!2d-87.16!3d30.60!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8890bf6d0d0d0d0d%3A0x1234567890abcdef!2sPace%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Pace",
        "Milton",
        "Pensacola",
        "Gulf Breeze",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout the region",
      areas: [
        "Navarre",
        "Jay",
        "Cantonment",
        "Crestview",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "pace",
      name: "Pace",
      slug: "pace",
      headline: "Plumber & Contractor in Pace, FL",
      description: "Spearhead Mechanical LLC is proud to call Pace home. We provide plumbing, HVAC, and remodeling services for our neighbors — from bathroom remodels to emergency pipe repair.",
      features: ["Free estimates", "Same-day service", "Licensed & insured", "Open 24 hours"],
      neighborhoods: ["Pace", "Pea Ridge", "East Milton"],
      mapEmbedUrl: "https://www.google.com/maps?q=Pace,+FL&output=embed",
    },
    {
      id: "milton",
      name: "Milton",
      slug: "milton",
      headline: "Plumber & Contractor in Milton, FL",
      description: "Professional plumbing and remodeling services for Milton homes and businesses. Spearhead Mechanical handles bathroom remodels, kitchen renovations, HVAC, and emergency repairs.",
      features: ["Free estimates", "Fast response", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Milton", "East Milton", "Bagdad", "Munson"],
      mapEmbedUrl: "https://www.google.com/maps?q=Milton,+FL&output=embed",
    },
    {
      id: "pensacola",
      name: "Pensacola",
      slug: "pensacola",
      headline: "Plumber & Contractor in Pensacola, FL",
      description: "Spearhead Mechanical serves Pensacola with expert plumbing, HVAC, and remodeling. Custom showers, kitchen renovations, pipe repair, and 24/7 emergency service.",
      features: ["Free estimates", "Expert craftsmen", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Downtown Pensacola", "East Hill", "Cordova Park", "Perdido Key"],
      mapEmbedUrl: "https://www.google.com/maps?q=Pensacola,+FL&output=embed",
    },
    {
      id: "gulf-breeze",
      name: "Gulf Breeze",
      slug: "gulf-breeze",
      headline: "Plumber & Contractor in Gulf Breeze, FL",
      description: "Trusted plumbing and remodeling services in Gulf Breeze from Spearhead Mechanical. Bathroom remodels, plumbing repair, HVAC, and emergency service.",
      features: ["Free estimates", "Quality workmanship", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Gulf Breeze", "Gulf Breeze Proper", "Midway", "Tiger Point"],
      mapEmbedUrl: "https://www.google.com/maps?q=Gulf+Breeze,+FL&output=embed",
    },
    {
      id: "navarre",
      name: "Navarre",
      slug: "navarre",
      headline: "Plumber & Contractor in Navarre, FL",
      description: "Spearhead Mechanical provides Navarre with reliable plumbing and remodeling services. From routine repairs to full renovations, we're here 24/7.",
      features: ["Free estimates", "Same-day service", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Navarre", "Navarre Beach", "Holley by the Sea"],
      mapEmbedUrl: "https://www.google.com/maps?q=Navarre,+FL&output=embed",
    },
    {
      id: "jay",
      name: "Jay",
      slug: "jay",
      headline: "Plumber & Contractor in Jay, FL",
      description: "Professional plumbing and mechanical services for Jay residents. Spearhead Mechanical handles water heaters, pipe repair, remodeling, and more.",
      features: ["Free estimates", "Honest pricing", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Jay", "North Santa Rosa County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Jay,+FL&output=embed",
    },
    {
      id: "cantonment",
      name: "Cantonment",
      slug: "cantonment",
      headline: "Plumber & Contractor in Cantonment, FL",
      description: "Spearhead Mechanical serves Cantonment with expert plumbing, HVAC, and remodeling services. Kitchen and bathroom renovations, pipe repair, and emergency plumbing.",
      features: ["Free estimates", "Residential & commercial", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Cantonment", "Bellview", "Ensley"],
      mapEmbedUrl: "https://www.google.com/maps?q=Cantonment,+FL&output=embed",
    },
    {
      id: "crestview",
      name: "Crestview",
      slug: "crestview",
      headline: "Plumber & Contractor in Crestview, FL",
      description: "Reliable plumbing and remodeling services in Crestview from Spearhead Mechanical. Bathroom remodels, water heaters, HVAC, and 24/7 emergency plumbing.",
      features: ["Free estimates", "Fast scheduling", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Crestview", "North Okaloosa County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Crestview,+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Estimate",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Estimate",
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
    emergencyService: "24/7 Emergency Service",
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
