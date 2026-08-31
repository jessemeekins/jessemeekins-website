# Render deployment guide

This site builds to static files and requires no database, runtime server, secrets, or SPA rewrite.

## Create the Render static site

1. Push the repository to GitHub.
2. In Render, choose **New → Blueprint** to use `render.yaml`, or choose **New → Static Site** for manual setup.
3. Connect the `jessemeekins/jessemeekins-website` GitHub repository.
4. Select `main` as the production branch.
5. Confirm these values:
   - Build command: `npm ci && npm run build`
   - Publish directory: `dist`
   - Node version: `24.20.0`
6. Enable automatic deploys from `main`.
7. Create the site and confirm the first deployment finishes successfully.

The included Blueprint configures the static output and basic security and asset-caching headers. It does not add a catch-all rewrite because every Astro route generates its own HTML file.

## Add the custom domains

After the Render service is active:

1. Open the site’s **Settings → Custom Domains** area.
2. Add `jessemeekins.com` as the root domain.
3. Confirm that Render automatically adds the corresponding `www.jessemeekins.com` subdomain and redirects it to the root domain. If it does not appear, add the `www` domain from the same custom-domain panel.
4. Keep the Render custom-domain screen open while editing DNS.

## Configure Namecheap DNS

Open the domain’s **Advanced DNS** settings in Namecheap. Use the exact record types, host names, and target values displayed in the active Render custom-domain screen.

Do not rely on example DNS values from a blog post, an old screenshot, or this repository. Render’s required targets and domain-verification values can change. Remove or replace only records that conflict with the exact domains being configured, remove conflicting `AAAA` records as directed by Render, and preserve unrelated email or verification records.

No DNS change is performed by this repository.

## Verify DNS and HTTPS

DNS propagation may take time. In Render:

1. Wait for both custom domains to show as verified.
2. Confirm Render has issued a valid TLS certificate.
3. Open both HTTPS domain variants.
4. Confirm the selected canonical domain resolves correctly.
5. Inspect a page source to verify canonical URLs use `https://jessemeekins.com`.
6. Confirm `https://jessemeekins.com/robots.txt` and `https://jessemeekins.com/sitemap-index.xml` are accessible.

Do not treat the deployment as complete while the browser reports a certificate or mixed-content warning.

## Automatic deployments

With automatic deploys enabled, a push to `main` starts a new Render build. Render runs `npm ci`, which uses the committed lockfile, followed by the static Astro build.

Before pushing a production change, run:

```bash
npm run validate
```

## Rollback

Two safe rollback paths are available:

- **Render rollback:** open the Deploys list, select a previously successful deploy, and redeploy it.
- **Git rollback:** create a new commit that reverts the unwanted change, validate locally, and push that commit to `main`.

Do not force-push or rewrite shared history to perform a rollback.

After a rollback, check the affected routes, custom domains, and HTTPS status again.
