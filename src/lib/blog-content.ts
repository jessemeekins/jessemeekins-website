import { getCollection } from 'astro:content';
import { isPublished } from './blog';

export async function getBlogPosts(includeDrafts = import.meta.env.DEV) {
  const now = new Date();
  const posts = await getCollection(
    'blog',
    ({ data }) => includeDrafts || isPublished(data, now),
  );
  return posts.sort(
    (a, b) =>
      (b.data.pubDate?.getTime() ?? 0) - (a.data.pubDate?.getTime() ?? 0) ||
      a.id.localeCompare(b.id),
  );
}
