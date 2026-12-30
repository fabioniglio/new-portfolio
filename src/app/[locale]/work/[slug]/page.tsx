import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { isWorkSlug, workItems } from "@/content/site";
import { ArrowLeftIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    workItems.map((item) => ({ locale, slug: item.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale) || !isWorkSlug(slug)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "Work" });

  return {
    title: `${t(`cases.${slug}.title`)} — Fabio Niglio`,
    description: t(`cases.${slug}.summary`),
  };
}

export default async function WorkCasePage({ params }: Props) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale) || !isWorkSlug(slug)) {
    notFound();
  }

  const item = workItems.find((entry) => entry.slug === slug);
  const t = await getTranslations("Work");

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <a
          href={`/${locale}#work`}
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-8")}
        >
          <ArrowLeftIcon className="size-4" />
          {t("back")}
        </a>
      </Reveal>
      <Reveal delay={60}>
        <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
          {t(`cases.${slug}.client`)} · {item.year}
        </p>
        <h1 className="neon-text mt-3 font-heading text-4xl tracking-tight sm:text-5xl">
          {t(`cases.${slug}.title`)}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {t(`cases.${slug}.summary`)}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="border-primary/30 font-mono text-[0.7rem] tracking-wide text-primary"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </Reveal>
      <div className="mt-12 flex flex-col gap-10">
        <Reveal>
          <CaseBlock title={t("problem")} body={t(`cases.${slug}.problem`)} />
        </Reveal>
        <Reveal delay={80}>
          <CaseBlock title={t("approach")} body={t(`cases.${slug}.approach`)} />
        </Reveal>
        <Reveal delay={140}>
          <CaseBlock title={t("outcome")} body={t(`cases.${slug}.outcome`)} />
        </Reveal>
      </div>
    </main>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="font-heading text-2xl tracking-tight">{title}</h2>
      <p className="mt-3 text-base leading-7 text-muted-foreground">{body}</p>
    </section>
  );
}
