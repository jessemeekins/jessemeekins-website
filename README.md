# JesseMeekins.com

A fast, accessible personal writing site and project portfolio for Jesse Meekins. The site presents independent projects, developing product ideas, project-management work, systems thinking, and hands-on software development without relying on a database, CMS, tracking, or a client-side application framework.

The architecture is deliberately reusable: identity, navigation, contact details, focus areas, projects, résumé content, core homepage and CTA copy, theme values, SEO defaults, and feature flags are centralized instead of embedded throughout page components.

## Technology stack

- [Astro](https://astro.build/) with strict TypeScript and static output
- Semantic HTML and original CSS using custom properties
- Small, focused client scripts for theme preference, mobile navigation, project filters, and contact-form enhancement
- Astro Sitemap for generated XML sitemaps
- Vitest for content-model tests
- ESLint, Prettier, Astro Check, and HTML Validate for quality controls
- Render Static Site deployment via `render.yaml`

## Local setup

Requirements:

- Node.js 24.20.0 (see `.nvmrc` and `.node-version`)
- npm 11 or a compatible npm version

```bash
nvm use
npm ci
npm run dev
```

The development server prints the local URL. Astro defaults to `http://localhost:4321` when that port is free.

## Commands

| Command                 | Purpose                                                        |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Start the local development server                             |
| `npm run build`         | Generate the production site in `dist/`                        |
| `npm run preview`       | Preview the generated production site                          |
| `npm run check`         | Run Astro and TypeScript diagnostics                           |
| `npm run lint`          | Lint Astro, TypeScript, and JavaScript files                   |
| `npm run format`        | Format project files                                           |
| `npm run format:check`  | Verify formatting without changing files                       |
| `npm run test`          | Run content-model unit tests                                   |
| `npm run verify:build`  | Verify required routes and local references after a build      |
| `npm run validate:html` | Validate generated HTML and accessibility-related markup rules |
| `npm run validate`      | Run the complete quality and production-build suite            |

## Project structure

```text
src/
├── components/    Reusable interface components
├── config/        Identity, contact, navigation, SEO, theme, and feature flags
├── data/          Typed services, projects, and résumé content
├── layouts/       Shared document layout and metadata
├── lib/           Small framework-independent helpers
├── pages/         Static routes and dynamic project case studies
└── styles/        Global design system and responsive rules
public/            Static assets, favicon, robots file, and social preview
docs/              Customization, deployment, and content-review guides
scripts/           Production-output verification
tests/             Content-model tests
```

## Blog publishing

See [docs/BLOG-PUBLISHING.md](docs/BLOG-PUBLISHING.md) for the Word-to-Markdown workflow, previews, publishing, images, and launch checklist. Articles live in `src/content/blog/`. Drafts and sample outlines appear only in development and are excluded from production pages, RSS, and the sitemap.

Run `npm run verify:blog` after `npm run validate` to exercise publishing with temporary fixture articles.

## Editing content

Start with these files:

- `src/config/site.ts` — name, title, biography, public contact details, social links, navigation, SEO image, and feature flags
- `src/data/services.ts` — “What I Do” focus areas and personal contribution statements
- `src/data/projects.ts` — project cards and case-study data
- `src/data/resume.ts` — competencies, experience, education, certifications, and selected projects
- `src/config/site.ts` and `src/styles/global.css` — theme colors and design tokens

Optional fields are hidden when empty. Do not add placeholder URLs or a résumé path until the matching public asset exists.

The primary navigation includes **Writing** and **Selected Work**. **What I Do** and **Résumé** remain in the footer, with the existing `/services/`, `/resume/`, and `/projects/` routes retained. Project status labels should distinguish portfolio projects, prototypes, working concepts, and active development from deployed products.

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for the full content workflow and [docs/CONTENT-TODO.md](docs/CONTENT-TODO.md) for details that still require Jesse’s confirmation.

## Testing

Run the complete suite before opening a pull request or deploying:

```bash
npm run validate
```

This verifies formatting, lint rules, Astro/TypeScript diagnostics, content data, production generation, required route output, local asset references, and generated HTML. A browser review at desktop and mobile sizes is also recommended after any visual change.

## Render deployment

The repository includes a Render Blueprint in `render.yaml`.

- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Runtime: Node.js 24.20.0
- Output: fully static HTML, CSS, JavaScript, XML, and assets

No SPA rewrite is configured because Astro emits a real HTML file for every route. Connect the GitHub repository to Render, create the static site from the Blueprint or enter the settings manually, and enable automatic deploys from `main`.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the full Render, custom-domain, HTTPS, and rollback procedure.

## Custom domain

Add `jessemeekins.com` in Render and confirm that Render adds the corresponding `www.jessemeekins.com` redirect. Use the exact DNS values shown in the active Render custom-domain screen when configuring Namecheap. DNS targets can change; do not copy generic values from this repository or an old guide.

## Security and privacy

- The site has no authentication, database, cookies, analytics, or trackers.
- Contact submissions are sent directly to Formspree using the public endpoint in `src/config/site.ts`; the destination email is configured privately in Formspree, and no API key or other secret belongs in the repository.
- No public email address is stored in the site configuration. The form retains its visitor `email` field so replies can be sent to the address each visitor provides.
- The contact form uses a fixed subject and native browser validation. Its `_gotcha` honeypot was removed after causing a legitimate false positive; the site continues to rely on Formspree’s built-in filtering.
- CAPTCHA or Cloudflare Turnstile may be evaluated later only if actual spam becomes a problem.
- `.env` files are ignored. No environment variables are currently required, so an `.env.example` is intentionally omitted.
- Never commit tokens, credentials, private repository URLs, home addresses, private phone numbers, unapproved email addresses, or sensitive employer information.
- External links opened in new tabs receive `noopener noreferrer`.

To disable the form while retaining the GitHub contact option, set `features.contactForm` to `false`. The form also stays hidden if `contactFormEndpoint` is empty or is not a valid Formspree form URL.

## License and reuse

The codebase is designed as a personal-site starter. Before publishing a customized copy, replace the identity and professional content, review the generated metadata, and confirm rights to all project materials and images.
