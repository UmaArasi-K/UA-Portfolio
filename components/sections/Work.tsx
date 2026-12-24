import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-4xl px-5 py-16">
      <SectionHeading id="work-heading" realm="First realm · Workshop of projects" title="Work" intro="Three places I've built something. Each card shows what it does and how it measured up." />
      <div className="grid gap-6 md:grid-cols-2">
        {site.projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
