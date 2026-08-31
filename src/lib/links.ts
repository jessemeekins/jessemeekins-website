export function isExternalLink(href: string): boolean {
  return /^https?:\/\//.test(href);
}
