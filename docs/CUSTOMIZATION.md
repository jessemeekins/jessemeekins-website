# Customization guide

This project keeps personal and portfolio content in typed configuration files. Most customization does not require editing page templates.

## 1. Profile information

Edit `src/config/site.ts`:

- `name` and `shortName`
- `title`
- `description`
- `biography`
- `siteUrl`
- optional `location` and `availability`
- centralized `copy.home`, `copy.cta`, and `copy.footer` language

Leave an optional string empty to hide its interface. Do not use visible placeholder content on the public site.

## 2. Branding and theme

The shared color values live near the top of `src/styles/global.css` under `@layer tokens`. Update the light and dark values together, then verify contrast in both modes.

The exported `theme` object in `src/config/site.ts` documents the primary customizable colors for reuse by future tooling. Keep it aligned with the CSS custom properties.

Replace these public assets when changing the identity:

- `public/favicon.svg`
- `public/og.png`
- `public/site.webmanifest`

Update `seo.defaultImage` and `seo.imageAlt` in `src/config/site.ts` if the social-preview path or description changes.

## 3. Navigation

Change the `navigation` array in `src/config/site.ts`. The header, mobile navigation, and footer all use this source. Use root-relative paths ending in `/` for site pages.

If a page is removed, remove its navigation entry and confirm that no other page links to it.

## 4. What I Do

Edit `src/data/services.ts`. The internal file and `/services/` route remain stable, while the public label is **What I Do**. Each focus-area entry includes:

- a display number
- title
- practical description
- personal contribution statement

Cards are generated automatically in the homepage **Areas of Focus** section and on the **What I Do** page. Write descriptions in first person when the site represents an individual.

## 5. Projects

Edit `src/data/projects.ts`. Each project supports:

- title and URL-safe slug
- short description
- category and status
- role and technology summary
- problem, approach, capabilities, and outcome
- optional repository and live-site URLs
- featured flag
- visual identifier
- optional expanded requirements, responsibilities, workflow, testing, and lessons
- optional next steps

Missing repository and live-site values are hidden automatically. Never add a fabricated URL or claim.

Use honest status labels such as `Portfolio project`, `Prototype`, `Working concept`, and `In development`. Do not imply customers, deployment, adoption, or commercial results without verification.

## 6. Case studies

Every project in `src/data/projects.ts` automatically generates a route at `/projects/<slug>/` using `src/pages/projects/[slug].astro`. The public page label is **Selected Work**, but the route remains `/projects/`.

For a detailed case study, populate the optional arrays. When an optional case-study array is absent, the template uses cautious general guidance so the layout remains complete. Replace that guidance with verified project-specific content before promoting a case study as final.

## 7. Résumé

Edit `src/data/resume.ts` to add verified experience, education, certifications, and selected-project slugs.

To enable the download button:

1. Add the approved PDF under `public/`, such as `public/jesse-meekins-resume.pdf`.
2. Set `resumePath` in `src/config/site.ts` to `/jesse-meekins-resume.pdf`.
3. Verify the link and confirm the document contains no private contact details.

The button remains hidden while `resumePath` is empty.

## 8. Contact methods and form

Add only approved public details in `src/config/site.ts`:

- `location`
- `availability`
- `social`
- `contactFormEndpoint`
- `contactFormSubject`

Social entries require a label and full HTTPS URL. The current public GitHub URL is stored in `social`, so the header/footer link data and Contact page use the same source.

The contact form submits directly to Formspree. Its endpoint is public configuration—not a secret—and no API key is required in this repository. The destination email is configured privately in Formspree; no public email address is stored in the website configuration. Keep the endpoint in the exact `https://formspree.io/f/<form-id>` format. Set `features.contactForm` to `false`, clear the endpoint, or provide an invalid endpoint to hide the form cleanly while keeping GitHub available.

The `_gotcha` honeypot was removed after browser autofill caused a legitimate submission to be rejected as spam. Continue relying on Formspree’s built-in filtering. CAPTCHA or Cloudflare Turnstile may be evaluated later only if actual spam becomes a problem.

Before publishing a changed endpoint, make no more than one clearly labeled test submission. Confirm that Formspree accepts it, that the recipient inbox receives it, and that name, email, topic, message, and the fixed subject arrive correctly. Never place credentials or sensitive information in a test message.

## 9. SEO

Global defaults live in `src/config/site.ts`, and page-specific titles and descriptions are passed to `src/layouts/BaseLayout.astro`.

When changing domains:

1. Update `siteUrl` in `src/config/site.ts`.
2. Update `site` in `astro.config.ts`.
3. Update the Sitemap line in `public/robots.txt`.
4. Update the custom domains in `render.yaml`.
5. Rebuild and inspect canonical, Open Graph, X, sitemap, and structured-data output.

## 10. Feature flags

`src/config/site.ts` provides flags for the theme toggle, project filters, and contact form. Turning a flag off removes the matching control while preserving the underlying content or GitHub fallback.

## Final verification

After any customization:

```bash
npm run validate
```

Then review the home, About, What I Do, Selected Work, one detailed project story, résumé, contact, and 404 pages at mobile and desktop sizes in both themes.
