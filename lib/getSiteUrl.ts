import { site } from "@/content/site";

export function getSiteUrl(): string {
  return site.seo.siteUrl.replace(/\/$/, "");
}
