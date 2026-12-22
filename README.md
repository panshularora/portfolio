# Panshul Arora: portfolio

My portfolio site, built as a Windows 10 style desktop: open windows for projects, open-source pull requests, hackathons, certificates and my resume.

**Live:** [portfolio-fawn-chi-cv05x5627c.vercel.app](https://portfolio-fawn-chi-cv05x5627c.vercel.app)

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, or: npm run dev:3010
```

## Where things live

| Path | What it is |
|---|---|
| `lib/content.ts` | Bio, featured systems, timeline, open-source PRs, project archive |
| `lib/desktop.ts` | Hackathons, certificates and extra projects shown on the desktop |
| `components/os/` | The desktop shell and its apps |
| `app/systems/[slug]` | A full page for each featured system |
| `app/api/`, `app/llms.txt` | The same content as JSON and as plain text |

To add a project, edit `lib/content.ts` or `lib/desktop.ts`; no component changes are needed.

## Stack

Next.js 15, React 19, TypeScript, GSAP, React Three Fiber. Hosted on Vercel.
