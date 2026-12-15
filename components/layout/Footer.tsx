import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line px-5 pb-28 pt-8 text-center text-sm text-muted md:pb-10">
      <p>
        © {year} {site.name}. Made along the trail, with a little magic.
      </p>
    </footer>
  );
}
