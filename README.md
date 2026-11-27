# krishnapatil.dev

Personal engineering portfolio. Next.js 16 (App Router), TypeScript, Tailwind CSS 4.
Every route (`/`, `/privacy-policy`, `/terms`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`) is statically generated.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before deploying: fill in the placeholders

All content lives in `src/data/portfolio.ts`. Values containing `REPLACE` are placeholders.
Components detect them and render a neutral `LINK_PENDING` state instead of a broken link, so the
site is safe to preview before they are filled in.

| Constant / field              | What to put there                                         |
| ----------------------------- | --------------------------------------------------------- |
| `GITHUB_USERNAME`             | GitHub handle (drives repo links and the telemetry strip) |
| `EMAIL`                       | Contact address (copy button, mailto, FormSubmit target)  |
| `LINKEDIN_URL`                | LinkedIn profile URL                                       |
| `SHREE_LIVE_URL`              | Live Shree Consultancy deployment                          |
| `AWS_VERIFY_URL`              | Coursera credential verification URL                       |
| `projects[].links`            | Check repo names match (`UrbanMemory`, `AerotwinHUMS`, `MOS`, `shree-consultancy`) |
| `papers[]`                    | Exact IEEE titles, authors, venue and DOI (citation buttons unlock once `title` and `doi` are set) |
| `patents[].applicationNo`     | Optional patent application numbers for citations          |
| `hackathons[].host`           | Optional host institution (empty shows `NATIONAL FINAL`)   |

Static files to add in `public/`:

- `public/krishna.jpg`: portrait, roughly 4:5. Detected at build time; until present the frame shows `NO_SIGNAL`.
- `public/resume.pdf`: linked from the header `RESUME.PDF` button and the command bar.

## GitHub telemetry

`src/lib/github.ts` fetches real public data on the server at build time and revalidates hourly (ISR).
Visitors' browsers never call GitHub.

- With `GITHUB_TOKEN` set (a fine-grained token with no extra scopes is enough), the strip shows the
  full 12-month contribution calendar via GraphQL.
- Without it, it falls back to the public events feed (last ~90 days).
- If the username is unset or the API is unreachable, it renders an explicit `TELEMETRY_OFFLINE` state. It never shows invented numbers.
- `GITHUB_API_URL` optionally overrides the API base (GitHub Enterprise or a local mock).

## Contact form

The inquiry form posts to [FormSubmit](https://formsubmit.co) (`/ajax/<EMAIL>`), so no backend is needed.
The first submission triggers a one-time activation email to `EMAIL`; click it once and submissions flow normally.

## Deploying to krishnapatil.dev

Any Next.js host works (Vercel, Netlify, Cloudflare via OpenNext, or `next start` behind Nginx). Canonical URLs,
OpenGraph and the sitemap already point at `https://krishnapatil.dev` (`profile.siteUrl`); bind DNS and they resolve.

## Structure

```
src/
  app/            layout, home, privacy-policy, terms, OG image, sitemap, robots, 404
  components/     Header, CommandPalette (Cmd/Ctrl+K), Hero, PhotoFrame, ApiPlayground, Systems, ProjectCard,
                  FlowDiagram, Telemetry, Research, Credentials, Contact, ContactForm, CopyButton, LegalPage
  data/portfolio.ts   all content + types
  lib/github.ts       server-only GitHub fetcher
public/favicon.svg
```
