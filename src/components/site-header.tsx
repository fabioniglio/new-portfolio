"use client";

import { useState } from "react";
import {
  BriefcaseIcon,
  CircleUserIcon,
  FolderKanbanIcon,
  MailIcon,
  MenuIcon,
  SparklesIcon,
  WrenchIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/#work", key: "work", icon: FolderKanbanIcon },
  { href: "/#services", key: "services", icon: WrenchIcon },
  { href: "/#about", key: "about", icon: CircleUserIcon },
  { href: "/#experience", key: "experience", icon: BriefcaseIcon },
  { href: "/#skills", key: "skills", icon: SparklesIcon },
  { href: "/#contact", key: "contact", icon: MailIcon },
] as const;

export function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-primary/25 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" className="font-heading text-lg tracking-[0.08em] text-primary neon-text">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-4 lg:flex">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.key}
                href={`/${locale}${link.href.replace("/", "")}`}
                className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-primary"
              >
                <Icon className="size-3.5" />
                {t(link.key)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LocaleSwitcher />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="lg:hidden"
                  aria-label={t("menu")}
                />
              }
            >
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>{site.name}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.key}
                      href={`/${locale}${link.href.replace("/", "")}`}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-3 rounded-lg px-2 py-3 text-base hover:bg-muted"
                    >
                      <Icon className="size-4 text-primary" />
                      {t(link.key)}
                    </a>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
