import type { SiteContent } from "./types";

/**
 * Everything on the site is edited here. Search for "TODO" to find what is still open.
 * Alternative pitch / bio wordings live in ./pitchAndBioOptions.ts.
 */
export const site: SiteContent = {
  name: "Uma Arasi K",
  // TODO: confirm this title. Your brief said "Freelance Front-End Developer (React & Next.js)",
  // while your pitch is GenAI-focused. Change it here if you prefer.
  title: "Freelance Front-End Developer (React & Next.js)",
  // TODO: choose a pitch from pitchAndBioOptions.ts (option A is used for now).
  pitch:
    "I teach LLMs to colour inside the lines: structured outputs, honest evals, and a cost meter that never lies.",
  // TODO: choose a bio from pitchAndBioOptions.ts (option A is used for now).
  bio: "I spent 1.8 years inside an enterprise C#/.NET product at M&S Software India, and built the document ingestion pipeline for an internal RAG assistant along the way. Now I build LLM apps in Python and care a lot about outputs I can check, evaluation sets, and cost tracking. B.E. in Computer Science (Honours, AI/ML).",
  // TODO: add a photo: put a file in /public and set { src, alt, width, height }.
  photo: undefined,
  location: "Bengaluru, India · Remote, or on-site in Bengaluru or Chennai",
  availability: "Available immediately",
  email: "umaarasi.k@gmail.com",
  social: {
    github: "https://github.com/UmaArasi-K",
    linkedin: "https://linkedin.com/in/umaarasi",
    // TODO: add a resume PDF (e.g. "/resume.pdf" placed in /public). Hidden until set.
    resume: undefined,
  },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  projects: [
    {
      realm: "The Triage Tower",
      name: "Support Ticket Agent",
      description:
        "Turns customer support requests into validated ticket data (topic, urgency, summary).",
      role: "Solo, designed and built.",
      tech: ["Python", "Azure OpenAI (Azure AI Foundry)", "Pydantic", "LangGraph", "GitHub Actions"],
      result:
        "Topic macro-F1 of 0.97 (urgency 0.76) with 0 invalid outputs, on a held-out split of a 120-ticket hand-labelled set. Prompt-injection tests against 9 attack cases run in CI.",
      repoUrl: "https://github.com/UmaArasi-K/support-ticket-agent",
      // TODO: add a screenshot (optional).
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
      // TODO: add a repo URL if you want to share the code.
    },
    {
      realm: "The Babel Bridge",
      name: "AI Vernacular Translator",
      description:
        "Translates PDFs into Indian languages while keeping the original formatting, and translates videos using speech-to-text, translation and text-to-speech.",
      role: "Solo (2024).",
      tech: ["Python", "FastAPI", "Hugging Face models", "Whisper", "Chunked parallel processing"],
      result:
        "A working app. A related AI translator for educational material in 12 languages made the finals of the TNCPL–GUVI–AU–NM hackathon.",
      repoUrl: "https://github.com/UmaArasi-K/AI_Translator",
    },
  ],
  skillGroups: [
    {
      title: "The craft",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive Design"],
    },
    { title: "The toolkit", skills: ["Vercel", "Claude Code", "Git"] },
  ],
  processSteps: [
    { title: "One task at a time", description: "I focus on a single task, so it gets my full attention." },
    {
      title: "Clear goal, fixed price",
      description: "We agree the goal and a fixed price before I start. No surprises.",
    },
    {
      title: "A few hours to a few days",
      description: "Most tasks take a few hours to a few days.",
    },
    { title: "Pay when it works", description: "Payment is due when the task is done and working." },
  ],
  processFootnote: "Remote, any time zone.",
  closingLine: "Send me your smallest task first.",
  seo: {
    // TODO: set NEXT_PUBLIC_SITE_URL on Vercel (or replace this) once you have your domain.
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ua-portfolio.vercel.app",
    description:
      "Uma Arasi K, freelance front-end developer (React & Next.js) in Bengaluru. Fixed-price tasks, remote in any time zone.",
  },
};
