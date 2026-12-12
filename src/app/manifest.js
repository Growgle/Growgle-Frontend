import { siteDescription, siteName } from "@/lib/site";

export default function manifest() {
  return {
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f7f9fc",
    icons: [
      { src: "/growgle-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/growgle-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
