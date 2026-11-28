import { mkdir, writeFile, copyFile, rm } from 'node:fs/promises';
import { projects } from './projects.mjs';
import { experience, skills, credentials } from './profile.mjs';

// Where the site is published. Must end with "/". It feeds the canonical URL,
// social preview tags, sitemap and 404 page, so change it if the URL changes.
const SITE_URL = 'https://jum22v.github.io/Portfolio/';
const RESUME = 'Juan_Morales_Resume.pdf';
const FONTS = ['inter-latin-wght-normal.woff2', 'ibm-plex-mono-latin-400-normal.woff2', 'ibm-plex-mono-latin-500-normal.woff2', 'ibm-plex-mono-latin-600-normal.woff2'];
const ROLE = 'Cybersecurity Analyst candidate';

const out = new URL('./docs/', import.meta.url);
const escape = (value) => value.replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const links = {
  email: 'juanesmoralesd@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jmorales03/',
  github: 'https://github.com/jum22v',
};
const homeDescription = 'Juan Morales is a Cybersecurity Analyst candidate in Miami, FL. Case studies in network intrusion detection, Windows identity and access management, and benchmark troubleshooting.';

function page({ title, description, prefix, body, detail = false, path = '', noindex = false }) {
  const name = detail ? title + ' | Juan Morales' : 'Juan Morales | Cybersecurity Analyst Portfolio';
  const url = SITE_URL + path;
  const image = SITE_URL + 'og-image.png';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(name)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#0c1831">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Juan Morales">
<meta property="og:title" content="${escape(name)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Juan Morales, Cybersecurity Analyst candidate. Network detection, Windows identity and access.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(name)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="${prefix}favicon.png?v=jm2" type="image/png" sizes="64x64">
<link rel="preload" href="${prefix}fonts/${FONTS[0]}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${prefix}style.css">
</head>
<body class="${detail ? 'detail-page' : 'home-page'}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="identity" href="${prefix}index.html"><span class="mark" aria-hidden="true">JM</span><span>Juan Morales</span></a>
    <nav aria-label="Main"><a href="${prefix}index.html#work">Work</a><a href="${prefix}index.html#experience">Experience</a><a href="${prefix}index.html#about">About</a><a href="${prefix}index.html#contact">Contact</a><a class="nav-resume" href="${prefix}${RESUME}">Resume</a></nav>
  </div>
</header>
${body}
<footer class="site-footer"><div class="wrap footer-inner"><span>Juan Morales · Miami, Florida</span><span class="footer-links"><a href="${links.github}">GitHub</a><a href="${links.linkedin}">LinkedIn</a><a href="${prefix}${RESUME}">Resume</a></span></div></footer>
${detail ? '' : `<script src="${prefix}compare.js" defer></script>`}
</body>
</html>`;
}

const stack = (list) => `<ul class="stack" aria-label="Tools">${list.map(tool => `<li>${escape(tool)}</li>`).join('')}</ul>`;
function screenshotGallery(screenshots) {
  if (!screenshots?.length) return '';
  return `<section class="wrap case-screenshots" aria-labelledby="screenshots-heading">
  <div class="section-heading"><h2 id="screenshots-heading">Lab screenshots</h2><p>Select an image to open it at full size.</p></div>
  <div class="screenshot-grid">
    ${screenshots.map(({ file, title, alt, caption }) => `<figure>
      <a href="../${escape(file)}" aria-label="Open ${escape(title)} screenshot at full size"><img src="../${escape(file)}" width="1026" height="872" alt="${escape(alt)}" loading="lazy" decoding="async"></a>
      <figcaption><strong>${escape(title)}</strong><span>${escape(caption)}</span></figcaption>
    </figure>`).join('')}
  </div>
</section>`;
}
function resourceLink(resource, prefix) {
  if (!resource) return '';
  const href = resource.download ? prefix + resource.href : resource.href;
  return `<a class="project-resource" href="${escape(href)}"${resource.download ? ' download' : ''}>${escape(resource.label)}</a>`;
}
function figure() {
  const marks = Array.from({ length: 21 }, (_, i) => `<span class="plot-mark" style="--rank:${i + 1}"></span>`).join('');
  return `<figure class="trace">
  <div class="trace-head"><span>Network IDS Lab</span><span>Controlled traffic</span></div>
  <div class="trace-body">
    <div class="trace-controls" role="group" aria-label="Traffic scenario" hidden>
      <button type="button" data-mode="scan" aria-pressed="true">Port scan</button>
      <button type="button" data-mode="normal" aria-pressed="false">Legitimate traffic</button>
    </div>
    <div class="trace-result" aria-live="polite"><strong id="port-total">21</strong><span id="port-label">distinct destination ports</span></div>
    <div class="plot" aria-hidden="true"><div class="plot-marks">${marks}</div></div>
    <div class="plot-caption" aria-hidden="true"><span id="plot-left">1</span><span>Distinct ports in the test</span><span id="plot-right">21</span></div>
    <div class="trace-foot"><span id="detection-result">Scan flagged</span><span>60-second window</span></div>
  </div>
  <figcaption>Each mark represents a distinct destination port. The graphic shows counts from the lab, without packet timing.</figcaption>
</figure>`;
}
const row = (project) => `<article class="project-row">
  <div class="row-meta"><span>${project.tag}</span><time datetime="${project.datetime}">${project.date}</time></div>
  <div class="row-main"><h3><a href="projects/${project.slug}.html">${escape(project.title)}</a></h3><p>${escape(project.summary)}</p>${stack(project.stack)}${resourceLink(project.resource, './')}</div>
  <div class="row-result"><strong>${escape(project.headline)}</strong><span>${escape(project.fact)}</span></div>
</article>`;
const jobRow = (job) => `<article class="project-row">
  <div class="row-meta"><span>${escape(job.kind)}</span><span class="dates"><time datetime="${job.start.datetime}">${job.start.label}</time> – <time datetime="${job.end.datetime}">${job.end.label}</time></span></div>
  <div class="row-main"><h3>${escape(job.role)}</h3><p class="org">${escape(job.org)}<span class="org-note"> · ${escape(job.context)}</span></p><ul class="bullets">${job.bullets.map(b => `<li>${escape(b)}</li>`).join('')}</ul></div>
  <div class="row-result"><strong>${escape(job.headline)}</strong><span>${escape(job.fact)}</span></div>
</article>`;
const skillRow = ([label, items]) => `<div><dt>${escape(label)}</dt><dd>${escape(items.join(', '))}</dd></div>`;
const credentialRow = ([label, main, detail]) => `<div><dt>${escape(label)}</dt><dd>${escape(main)}${detail ? `<span class="detail">${escape(detail)}</span>` : ''}</dd></div>`;

const home = `<main id="main">
<section class="hero"><div class="wrap hero-grid">
  <div class="hero-copy">
    <p class="eyebrow">${ROLE}</p>
    <h1>Juan Morales</h1>
    <p class="intro">I build security labs to see what gets flagged, who has access, and where the evidence leads.</p>
    <p class="hero-meta">Miami, FL · Open to relocation · English and Spanish</p>
    <div class="hero-actions">
      <a class="button" href="#work">Explore the projects</a>
      <a class="button secondary" href="${RESUME}">Download resume</a>
    </div>
  </div>
  ${figure()}
</div></section>
<section id="work" class="work"><div class="wrap">
  <div class="section-heading"><h2>Selected work</h2><p>Three case studies from my cybersecurity labs and research.</p></div>
  <div class="project-list">${projects.map(row).join('')}</div>
</div></section>
<section id="experience" class="experience"><div class="wrap">
  <div class="section-heading"><h2>Experience</h2><p>Access control and automation for a financial services client.</p></div>
  <div class="project-list">${experience.map(jobRow).join('')}</div>
  <div class="cred-grid">
    <div><h3>Skills &amp; tools</h3><dl class="facts">${skills.map(skillRow).join('')}</dl></div>
    <div><h3>Education &amp; credentials</h3><dl class="facts">${credentials.map(credentialRow).join('')}</dl></div>
  </div>
</div></section>
<section id="about" class="about"><div class="wrap about-grid">
  <div><h2>About me</h2><p>I’m a bilingual computer science graduate from Florida State University with minors in mathematics and data analytics, based in Miami and open to relocation. I’m looking for a Cybersecurity Analyst role, with a particular interest in SOC work, network detection and Windows identity and access.</p><p>I placed in the top 10 of 50 individual competitors in FSU’s Capture the Flag competition, and my contract work has been on the access-control side of a CRM at a financial services firm.</p></div>
  <div id="contact" class="contact">
    <h2>Contact</h2>
    <p>If you'd like to talk about a project or a role, send me an email or reach out on LinkedIn.</p>
    <div class="contact-links"><a href="mailto:${links.email}">${links.email}</a><a href="${links.linkedin}">LinkedIn</a><a href="${links.github}">GitHub</a><a href="${RESUME}">Resume (PDF)</a></div>
  </div>
</div></section>
</main>`;

function caseStudy(project, next) {
  const [first, second] = project.slug === 'active-directory'
    ? ['Finance share', 'IT share']
    : project.slug === 'network-ids' ? ['Traffic observed', 'Detector outcome'] : ['Observed scope', 'Result'];
  return `<main id="main">
<section class="case-hero"><div class="wrap">
  <a class="back" href="../index.html#work">All projects</a>
  <p class="eyebrow">${project.tag} <span aria-hidden="true">/</span> <time datetime="${project.datetime}">${project.date}</time></p>
  <h1>${escape(project.title)}</h1>
  <p class="intro">${escape(project.lead)}</p>
  ${stack(project.stack)}
  ${resourceLink(project.resource, '../')}
</div></section>
<div class="wrap case-grid">
  <article aria-label="Case study">
    ${project.sections.map(([heading, text]) => `<section><h2>${escape(heading)}</h2><p>${escape(text)}</p></section>`).join('')}
  </article>
  <aside class="evidence" aria-labelledby="evidence-heading">
    <h2 id="evidence-heading">Lab results</h2>
    <strong>${escape(project.headline)}</strong>
    <p>${escape(project.fact)}</p>
    <table><caption class="sr-only">Observed results for ${escape(project.title)}</caption>
      <thead><tr><th scope="col">Case</th><th scope="col">${first}</th><th scope="col">${second}</th></tr></thead>
      <tbody>${project.details.map(([label, a, b]) => `<tr><th scope="row">${escape(label)}</th><td>${escape(a)}</td><td>${escape(b)}</td></tr>`).join('')}</tbody>
    </table>
  </aside>
</div>
${screenshotGallery(project.screenshots)}
<nav class="wrap case-next" aria-label="Next project"><span>Next project</span><a href="${next.slug}.html">${escape(next.title)}</a></nav>
</main>`;
}

const notFound = `<main id="main">
<section class="case-hero"><div class="wrap">
  <p class="eyebrow">404</p>
  <h1>Page not found</h1>
  <p class="intro">That page doesn’t exist. The projects and resume are on the homepage.</p>
  <a class="button" href="${SITE_URL}index.html">Back to the homepage</a>
</div></section>
</main>`;

const pagePaths = ['', ...projects.map((p) => `projects/${p.slug}.html`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagePaths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}
</urlset>
`;

// docs/ is generated output, so start clean to drop files that are no longer used.
await rm(out, { recursive: true, force: true });
await mkdir(new URL('./projects/', out), { recursive: true });
await mkdir(new URL('./fonts/', out), { recursive: true });
const screenshots = projects.flatMap((project) => project.screenshots?.map(({ file }) => file) ?? []);
await Promise.all([
  writeFile(new URL('.nojekyll', out), ''),
  writeFile(new URL('sitemap.xml', out), sitemap),
  writeFile(new URL('index.html', out), page({ title: 'Home', description: homeDescription, prefix: './', body: home, path: '' })),
  writeFile(new URL('404.html', out), page({ title: 'Page not found', description: 'Page not found.', prefix: SITE_URL, body: notFound, detail: true, noindex: true })),
  ...projects.map((p, i) => writeFile(new URL(`projects/${p.slug}.html`, out), page({ title: p.title, description: p.summary, prefix: '../', body: caseStudy(p, projects[(i + 1) % projects.length]), detail: true, path: `projects/${p.slug}.html` }))),
  ...['style.css', 'compare.js', 'favicon.png', 'og-image.png', 'benchmark-findings.pdf', RESUME, ...screenshots].map((name) => copyFile(new URL(`./assets/${name}`, import.meta.url), new URL(name, out))),
  ...[...FONTS, 'LICENSE-Inter.txt', 'LICENSE-IBM-Plex-Mono.txt'].map((name) => copyFile(new URL(`./assets/fonts/${name}`, import.meta.url), new URL(`fonts/${name}`, out))),
]);
