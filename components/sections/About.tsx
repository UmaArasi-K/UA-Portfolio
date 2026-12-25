import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { getInitials } from "@/lib/getInitials";

function PhotoSlot() {
  if (site.photo) {
    const { src, alt, width, height } = site.photo;
    return <Image src={src} alt={alt} width={width} height={height} className="h-40 w-40 rounded-full object-cover glow-ring" />;
  }
  return (
    <div role="img" aria-label={`Monogram portrait of ${site.name}`} className="glow-ring flex h-40 w-40 items-center justify-center rounded-full bg-surface font-display text-5xl text-accent">
      {getInitials(site.name)}
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-4xl px-5 py-16">
      <SectionHeading id="about-heading" realm="Fourth realm · The traveller" title="About" />
      <div className="reveal flex flex-col items-start gap-8 sm:flex-row sm:items-center">
        <PhotoSlot />
        <div className="max-w-xl">
          <p className="text-lg">{site.bio}</p>
          <p className="mt-4 text-muted">
            <span className="font-semibold text-ink">Languages:</span>{" "}
            {site.languages.map((entry) => `${entry.language} (${entry.level.toLowerCase()})`).join(", ")}
          </p>
        </div>
      </div>
    </section>
  );
}
