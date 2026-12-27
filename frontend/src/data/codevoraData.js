// Text for the company pages at /codevora and /codevora/project.

export const CODEVORA_PATH = "/codevora";
export const CODEVORA_PROJECT_PATH = "/codevora/project";

export const codevora = {
  name: "Codevora",
  logo: "/brand/codevora-logo-dark.svg",
  headline: "A university-based software firm in Islamabad that builds websites, mobile apps and AI-powered solutions.",
  intro:
    "We help businesses, startups and organisations turn their ideas into modern, reliable and easy-to-use digital products.",
  heroTitle: "Your ideas, built into digital products",
  heroCta: "Get started",
  talkCta: "Let's talk",
  screenshot: "/brand/mudabbir-reader.png",
  screenshotAlt: "The Quran reader in Mudabbir, built by Codevora",
  heroStat: { value: "6,236", label: "ayaat in the Quran reader we built for Mudabbir" },
  heroPoints: ["Websites", "Online stores", "Android and iOS apps", "Chatbots and automation"],

  nav: [
    { id: "services", label: "Services" },
    { id: "team", label: "Team" },
    { id: "work", label: "Our Work" },
    { id: "pricing", label: "Pricing" },
    { id: "contact", label: "Contact" },
  ],

  servicesTitle: "Our services",
  services: [
    { id: "web", title: "Web development", text: "Responsive websites, online stores and web applications." },
    { id: "mobile", title: "Mobile apps", text: "User-friendly apps for Android and iOS." },
    {
      id: "ai",
      title: "AI solutions",
      text: "Chatbots, automation and data-driven tools that save time and support better decisions.",
    },
  ],

  servicesLead: "Three things we build, for businesses, startups and organisations.",
  processTitle: "How we work",
  process: [
    { title: "Listen", text: "We talk through your idea, your users and what success looks like." },
    { title: "Design", text: "We sketch the screens and agree on them with you before building." },
    { title: "Build", text: "We develop in small steps, so you can see progress and give feedback." },
    { title: "Launch", text: "We test, release and help you get started." },
  ],

  teamTitle: "Our team",
  team: [{ name: "Zain Ali", role: "Lead" }, { name: "Ehtisham Hussain" }, { name: "Waleed Ahmad" }],

  workTitle: "Our work",
  detailsLabel: "Details",
  backToWork: "Back to our work",
  notFound: "That project could not be found.",
  projects: [
    {
      id: "mudabbir",
      name: "Mudabbir",
      summary: "A platform for studying the Quran by subject.",
      about:
        "Mudabbir: Subject Specific Study of Quran al-Hakeem is a university final-year project. It is a web platform for studying the Quran by subject, not only surah by surah.",
      status: "In development",
      working: [
        "Quran reader in Arabic with Urdu and English, by Surah or Parah",
        "Email and Google accounts with email verification and password reset",
      ],
      inProgress: [
        "Subjects, a short course and duroos, which currently show sample data",
        "AI-generated summaries and khutbaat with citations",
      ],
      stack: ["React", "Vite", "Tailwind CSS", "FastAPI", "Oracle Database"],
      href: "/",
      cta: "Visit Mudabbir",
    },
  ],

  // Everything below in [square brackets] is waiting for real information.
  // Replace it before this page goes live.
  empowerTitle: "From first idea to working product",
  stats: [
    { value: "[Years]", label: "Experience" },
    { value: "[Number]", label: "Projects delivered" },
  ],

  showcaseTitle: "See what we are building",
  showcaseCta: "Read more",

  pricingTitle: "Pricing plans that grow with your business",
  billing: { monthly: "Monthly", yearly: "Yearly" },
  includesLabel: "What you get",
  planCta: "Pick this plan",
  plans: ["1", "2", "3"].map((n) => ({
    name: `[Plan ${n} name]`,
    monthly: "[Price]",
    yearly: "[Price]",
    features: ["[Feature]", "[Feature]", "[Feature]", "[Feature]"],
    featured: n === "2",
  })),

  clientsTitle: "What our clients think about our services",
  quotes: [
    { text: "[Client quote]", name: "[Client name and company]" },
    { text: "[Client quote]", name: "[Client name and company]" },
  ],
  clientStat: { value: "[Percent]", label: "of clients recommend us" },

  ctaTitle: "Ready to work with us?",

  // Fill in email and phone when ready; empty values are not shown.
  contactTitle: "Contact us",
  contact: { location: "Islamabad, Pakistan", email: "", phone: "" },
  homeLabel: "Back to Mudabbir",
};
