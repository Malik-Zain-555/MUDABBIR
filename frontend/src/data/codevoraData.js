// Text for the company pages at /trio-ai and /trio-ai/project.

export const CODEVORA_PATH = "/trio-ai";
export const CODEVORA_PROJECT_PATH = "/trio-ai/project";

export const codevora = {
  name: "Trio AI Solutions",
  logo: "/brand/trio-ai-solutions-logo.svg",
  headline: "A university-based software firm in Islamabad that builds websites, mobile apps, databases and AI-powered solutions.",
  intro:
    "We help businesses, startups and organisations turn their ideas into modern, reliable and easy-to-use digital products.",
  heroLabel: "Software company",
  heroTitle: "Your ideas, built into",
  // One per hero picture: the headline word and the label under the picture.
  heroSlides: [
    { id: "web", word: "websites", caption: "Web development" },
    { id: "mobile", word: "mobile apps", caption: "Mobile apps" },
    { id: "ai", word: "AI solutions", caption: "AI solutions" },
    { id: "db", word: "databases", caption: "Database design and handling" },
  ],
  // One photo per service, used by the carousel and the service cards. Openly
  // licensed (CC0), so no credit is needed.
  photos: {
    web: { src: "/company/web.jpg", alt: "A designer working on a website at a desk" },
    mobile: { src: "/company/mobile.jpg", alt: "A smartphone showing a screen full of apps" },
    ai: { src: "/company/ai.jpg", alt: "A service robot holding a tablet" },
    db: { src: "/company/db.jpg", alt: "A woman with a laptop beside server racks" },
  },
  carouselLabel: "Our services in pictures",
  previousLabel: "Previous picture",
  nextLabel: "Next picture",
  // The first of the service cards: our own project.
  projectCard: {
    projectId: "mudabbir",
    title: "Mudabbir",
    text: "Our project: a web platform for studying the Quran by subject.",
    logo: "/brand/mudabbir-emblem.png",
    photo: "/hero/subject-study-1.jpg",
  },
  heroCta: "Get in touch",
  learnMore: "Learn more",
  talkCta: "Let's talk",
  talkTitle: "How would you like to reach us?",
  callLabel: "Call",
  emailLabel: "Email",
  closeLabel: "Close",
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
    {
      id: "db",
      title: "Database design and handling",
      text: "Database design, setup and management that keeps your data organised, secure and easy to use.",
    },
  ],

  // What each service includes, listed under "Our team". "Learn more" links here.
  serviceDetailsTitle: "What each service provides",
  serviceDetails: {
    web: [
      { name: "Business websites", text: "Pages that present your company, services and contact details." },
      { name: "Online stores", text: "Product listings, a cart and order handling." },
      { name: "Web applications", text: "Systems with user accounts, such as portals and dashboards." },
      { name: "Responsive design", text: "Layouts that work on phones, tablets and desktops." },
    ],
    mobile: [
      { name: "Android and iOS apps", text: "Apps for both kinds of phone." },
      { name: "Screen design", text: "Screens that are clear and easy to use." },
      { name: "Accounts", text: "Sign-up and secure sign-in." },
      { name: "Connected to your data", text: "Apps that work with your website and database." },
    ],
    ai: [
      { name: "Chatbots", text: "Assistants that answer common questions." },
      { name: "Automation", text: "Tools that take over repetitive tasks and save time." },
      { name: "Data-driven tools", text: "Reports and suggestions that support better decisions." },
      { name: "AI inside your product", text: "Smart features added to a website or app." },
    ],
    db: [
      { name: "Database design", text: "Tables and relationships planned around your information." },
      { name: "Setup", text: "The database installed locally or in the cloud." },
      { name: "Data loading", text: "Your existing data checked and moved in." },
      { name: "Management", text: "Keeping the data organised, secure and easy to use." },
    ],
  },

  teamTitle: "Our team",
  responsibilitiesLabel: "Responsibilities",
  team: [
    {
      name: "Zain Ali",
      role: "Team Leader & Developer",
      photo: "/brand/team/zain-ali.png",
      degree: "BS Computer Science",
      university: "Riphah International University, Islamabad",
      phone: "+92 326 6295094",
      email: "57113@students.riphah.edu.pk",
      work: [
        "Team lead: task distribution, timelines and supervisor deliverables",
        "Full-stack development of the core web portal",
        "Integration of the Gen AI engine, database and semantic search into one web platform",
        "Khutba generation with Gen AI: a RAG-grounded pipeline for scholar-verified content",
        "Semantic similarity search in the web application",
      ],
    },
    {
      name: "Waleed Ahmad",
      role: "Developer",
      photo: "/brand/team/waleed-ahmad.png",
      degree: "BS Computer Science",
      university: "Riphah International University, Islamabad",
      phone: "+92 312 5494970",
      email: "56336@students.riphah.edu.pk",
      work: [
        "Design, implementation and management of the Mudabbir database",
        "Quranic verse data and embeddings for semantic similarity search and ranking",
        "Subject assessment and micro-credential courses modules",
        "NLP techniques to process and analyse textual research data",
      ],
    },
    {
      name: "Ehtisham Hussain",
      role: "Developer",
      photo: "/brand/team/ehtisham-hussain.png",
      degree: "BS Computer Science",
      university: "Riphah International University, Islamabad",
      phone: "+92 316 5366937",
      email: "56305@students.riphah.edu.pk",
      work: [
        "The Mudabbir mobile application in React Native, integrated with backend services",
        "AI summaries of relevant Quranic verses and Tafsir",
      ],
    },
  ],

  profilesTitle: "Developer's profile",
  supervisorTitle: "Project supervisor",
  membersTitle: "Team members",
  contributionsLabel: "Contributions",

  workTitle: "Our work",
  detailsLabel: "Details",
  backToWork: "Back to our work",
  notFound: "That project could not be found.",
  projects: [
    {
      id: "mudabbir",
      name: "Mudabbir",
      fullName: "Subject-Specific Study of the Quran al-Hakeem",
      emblem: "/brand/mudabbir-emblem.png",
      summary:
        "A web-based Quranic learning platform that enables learners to explore the Quran through different subjects, study relevant Ayaat with Urdu and English translations, and follow structured, subject-based learning courses.",
      tags: ["Final-year project", "Riphah International University"],
      highlights: [
        "Explore Quranic subjects and study related Ayaat",
        "Read the Quran with Urdu and English translations",
        "Learn through structured courses based on various topics",
        "Secure authentication through email and Google accounts",
      ],
      supervisor: {
        name: "Dr Muhammad Sajid Qureshi",
        title: "Assistant Professor (Computer Science)",
        faculty: "Faculty of Computing, Riphah International University, Islamabad",
        photo: "/brand/team/sajid-qureshi.png",
        phone: "+92 336 5880079",
        email: "sajid.qureshi@riphah.edu.pk",
        work: [
          "Conception of the project idea",
          "Review of the software design and database design",
          "Verification and formatting of the course material",
          "Preparation and verification of the test-question repository",
          "Review of the documentation",
        ],
      },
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

  ctaTitle: "Ready to work with us?",

  contactTitle: "Contact us",
  locationTitle: "Location",
  location: "I-14 Islamabad, Pakistan",
  mapTitle: "Map showing I-14, Islamabad",
  mapUrl: "https://maps.google.com/maps?q=I-14%2C%20Islamabad%2C%20Pakistan&z=14&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=I-14%2C%20Islamabad%2C%20Pakistan",
  directionsLabel: "Get directions from where you are",
};
