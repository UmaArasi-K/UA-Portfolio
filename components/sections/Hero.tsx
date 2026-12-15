import { ButtonLink } from "@/components/ui/ButtonLink";
import { Fireflies } from "@/components/ui/Fireflies";
import { Skyline } from "@/components/ui/Skyline";
import { site } from "@/content/site";
import { buildMailtoLink } from "@/lib/buildMailtoLink";

function AvailabilityBadge() {
  return (
    <p className="glow-ring inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm">
      <span aria-hidden="true" className="orb h-2.5 w-2.5 rounded-full bg-accent" />
      <span>
        {site.availability} · {site.location}
      </span>
    </p>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
      style={{ background: "linear-gradient(to bottom, var(--sky-top), var(--sky-bottom))" }}
    >
      <Fireflies />
      <Skyline />
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-40 pt-16 sm:pb-48">
        <p className="hero-rise mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          ✦ Welcome, traveller
        </p>
        <h1 id="hero-heading" className="hero-rise font-display text-4xl font-semibold leading-tight [animation-delay:100ms] sm:text-6xl">
          {site.name}
          <span className="mt-2 block text-xl font-normal text-muted sm:text-2xl">{site.title}</span>
        </h1>
        <p className="hero-rise mt-6 max-w-xl text-lg [animation-delay:200ms] sm:text-xl">{site.pitch}</p>
        <div className="hero-rise mt-6 [animation-delay:300ms]">
          <AvailabilityBadge />
        </div>
        <div className="hero-rise mt-8 flex flex-col gap-3 [animation-delay:400ms] sm:flex-row">
          <ButtonLink href="#work">See my work</ButtonLink>
          <ButtonLink href={buildMailtoLink(site.email)} variant="secondary">
            Email me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
