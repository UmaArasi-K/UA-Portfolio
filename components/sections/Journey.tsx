import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { AchievementList } from "./AchievementList";
import { JourneyTimeline } from "./JourneyTimeline";

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="mx-auto max-w-4xl px-5 py-16">
      <SectionHeading id="journey-heading" realm="Third realm · The path so far" title="Journey" intro="Where I've worked, studied and been recognised." />
      <JourneyTimeline entries={site.journey} />
      <h3 className="mb-4 mt-12 font-display text-2xl font-semibold">Milestones</h3>
      <AchievementList achievements={site.achievements} />
    </section>
  );
}
