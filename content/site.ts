import type { SiteContent } from "./types";

/**
 * Everything on the site is edited here.
 */
export const site: SiteContent = {
  name: "Uma Arasi K",
  title: "AI Engineer | GenAI & Software Developer",
  pitch:
    "I teach LLMs to colour inside the lines: structured outputs, honest evals, and a cost meter that never lies.",
  bio: "I spent 1 year 8 months at M&S Software India, working on an enterprise C#/.NET product. A team I was on also prototyped an internal RAG assistant. My part was the document ingestion pipeline only: a C# Web API stores uploads in blob storage and queues them on RabbitMQ, then a Python worker chunks, embeds and stores them in ChromaDB. Now I build LLM apps in Python and care a lot about outputs I can check, evaluation sets, and cost tracking. B.E. in Computer Science (Honours, AI/ML).",
  photo: undefined,
  location: "Bengaluru, India · Remote, or on-site in Bengaluru or Chennai",
  availability: "Available immediately",
  email: "umaarasi.k@gmail.com",
  social: {
    github: "https://github.com/UmaArasi-K",
    linkedin: "https://linkedin.com/in/umaarasi",
    resume: undefined,
  },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  projects: [
    {
      realm: "The Triage Tower",
      name: "Support Ticket Agent",
      description:
        "Turns customer support requests into validated ticket data (topic, urgency, summary).",
      role: "Solo, designed and built.",
      tech: ["Python", "Azure OpenAI (gpt-4.1-mini)", "Pydantic", "scikit-learn", "pytest", "GitHub Actions"],
      result:
        "Topic macro-F1 of 0.97 (urgency 0.76) with 0 invalid outputs, on a held-out split of a 120-ticket hand-labelled set. I ran 9 prompt-injection attack cases by hand. CI checks only the dataset and linting.",
      repoUrl: "https://github.com/UmaArasi-K/support-ticket-agent",
    },
    {
      realm: "The Whisper Post",
      name: "Support Inbox Automation",
      description:
        "Tags English and Hinglish WhatsApp support messages into 8 intents, then drafts replies that follow a written company policy.",
      role: "Solo.",
      tech: ["Python", "Azure OpenAI (gpt-4.1-mini)", "Pydantic strict JSON schema", "pytest"],
      result:
        "All 200 messages tagged at about US$0.32 per 1,000. Reworking the intent rules fixed 12 wrong labels. Code checks each reply and retries if a rule breaks. 15 tests run without an API key.",
      repoUrl: "https://github.com/UmaArasi-K/support-inbox-automater",
    },
    {
      realm: "Observatory Hill",
      name: "KSO Guesthouse Booking System",
      description:
        "A guesthouse booking web app for the Kodaikanal Solar Observatory (IIA).",
      role: "Solo, built and deployed during an internship (Aug–Oct 2024).",
      tech: ["React", "Firebase (authentication, database, hosting)", "EmailJS"],
      result:
        "Live and used by observatory staff, with email OTP login, booking notifications and an admin reports dashboard.",
      note: "Kept deliberately plain, as the organisation required. A visual refresh is planned.",
      liveUrl: "https://kso-guesthouse.web.app/",
    },
  ],
  skillGroups: [
    {
      title: "The craft",
      skills: [
        "Python",
        "LLM applications",
        "RAG (ingestion)",
        "Embeddings",
        "Structured outputs",
        "LLM evaluation",
        "Azure OpenAI",
        "Claude API",
        "MCP",
        "C#",
        ".NET",
        "SQL Server",
      ],
    },
    {
      title: "The toolkit",
      skills: ["React", "TypeScript", "Next.js", "JavaScript", "Tailwind CSS", "Responsive Design", "Vercel", "Claude Code", "Git"],
    },
  ],
  certifications: [
    {
      issuer: "Anthropic",
      date: "Jul 2026",
      courses: ["MCP", "Agent Skills", "Subagents", "Claude Code in Action", "Claude Code 101"],
    },
  ],
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ua-portfolio.vercel.app",
    description:
      "Uma Arasi K, AI Engineer | GenAI & Software Developer in Bengaluru. LLM apps in Python, with structured outputs and evaluation.",
  },
};
