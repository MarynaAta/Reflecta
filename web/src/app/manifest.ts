import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Serenity – Private Wellness Companion",
    short_name: "Serenity",
    description:
      "Privacy-first wellness app with an accessible conversational avatar, content, and provider marketplace.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F4F1FA",
    theme_color: "#8BA6A9",
    lang: "en",
    icons: [
      { src: "/next.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }
    ],
    screenshots: [
      {
        src: "/window.svg",
        sizes: "1200x630",
        type: "image/svg+xml",
        label: "Serenity home"
      }
    ],
    categories: ["health", "fitness", "education"],
    dir: "ltr"
  };
}
