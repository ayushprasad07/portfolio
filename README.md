# Ayush Prasad — Portfolio

Personal site built with Next.js, TypeScript and Tailwind. The visual system follows the Elias portfolio (Figma Community, CC BY 4.0). Professional details come from the resume.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run lint
npm run build
npm start
```

## Contact form

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Server-only Resend API key |
| `RESEND_FROM_EMAIL` | Verified sender, for example `Ayush Prasad <portfolio@yourdomain.com>` |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |

If Resend is not configured, the form stays validated and offers a mailto fallback. Keys are read only in `app/api/contact/route.ts`.

## Links still needing a source

- NovaPrompt has no public repository or live URL on the resume, so those buttons are omitted.
- CommunityHub has a GitHub repository and no live URL.
- AWS certification cards show the validation IDs from the resume and link to the public AWS verification portal. Direct credential URLs were not on the resume.
- Project card images are designed placeholders. Replace them when screenshots are available.
