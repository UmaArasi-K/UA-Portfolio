import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="mx-auto max-w-4xl px-5 py-16">
      <SectionHeading id="process-heading" realm="Third realm · The map of the journey" title="How I work" />
      <ol className="space-y-4">
        {site.processSteps.map((step, index) => (
          <li key={step.title} className="reveal glow-ring flex gap-4 rounded-2xl bg-surface p-5">
            <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent font-display text-lg text-on-accent">
              {index + 1}
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold">{step.title}</h3>
              <p className="text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center font-semibold text-accent">{site.processFootnote}</p>
    </section>
  );
}
