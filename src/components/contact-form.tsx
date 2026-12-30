"use client";

import { FormEvent, useState } from "react";
import { SendIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const params = new URLSearchParams();

    for (const [key, value] of new FormData(form).entries()) {
      if (typeof value === "string") {
        params.append(key, value);
      }
    }

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
        {t("success")}
      </p>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
    >
      <input type="hidden" name="form-name" value="contact" />
      <input
        type="hidden"
        name="subject"
        value="New project inquiry from %{formName}"
      />
      <p className="hidden">
        <label>
          {t("honeypot")}
          <input name="bot-field" />
        </label>
      </p>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">{t("name")}</FieldLabel>
          <Input id="name" name="name" required autoComplete="name" />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">{t("email")}</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="company">{t("company")}</FieldLabel>
          <Input id="company" name="company" autoComplete="organization" />
        </Field>
        <Field>
          <FieldLabel htmlFor="message">{t("message")}</FieldLabel>
          <Textarea id="message" name="message" required rows={6} />
        </Field>
      </FieldGroup>

      {status === "error" ? (
        <p className="text-sm text-destructive">{t("error")}</p>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "sending"} className="neon-glow">
        <SendIcon className="size-4" />
        {status === "sending" ? t("sending") : t("submit")}
      </Button>
    </form>
  );
}
