/**
 * Pick-and-choose copy. Copy your favourite into `pitch` / `bio` in site.ts.
 * Every fact below comes from your own details.
 */
export const pitchOptions = {
  A: "I teach LLMs to colour inside the lines: structured outputs, honest evals, and a cost meter that never lies.",
  B: "Python and .NET by day, JSON-schema whisperer by night. I build GenAI you can actually check.",
  C: "I build GenAI that shows its work: validated outputs, real eval sets, and costs you can count.",
  D: "Software engineer who makes language models behave: typed outputs, tested prompts, tracked costs.",
} as const;

export const bioOptions = {
  A: "I spent 1.8 years inside an enterprise C#/.NET product at M&S Software India, and built the document ingestion pipeline for an internal RAG assistant along the way. Now I build LLM apps in Python and care a lot about outputs I can check, evaluation sets, and cost tracking. B.E. in Computer Science (Honours, AI/ML).",
  B: "Plot twist: the enterprise C#/.NET engineer (1.8 years at M&S Software India) who also built an internal RAG assistant's ingestion pipeline. These days I write LLM apps in Python, with outputs that can be checked, evals that mean something, and cost tracking. B.E. Computer Science, Honours in AI/ML.",
  C: "Started in enterprise C#/.NET at M&S Software India (1.8 years), sneaked into building a document ingestion pipeline for an internal RAG assistant, and never looked back. I build LLM apps in Python, obsessed with checkable outputs, evaluation sets and cost tracking. B.E. Computer Science (Honours, AI/ML).",
} as const;
