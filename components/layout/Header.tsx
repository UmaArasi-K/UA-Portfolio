import { site } from "@/content/site";
import { getInitials } from "@/lib/getInitials";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
        <a href="#top" aria-label={`${site.name}, back to top`} className="flex min-h-11 items-center gap-2 font-display text-lg font-semibold">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm text-on-accent">
            {getInitials(site.name)}
          </span>
          <span className="hidden min-[400px]:inline">{site.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <MobileMenu links={site.nav} />
        </div>
      </div>
    </header>
  );
}
