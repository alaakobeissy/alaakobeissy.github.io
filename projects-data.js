{
  id: "ghandour",
  title: "Ghandour Market",
  tag: "Delivery · Grocery",
  logo: "logos/ghandour.png", // مسار اللوغو
  apps: "B2B & B2C",
  platforms: "Android · iOS",
  language: "AR · EN",
  role: "Flutter Dev",
  type: "Freelance Project",
  year: "2026",
  shortDesc: "On-demand grocery delivery & wholesale marketplace.",
  fullDesc: "Ensuring continuous availability of fresh essentials, groceries, beverages & household supplies.\nBuilt for both retail customers and wholesale buyers with real-time inventory and express checkout.",
  whatIBuilt: [
    { title: "Catalog & Pack Pricing", desc: "Dynamic unit & wholesale crate pricing" },
    { title: "Express Checkout", desc: "Streamlined cart and order confirmation flow" },
    { title: "State Management", desc: "Clean Provider architecture for real-time cart updates" }
  ],
  features: [
    { icon: "🛒", title: "Live Cart", desc: "Instant quantity & total updates" },
    { icon: "📦", title: "Wholesale Packs", desc: "B2B & B2C ordering modes" },
    { icon: "🌍", title: "Arabic & English", desc: "Full RTL support" }
  ],
  challenges: [
    {
      challenge: "Handling both individual retail items and bulk wholesale packs inside the same cart smoothly.",
      solution: "Structured a unified cart model with dynamic pricing rules managed cleanly via Provider."
    },
    {
      challenge: "Keeping product browsing fast with large grocery catalogs and multiple categories.",
      solution: "Optimized image caching, lazy-loaded category grids, and responsive pagination."
    }
  ],
  stack: ["Flutter", "Dart", "Provider", "REST API", "Firebase"]
}
