import type { APIRoute } from 'astro';
import { getBlogPosts } from '../lib/blog-content';
import { escapeXml } from '../lib/blog';
import { siteConfig } from '../config/site';

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts(false);
  const items = posts
    .map(({ id, data }) => {
      const url = escapeXml(`${siteConfig.siteUrl}/blog/${id}/`);
      return `<item><title>${escapeXml(data.title)}</title><description>${escapeXml(data.description)}</description><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${data.pubDate!.toUTCString()}</pubDate><category>${escapeXml(data.category)}</category></item>`;
    })
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(siteConfig.name)} — Writing</title><link>${siteConfig.siteUrl}/blog/</link><description>${escapeXml(siteConfig.description)}</description><language>en-us</language><atom:link href="${siteConfig.siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`,
    {
      headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
    },
  );
};
