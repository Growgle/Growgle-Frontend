import { siteUrl } from "@/lib/site";

export default function sitemap() {
  return ["/", "/help"].map((pathname) => ({ url: siteUrl + pathname }));
}
