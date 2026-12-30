import {
  ArchiveIcon,
  ArrowRightIcon,
  BadgePercentIcon,
  BotIcon,
  BoxesIcon,
  BriefcaseIcon,
  CableIcon,
  CircleUserIcon,
  CloudCogIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  FolderKanbanIcon,
  HeartPulseIcon,
  LanguagesIcon,
  LayersIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShoppingBagIcon,
  SparklesIcon,
  TargetIcon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  capabilityKeys,
  experienceItems,
  site,
  skillGroups,
  workItems,
} from "@/content/site";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { HomeScene } from "@/components/home-scene";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const serviceKeys = ["products", "integrations", "ai", "commerce"] as const;

const serviceIcons = {
  products: BoxesIcon,
  integrations: CableIcon,
  ai: BotIcon,
  commerce: ShoppingBagIcon,
} as const;

const capabilityIcons = {
  salesforce: LayersIcon,
  products: BoxesIcon,
  integrations: CableIcon,
  ai: BotIcon,
  commerce: ShoppingBagIcon,
  delivery: CloudCogIcon,
} as const;

const workIcons = {
  "archive-research": ArchiveIcon,
  "health-platform": HeartPulseIcon,
  silverfriend: UsersIcon,
  "la-moda-me": ShoppingBagIcon,
  "membership-pricing": BadgePercentIcon,
} as const;

const skillIcons = {
  salesforce: LayersIcon,
  dev: CodeIcon,
  data: DatabaseIcon,
  integrations: CableIcon,
  ai: BotIcon,
  commerce: ShoppingBagIcon,
  delivery: CloudIcon,
} as const;

export async function HomePage() {
  const t = await getTranslations();

  return (
    <>
      <HomeScene />
      <main className="relative z-10">
        <section className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
              {t("Hero.eyebrow")}
            </p>
          </Reveal>
          <Reveal delay={80} className="max-w-3xl">
            <h1 className="neon-text font-heading text-4xl leading-[1.08] tracking-tight text-balance sm:text-6xl">
              {t("Hero.title")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {t("Hero.lead")}
            </p>
          </Reveal>
          <Reveal delay={160} className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className={cn(buttonVariants({ size: "lg" }), "neon-glow h-11 px-5")}
            >
              <MailIcon className="size-4" />
              {t("Hero.primaryCta")}
            </a>
            <a
              href="#work"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-primary/40 px-5 hover:border-primary hover:text-primary",
              )}
            >
              <FolderKanbanIcon className="size-4" />
              {t("Hero.secondaryCta")}
            </a>
          </Reveal>
          <Reveal delay={240}>
            <p className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-primary uppercase">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
              {t("Hero.availability")}
            </p>
          </Reveal>
        </section>

        <Separator />

        <section id="services" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              icon={WrenchIcon}
              eyebrow={t("Services.eyebrow")}
              title={t("Services.title")}
              lead={t("Services.lead")}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {serviceKeys.map((key, index) => {
              const Icon = serviceIcons[key];
              return (
                <Reveal key={key} delay={(index % 2) * 90} className="h-full">
                  <Card className="panel-glow h-full bg-card/80">
                    <CardHeader>
                      <IconTile icon={Icon} />
                      <CardTitle className="text-xl">{t(`Services.items.${key}.title`)}</CardTitle>
                      <CardDescription className="text-base leading-7">
                        {t(`Services.items.${key}.body`)}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="work" className="border-y border-primary/20 bg-background/50">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
            <Reveal>
              <SectionHeading
                icon={FolderKanbanIcon}
                eyebrow={t("Work.eyebrow")}
                title={t("Work.title")}
                lead={t("Work.lead")}
              />
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {workItems.map((item, index) => {
                const Icon = workIcons[item.slug];
                return (
                  <Reveal key={item.slug} delay={(index % 2) * 90} className="h-full">
                    <Card className="panel-glow h-full bg-card/85">
                      <CardHeader className="gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <IconTile icon={Icon} />
                          <span className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
                            {item.year}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {t(`Work.cases.${item.slug}.client`)}
                        </p>
                        <CardTitle className="text-2xl">
                          {t(`Work.cases.${item.slug}.title`)}
                        </CardTitle>
                        <CardDescription className="text-base leading-7">
                          {t(`Work.cases.${item.slug}.summary`)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-5 pb-2">
                        <div className="flex flex-wrap gap-2">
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
                        <Link
                          href={`/work/${item.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.12em] text-primary uppercase hover:underline"
                        >
                          {t("Work.viewCase")}
                          <ArrowRightIcon className="size-4" />
                        </Link>
                      </CardContent>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              icon={CircleUserIcon}
              eyebrow={t("About.eyebrow")}
              title={t("About.title")}
              lead={t("About.body")}
            />
          </Reveal>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            <Reveal>
              <Fact icon={MapPinIcon} label={t("About.facts.locationLabel")} value={t("About.facts.locationValue")} />
            </Reveal>
            <Reveal delay={90}>
              <Fact icon={LanguagesIcon} label={t("About.facts.languagesLabel")} value={t("About.facts.languagesValue")} />
            </Reveal>
            <Reveal delay={180}>
              <Fact icon={TargetIcon} label={t("About.facts.focusLabel")} value={t("About.facts.focusValue")} />
            </Reveal>
          </dl>
        </section>

        <section id="experience" className="border-y border-primary/20 bg-background/50">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
            <Reveal>
              <SectionHeading
                icon={BriefcaseIcon}
                eyebrow={t("Experience.eyebrow")}
                title={t("Experience.title")}
                lead={t("Experience.lead")}
              />
            </Reveal>
            <Reveal>
              <h3 className="mt-12 font-heading text-2xl tracking-tight">
                {t("Experience.capabilitiesTitle")}
              </h3>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {capabilityKeys.map((key, index) => {
                const Icon = capabilityIcons[key];
                return (
                  <Reveal key={key} delay={(index % 3) * 80} className="h-full">
                    <Card className="panel-glow h-full bg-card/80">
                      <CardHeader>
                        <IconTile icon={Icon} />
                        <CardTitle className="text-lg">
                          {t(`Experience.capabilities.${key}.title`)}
                        </CardTitle>
                        <CardDescription className="text-base leading-7">
                          {t(`Experience.capabilities.${key}.body`)}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
            <div className="mt-12 grid gap-4">
              {experienceItems.map((item) => {
                const highlights = t.raw(`Experience.items.${item.key}.highlights`);
                const points = Array.isArray(highlights) ? highlights : [];

                return (
                  <Reveal key={item.key}>
                  <Card className="panel-glow bg-card/85">
                    <CardHeader className="gap-3">
                      <div className="flex items-start gap-3">
                        <IconTile icon={BriefcaseIcon} />
                        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                          <span>{t(`Experience.items.${item.key}.company`)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t(`Experience.items.${item.key}.period`)}</span>
                        </div>
                      </div>
                      <CardTitle className="text-2xl text-primary">
                        {t(`Experience.items.${item.key}.role`)}
                      </CardTitle>
                      <CardDescription className="max-w-3xl text-base leading-7">
                        {t(`Experience.items.${item.key}.summary`)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-5">
                      <ul className="flex flex-col gap-2 text-sm leading-6 text-muted-foreground">
                        {points.map((point) => (
                          <li key={String(point)} className="flex gap-2">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{String(point)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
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
                      {item.cases.length > 0 ? (
                        <div className="flex flex-wrap gap-4">
                          {item.cases.map((slug) => (
                            <Link
                              key={slug}
                              href={`/work/${slug}`}
                              className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.12em] text-primary uppercase hover:underline"
                            >
                              {t("Experience.relatedWork")}: {t(`Work.cases.${slug}.title`)}
                              <ArrowRightIcon className="size-4" />
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <SectionHeading
              icon={SparklesIcon}
              eyebrow={t("Skills.eyebrow")}
              title={t("Skills.title")}
              lead={t("Skills.lead")}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
            <Reveal>
              <Card className="panel-glow self-start bg-card/85">
                <CardHeader>
                  <IconTile icon={LanguagesIcon} />
                  <CardTitle>{t("Skills.languagesTitle")}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {(["portuguese", "english", "german"] as const).map((key) => (
                    <div key={key} className="flex items-center gap-2 text-sm">
                      <span className="size-1.5 rounded-full bg-primary" />
                      <span>{t(`Skills.languages.${key}`)}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[group.key];
                return (
                  <Reveal key={group.key} delay={(index % 2) * 80} className="h-full">
                    <Card className="panel-glow h-full bg-card/80">
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Icon className="size-4 text-primary" />
                          <CardTitle className="text-base">
                            {t(`Skills.groups.${group.key}`)}
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <Badge
                            key={item}
                            variant="outline"
                            className="border-primary/25 bg-background/40 font-mono text-[0.7rem] tracking-wide"
                          >
                            {item}
                          </Badge>
                        ))}
                      </CardContent>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-primary/20 bg-background/50">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                icon={MailIcon}
                eyebrow={t("Contact.eyebrow")}
                title={t("Contact.title")}
                lead={t("Contact.lead")}
              />
              <div className="mt-8 flex flex-col gap-3">
                <ContactLink href={`mailto:${site.email}`} icon={MailIcon} label={site.email} />
                <ContactLink href={site.phoneHref} icon={PhoneIcon} label={site.phone} />
                <ContactLink
                  href={site.whatsapp}
                  icon={WhatsAppIcon}
                  label={t("Contact.whatsappLabel")}
                  external
                />
                <ContactLink
                  href={site.linkedin}
                  icon={LinkedInIcon}
                  label={t("Contact.linkedinLabel")}
                  external
                />
                <ContactLink
                  href={site.github}
                  icon={GitHubIcon}
                  label={t("Contact.githubLabel")}
                  external
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Card className="panel-glow bg-card/85">
                <CardContent className="pt-2">
                  <ContactForm />
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}

function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  lead,
}: {
  icon: ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] text-accent uppercase">
        <Icon className="size-3.5" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{lead}</p>
    </div>
  );
}

function IconTile({ icon: Icon }: { icon: ComponentType<{ className?: string }> }) {
  return (
    <div className="flex size-9 items-center justify-center rounded-md border border-primary/30 text-primary">
      <Icon className="size-4" />
    </div>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-primary/20 bg-card/70 p-4">
      <dt className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="size-4 text-primary" />
        {label}
      </dt>
      <dd className="mt-2 font-medium">{value}</dd>
    </div>
  );
}

function ContactLink({
  href,
  icon: Icon,
  label,
  external = false,
}: {
  href: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-3 rounded-xl border border-primary/20 bg-card/70 px-4 py-3 text-sm transition-colors hover:border-primary/50 hover:text-primary"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="flex size-8 items-center justify-center rounded-md border border-primary/30 text-primary">
        <Icon className="size-4" />
      </span>
      {label}
    </a>
  );
}
