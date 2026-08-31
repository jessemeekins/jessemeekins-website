import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const dist = join(root, 'dist');
const requiredRoutes = [
  'index.html',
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
    'jessemeekins@me.com',
    'mailto:jessemeekins@me.com',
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
    'value="Freelance project"',
    'value="Technical collaboration"',
    'value="Project or product idea"',
    'value="Professional networking"',
    'value="Something else"',
    'for="contact-message"',
    'name="message"',
    'name="subject"',
    'name="_gotcha"',
    'data-form-success',
    'data-form-error',
  ];

  for (const snippet of requiredContactMarkup) {
    if (!contactHtml.includes(snippet)) {
      failures.push(
        `contact/index.html is missing required markup: ${snippet}`,
      );
    }
  }

  for (const unapprovedContact of ['tel:', 'linkedin.com']) {
    if (contactHtml.toLowerCase().includes(unapprovedContact)) {
      failures.push(
        `contact/index.html includes an unapproved contact method: ${unapprovedContact}`,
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
