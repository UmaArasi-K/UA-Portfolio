export function buildMailtoLink(email: string, subject = "A small task for you"): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
