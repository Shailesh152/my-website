export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceSummary {
  slug: string;
  title: string;
  shortDescription: string;
  highlights: string[];
  tools?: string[];
  href: string;
}

export interface ProblemSolution {
  problem: string;
  impact: string;
  solution: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteContent = {
  brand: {
    name: "[Company Name]",
    tagline: "Finance operations and custom software, built to work together.",
    location: "[City], India",
    targetRegions: "[India / US / UK / Global]",
    email: "hello@[company-placeholder].com",
    whatsappNumber: "919876543210",
    whatsappMessage: "Hello, I would like to book a free consultation.",
    primaryCta: {
      label: "Book a Free Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Services",
      href: "#services",
    },
  },

  navigation: [
    { label: "Services", href: "/#services" },
    { label: "Solutions", href: "/solutions" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavLink[],

  hero: {
    eyebrow: "Accounting • Automation • Custom Software • Consultancy",
    headline: "Clean books, automated workflows, and software built for growing businesses.",
    subheadline:
      "We help startups, SMEs, and CA firms in [Target Region] run reliable finance operations and build practical web applications—without juggling disconnected vendors.",
    audienceNote: "Built for startups, SMEs, CA firms, and growing teams.",
  },

  servicesOverview: {
    eyebrow: "What We Do",
    title: "Four connected capabilities under one roof",
    subtitle:
      "Engage us for a single function or combine accounting, automation, and software engineering into one cohesive system.",
    items: [
      {
        slug: "outsourced-accounting",
        title: "Outsourced Accounting",
        shortDescription:
          "Structured day-to-day bookkeeping, reconciliations, and monthly reporting so your numbers stay accurate and audit-ready.",
        highlights: [
          "Bookkeeping & bank reconciliation",
          "Payables, receivables & GST/TDS compliance",
          "Month-end closing & MIS reports",
        ],
        tools: ["Tally", "Zoho Books", "Excel", "Google Sheets"],
        href: "/services/outsourced-accounting",
      },
      {
        slug: "process-automation",
        title: "Process Automation",
        shortDescription:
          "Eliminate repetitive manual work across finance and operations with reliable, traceable automated workflows.",
        highlights: [
          "Workflow & document handling automation",
          "Payment tracking & follow-up reminders",
          "Scheduled email & report automation",
        ],
        href: "/services/process-automation",
      },
      {
        slug: "web-app-development",
        title: "Custom Website & App Development",
        shortDescription:
          "Fast, maintainable websites, client portals, and internal business tools tailored to how your team actually operates.",
        highlights: [
          "Business websites built for conversion",
          "Custom web apps & client portals",
          "Internal tools & operational dashboards",
        ],
        href: "/services/web-app-development",
      },
      {
        slug: "consultancy",
        title: "Consultancy",
        shortDescription:
          "Hands-on advisory to organize finance operations, streamline internal processes, and select the right software stack.",
        highlights: [
          "End-to-end process review",
          "Finance operations setup",
          "Software selection & implementation",
        ],
        href: "/services/consultancy",
      },
    ] as ServiceSummary[],
  },

  problemsWeSolve: {
    eyebrow: "Problems We Solve",
    title: "Practical fixes for everyday operational bottlenecks",
    subtitle:
      "Growing businesses rarely lack effort—they lack connected systems between finance, operations, and software.",
    items: [
      {
        problem: "Delayed month-end closing and scattered spreadsheets",
        impact: "Founders wait weeks for clarity on cashflow, margins, and payables.",
        solution:
          "Standardized bookkeeping in Tally or Zoho Books with clean reconciliations and scheduled MIS reporting.",
      },
      {
        problem: "Hours lost to manual invoice entry and payment follow-ups",
        impact: "Staff spend valuable time copying data between emails, PDFs, and sheets.",
        solution:
          "Automated document routing, payment tracking, and scheduled email or report dispatches.",
      },
      {
        problem: "Outdated websites or rigid off-the-shelf tools",
        impact: "Visitors bounce without enquiring, and internal teams work around software limits.",
        solution:
          "Custom websites designed for enquiries, paired with internal dashboards built around your exact workflow.",
      },
      {
        problem: "Disconnected finance and engineering vendors",
        impact: "Accountants do not build software, and developers rarely understand accounting rules.",
        solution:
          "One team that speaks both ledgers and code—designing processes and software together.",
      },
    ] as ProblemSolution[],
  },

  howWeWork: {
    eyebrow: "How We Work",
    title: "A clear four-step delivery process",
    subtitle:
      "No vague timelines or unnecessary complexity. Every engagement follows a structured path from discovery to ongoing support.",
    steps: [
      {
        step: "01",
        title: "Discover",
        description:
          "We review your current books, tools, bottlenecks, and goals in a focused consultation.",
      },
      {
        step: "02",
        title: "Design",
        description:
          "We map out the accounting structure, automation logic, or software architecture with clear deliverables.",
      },
      {
        step: "03",
        title: "Build",
        description:
          "We configure your books, implement automations, or develop and test your web application.",
      },
      {
        step: "04",
        title: "Support",
        description:
          "We handle ongoing monthly closes, monitor workflows, and iterate as your business grows.",
      },
    ] as ProcessStep[],
  },

  whyChooseUs: {
    eyebrow: "Why Choose Us",
    title: "Built for clarity, reliability, and long-term partnership",
    subtitle:
      "We focus on getting the fundamentals right so your team can focus on serving customers and growing.",
    items: [
      {
        title: "Finance & Engineering Together",
        description:
          "Accounting discipline paired with software engineering—so your reports, automations, and apps align seamlessly.",
      },
      {
        title: "Tool-Agnostic & Practical",
        description:
          "We work with Tally, Zoho Books, Excel, Google Sheets, and modern web stacks without forcing unnecessary migrations.",
      },
      {
        title: "Transparent Scope & Deliverables",
        description:
          "Clear milestones, documented workflows, and predictable monthly or project-based engagement models.",
      },
      {
        title: "Designed for Growing Teams",
        description:
          "Tailored for startups, SMEs, and CA firms across [India / US / UK / Global] that need dependable execution.",
      },
    ] as WhyChooseUsItem[],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Common questions",
    subtitle: "Straightforward answers about how we work and how to get started.",
    items: [
      {
        question: "Who do you typically work with?",
        answer:
          "We work with startups, SMEs, CA firms, and growing businesses across [India / US / UK / Global] that need dependable accounting, workflow automation, or custom web software.",
      },
      {
        question: "Can we start with just one service, like accounting or a website?",
        answer:
          "Yes. Many clients start with a single need—such as monthly bookkeeping, a business website, or automating a specific report—and expand as their operations grow.",
      },
      {
        question: "Which accounting tools do you support?",
        answer:
          "Our team works with Tally, Zoho Books, Microsoft Excel, and Google Sheets, and can help you transition or integrate between them when needed.",
      },
      {
        question: "How do we get started?",
        answer:
          "Book a free consultation using the button on this page. We will discuss your current setup, identify quick wins, and share a clear scope and timeline.",
      },
      {
        question: "How do you handle data confidentiality?",
        answer:
          "We follow strict access-control practices, work within your authorized accounts wherever possible, and sign NDAs before reviewing sensitive financial or operational data.",
      },
    ] as FaqItem[],
  },

  finalCta: {
    title: "Ready to simplify your finance operations and software?",
    subtitle:
      "Book a free 30-minute consultation to discuss your accounting, automation, or web development needs.",
    primaryLabel: "Book a Free Consultation",
    secondaryLabel: "Chat on WhatsApp",
  },

  footer: {
    description:
      "Outsourced accounting, process automation, custom web development, and operational consultancy for startups, SMEs, and CA firms.",
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
    ] as NavLink[],
  },
};
