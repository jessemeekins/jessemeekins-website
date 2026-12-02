import { describe, expect, it } from 'vitest';
import { isPublished, formatPostDate, escapeXml } from '../src/lib/blog';

const now = new Date('2026-12-02T12:00:00Z');
const ready = {
  draft: false,
  sample: false,
  pubDate: new Date('2026-12-01T00:00:00Z'),
};

describe('publication rules', () => {
  it('includes a finished article on or after its publication date', () => {
    expect(isPublished(ready, now)).toBe(true);
    expect(isPublished({ ...ready, pubDate: now }, now)).toBe(true);
  });
  it('excludes drafts, sample content, undated articles, and future articles', () => {
    expect(isPublished({ ...ready, draft: true }, now)).toBe(false);
    expect(isPublished({ ...ready, sample: true }, now)).toBe(false);
    expect(isPublished({ ...ready, pubDate: undefined }, now)).toBe(false);
    expect(
      isPublished({ ...ready, pubDate: new Date('2026-12-03T00:00:00Z') }, now),
    ).toBe(false);
  });
  it('keeps date-only publication dates consistent across time zones', () => {
    expect(formatPostDate(new Date('2026-12-02'))).toBe('December 2, 2026');
  });
  it('escapes article titles and descriptions for XML feeds', () => {
    expect(escapeXml('Golf & life <today> "yes" \'no\'')).toBe(
      'Golf &amp; life &lt;today&gt; &quot;yes&quot; &apos;no&apos;',
    );
  });
});
