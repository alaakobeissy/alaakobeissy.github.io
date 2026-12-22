const PROJECTS = [
  {
    id: "tasali",
    logo: "tasali.png",
    icon: "ت",
    tag: "Arabic Game • Custom UI",
    title: "TASALI (تسالي)",
    shortDesc: "Arabic word & logic puzzle suite combining crosswords, missing word riddles, and number logic grids.",
    subtitle: "A rich Arabic mind-training suite combining crosswords, word search riddles & number logic grids",
    image: "TASALI-breif.png",
    meta: [
      { label: "APP", val: "Mobile Game" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "LANGUAGE", val: "Arabic (RTL)" },
      { label: "MY ROLE", val: "Flutter & UI Dev" },
      { label: "CATEGORY", val: "Puzzle / Logic" }
    ],
    previews: [
      { title: "Interactive Arabic Crosswords", desc: "Smooth grid navigation with dual horizontal and vertical clues." },
      { title: "Missing Word Riddle & Grid", desc: "Engaging word-search riddles designed natively for RTL play." },
      { title: "Color-Coded Number Logic", desc: "Visual number-logic grids with quick selection controls." }
    ],
    about: "TASALI is a clean, distraction-free Arabic mind-training suite designed for players who enjoy crosswords, word searches, and number logic puzzles. Every interaction—including a custom in-app keyboard—is engineered specifically for Arabic usability.",
    built: [
      { t: "Custom Arabic Game Keyboard", d: "Dedicated in-app keyboard optimized for fast gameplay input." },
      { t: "Multi-Game Logic Engine", d: "Supports crosswords, word riddles, and color-coded number grids." },
      { t: "Smart Hints & Eraser", d: "Instant clue switching, hints, and smooth mistake clearing." }
    ],
    features: [
      { icon: "⌨️", t: "Custom Keyboard", d: "Built for Arabic play" },
      { icon: "🧩", t: "Crosswords", d: "Horizontal & vertical clues" },
      { icon: "🔢", t: "Logic Grids", d: "Color-coded number puzzles" },
      { icon: "💡", t: "Smart Hints", d: "Instant solving help" },
      { icon: "🧹", t: "Eraser Tool", d: "Quick mistake clearing" },
      { icon: "↔️", t: "Full RTL UX", d: "Native Arabic flow" }
    ],
    challenges: [
      { ch: "The default system keyboard covered half the puzzle grid and slowed input.", sol: "Engineered a compact custom Arabic keyboard docked inside the game screen." },
      { ch: "Smoothly toggling focus across horizontal and vertical Arabic clues.", sol: "Built a directional grid controller supporting instant clue highlighting." }
    ],
    stack: ["Flutter", "Dart", "Custom UI", "Game Logic", "RTL UX"],
    info: [
      { k: "Category", v: "Mobile Game · Puzzles" },
      { k: "Language", v: "Arabic (Full RTL)" },
      { k: "Platform", v: "iOS & Android" }
    ]
  },
  {
    id: "ghandour",
    logo: "ghandour.png",
    icon: "G",
    tag: "Grocery • B2B & B2C",
    title: "Ghandour Market",
    shortDesc: "On-demand grocery delivery & comprehensive retail/wholesale marketplace (Maarkeh 24/7).",
    subtitle: "Ensuring continuous availability of fresh essentials, groceries, beverages & household supplies",
    image: "Ghandour-breif.png",
    meta: [
      { label: "MODEL", val: "B2B & B2C" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "SERVICE", val: "24/7 Delivery" },
      { label: "MY ROLE", val: "Flutter Developer" },
      { label: "CATEGORY", val: "Grocery / Retail" }
    ],
    previews: [
      { title: "Brand & Category Catalog", desc: "Fast browsing across major beverage and supermarket brands." },
      { title: "Wholesale Pack Pricing", desc: "Clear pack & unit pricing for both retail and bulk shoppers." },
      { title: "Instant Cart & Checkout", desc: "Real-time basket totals with address selection and fast submission." }
    ],
    about: "Ghandour Market is a comprehensive on-demand grocery and wholesale marketplace (Maarkeh 24/7) ensuring continuous availability of fresh essentials, beverages, and household supplies with doorstep express delivery.",
    built: [
      { t: "Brand & Category Filtering", d: "Quick search and category browsing optimized for mobile shopping." },
      { t: "Real-Time Basket Engine", d: "Instant pack/quantity updates with live total calculations." },
      { t: "Express Checkout Flow", d: "Simple address pinning and order submission for 24/7 dispatch." }
    ],
    features: [
      { icon: "🛒", t: "Supermarket Essentials", d: "Groceries & beverages" },
      { icon: "📦", t: "Wholesale Packs", d: "B2B & B2C ordering" },
      { icon: "🔄", t: "Real-Time Inventory", d: "Always up-to-date stock" },
      { icon: "🚚", t: "Express Delivery", d: "Fast logistics network" },
      { icon: "🕒", t: "24/7 Availability", d: "Continuous service" },
      { icon: "📍", t: "Address Saving", d: "Quick repeat checkout" }
    ],
    challenges: [
      { ch: "Serving both individual B2C shoppers and bulk B2B buyers in one clean UI.", sol: "Structured clear pack-based pricing and instant quantity controls inside the basket." }
    ],
    stack: ["Flutter", "Dart", "REST API", "E-Commerce", "State Management"],
    info: [
      { k: "Category", v: "Grocery · B2B & B2C" },
      { k: "Service", v: "24/7 Express Delivery" },
      { k: "Platform", v: "iOS & Android" }
    ]
  },
  {
    id: "sad",
    logo: "sad.png",
    icon: "S",
    tag: "B2B Logistics • Abidjan",
    title: "SAD — Wholesale Distribution",
    shortDesc: "B2B beverage supply-chain platform connecting brands, retail merchants, and delivery drivers.",
    subtitle: "Société Abidjanaise de Distribution (Abidjan, Ivory Coast)",
    image: "SAD-breif.png",
    meta: [
      { label: "APPS", val: "Merchant + Driver" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "CURRENCY", val: "CFA Pricing" },
      { label: "MY ROLE", val: "Lead Flutter Dev" },
      { label: "CATEGORY", val: "B2B Logistics" }
    ],
    previews: [
      { title: "Brand Directory & Promo Hub", desc: "Direct access to leading FMCG beverage brands and promotions." },
      { title: "Wholesale Bulk Crate Catalog", desc: "Crate-based ordering with CFA currency and tiered pricing." },
      { title: "Merchant GPS & Route Dispatch", desc: "Geolocation pinning and organized client lists for drivers." }
    ],
    about: "SAD streamlines wholesale beverage distribution across Abidjan, connecting major beverage brands, retail merchants, and fleet drivers with bulk crate ordering, tiered CFA pricing, and GPS route dispatch.",
    built: [
      { t: "Wholesale Ordering Engine", d: "Direct FMCG crate orders with tiered CFA pricing." },
      { t: "Client Geolocation & Dispatch", d: "GPS client lists helping drivers navigate efficiently." },
      { t: "Field-Ready Performance", d: "Responsive Flutter UI built for continuous daily operations." }
    ],
    features: [
      { icon: "📦", t: "Bulk Crate Orders", d: "Direct FMCG ordering" },
      { icon: "💰", t: "CFA Tiered Pricing", d: "Dynamic cart totals" },
      { icon: "📍", t: "GPS Dispatch", d: "Merchant location pinning" },
      { icon: "🚚", t: "Fleet Logistics", d: "Driver & route management" },
      { icon: "🔍", t: "Fast Catalog", d: "Instant brand filtering" },
      { icon: "🌍", t: "French Localized", d: "Built for Ivory Coast" }
    ],
    challenges: [
      { ch: "Drivers losing time locating retail shops without strict street addresses.", sol: "Integrated GPS geolocation pinning directly into merchant profiles and dispatch lists." }
    ],
    stack: ["Flutter", "Dart", "GPS / Maps", "REST API", "B2B Supply Chain"],
    info: [
      { k: "Category", v: "B2B Wholesale Logistics" },
      { k: "Region", v: "Abidjan, Ivory Coast" },
      { k: "Platform", v: "iOS & Android" }
    ]
  },
  {
    id: "nadaservices",
    logo: "nadaservices.png",
    icon: "N",
    tag: "Home Services • Platform",
    title: "NadaServices",
    shortDesc: "On-demand home repair and maintenance platform connecting users with certified pros.",
    subtitle: "Connecting homeowners & tenants with certified pros for plumbing, electrical & appliance repairs",
    image: "NadaServices-breif.png",
    meta: [
      { label: "APP", val: "Services Platform" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "FLOW", val: "Multi-Stage" },
      { label: "MY ROLE", val: "Flutter Developer" },
      { label: "CATEGORY", val: "Home Repair" }
    ],
    previews: [
      { title: "Service Category Selection", desc: "Clean browsing across plumbing, electrical, furniture, and gardening." },
      { title: "Detailed Issue Diagnostic", desc: "Multi-stage onboarding to specify exact appliance problems." },
      { title: "Active Repair Plan & Pros", desc: "Job tracker organizing planned, in-progress, and completed repairs." }
    ],
    about: "NadaServices connects homeowners and tenants with verified technicians for plumbing, electrical, and appliance repairs through guided issue diagnostics and an organized repair plan tracker.",
    built: [
      { t: "Multi-Stage Onboarding", d: "Step-by-step category and specific issue selection flow." },
      { t: "Repair Job Tracker", d: "Clear status dashboard tracking Not Started, In Progress, and Done jobs." },
      { t: "Direct Pro Dispatch", d: "Streamlined connection to certified electricians and plumbers." }
    ],
    features: [
      { icon: "🛠️", t: "Home Services", d: "Plumbing & electrical" },
      { icon: "✅", t: "Verified Techs", d: "Certified professionals" },
      { icon: "📋", t: "Diagnostic Flow", d: "Specific issue selection" },
      { icon: "📊", t: "Job Tracker", d: "Planned & done statuses" },
      { icon: "🏠", t: "Housing Profiles", d: "Tailored repair plans" },
      { icon: "⚡", t: "Direct Dispatch", d: "Fast pro booking" }
    ],
    challenges: [
      { ch: "Users often struggle to describe home repair issues clearly.", sol: "Designed a guided multi-stage diagnostic checklist before dispatching a pro." }
    ],
    stack: ["Flutter", "Dart", "UI/UX Flow", "Job Tracking", "REST API"],
    info: [
      { k: "Category", v: "On-Demand Home Services" },
      { k: "Workflow", v: "Diagnostic + Plan Tracker" },
      { k: "Platform", v: "iOS & Android" }
    ]
  },
  {
    id: "moviestar",
    logo: "moviestar.png",
    icon: "M",
    tag: "Trivia Game • Cinema",
    title: "MovieStar",
    shortDesc: "Classic cinema trivia and vintage film quiz game spanning 100 years of movie history (1920–2020).",
    subtitle: "Test your cinema mastery across historic movie decades, iconic vintage posters & directors",
    image: "Moviestar-breif.png",
    meta: [
      { label: "APP", val: "Trivia Game" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "HISTORY", val: "1920s–2020s" },
      { label: "MY ROLE", val: "Flutter & Game Dev" },
      { label: "CATEGORY", val: "Entertainment" }
    ],
    previews: [
      { title: "Decade Selection (1920s–2020s)", desc: "Time-travel through a full century of iconic cinema history." },
      { title: "Curated Film Posters Grid", desc: "Pick 3 classic films to unlock a customized trivia round." },
      { title: "Timed Cinema Trivia Challenge", desc: "45 challenging questions with countdown timer and score tracking." }
    ],
    about: "MovieStar is a classic cinema trivia game that lets players explore 100 years of film history (1920–2020), pick curated vintage film posters, and compete through 45 timed trivia questions.",
    built: [
      { t: "Decade & Poster Selector", d: "Interactive visual grids for decades and vintage film selection." },
      { t: "Timed Quiz Engine", d: "Countdown timer, progress bar, and live correct-answer tracking." },
      { t: "French Cinema Content", d: "Curated historic questions and multiple-choice mechanics." }
    ],
    features: [
      { icon: "🎬", t: "100-Year History", d: "1920s to 2020s decades" },
      { icon: "🖼️", t: "Vintage Posters", d: "Curated film grids" },
      { icon: "⏱️", t: "Timed Quiz", d: "Live countdown challenge" },
      { icon: "🏆", t: "45 Levels", d: "Progress & score tracker" },
      { icon: "🇫🇷", t: "French Trivia", d: "Classic cinema focus" },
      { icon: "📱", t: "Smooth UX", d: "Responsive game screens" }
    ],
    challenges: [
      { ch: "Keeping players engaged across 45 consecutive trivia questions.", sol: "Added visual poster selection, timed cooldowns, and a real-time progress bar." }
    ],
    stack: ["Flutter", "Dart", "Game Logic", "Timer & State", "UI Design"],
    info: [
      { k: "Category", v: "Trivia & Quiz Game" },
      { k: "Content", v: "100 Years of Cinema" },
      { k: "Platform", v: "iOS & Android" }
    ]
  },
  {
    id: "megabrands",
    logo: "megabrands.png",
    icon: "MB",
    tag: "E-Commerce • Fashion",
    title: "MegaBrands Outlet",
    shortDesc: "Luxury fashion and lifestyle e-commerce app with curated global brands and instant checkout.",
    subtitle: "Authentic high-end collections, curated international brands & seamless checkout",
    image: "megabrands-breif.png",
    meta: [
      { label: "APP", val: "E-Commerce" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "DELIVERY", val: "3-Day Regional" },
      { label: "MY ROLE", val: "Flutter Developer" },
      { label: "CATEGORY", val: "Fashion Retail" }
    ],
    previews: [
      { title: "Brand Directory & Filtering", desc: "Side-drawer navigation across top international fashion labels." },
      { title: "Curated Feed & Discovery", desc: "Clean Men/Women feeds highlighting discounted authentic collections." },
      { title: "Product Details & Add to Cart", desc: "Dynamic size, variant, and quantity selectors with instant cart." }
    ],
    about: "MegaBrands Outlet delivers a smooth mobile shopping experience for authentic international fashion brands, featuring curated discovery feeds, dynamic size/variant selection, and fast 3-day regional delivery.",
    built: [
      { t: "Brand Drawer & Discovery", d: "Fast filtering across brands like Nike, Adidas, Puma, Lacoste, and more." },
      { t: "Variant & Size Selector", d: "Dynamic EU/US sizing and quantity pickers with live stock updates." },
      { t: "Instant Add-to-Cart", d: "Streamlined product detail pages designed for high mobile conversion." }
    ],
    features: [
      { icon: "👟", t: "Authentic Brands", d: "Curated global labels" },
      { icon: "📏", t: "Size Selector", d: "Dynamic variants & qty" },
      { icon: "🛍️", t: "Curated Feeds", d: "Men, Women & Kids" },
      { icon: "🏷️", t: "Outlet Discounts", d: "Clear compare-at pricing" },
      { icon: "🚚", t: "3-Day Delivery", d: "Fast regional shipping" },
      { icon: "⚡", t: "Instant Cart", d: "Seamless checkout UX" }
    ],
    challenges: [
      { ch: "Organizing large catalogs of multi-brand shoes and apparel on small screens.", sol: "Combined a quick-access brand drawer with clean two-column product grids." }
    ],
    stack: ["Flutter", "Dart", "E-Commerce", "REST API", "Mobile UX"],
    info: [
      { k: "Category", v: "Fashion E-Commerce" },
      { k: "Delivery", v: "3-Day Regional" },
      { k: "Platform", v: "iOS & Android" }
    ]
  },
  {
    id: "kalimat",
    logo: "kalimat.png",
    icon: "K",
    tag: "NGO • Education (iPadOS)",
    title: "KALIMAT NGO",
    shortDesc: "Youth & talent development platform for STEM, robotics, coding, and special education.",
    subtitle: "Empowering young generations through STEM, Robotics, Coding & Special Education",
    image: "kalimat-breif.png",
    meta: [
      { label: "APP", val: "NGO & Education" },
      { label: "PLATFORMS", val: "iPadOS · iOS" },
      { label: "FOUNDED", val: "Est. 2010" },
      { label: "MY ROLE", val: "iOS / Flutter Dev" },
      { label: "CATEGORY", val: "EdTech / NGO" }
    ],
    previews: [
      { title: "Student & Staff Login", desc: "Dedicated secure access tailored for tablet and mobile users." },
      { title: "STEM & Coding Programs", desc: "Structured directory for E-Robot, Chess, STEAM, and Code classes." },
      { title: "Class Schedule & Levels", desc: "Real-time workshop timings, levels, and multi-profile student tracking." }
    ],
    about: "Built for Kalimat NGO (Lebanese Association for Ability Development, founded 2010), this tablet- and mobile-optimized app supports STEM, robotics, AI, and special education programs with multi-profile student schedules.",
    built: [
      { t: "Multi-Profile Management", d: "Supports multiple student profiles and levels under one account." },
      { t: "Real-Time Class Schedules", d: "Clear weekly views of workshop days, start times, and end times." },
      { t: "iPadOS & iOS Layouts", d: "Responsive design optimized specifically for classroom tablets." }
    ],
    features: [
      { icon: "🤖", t: "STEM & Robotics", d: "E-Robot, STEAM & Code" },
      { icon: "♟️", t: "Logic Programs", d: "Chess & problem solving" },
      { icon: "👥", t: "Multi-Profile", d: "Manage multiple students" },
      { icon: "📅", t: "Live Schedules", d: "Class times & levels" },
      { icon: "📱", t: "iPadOS Ready", d: "Tablet-first layouts" },
      { icon: "💛", t: "Special Education", d: "Ability development focus" }
    ],
    challenges: [
      { ch: "Designing an accessible educational schedule UI readable on both iPads and iPhones.", sol: "Created responsive card layouts tuned for tablet classroom environments." }
    ],
    stack: ["iOS & iPadOS", "Flutter", "EdTech", "Multi-Profile", "Scheduling"],
    info: [
      { k: "Organization", v: "Kalimat NGO (Est. 2010)" },
      { k: "Focus", v: "STEM & Special Education" },
      { k: "Platform", v: "iPadOS & iOS" }
    ]
  },
  {
    id: "guideme",
    logo: "guideme.png",
    icon: "GM",
    tag: "EdTech • Tutoring App",
    title: "GuideMe",
    shortDesc: "Academic tutoring and session booking app connecting students, teachers, and coordinators.",
    subtitle: "Seamless academic support connecting Students, Teachers & Coordinators (CIS College & HOPES-LEB)",
    image: "GuideMe-breif.png",
    meta: [
      { label: "APP", val: "Session Booking" },
      { label: "PLATFORMS", val: "iOS · Android" },
      { label: "WORKFLOW", val: "Multi-Role" },
      { label: "MY ROLE", val: "Mobile Developer" },
      { label: "CATEGORY", val: "Academic EdTech" }
    ],
    previews: [
      { title: "Major & Course Selection", desc: "Clean browsing across Technology, Business, and academic courses." },
      { title: "Instructor & Date Booking", desc: "Interactive calendar allowing students to pick available tutoring dates." },
      { title: "Approval & Session Tracking", desc: "Color-coded status tracking across Coordinator and Teacher approvals." }
    ],
    about: "GuideMe powers academic tutoring support for CIS College and HOPES-LEB, connecting students, instructors, and coordinators through calendar-based session booking and multi-role approval tracking.",
    built: [
      { t: "Interactive Booking Calendar", d: "Students select majors, instructors, and available dates effortlessly." },
      { t: "Multi-Role Approval Flow", d: "Tracks Approved, Coordinator Approved, Teacher Approved, and Rejected states." },
      { t: "Session Reports & History", d: "Logs course dates, timings, and feedback reports per session." }
    ],
    features: [
      { icon: "📚", t: "Course Selection", d: "Technology & Business" },
      { icon: "📅", t: "Calendar Booking", d: "Pick dates & instructors" },
      { icon: "✅", t: "Multi-Role Approval", d: "Teacher & Coordinator" },
      { icon: "📝", t: "Session Reports", d: "Track completed hours" },
      { icon: "⭐", t: "Quality Ratings", d: "Tutoring feedback" },
      { icon: "👥", t: "3 User Roles", d: "Student, Teacher, Coord." }
    ],
    challenges: [
      { ch: "Coordinating session approvals smoothly between students, teachers, and admins.", sol: "Implemented clear color-coded status indicators inside the session tracker." }
    ],
    stack: ["Flutter", "iOS", "Calendar UX", "Multi-Role Auth", "EdTech"],
    info: [
      { k: "Partners", v: "CIS College & HOPES-LEB" },
      { k: "Category", v: "Academic Tutoring" },
      { k: "Platform", v: "iOS & Android" }
    ]
  }
];
