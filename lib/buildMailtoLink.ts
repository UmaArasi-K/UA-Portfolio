export function buildMailtoLink(email: string, subject = "AI Engineer opportunity"): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
