import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-4xl px-5 py-16">
      <SectionHeading id="skills-heading" realm="Second realm · The spell library" title="Skills" />
      <div className="grid gap-6 sm:grid-cols-2">
        {site.skillGroups.map((group) => (
          <div key={group.title} className="reveal glow-ring rounded-2xl bg-surface p-5">
            <h3 className="mb-4 font-display text-xl font-semibold">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
