import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { workItems } from "@/content/site";

const host = process.env.URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...workItems.map((item) => `/work/${item.slug}`)];

  return paths.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: `${host}${getPathname({ locale, href })}`,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((entry) => [
            entry,
            `${host}${getPathname({ locale: entry, href })}`,
          ]),
        ),
      },
    })),
  );
}
