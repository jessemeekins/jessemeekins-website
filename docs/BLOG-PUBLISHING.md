# Writing and publishing

The site now has a writing homepage, `/blog/`, category archives, article pages, and `/rss.xml`. Existing project, service, résumé, and contact URLs are retained.

## Draft in Word, then preview

1. Write and revise in Word. Use headings, short paragraphs, and ordinary lists. Save the original Word document wherever you normally keep your writing.
2. Convert the finished draft to Markdown and save it as `src/content/blog/your-article-title.md`. The filename becomes the URL: `/blog/your-article-title/`.
3. Copy the frontmatter below. Keep `draft: true` while reviewing. Choose `Golf`, `Fire Service`, `Technology`, or `Life` as the category.
4. Run `npm run dev`, then open the printed local URL. Development pages show a preview banner and carry `noindex, nofollow`. Drafts appear on the homepage, in Writing, and in their category. The feed always contains published content only.
5. Review headings, links, phone layout, spelling, and any images. Remove sample outline text before publishing.

```yaml
---
title: 'Your article title'
description: 'One or two sentences that help someone decide to read.'
category: Golf
draft: true
sample: false
featured: false
# pubDate: 2026-12-02
# updatedDate: 2026-12-04
# image: /images/your-article.jpg
# imageAlt: 'Describe what appears in the image.'
---
```

Place optional article images in `public/images/`. Use compressed images, ideally 1200 × 675 pixels for a cover. `imageAlt` is required when `image` is supplied. Inline Markdown images should also have descriptive alt text.

The two initial articles are **sample outlines**, not Jesse’s finished writing. They have both `draft: true` and `sample: true`. Samples are excluded from production even if someone accidentally changes only the draft flag.

This GitHub repository is public. Draft flags exclude content from the built website; they do not make committed source files private. Keep personal or sensitive working drafts in Word until they are appropriate for the repository.

## Publish an article

1. Replace the sample text with your completed article, or create a new Markdown file.
2. Set `draft: false` and `sample: false` (or remove `sample`). Add a `pubDate` in `YYYY-MM-DD` format. Set `featured: true` if it should lead the homepage.
3. Run `npm run validate` and `npm run verify:blog`. The latter builds temporary test articles, verifies publishing and exclusion behavior, removes the fixtures, and restores a normal production build. Stop the development preview before running it so temporary fixtures are not displayed there.
4. Review the production build with `npm run preview`. Confirm the title, article, category link, and feed.
5. Commit and merge through the existing GitHub review process. The configured Render deployment builds from `main`; confirm the live deployment and article URL afterward.

A new article automatically appears in Writing, its category, RSS, and the sitemap. The homepage uses the newest featured article, or the newest published article when none is featured. Publication dates display consistently in UTC. A date without a time starts at midnight UTC.

**Future dates are an exclusion rule, not an automatic scheduler.** Because the site is static, a new build after that date is required before a future article appears. This increment does not configure scheduled deploys.

Only categories containing visible articles get archive pages and filter links. Until the first article is published, production shows a deliberate coming-soon message and an empty RSS feed. Development still shows the sample drafts for design review.

## Update or unpublish

Edit the existing Markdown file, set `updatedDate` for a meaningful revision, and redeploy. Keep the filename stable to preserve links. If it must change, add an appropriate permanent redirect in the hosting configuration.

To unpublish, set `draft: true` and redeploy. The article route, listing entries, category entries (when empty), feed entry, and sitemap URL are excluded from the next build. Previously downloaded or cached copies cannot be recalled.

## Launch review

- Replace sample outlines with at least one approved article.
- Review the new homepage and About wording in Jesse’s voice.
- Review the site’s social preview artwork, currently the existing portfolio image.
- Confirm custom-domain redirects and the existing Render deployment settings.
- Verify Search Console ownership and submit the sitemap after deployment.
- Open the live homepage, article, category archive, RSS feed, and contact page on a phone.

Comments, a newsletter, a browser-based editor, analytics, and scheduled publishing are outside this first increment.
