# Fabio Niglio — Portfolio

Freelance portfolio for Fabio Niglio, senior software engineer in Berlin.

The site is available in English, Portuguese, and German.

## Stack

- Next.js
- next-intl
- Tailwind CSS
- shadcn/ui
- Netlify (hosting + contact form)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The default locale is English (`/en`). Portuguese is at `/pt`, German at `/de`.

## Contact form

The contact form uses Netlify Forms. After the first deploy:

1. Enable form detection in the Netlify UI: Forms → Enable form detection
2. Redeploy the site

Local `next dev` will not process Netlify form submissions.

## Deploy

Connect this repository to Netlify. Build settings are in `netlify.toml`.
