import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { buildMailtoLink } from "@/lib/buildMailtoLink";
import { isFilled } from "@/lib/placeholders";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-4xl px-5 py-16">
      <SectionHeading id="contact-heading" realm="Final realm · The lantern gate" title="Contact" />
      <div className="reveal glow-ring rounded-2xl bg-surface p-6 sm:p-10">
        <p className="font-display text-2xl sm:text-3xl">{site.closingLine}</p>
        <p className="mt-2 text-muted">{site.email}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={buildMailtoLink(site.email)} ariaLabel={`Email me at ${site.email}`}>Email me</ButtonLink>
          <ButtonLink href={site.social.github} variant="secondary" external ariaLabel="GitHub profile (opens in a new tab)">GitHub</ButtonLink>
          <ButtonLink href={site.social.linkedin} variant="secondary" external ariaLabel="LinkedIn profile (opens in a new tab)">LinkedIn</ButtonLink>
          {isFilled(site.social.resume) ? (
            <ButtonLink href={site.social.resume} variant="secondary" external ariaLabel="Resume PDF (opens in a new tab)">Resume</ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
