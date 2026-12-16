export const profile = {
  name: "Sagar Soneji",
  title: "Flutter & Android Developer",
  subtitle: "Building production mobile apps with Flutter, native Android & modern AI workflows",
  location: "Bhavnagar, Gujarat",
  email: "sagarsoneji999@gmail.com",
  linkedin: "https://www.linkedin.com/in/sagar-soneji-41b985378",
  github: "https://github.com/sonejisagar",
  playStore: "https://play.google.com/store/apps/developer?id=Sagar+Soneji",
  summary:
    "MCA graduate and Mobile Developer (Flutter & Android) with 6 live production apps & games on Google Play Store. I specialize in building fast, scalable mobile apps and games with Flutter, native Android, Generative AI, AdMob & Google Play Billing subscriptions, and running Google & Meta Ads growth campaigns.",
  about:
    "I take apps from idea to Play Store on my own: product design, Flutter and native Android code, AI features with Gemini and FLUX, backends on Firebase and Cloudflare Workers, and the monetization and ad campaigns that follow launch. I care about apps that open fast, stay crash-free, and are easy to use.",
  introTerminal: [
    "> role: Flutter & Android Developer",
    "> mindset: Product Engineer & Problem Solver",
    "> focus: Flutter, Dart, Android, Gemini AI",
    "> status: 6 Apps & Games Shipped on Google Play",
  ],
};

export const skills = [
  {
    group: "Mobile Development",
    items: ["Flutter", "Dart", "Android (Java)", "Android Studio", "Kotlin (Basic)", "REST APIs", "Provider"],
  },
  {
    group: "AI Tools & Agents",
    items: ["Antigravity", "Gemini API", "fal.ai (FLUX.1)", "Virtual Try-On (VTON)", "Claude", "Cursor", "AI Agent Workflows"],
  },
  {
    group: "Cloud & Backend",
    items: ["Firebase Firestore", "Firebase Crashlytics", "Firebase Cloud Messaging (FCM)", "Google Cloud", "Cloudflare Workers", "MySQL"],
  },
  {
    group: "Web & Other",
    items: ["PHP", "HTML", "CSS", "JavaScript", "Unity", "C#"],
  },
  {
    group: "Monetization, Ads & Growth",
    items: [
      "Google Ads (App Campaigns)",
      "Meta Ads (Facebook & Instagram)",
      "Google AdMob Integration",
      "Google Play Billing",
      "In-App Subscriptions & IAP",
      "Banner, Interstitial & Rewarded Ads",
    ],
  },
  {
    group: "Tools & Deployment",
    items: ["Git", "GitHub", "GitHub Actions (CI/CD)", "Google Play Console", "Firebase Remote Config", "In-App Updates", "VS Code"],
  },
];

export const projects = [
  {
    title: "Doc2Contact: Contact Scanner",
    tagline: "Instant Document OCR & Phonebook Synchronization",
    icon: "/projects/doc2contact.webp",
    downloads: "100+",
    badge: "100+ Downloads",
    rating: "4.8",
    reviews: 23,
    playStore: "https://play.google.com/store/apps/details?id=com.sagarsoneji.doc2contact",
    stack: ["Flutter", "Dart", "Gemini AI", "Google Cloud", "AdMob", "Play Billing", "Google Play"],
    description:
      "Built and published a production Flutter app on Google Play Store that uses Gemini AI to extract contact details (names & phone numbers) from photos, scanned documents, PDFs, Excel, and Word files — and saves them directly to the phone's contacts with a single tap.",
    highlights: [
      "Published on Google Play Store with zero-crash production architecture",
      "Sub-second AI OCR response times via Cloudflare Workers edge proxy & Gemini 1.5 Flash",
      "Multi-format document intelligence engine supporting PDF, Excel (.xlsx), Word (.docx), and high-res images",
      "Full productivity workflow: 1-Tap phonebook save, duplicate contact detection, and CSV / Excel / PDF exports",
      "Integrated Google AdMob (banner, app open, interstitial, rewarded) & Google Play Billing Pro subscriptions",
    ],
  },
  {
    title: "LinkPulse - Smart Links & Bio Pages",
    tagline: "Creator Bio Pages, Smart Short Links & 4K QR Studio",
    icon: "/projects/linkpulse.webp",
    downloads: "100+",
    badge: "100+ Downloads",
    rating: "5.0",
    reviews: 13,
    playStore: "https://play.google.com/store/apps/details?id=com.sagarsoneji.linkpulse",
    stack: ["Flutter", "Dart", "Firebase", "Cloudflare Workers", "Google Play"],
    description:
      "Built and published a production Flutter app on Google Play Store featuring creator Link-in-Bio profiles, smart URL shortening with custom aliases, high-resolution QR code studio, and real-time click analytics — completely 100% ad-free with a modern Electric Violet aesthetic.",
    highlights: [
      "Published on Google Play Store with 100% ad-free, distraction-free productivity",
      "Creator Link-in-Bio: Claim custom @username profiles with customizable glassmorphic themes",
      "Smart URL Shortener & QR Studio: Custom alias links with sub-second redirect & high-res QR code export",
      "Real-time click analytics dashboard tracking visits, referring devices, platforms, and locations",
      "Scalable backend architecture with Flutter, Firebase Firestore, and Cloudflare Workers proxy",
    ],
  },
  {
    title: "LTO Exam Reviewer 2026 Tagalog",
    tagline: "Offline Driving Exam Reviewer, Timed Mock Tests & Road Signs",
    icon: "/projects/ltoexamcoach.webp",
    downloads: "50+",
    badge: "50+ Downloads",
    playStore: "https://play.google.com/store/apps/details?id=com.ltoexamcoach.philippines",
    stack: ["Flutter", "Dart", "Provider", "Firebase Crashlytics", "Google AdMob", "Offline-First", "Google Play"],
    description:
      "Engineered and published an offline-first reviewer and test preparation mobile app on Google Play Store for Filipino driver's license applicants. Features 150+ categorized exam questions, realistic timed mock exams with pass/fail benchmarks, 45+ vector road signs, and targeted mistake remediation.",
    highlights: [
      "Published on Google Play Store with 100% offline-first local storage architecture and 0-crash stability",
      "Realistic Timed Mock Exams with 20-min countdown timer, vehicle filtering (Car / Motorcycle), and 80% passing benchmark",
      "Interactive 45+ Road Signs Catalog rendered in high-resolution custom Canvas vector graphics (DPWH standards)",
      "Targeted Mistake Bank & Bookmark remediation engine for auto-tracking incorrect answers & difficult questions",
      "Integrated Firebase Analytics, Crashlytics, Google AdMob, local notification study reminders & in-app updates",
    ],
  },
  {
    title: "MerchMock - T-Shirt & Apparel Design Studio",
    tagline: "AI Fashion Models, Virtual Try-On & Realistic Apparel Mockups",
    icon: "/projects/merchmock.webp",
    downloads: "100+",
    badge: "100+ Downloads",
    rating: "4.6",
    reviews: 14,
    playStore: "https://play.google.com/store/apps/details?id=com.merchmock.tshirt.design.studio",
    stack: ["Flutter", "Dart", "fal.ai (FLUX.1)", "Virtual Try-On (VTON)", "Gemini AI", "AdMob", "Play Billing"],
    description:
      "Built and published a professional apparel mockup studio on Google Play Store. Features photorealistic AI fashion models, seamless virtual try-on technology that drapes custom garments on user photos, realistic fabric texture simulation, and 2000×2000 HD studio exports.",
    highlights: [
      "Published on Google Play Store with studio-grade production architecture & zero-crash performance",
      "Photorealistic AI Fashion Models: Generates male & female models in studio, street, and cyberpunk vibes via FLUX.1 neural image synthesis",
      "AI Virtual Try-On (VTON): Real-time neural try-on engine draping user-designed garments onto custom uploaded photos and selfies",
      "Realistic Fabric Engine: Advanced shadow-map blending, natural fabric drape, folds, and dual-layer logo/text positioning with Google Fonts",
      "Monetization & Merch Suite: 2000×2000 HD PNG exports, Gemini AI slogans, AdMob & Google Play Billing subscriptions",
    ],
  },
  {
    title: "Ring Lock: Number Puzzle",
    tagline: "Tactile Concentric Ring Timing & Mental Math Puzzle Game",
    icon: "/projects/ringlock.webp",
    downloads: "10+",
    badge: "10+ Downloads",
    playStore: "https://play.google.com/store/apps/details?id=com.sagardev.ringlock.puzzle",
    stack: ["Flutter", "Dart", "CustomPainter", "AudioPlayers", "AdMob", "Play Billing", "Offline-First"],
    description:
      "Built and published an offline-first tactile brain game on Google Play Store where sharp timing meets mental math. Watch concentric number rings rotate around a central dial and lock numbers under the marker across 100 handcrafted levels and daily challenges.",
    highlights: [
      "Published on Google Play Store with 100% offline-first gameplay and zero-crash production architecture",
      "Dual Goal Modes (Match & Sum) across 3 to 5 concentric rotating rings with decoy, accelerating & reversing modifiers",
      "100 Handcrafted Levels across 4 evolving visual eras with 3-star speed and accuracy scoring",
      "Daily Escalating Puzzles & 7-Day Streak System with weekly missions, streak freezes & synthesized mechanical SFX",
      "High-FPS CustomPainter rendering, magnetic tap precision, AdMob integration & Google Play Billing support",
    ],
  },
  {
    title: "Merge Shot: 2048 Number Puzzle",
    tagline: "Fast-Paced 120Hz Number Shooter & Chain-Merge Puzzle Game",
    icon: "/projects/mergeshot.webp",
    downloads: "100+",
    badge: "100+ Downloads",
    playStore: "https://play.google.com/store/apps/details?id=com.sagar.mergeshot.numberpuzzle2048",
    stack: ["Flutter", "Dart", "120Hz Physics", "AudioPlayers", "AdMob", "Play Billing", "Offline-First"],
    description:
      "Built and published a fast-paced 2048 number-shooting and merging puzzle game on Google Play Store with ultra-smooth 120Hz physics and explosive chain-reaction combos. Features 4 game modes, tactical power-ups, dual visual themes, and offline play.",
    highlights: [
      "Published on Google Play Store with 100% offline play, lightweight footprint, and smooth 120Hz physics",
      "4 Game Modes: Classic Endless, Level Progression (50+ stages), Chaos Hard Mode & seeded Daily Challenges",
      "Cascading Chain-Combo Engine with lane modifiers (2x score multipliers, coin bonuses) and special tiles",
      "Tactical Power-Ups (Hammer, Swap, Bomb) paired with Dark Slate and Minimalist Paper themes",
      "Integrated Google AdMob rewarded boosts, Google Play Billing (IAP & ad-free support), crisp SFX & missions",
    ],
  },
  {
    title: "CollexaHub - College Event Management App",
    tagline: "End-to-End Event Discovery & Registration Platform",
    stack: ["Java", "Android Studio", "Firebase", "FCM"],
    description:
      "Built an end-to-end native Android application for creating and managing college events, with registration support for both individual and team participation.",
    highlights: [
      "Full-lifecycle native Android architecture built in Java & Android Studio",
      "Real-time push notifications using Firebase Cloud Messaging (FCM) with 99%+ delivery reliability",
      "Comprehensive admin dashboard for event creation, registration management, and attendance tracking",
      "Personalized event discovery engine with category and interest-based filtering",
    ],
  },
  {
    title: "Shamballa - Spiritual Platform",
    tagline: "Full-Stack Web Platform & Donation Management",
    stack: ["PHP", "HTML", "CSS", "MySQL"],
    description:
      "Developed a dynamic full-stack web platform with donation flows, content publishing, and admin management capabilities.",
    highlights: [
      "Donation and payment handling workflows",
      "Admin tools for users, content, and records",
      "Secure data persistence in MySQL",
    ],
  },
  {
    title: "Cube Runner - 3D Endless Runner",
    tagline: "Physics-Based Endless Runner Game",
    stack: ["Unity", "C#"],
    description:
      "Designed and developed an endless runner game with dynamic difficulty scaling and responsive controls.",
    highlights: [
      "Physics-based movement mechanics",
      "Obstacle generation engine",
      "Collision and scoring systems",
    ],
  },
];

export const experience = [
  {
    role: "Android Developer Intern",
    company: "BrainyBeam Technologies Pvt. Ltd.",
    duration: "Jan 2026 - Apr 2026",
    points: [
      "Developed CollexaHub from concept to deployment-ready implementation.",
      "Built an admin panel supporting event creation, student registration, and history management.",
      "Integrated Firebase Cloud Messaging for instant event notifications.",
      "Implemented interest-based filtering for relevant event recommendations.",
    ],
  },
];

export const education = [
  "MCA - Sardar Patel University (2024 - 2026)",
  "BCA - MKBU University (2021 - 2024)",
];

// Derived from the projects above, so the hero stats stay in sync with the app cards.
const liveApps = projects.filter((project) => project.playStore);

export const playStoreStats = {
  apps: liveApps.length,
  downloads: `${liveApps.reduce((sum, app) => sum + (parseInt(app.downloads, 10) || 0), 0)}+`,
};

export const overviewStats = [
  {
    value: String(playStoreStats.apps),
    label: "Apps & Games",
    sub: "Live on Play Store",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    value: playStoreStats.downloads,
    label: "Active Downloads",
    sub: "Google Play Store",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    value: "10+",
    label: "Core Technologies",
    sub: "Flutter, AI & Cloud",
    accent: "from-purple-500 to-indigo-500",
  },
  {
    value: "99.9%",
    label: "Crash-Free Rate",
    sub: "Production Architecture",
    accent: "from-amber-500 to-orange-500",
  },
];
