import { ButtonLink } from "@/components/ui/ButtonLink";
import { buildMailtoLink } from "@/lib/buildMailtoLink";

export function StickyEmailBar({ email }: { email: string }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 px-4 pt-3 backdrop-blur md:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <ButtonLink href={buildMailtoLink(email)} ariaLabel={`Email me at ${email}`} fullWidth>
        Email me
      </ButtonLink>
    </div>
  );
}
