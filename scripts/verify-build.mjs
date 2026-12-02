import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const dist = join(root, 'dist');
const requiredRoutes = [
  'index.html',
  'blog/index.html',
  'rss.xml',
  'about/index.html',
  'services/index.html',
  'projects/index.html',
  'resume/index.html',
  'contact/index.html',
  '404.html',
  'projects/tee-time-booking-application/index.html',
  'projects/puttlab-ai/index.html',
  'projects/league-manager-v3/index.html',
  'projects/technology-integration-services/index.html',
  'robots.txt',
  'favicon.svg',
  'og.png',
  'sitemap-index.xml',
];

const failures = [];

for (const route of requiredRoutes) {
  if (!existsSync(join(dist, route)))
    failures.push(`Missing required output: ${route}`);
}

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const htmlFiles = existsSync(dist)
  ? walk(dist).filter((file) => extname(file) === '.html')
  : [];
const localReferences = /(?:href|src)="(\/[^"#?]+)[^\"]*"/g;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(localReferences)) {
    const reference = decodeURIComponent(match[1]);
    const target = reference.endsWith('/')
      ? join(dist, reference, 'index.html')
      : join(dist, reference);
    if (!existsSync(target)) {
      failures.push(
        `${relative(dist, file)} references missing local asset or route: ${reference}`,
      );
    }
  }
}

const contactPath = join(dist, 'contact/index.html');
if (existsSync(contactPath)) {
  const contactHtml = readFileSync(contactPath, 'utf8');
  const requiredContactMarkup = [
    'https://github.com/jessemeekins',
    'action="https://formspree.io/f/mkjnjnpz"',
    'method="POST"',
    'data-contact-form',
    'for="contact-name"',
    'name="name"',
    'for="contact-email"',
    'name="email"',
    'type="email"',
    'for="contact-topic"',
    'name="topic"',
    'value="General inquiry"',
    'value="Freelance project"',
    'value="Technical collaboration"',
    'value="Professional networking"',
    'for="contact-message"',
    'name="message"',
    'name="subject"',
    'data-form-success',
    'role="status"',
    'aria-live="polite"',
    'data-form-error',
    'role="alert"',
  ];

  for (const snippet of requiredContactMarkup) {
    if (!contactHtml.includes(snippet)) {
      failures.push(
        `contact/index.html is missing required markup: ${snippet}`,
      );
    }
  }

  const requiredFieldPatterns = [
    /<input[^>]*id="contact-name"[^>]*required[^>]*>/,
    /<input[^>]*id="contact-email"[^>]*required[^>]*>/,
    /<select[^>]*id="contact-topic"[^>]*required[^>]*>/,
    /<textarea[^>]*id="contact-message"[^>]*required[^>]*>/,
  ];

  for (const pattern of requiredFieldPatterns) {
    if (!pattern.test(contactHtml)) {
      failures.push(
        `contact/index.html is missing a required form field matching ${pattern}`,
      );
    }
  }

  for (const unapprovedContact of [
    'mailto:',
    '_gotcha',
    'tel:',
    'linkedin.com',
    'value="Project or product idea"',
    'value="Something else"',
  ]) {
    if (contactHtml.toLowerCase().includes(unapprovedContact)) {
      failures.push(
        `contact/index.html includes an unapproved contact method: ${unapprovedContact}`,
      );
    }
  }
}

const generatedTextExtensions = new Set([
  '.css',
  '.html',
  '.js',
  '.json',
  '.svg',
  '.txt',
  '.webmanifest',
  '.xml',
]);
const generatedTextFiles = existsSync(dist)
  ? walk(dist).filter((file) => generatedTextExtensions.has(extname(file)))
  : [];
const forbiddenGeneratedValues = [
  {
    label: 'public email address',
    value: ['jessemeekins', 'me.com'].join('@'),
  },
  { label: 'email link', value: 'mailto:' },
  { label: 'removed honeypot field', value: '_gotcha' },
];

for (const file of generatedTextFiles) {
  const content = readFileSync(file, 'utf8').toLowerCase();
  for (const forbidden of forbiddenGeneratedValues) {
    if (content.includes(forbidden.value.toLowerCase())) {
      failures.push(
        `${relative(dist, file)} includes forbidden ${forbidden.label}`,
      );
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(
  `Verified ${requiredRoutes.length} required outputs and local references across ${htmlFiles.length} HTML pages.`,
);
