// Text for the company pages at /codevora and /codevora/project.

export const CODEVORA_PATH = "/codevora";
export const CODEVORA_PROJECT_PATH = "/codevora/project";

export const codevora = {
  name: "Codevora",
  logo: "/brand/codevora-logo.svg",
  headline: "A university-based software firm in Islamabad that builds websites, mobile apps and AI-powered solutions.",
  intro:
    "We help businesses, startups and organisations turn their ideas into modern, reliable and easy-to-use digital products.",
  nav: [
    { id: "services", label: "Services" },
    { id: "team", label: "Team" },
    { id: "work", label: "Our Work" },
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

  // Fill in email and phone when ready; empty values are not shown.
  contactTitle: "Contact us",
  contact: { location: "Islamabad, Pakistan", email: "", phone: "" },
  homeLabel: "Back to Mudabbir",
};
