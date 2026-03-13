import type { MetadataRoute } from "next";

import { defaultTheme, getThemeIconHref } from "@/lib/themes";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.homeDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#fffef8",
    theme_color: "#ff5a36",
    icons: [
      {
        src: getThemeIconHref(defaultTheme),
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
