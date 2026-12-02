export const blogCategories = [
  'Golf',
  'Fire Service',
  'Technology',
  'Life',
] as const;
export type BlogCategory = (typeof blogCategories)[number];

export interface PublicationData {
  draft: boolean;
  sample: boolean;
  pubDate?: Date;
}

export function isPublished(data: PublicationData, now = new Date()) {
  return !data.draft && !data.sample && !!data.pubDate && data.pubDate <= now;
}

export function categorySlug(category: BlogCategory) {
  return category.toLowerCase().replaceAll(' ', '-');
}

export function formatPostDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function readingMinutes(body = '') {
  return Math.max(
    1,
    Math.ceil(body.trim().split(/\s+/).filter(Boolean).length / 220),
  );
}

export function escapeXml(value: string) {
  return value.replace(
    /[<>&"']/g,
    (character) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
      })[character]!,
  );
}
