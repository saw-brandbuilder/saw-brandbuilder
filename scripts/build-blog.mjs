// 블로그 정적 생성기: content/blog/*.md → public/blog/**/index.html, public/blog/rss.xml, public/sitemap.xml
// 글마다 완성된 HTML을 만들어 두므로 자바스크립트 없이도 검색엔진(구글·네이버)이 본문을 그대로 읽는다.
// 실행: npm run blog (build·dev 전에 자동 실행)
// 글 앞머리(frontmatter): title, description, date(YYYY-MM-DD), slug, tags(쉼표), draft(true면 운영 배포 제외, 미리보기에는 표시)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'content', 'blog');
const OUT = join(ROOT, 'public', 'blog');
const SITE = 'https://www.saw-brandbuilder.com';
const SHOW_DRAFTS = process.env.VERCEL_ENV !== 'production' && process.env.BLOG_DRAFTS !== '0';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parse(file) {
  const raw = readFileSync(join(SRC, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: 앞머리(---)가 없습니다`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  for (const k of ['title', 'description', 'date', 'slug']) if (!meta[k]) throw new Error(`${file}: ${k} 가 비어 있습니다`);
  if (!/^[a-z0-9-]+$/.test(meta.slug)) throw new Error(`${file}: slug는 영문 소문자·숫자·하이픈만`);
  return {
    ...meta,
    draft: meta.draft === 'true',
    tags: (meta.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
    html: marked.parse(m[2]),
    url: `${SITE}/blog/${meta.slug}/`,
  };
}

const fmtDate = (d) => d.replaceAll('-', '.');

function layout({ title, description, url, type = 'website', body, extraHead = '' }) {
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
<link rel="alternate" type="application/rss+xml" title="S A W Blog" href="${SITE}/blog/rss.xml" />
<meta property="og:type" content="${type}" />
<meta property="og:site_name" content="S A W Brandbuilder" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:image" content="${SITE}/resources/thumbs/r-001-og.jpg" />
<meta name="twitter:card" content="summary_large_image" />
${extraHead}
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet" />
<link rel="stylesheet" href="/blog/blog.css" />
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header class="bl-nav"><div class="bl-wrap bl-nav__inner">
  <a href="/" aria-label="S A W brandbuilder 홈"><img src="/logo_light.svg" alt="S A W brandbuilder" class="bl-logo" /></a>
  <nav class="bl-nav__menu">
    <a href="/">Home</a><a href="/resources/">Resources</a><a href="/blog/" class="is-active">Blog</a>
    <a href="/#contact" class="bl-nav__cta">Contact</a>
  </nav>
</div></header>
<main>
${body}
</main>
<footer class="bl-foot"><div class="bl-wrap">
  <span>S A W Brandbuilder</span>
  <span><a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a> · <a href="https://instagram.com/s_a_w_brandbuilder" target="_blank" rel="noopener">Instagram</a> · <a href="/blog/rss.xml">RSS</a></span>
</div></footer>
</body>
</html>
`;
}

function postPage(p) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description,
    datePublished: p.date, dateModified: p.updated || p.date, mainEntityOfPage: p.url,
    author: { '@type': 'Organization', name: 'S A W Brandbuilder' },
    publisher: { '@type': 'Organization', name: 'S A W Brandbuilder', logo: { '@type': 'ImageObject', url: `${SITE}/logo_light.svg` } },
  };
  const extraHead = `<meta property="article:published_time" content="${p.date}" />
${p.draft ? '<meta name="robots" content="noindex" />\n' : ''}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
  const body = `<article class="bl-wrap bl-post">
  <a href="/blog/" class="bl-back">← 블로그</a>
  <div class="bl-meta"><time datetime="${p.date}">${fmtDate(p.date)}</time>${p.tags.map((t) => `<span>#${esc(t)}</span>`).join('')}${p.draft ? '<span class="bl-draft">초안 · 미리보기 전용</span>' : ''}</div>
  <h1 class="bl-post__title">${esc(p.title)}</h1>
  <p class="bl-post__lead">${esc(p.description)}</p>
  <div class="bl-prose">${p.html}</div>
  <aside class="bl-cta">
    <p>브랜드 제품의 기획부터 생산까지, S A W와 이야기해 보세요.</p>
    <a href="/#contact">문의하기 →</a>
  </aside>
</article>`;
  return layout({ title: `${p.title} — S A W Blog`, description: p.description, url: p.url, type: 'article', body, extraHead });
}

function indexPage(posts) {
  const items = posts.length
    ? posts.map((p) => `<li class="bl-item"><a href="/blog/${p.slug}/">
      <div class="bl-meta"><time datetime="${p.date}">${fmtDate(p.date)}</time>${p.tags.map((t) => `<span>#${esc(t)}</span>`).join('')}${p.draft ? '<span class="bl-draft">초안</span>' : ''}</div>
      <h2 class="bl-item__title">${esc(p.title)}</h2>
      <p class="bl-item__desc">${esc(p.description)}</p>
    </a></li>`).join('\n')
    : '<li class="bl-empty">첫 글을 준비하고 있습니다.</li>';
  const body = `<section class="bl-wrap bl-hero">
  <div class="bl-eyebrow">BLOG</div>
  <h1 class="bl-title">블로그</h1>
  <p class="bl-lead">의류 제조 현장에서 AX(AI 전환) 솔루션을 직접 만들어 가는 과정을 기록합니다.</p>
</section>
<ul class="bl-wrap bl-list">
${items}
</ul>`;
  return layout({ title: 'Blog — S A W Brandbuilder', description: '의류 제조 창업자가 생산 현장의 AX 솔루션을 직접 개발하며 배운 것을 기록합니다.', url: `${SITE}/blog/`, body });
}

function rss(posts) {
  const items = posts.map((p) => `<item><title>${esc(p.title)}</title><link>${p.url}</link><guid>${p.url}</guid><pubDate>${new Date(`${p.date}T09:00:00+09:00`).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>S A W Blog</title><link>${SITE}/blog/</link><description>의류 제조 창업자의 AX 솔루션 개발기</description><language>ko</language>
${items}
</channel></rss>
`;
}

function sitemap(posts) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    [`${SITE}/`, today, '1.0'],
    [`${SITE}/resources/`, today, '0.8'],
    [`${SITE}/blog/`, posts[0]?.date || today, '0.8'],
    ...posts.map((p) => [p.url, p.updated || p.date, '0.7']),
    [`${SITE}/privacy/`, '2026-12-02', '0.3'],
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([loc, mod, pr]) => `  <url><loc>${loc}</loc><lastmod>${mod}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
}

const all = existsSync(SRC) ? readdirSync(SRC).filter((f) => f.endsWith('.md')).map(parse) : [];
const visible = all.filter((p) => SHOW_DRAFTS || !p.draft).sort((a, b) => b.date.localeCompare(a.date));
const published = visible.filter((p) => !p.draft);

// 이전 생성물 정리(blog.css는 손으로 관리하는 파일이라 남긴다)
mkdirSync(OUT, { recursive: true });
for (const e of readdirSync(OUT, { withFileTypes: true })) {
  if (e.isDirectory() || e.name === 'index.html' || e.name === 'rss.xml') rmSync(join(OUT, e.name), { recursive: true, force: true });
}

writeFileSync(join(OUT, 'index.html'), indexPage(visible));
for (const p of visible) {
  mkdirSync(join(OUT, p.slug), { recursive: true });
  writeFileSync(join(OUT, p.slug, 'index.html'), postPage(p));
}
writeFileSync(join(OUT, 'rss.xml'), rss(published));
writeFileSync(join(ROOT, 'public', 'sitemap.xml'), sitemap(published));
console.log(`blog: ${visible.length}편 생성 (공개 ${published.length}, 초안 표시 ${SHOW_DRAFTS ? '켜짐' : '꺼짐'})`);
