import { MailIcon, PhoneIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { WhatsAppIcon } from "@/components/brand-icons";
import { site } from "@/content/site";

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const contact = await getTranslations("Contact");

  return (
    <footer className="relative z-10 border-t border-primary/25 bg-background/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-xs tracking-[0.08em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {site.name}. {t("rights")}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-primary">
            <MailIcon className="size-3.5" />
            {site.email}
          </a>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-primary">
            <PhoneIcon className="size-3.5" />
            {site.phone}
          </a>
          <a
            href={site.whatsapp}
            className="inline-flex items-center gap-2 hover:text-primary"
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className="size-3.5" />
            {contact("whatsappLabel")}
          </a>
        </div>
      </div>
    </footer>
  );
}
