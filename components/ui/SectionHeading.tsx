type SectionHeadingProps = {
  id: string;
  realm: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ id, realm, title, intro }: SectionHeadingProps) {
  return (
    <header className="reveal mb-10">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        <span aria-hidden="true">✦</span>
        {realm}
      </p>
      <h2 id={id} className="font-display text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-3 max-w-xl text-muted">{intro}</p> : null}
    </header>
  );
}
