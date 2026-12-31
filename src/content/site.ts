export type SiteMode = "demo" | "production";

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceSection {
  title: string;
  description: string;
  bullets: string[];
}

export interface ServicePageContent {
  slug: string;
  title: string;
  navLabel: string;
  href: string;
  shortDescription: string;
  intro: string;
  highlights: string[];
  sections: ServiceSection[];
  metaDescription: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteContent = {
  mode: "demo" as SiteMode,
  brand: {
    name: "SHANIQ GROUP",
    slogan: "INNOVATE • AUTOMATE • GROW",
    message: "Simplifying Finance. Empowering Businesses.",
    tagline: "Integrated accounting, taxation and technology solutions.",
    email: "hello@shaniq.example",
    phoneNumber: "",
    phoneDisplay: "DEMO ONLY — official phone number not provided",
    whatsappNumber: "",
    location: "DEMO ONLY — business address not provided",
    serviceArea: "India (demo target market; specific service areas unconfirmed)",
    primaryCta: {
      label: "Discuss Your Requirements",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Services",
      href: "/#services",
    },
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "Contact", href: "/contact" },
  ] as NavLink[],

  hero: {
    eyebrow: "INDIA-FOCUSED BUSINESS SOLUTIONS",
    headline: "Simplify finance. Strengthen visibility. Organize operations.",
    subheadline:
      "SHANIQ GROUP brings accounting operations, taxation support and practical technology solutions together for growing Indian businesses.",
    audienceNote: "DEMO CONTENT — actual services and eligible customer segments require confirmation.",
  },

  services: [
    {
      slug: "accounting-bookkeeping",
      title: "Accounting & Bookkeeping",
      navLabel: "Accounting",
      href: "/services/accounting-bookkeeping",
      shortDescription:
        "Organized day-to-day accounting operations, reconciliations and month-end reporting.",
      intro:
        "DEMO SERVICE DESCRIPTION — this sample outlines accounting support that may help businesses maintain organized financial records. Confirm the services SHANIQ GROUP actually offers before publication.",
      highlights: [
        "Bookkeeping and transaction organization",
        "Accounts Payable and Accounts Receivable support",
        "Bank and credit card reconciliation",
        "Month-end close and management reports",
      ],
      sections: [
        {
          title: "Accounting operations",
          description:
            "Illustrative scope for keeping routine business records organized and reviewable.",
          bullets: [
            "Bookkeeping and transaction categorization",
            "Vendor bill and customer invoice tracking",
            "Payment tracking, allocation, credits and adjustments",
          ],
        },
        {
          title: "Reconciliation and close",
          description:
            "A consistent close process can help owners understand what is recorded and what needs follow-up.",
          bullets: [
            "Bank and credit card reconciliation support",
            "Month-end close schedules and exception tracking",
            "Accounts ageing and outstanding-payment analysis",
          ],
        },
        {
          title: "Reporting preparation",
          description:
            "Sample reporting deliverables may include organized financial statements for review by the business.",
          bullets: [
            "Profit and Loss and Balance Sheet preparation",
            "Monthly finance summaries and supporting schedules",
            "Review-ready records for the business and its authorized advisers",
          ],
        },
      ],
      metaDescription:
        "DEMO: Explore sample accounting and bookkeeping support for Indian businesses, including reconciliations and month-end reporting.",
    },
    {
      slug: "gst-taxation",
      title: "GST & Taxation",
      navLabel: "GST & Taxation",
      href: "/services/gst-taxation",
      shortDescription:
        "Sample GST, income-tax and TDS assistance, with scope and professional responsibilities clearly defined.",
      intro:
        "DEMO SERVICE DESCRIPTION — taxation support, eligibility, filing responsibilities and professional authorization have not been verified. Obtain qualified-professional approval before publishing service claims.",
      highlights: [
        "GST registration and return preparation assistance",
        "GSTR-2B and Input Tax Credit reconciliation support",
        "Income computation and return assistance",
        "TDS calculations, return preparation and reconciliation support",
      ],
      sections: [
        {
          title: "GST support",
          description:
            "Illustrative support for organizing GST information and reviewing records before any filing.",
          bullets: [
            "Registration assistance and compliance documentation",
            "Return preparation support",
            "GSTR-2B and Input Tax Credit reconciliation",
          ],
        },
        {
          title: "Income tax and TDS support",
          description:
            "Possible assistance with information, calculations and preparation, subject to confirmed qualifications and scope.",
          bullets: [
            "Income computation and Income Tax Return assistance",
            "Tax-planning support based on information supplied",
            "TDS calculations, return preparation and reconciliation",
          ],
        },
        {
          title: "Professional boundaries",
          description:
            "This demo does not claim that SHANIQ GROUP is a CA firm or is authorized to perform regulated work.",
          bullets: [
            "Filing, representation, certification and sign-off must be handled only by appropriately authorized professionals",
              "Audit preparation and documentation support require an agreed scope; statutory audits and sign-off remain with authorized professionals",
              "Stock audit and internal audit assistance must not be presented as statutory audit services",
            "Final scope and wording require professional approval before publication",
          ],
        },
      ],
      metaDescription:
        "DEMO: Sample GST, income-tax and TDS assistance for India. Service scope and professional authorization require confirmation.",
    },
    {
      slug: "mis-reporting",
      title: "MIS & Financial Reporting",
      navLabel: "MIS & Reporting",
      href: "/services/mis-reporting",
      shortDescription:
        "Illustrative reporting for revenue, expenses, receivables and business performance.",
      intro:
        "DEMO SERVICE DESCRIPTION — reporting frequency, source systems and actual delivery capabilities require confirmation. The sample dashboard uses no real business data.",
      highlights: [
        "Daily, weekly or monthly reporting options",
        "Revenue, expense and customer profitability analysis",
        "Receivables, ageing and variance reporting",
        "Customized Excel and Google Sheets reports",
      ],
      sections: [
        {
          title: "Management reporting",
          description:
            "Reports can be structured to help owners review business activity with consistent definitions and periods.",
          bullets: [
            "Revenue and expense summaries",
            "Customer profitability views where source data supports them",
            "Variance analysis against an agreed comparison",
          ],
        },
        {
          title: "Cash collection visibility",
          description:
            "Illustrative reporting can organize receivables so teams can prioritize follow-up.",
          bullets: [
            "Outstanding receivables and ageing",
            "Payment status and trend summaries",
            "Review notes for exceptions and overdue items",
          ],
        },
        {
          title: "Dashboards and spreadsheets",
          description:
            "Sample Excel, Google Sheets or dashboard layouts should be built around agreed definitions and verified source data.",
          bullets: [
            "Daily, weekly or monthly reporting cadence",
            "Customized spreadsheet reports and dashboards",
            "Clearly documented data sources and reporting periods",
          ],
        },
      ],
      metaDescription:
        "DEMO: Sample MIS and financial reporting for Indian businesses, including revenue, expense, receivables and dashboard concepts.",
    },
    {
      slug: "finance-automation",
      title: "Finance Automation",
      navLabel: "Finance Automation",
      href: "/services/finance-automation",
      shortDescription:
        "Illustrative workflows for invoice handling, payment tracking, reconciliation and recurring reports.",
      intro:
        "DEMO SERVICE DESCRIPTION — automation services and supported systems require confirmation. Any automation should include exception handling and human review where appropriate.",
      highlights: [
        "Invoice and document workflows",
        "Payment tracking and reminders",
        "Reconciliation assistance and data validation",
        "Excel, Google Sheets and MIS automation concepts",
      ],
      sections: [
        {
          title: "Organize repetitive workflows",
          description:
            "Map how information moves today before deciding which steps are safe and useful to automate.",
          bullets: [
            "Invoice and document intake, routing and status tracking",
            "Payment follow-up reminders and exception queues",
            "Data validation and approval checkpoints",
          ],
        },
        {
          title: "Reporting automation",
          description:
            "Illustrative reporting workflows focus on repeatability and traceable inputs.",
          bullets: [
            "Scheduled report preparation and distribution concepts",
            "Excel and Google Sheets workflow improvements",
            "Reconciliation assistance with human review of exceptions",
          ],
        },
        {
          title: "Practical safeguards",
          description:
            "Automation should support accountable business processes rather than hide errors or decisions.",
          bullets: [
            "Documented inputs, rules and outputs",
            "Review and escalation paths for exceptions",
            "Access controls and data handling appropriate to the workflow",
          ],
        },
      ],
      metaDescription:
        "DEMO: Explore sample finance workflow automation for invoices, payments, reconciliations and reporting.",
    },
    {
      slug: "business-technology",
      title: "Business Technology Solutions",
      navLabel: "Technology Solutions",
      href: "/services/business-technology",
      shortDescription:
        "Illustrative custom dashboards, internal tools and workflow applications designed around business needs.",
      intro:
        "DEMO SERVICE DESCRIPTION — actual software capabilities, platforms and delivery experience need confirmation. No example on this site represents a completed client project.",
      highlights: [
        "Customized MIS systems and dashboards",
        "Internal business tools and data applications",
        "Workflow-based web applications",
        "Practical reporting and process prototypes",
      ],
      sections: [
        {
          title: "Start with the business problem",
          description:
            "Clarify the workflow, users, constraints and outcomes before selecting a technology approach.",
          bullets: [
            "Process discovery and requirements mapping",
            "Small, reviewable prototypes using synthetic data",
            "Clear scope, acceptance criteria and handover notes",
          ],
        },
        {
          title: "Illustrative solution types",
          description:
            "Examples are concepts for discussion, not claims of completed products or client deployments.",
          bullets: [
            "MIS dashboards and customized reporting systems",
            "Invoice, payment and expense tracking tools",
            "Business data management and workflow applications",
          ],
        },
        {
          title: "Software familiarity",
          description:
            "Experience with tools and platforms should be described accurately after it is confirmed.",
          bullets: [
            "Sample tools for evaluation: QuickBooks Online, Oracle NetSuite and BILL",
            "Excel, Google Sheets and Knack Builder workflow concepts",
            "AI-assisted productivity using tools such as ChatGPT and Claude, where appropriate",
          ],
        },
      ],
      metaDescription:
        "DEMO: Sample custom MIS, dashboard and workflow application concepts for business operations.",
    },
  ] as ServicePageContent[],

  problems: [
    {
      title: "Delayed month-end clarity",
      detail:
        "Illustrative problem: records and reconciliations are spread across tools, making review slower.",
      response:
        "A documented close checklist and agreed reporting cadence may help organize review.",
    },
    {
      title: "Unclear outstanding payments",
      detail:
        "Illustrative problem: teams lack one view of invoices, receipts and overdue balances.",
      response:
        "A consistent invoice and receivables tracker can make follow-up status easier to review.",
    },
    {
      title: "Repetitive finance administration",
      detail:
        "Illustrative problem: staff repeat manual steps across documents, spreadsheets and email.",
      response:
        "Map the workflow first, then automate suitable steps with visible review and exception handling.",
    },
  ],

  audiences: [
    "Small and growing businesses",
    "Startups",
    "Retailers and traders",
    "E-commerce businesses",
    "Professional service providers",
  ],

  about: {
    title: "A connected approach to finance and business technology",
    paragraphs: [
      "DEMO CONTENT — SHANIQ GROUP is positioned here as an integrated accounting, taxation and technology solutions business serving India.",
      "The proposed approach brings organized finance operations, management reporting and practical workflow improvements together. Actual business history, team details, service capacity and credentials have not been provided.",
    ],
    principles: [
      {
        title: "Clarity",
        description: "Agree on records, responsibilities, deliverables and review points before work begins.",
      },
      {
        title: "Practical systems",
        description: "Use reporting and technology to address a defined business process, not add complexity.",
      },
      {
        title: "Appropriate professional scope",
        description: "Confirm qualifications and statutory boundaries before offering regulated services.",
      },
    ],
  },

  process: [
    { step: "01", title: "Discover", description: "Review the current workflow, records, tools and goals." },
    { step: "02", title: "Design", description: "Agree the scope, deliverables, responsibilities and review points." },
    { step: "03", title: "Build", description: "Prepare the agreed accounting process, report or workflow." },
    { step: "04", title: "Review", description: "Check outputs together and identify improvements or next steps." },
  ],

  demoTestimonials: [
    {
      role: "Fictional retail business owner",
      quote:
        "DEMO QUOTE — a fictional example about finding invoice follow-ups easier to organize. This is not a client testimonial or a reported result.",
    },
    {
      role: "Fictional growing business team",
      quote:
        "DEMO QUOTE — a fictional example about reviewing a monthly dashboard. This is not a client testimonial or a reported result.",
    },
  ],

  faq: [
    {
      question: "Are these confirmed SHANIQ GROUP services?",
      answer:
        "This development site contains demo service descriptions. The services, scope and eligibility must be confirmed before public use.",
    },
    {
      question: "Does SHANIQ GROUP provide statutory tax or audit sign-off?",
      answer:
        "This demo makes no such claim. Tax, audit, filing and representation responsibilities must be confirmed with an appropriately qualified professional.",
    },
    {
      question: "Can I send a real enquiry through this demo?",
      answer:
        "No. Demo mode does not send or store form contents. A temporary in-memory request counter is used for spam protection. Do not enter real personal, financial or confidential information.",
    },
    {
      question: "Are the testimonials and dashboard real?",
      answer:
        "No. Testimonials and visual examples are fictional demonstrations using no real client or business data.",
    },
  ] as FaqItem[],

  legal: {
    privacy: {
      title: "Privacy Policy",
      notice:
        "DEMO DRAFT — this is not an approved privacy policy or legal advice. Review and replace it to match the actual business, hosting, form delivery and data-retention practices before production.",
      sections: [
        {
          title: "Demo enquiry form",
          body: "In demo mode, form contents are validated but are not sent or stored. A temporary in-memory counter uses a keyed hash of request network metadata for spam protection and expires after 15 minutes. Do not enter real personal, financial or confidential information.",
        },
        {
          title: "Production requirements",
          body: "Before launch, document what information is collected, why it is used, who can access it, which providers process it, how long it is retained, and how a person can contact the business about it.",
        },
        {
          title: "Contact information",
          body: "hello@shaniq.example is a reserved demo address. It cannot receive email and must be replaced with a verified business contact before publication.",
        },
      ],
    },
    terms: {
      title: "Terms & Conditions",
      notice:
        "DEMO DRAFT — these sample terms are not approved, legally reviewed or suitable for production use.",
      sections: [
        {
          title: "Website information",
          body: "This development website contains illustrative descriptions and synthetic examples. It does not make an offer or establish a client relationship.",
        },
        {
          title: "Professional services",
          body: "No tax, audit, filing, certification or representation service is confirmed by this demo. Actual scope, engagement terms and authorization must be agreed in writing with appropriately qualified professionals.",
        },
        {
          title: "Production review",
          body: "Have the final terms reviewed for the actual business, services, applicable law and customer engagement process before publication.",
        },
      ],
    },
  },

  contact: {
    title: "Discuss a business requirement",
    description:
      "This demo form is for testing only. Form contents are validated but are not sent or stored. Temporary in-memory request counters support spam protection. Do not enter real personal, financial or confidential information.",
    emailNote: "DEMO ONLY — hello@shaniq.example is a reserved example address and cannot receive email.",
  },

  footer: {
    description:
      "DEMO SITE — sample positioning for an India-focused accounting, taxation and technology solutions business.",
  },
};

export function getServiceBySlug(slug: string) {
  return siteContent.services.find((service) => service.slug === slug);
}
