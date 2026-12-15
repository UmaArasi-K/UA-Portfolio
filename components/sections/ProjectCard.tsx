import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/content/types";
import { isFilled } from "@/lib/placeholders";

function ProjectArt({ project }: { project: Project }) {
  if (project.screenshot) {
    const { src, alt, width, height } = project.screenshot;
    return <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 420px, 100vw" className="h-44 w-full object-cover" />;
  }
  return (
    <div
      role="img"
      aria-label={`Illustration of ${project.realm}`}
      className="relative flex h-44 items-end overflow-hidden bg-gradient-to-br from-surface-2 to-bg p-4"
    >
      <svg aria-hidden="true" viewBox="0 0 400 176" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full text-accent">
        <circle cx="320" cy="44" r="18" fill="currentColor" opacity="0.5" />
        <path d="M0 176 L0 120 C60 90 110 130 170 100 C230 70 290 120 400 90 L400 176 Z" fill="currentColor" opacity="0.14" />
        <path d="M0 176 L0 145 C80 125 140 160 220 138 C290 118 340 150 400 135 L400 176 Z" fill="currentColor" opacity="0.22" />
        <path d="M120 176 V110 L140 90 L160 110 V176 Z" fill="currentColor" opacity="0.35" />
      </svg>
      <span className="relative font-display text-xl text-accent">{project.realm}</span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const linkClass =
    "inline-flex min-h-11 items-center rounded-full border border-line px-5 font-semibold transition-colors hover:border-accent hover:text-accent";
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {isFilled(project.liveUrl) ? (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Live<span className="sr-only"> site of {project.name}</span> ↗
        </a>
      ) : null}
      {isFilled(project.repoUrl) ? (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Code<span className="sr-only"> for {project.name}</span> ↗
        </a>
      ) : null}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="reveal glow-ring flex flex-col overflow-hidden rounded-2xl bg-surface transition-transform duration-300 hover:-translate-y-1">
      <ProjectArt project={project} />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{project.realm}</p>
        <h3 className="mt-1 font-display text-xl font-semibold">{project.name}</h3>
        <p className="mt-2 text-muted">{project.description}</p>
        <p className="mt-3 text-sm text-muted">
          <span className="font-semibold text-ink">Role:</span> {project.role}
        </p>
        <p className="mt-3">
          <span className="font-semibold text-accent">Result: </span>
          {project.result}
        </p>
        {project.note ? <p className="mt-2 text-sm italic text-muted">{project.note}</p> : null}
        <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Tag key={tech} label={tech} />
          ))}
        </ul>
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
