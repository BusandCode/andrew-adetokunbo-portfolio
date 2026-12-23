# Andrew Adetokunbo — Portfolio (Next.js)

Built with Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Lucide icons,
Framer Motion, React Hook Form + Zod, and Resend.

## Design

Warm sand paper (`#F5F0E6`), ink (`#15120E`), Naija green (`#0E7A45`), adire
indigo (`#1C2752`), ochre (`#D99A1E`) and clay (`#B5532E`). Type is Bricolage
Grotesque, Instrument Serif (italics) and JetBrains Mono, loaded with `next/font`.
The repeating motifs in `components/Adire.tsx` are SVG patterns inspired by adire,
the Yoruba indigo resist-dyed cloth. Section labels pair a Yoruba word with its
English gloss; Pidgin is used for a few headlines and messages.

## Getting started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

## Content

Project, experience, and skills content lives in `lib/data.ts`; no external
services are needed to run the site. Every project there gets a card on the home
page and its own case study at `/work/<slug>`. Its screenshots are in
`public/projects` (desktop 1800 × 1125, phone 780 × 1688).

## Sanity (optional)

A `project` schema is scaffolded in `sanity/schemaTypes/project.ts` and a client
in `sanity/lib/client.ts`. To move project content into Sanity:

1. Create a Sanity project and set `NEXT_PUBLIC_SANITY_PROJECT_ID` /
   `NEXT_PUBLIC_SANITY_DATASET` in `.env.local`.
2. Set up a Sanity Studio (separate app or embedded route) using the schema in
   `sanity/schemaTypes/project.ts`.
3. Swap the static `projects` import in `components/Projects.tsx` for a call to
   `fetchSanity()` with a GROQ query.

## Resend (contact form)

The contact form posts to `/api/contact`, which sends email with Resend.

1. Sign up at resend.com **with adetokunboandrew2@gmail.com** (the default sender
   `onboarding@resend.dev` only delivers to the Resend account's own email).
2. Create an API key and set `RESEND_API_KEY` in `.env.local` for local dev **and**
   in Vercel → Project → Settings → Environment Variables, then redeploy.
3. Optional: verify your own domain in Resend and set `CONTACT_FROM_EMAIL`
   (and `CONTACT_TO_EMAIL` to send somewhere else).

Without a key the route returns 503 and the form tells visitors to email directly.

## Notes

- No Supabase — Postgres/Supabase only appears as a listed skill under Stack,
  not as this site's own backend.
- Deploy target: Vercel.
