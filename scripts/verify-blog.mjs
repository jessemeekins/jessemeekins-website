import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'src/content/blog');
const dist = join(root, 'dist');
const prefix = 'verify-blog-fixture-';
const fixtures = [
  { slug: 'published', date: '2001-01-01', draft: false, sample: false },
  { slug: 'related', date: '2001-01-02', draft: false, sample: false },
  { slug: 'draft', date: '2001-01-01', draft: true, sample: false },
  { slug: 'sample', date: '2001-01-01', draft: false, sample: true },
  { slug: 'future', date: '9999-01-01', draft: false, sample: false },
];
const files = fixtures.map(({ slug }) => join(source, `${prefix}${slug}.md`));
for (const file of files)
  assert(!existsSync(file), `Fixture already exists: ${file}`);
const build = () =>
  execFileSync(
    process.execPath,
    [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'],
    { cwd: root, stdio: 'pipe' },
  );
const read = (path) => readFileSync(join(dist, path), 'utf8');
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

try {
  fixtures.forEach((fixture, index) =>
    writeFileSync(
      files[index],
      `---\ntitle: '${prefix}${fixture.slug} & reading'\ndescription: 'A fixture with <markup> & punctuation.'\ncategory: Life\npubDate: ${fixture.date}\ndraft: ${fixture.draft}\nsample: ${fixture.sample}\nfeatured: true\n---\n\n## An article heading\n\nA complete article body for publication verification.\n`,
    ),
  );
  build();
  const feed = read('rss.xml');
  const sitemap = read('sitemap-0.xml');
  const archive = read('blog/index.html');
  const category = read('blog/category/life/index.html');
  for (const slug of ['published', 'related']) {
    const route = `/blog/${prefix}${slug}/`;
    assert(archive.includes(route), 'Published article missing from Writing');
    assert(category.includes(route), 'Published article missing from category');
    assert(feed.includes(route), 'Published article missing from RSS');
    assert(sitemap.includes(route), 'Published article missing from sitemap');
    const article = read(`blog/${prefix}${slug}/index.html`);
    assert(
      article.includes('An article heading'),
      'Markdown body not rendered',
    );
    assert(article.includes('BlogPosting'), 'Article structured data missing');
    assert(!article.includes('noindex'), 'Published article blocks indexing');
    assert(article.includes('2001-01-0'), 'Publication date missing');
    assert(
      article.includes(
        `/blog/${prefix}${slug === 'published' ? 'related' : 'published'}/`,
      ),
      'Related article missing',
    );
  }
  assert(feed.includes('&amp; reading'), 'RSS title not escaped');
  assert(feed.includes('&lt;markup&gt; &amp;'), 'RSS description not escaped');
  assert(!feed.includes('<markup>'), 'Unsafe RSS markup');
  const output = walk(dist)
    .filter((file) => /\.(html|xml)$/.test(file))
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');
  for (const slug of ['draft', 'sample', 'future']) {
    assert(
      !existsSync(join(dist, `blog/${prefix}${slug}/index.html`)),
      `${slug} article has a public route`,
    );
    assert(
      !output.includes(`${prefix}${slug}`),
      `${slug} content leaked into generated output`,
    );
  }
  console.log(
    'Verified published routes, Markdown rendering, metadata, related articles, categories, RSS escaping, sitemap, and draft/sample/future exclusion.',
  );
} finally {
  for (const file of files) rmSync(file, { force: true });
  build();
  console.log('Removed test fixtures and restored the production build.');
}
