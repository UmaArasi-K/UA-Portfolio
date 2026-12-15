import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
  fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  secondary: "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
};

export function ButtonLink({ href, variant = "primary", children, external = false, ariaLabel, fullWidth = false }: ButtonLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...externalProps}
      className={`${fullWidth ? "w-full" : ""} inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition-colors duration-200 ${variantClasses[variant]}`}
    >
      {children}
    </a>
  );
}
