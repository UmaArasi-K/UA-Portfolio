import type { JourneyEntry } from "@/content/types";

function JourneyStop({ entry }: { entry: JourneyEntry }) {
  return (
    <li className="reveal relative pb-8 pl-8 last:pb-0">
      <span aria-hidden="true" className="absolute left-[-6px] top-2 h-3 w-3 rounded-full bg-accent" style={{ boxShadow: "0 0 12px 3px var(--glow)" }} />
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">{entry.period}</p>
      <h4 className="mt-1 font-display text-lg font-semibold">{entry.title}</h4>
      <p className="text-muted">{entry.organisation}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-accent">
        {entry.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </li>
  );
}

export function JourneyTimeline({ entries }: { entries: JourneyEntry[] }) {
  return (
    <ol className="ml-1.5 border-l border-line">
      {entries.map((entry) => (
        <JourneyStop key={`${entry.organisation}-${entry.period}`} entry={entry} />
      ))}
    </ol>
  );
}
