#!/usr/bin/env node
import { readFileSync, readdirSync, mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import matter from 'gray-matter';

const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content/blog');
const OUTPUT_DIR = path.join(ROOT, 'public/blog');
// Turkish editions live in content/blog/tr and share their English post's slug.
const TR_CONTENT_DIR = path.join(CONTENT_DIR, 'tr');
const TR_OUTPUT_DIR = path.join(ROOT, 'public/tr/blog');
const SITE_URL = 'https://notonlyartificial.com';
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slugify = (s) => String(s).toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
const formatDate = (d, lang = 'en') => new Date(`${d}T00:00:00Z`).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// alternates: [{ lang, path }] for hreflang links between language editions.
const alternateLinks = (alternates = []) => alternates
  .map(a => `\n  <link rel="alternate" hreflang="${a.lang}" href="${SITE_URL}${a.path}">`).join('');

const NAV = [['/ai-office/', 'AI Office', 'ai-office'], ['/blog/', 'Journal', 'journal'], ['/approach/', 'Our Approach', 'approach']];
const navLinks = (current) => NAV.map(([href, label, key]) => `<a href="${href}"${key === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');
const SUBSCRIBE_URL = 'https://notonlyartificial.substack.com/subscribe';
const subscribeLink = (lang = 'en', cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${SUBSCRIBE_URL}" target="_blank" rel="noopener" data-subscribe>${lang === 'tr' ? 'Abone ol' : 'Subscribe'}</a>`;
const siteHeader = (current, lang = 'en') => `<header class="site-header wrap">
  <a class="brand" href="/" aria-label="Not Only Artificial home"><img src="/assets/responsive/logo-white-576.webp" alt="Not Only Artificial" width="1889" height="398"></a>
  <nav class="site-nav" aria-label="Main navigation">${navLinks(current)}${subscribeLink(lang)}<a class="hello" href="mailto:hello@notonlyartificial.com">Say hello</a></nav>
  <details class="mobile-menu"><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation">${navLinks(current)}${subscribeLink(lang)}<a href="mailto:hello@notonlyartificial.com">Say hello</a></nav></details>
</header>`;
const subscribeEmbed = (lang = 'en') => `<aside class="subscribe-embed"><iframe src="https://notonlyartificial.substack.com/embed" title="${lang === 'tr' ? 'Not Only Artificial bültenine abone ol' : 'Subscribe to Not Only Artificial'}" loading="lazy" scrolling="no"></iframe>${lang === 'tr' ? '<small>Yazılar İngilizce gönderilir.</small>' : ''}</aside>`;
const subscribeBox = (lang = 'en', dark = false) => `<aside class="subscribe-box${dark ? ' dark' : ''}"><p>${lang === 'tr' ? 'Yeni yazılar e-postana gelsin.' : 'New essays, straight to your inbox.'}</p>${subscribeLink(lang, 'btn')}${lang === 'tr' ? '<small>Yazılar İngilizce gönderilir.</small>' : ''}</aside>`;
const siteFooter = `<footer class="site-footer wrap"><a href="/" aria-label="Not Only Artificial home"><img src="/assets/responsive/logo-white-576.webp" alt="Not Only Artificial" width="1889" height="398"></a><span>Not anti-AI. Anti AI-for-everything. · © 2026 Not Only Artificial</span></footer>`;

const page = ({ title, description, body, lang = 'en', alternates, current = 'journal' }) => `<!doctype html>
<html lang="${lang}">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-0ELDNRLBN6"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-0ELDNRLBN6');
  </script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#09090b">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)}</title>${alternateLinks(alternates)}
  <link rel="stylesheet" href="/site.css">
</head>
<body>
<a class="skip-link" href="#main">${lang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}</a>
${siteHeader(current, lang)}
${body}
${siteFooter}
<script src="/site.js"></script>
</body>
</html>
`;

const T = {
  en: { minRead: 'min read', journal: '← The Journal', all: 'All', questions: 'Questions only', featured: 'Featured', read: 'Read the essay →',
    keep: 'Keep reading', allEssays: 'All essays →', by: 'By NOA' },
  tr: { minRead: 'dk okuma', journal: '← Yazılar', all: 'Tümü', questions: 'Sadece sorular', featured: 'Öne çıkan', read: 'Yazıyı oku →',
    keep: 'Okumaya devam et', allEssays: 'Tüm yazılar →', by: 'NOA' },
};
const shortDate = (d, lang = 'en') => new Date(`${d}T00:00:00Z`).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });
const monthLabel = (d, lang = 'en') => new Date(`${d}T00:00:00Z`).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const metaLine = (p, withCategory = true) => `${withCategory ? `${escapeHtml(p.category)} · ` : ''}${shortDate(p.date, p.lang)} · ${p.readingMinutes} ${T[p.lang].minRead}`;
const isQuestion = (p) => p.title.includes('?');

const homeImageWidths = JSON.parse(readFileSync(path.join(ROOT, 'public/assets/responsive/sources.json'), 'utf8'));

// Optional pre-optimized covers: new posts safely fall back to their source image.
const responsiveImage = (p, sizes) => {
  const stem = path.basename(p.image, path.extname(p.image));
  const variants = [280, 640, 960].map(w => ({ w, url: `/assets/responsive/${stem}-${w}.webp` }))
    .filter(v => existsSync(path.join(ROOT, 'public', v.url)));
  if (!variants.length) return '';
  // Describe the original with its actual width so browsers select the correct density.
  return ` srcset="${variants.map(v => `${v.url} ${v.w}w`).join(', ')}, ${escapeHtml(p.image)} ${homeImageWidths[p.image] || 1200}w" sizes="${sizes}"`;
};
const coverImg = (p, sizes, cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="${escapeHtml(p.image)}"${responsiveImage(p, sizes)} alt="" width="1200" height="800" loading="lazy" decoding="async">`;

const homeFeatured = (p) => `<a class="home-lead" href="${postPath(p)}">${coverImg(p, '(max-width: 800px) calc(100vw - 80px), 640px')}<p class="meta">${metaLine(p)}</p><h3>${escapeHtml(p.title)}</h3><p class="ex">${escapeHtml(p.excerpt)}</p></a>`;
const homePostRow = (p) => `<a class="row-s" href="${postPath(p)}">${coverImg(p, '120px')}<div><span class="meta">${escapeHtml(p.category)} · ${shortDate(p.date)}</span><b>${escapeHtml(p.title)}</b></div></a>`;

const postPath = (p) => `${p.lang === 'tr' ? '/tr' : ''}/blog/${p.slug}/`;

// The Journal: essays hang on the line, month by month.
function journalBody(list, lang, head) {
  const t = T[lang];
  const featured = list.find(p => p.featured) || list[0];
  const themes = [...new Set(list.map(p => p.category))];
  const months = [];
  for (const p of list) {
    const m = monthLabel(p.date, lang);
    let g = months.find(x => x.m === m);
    if (!g) months.push(g = { m, items: [] });
    g.items.push(p);
  }
  const row = (p) => `<a class="row" href="${postPath(p)}" data-theme="${escapeHtml(p.category)}" data-question="${isQuestion(p) ? 1 : 0}">${coverImg(p, '(max-width: 800px) 110px, 200px')}<div><span class="meta">${metaLine(p)}</span><b>${escapeHtml(p.title)}</b><p>${escapeHtml(p.excerpt)}</p></div></a>`;
  return `<main id="main">
<section class="wrap jhead">${head}${subscribeBox(lang, true)}</section>
<div class="wrap filters" role="group" aria-label="${lang === 'tr' ? 'Süz' : 'Filter'}"><button type="button" aria-pressed="true" data-theme="">${t.all}</button>${themes.map(c => `<button type="button" aria-pressed="false" data-theme="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}<span class="sep" aria-hidden="true"></span><button type="button" aria-pressed="false" data-question="1">${t.questions}</button></div>
${featured ? `<section class="wrap feat"><a href="${postPath(featured)}" tabindex="-1" aria-hidden="true">${coverImg(featured, '(max-width: 800px) calc(100vw - 40px), 760px')}</a><div><p class="meta">${t.featured} · ${metaLine(featured)}</p><h2><a href="${postPath(featured)}">${escapeHtml(featured.title)}</a></h2><p class="ex">${escapeHtml(featured.excerpt)}</p><a class="link" href="${postPath(featured)}">${t.read}</a></div></section>` : ''}
<div class="wrap timeline has-spine"><div class="spine" aria-hidden="true"><i></i></div>
${months.map(g => `<section class="month stop"><div class="dot" aria-hidden="true"></div><h2>${g.m}</h2>${g.items.map(row).join('')}</section>`).join('\n')}
</div>
</main>`;
}

function loadPosts(dir = CONTENT_DIR, lang = 'en') {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((filename) => {
      const { data, content } = matter(readFileSync(path.join(dir, filename), 'utf8'));
      const body = content.replace(/^\s*#[^\n]*\n+/, '');
      const text = body.replace(/[#*_`>[\]!-]/g, ' ').replace(/\s+/g, ' ').trim();
      // Covers are local editorial assets; reject remote or traversal paths.
      // New article packages use `cover_image`, while older posts use `image`.
      const requestedImage = data.cover_image || data.image;
      const image = typeof requestedImage === 'string' &&
        /^\/(?:assets|images\/journal)\/[a-zA-Z0-9_-]+\.(?:webp|png|jpg|svg)$/.test(requestedImage)
        ? requestedImage : '/assets/research.webp';
      return {
        slug: slugify(data.slug || filename.replace(/\.md$/, '')),
        title: data.title || filename.replace(/\.md$/, ''),
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date ? String(data.date).slice(0, 10) : '1970-01-01',
        excerpt: data.excerpt || data.description || text.slice(0, 160) + (text.length > 160 ? '…' : ''),
        category: data.category || 'Perspectives',
        image,
        featured: data.featured === true,
        readingMinutes: Math.max(1, Math.ceil(text.split(/\s+/).length / 220)),
        draft: !!data.draft,
        lang,
        html: marked.parse(body),
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function replaceRegion(html, name, body) {
  const start = `<!-- ${name}:START -->`;
  const end = `<!-- ${name}:END -->`;
  const startIdx = html.indexOf(start);
  const endIdx = html.indexOf(end);
  if (startIdx === -1 || endIdx < startIdx) throw new Error(`Missing homepage region: ${name}`);
  return html.slice(0, startIdx + start.length) + '\n' + body + '\n    ' + html.slice(endIdx);
}

// EN / TR switch, when the other edition exists.
const langSwitch = (p, other) => {
  if (!other) return '';
  const en = p.lang === 'en' ? p : other, tr = p.lang === 'tr' ? p : other;
  return `<span class="lang"><a href="${postPath(en)}" hreflang="en" lang="en"${p.lang === 'en' ? ' aria-current="true"' : ''}>EN</a><a href="${postPath(tr)}" hreflang="tr" lang="tr"${p.lang === 'tr' ? ' aria-current="true"' : ''}>TR</a></span>`;
};

// Sources move to the end in small type; a paragraph that is only bold text becomes a pull quote.
const articleHtml = (html) => html
  .replace(/(<h[23][^>]*>(?:References|Kaynaklar)<\/h[23]>)([\s\S]*)$/, '<div class="refs">$1$2</div>')
  .replace(/<p><strong>([^<]+)<\/strong><\/p>/g, '<p class="pull">$1</p>');

const withSubscribe = (html, lang) => html.includes('<div class="refs">')
  ? html.replace('<div class="refs">', `${subscribeEmbed(lang)}<div class="refs">`)
  : html + subscribeEmbed(lang);

function writePost(p, other, outDir, list) {
  const t = T[p.lang];
  const listPath = p.lang === 'tr' ? '/tr/blog/' : '/blog/';
  const related = [...list.filter(x => x !== p && x.category === p.category), ...list.filter(x => x !== p && x.category !== p.category)].slice(0, 3);
  const dir = path.join(outDir, p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), page({
    title: `${p.title} — Not Only Artificial`, description: p.excerpt, lang: p.lang,
    alternates: other ? [{ lang: p.lang, path: postPath(p) }, { lang: other.lang, path: postPath(other) }] : undefined,
    body: `<main id="main">
<section class="col phead"><div class="top"><a href="${listPath}">${t.journal}</a>${langSwitch(p, other)}</div>
<p class="eyebrow">${escapeHtml(p.category)}</p><h1>${escapeHtml(p.title)}</h1><p class="deck">${escapeHtml(p.excerpt)}</p><p class="meta">${t.by} · ${formatDate(p.date, p.lang)} · ${p.readingMinutes} ${t.minRead}</p></section>
<article class="paper"><div class="read" aria-hidden="true"><i></i><b></b></div>
<div class="col"><img class="cover" src="${escapeHtml(p.image)}" alt="" width="1200" height="800"><div class="body">${withSubscribe(articleHtml(p.html), p.lang)}</div></div>
${related.length ? `<section class="keep" aria-labelledby="keep-title"><div class="keep-head"><h2 id="keep-title">${t.keep}</h2><a href="${listPath}">${t.allEssays}</a></div><div class="keep-grid">${related.map(r => `<a href="${postPath(r)}">${coverImg(r, '(max-width: 800px) 120px, 380px')}<div><p class="m">${metaLine(r)}</p><b>${escapeHtml(r.title)}</b><p class="x">${escapeHtml(r.excerpt)}</p></div></a>`).join('')}</div></section>` : ''}
</article>
</main>`,
  }));
}

// Full-text RSS of the English essays (also what Substack's importer reads).
const absUrls = (html) => html.replace(/(src|href)="\/(?!\/)/g, `$1="${SITE_URL}/`);
const cdata = (s) => `<![CDATA[${String(s).replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
function writeFeed(posts, outDir) {
  const items = posts.map(p => {
    const url = `${SITE_URL}${postPath(p)}`;
    // The source note sits right after the essay, before any references.
    const note = `<p><em>Originally published at <a href="${url}">notonlyartificial.com</a></em></p>`;
    const body = absUrls(p.html);
    const refs = body.search(/<h[23][^>]*>(?:References|Kaynaklar)<\/h[23]>/);
    const content = `<img src="${SITE_URL}${p.image}" alt="">
${refs === -1 ? body + note : body.slice(0, refs) + note + body.slice(refs)}`;
    return `  <item>
    <title>${escapeHtml(p.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <pubDate>${new Date(`${p.date}T09:00:00Z`).toUTCString()}</pubDate>
    <category>${escapeHtml(p.category)}</category>
    <description>${escapeHtml(p.excerpt)}</description>
    <content:encoded>${cdata(content)}</content:encoded>
  </item>`;
  }).join('\n');
  writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Not Only Artificial — The Journal</title>
  <link>${SITE_URL}/blog/</link>
  <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml"/>
  <description>Thoughtful essays on AI, work and human judgment.</description>
  <language>en</language>
${items}
</channel>
</rss>
`);
}

function build() {
  const posts = loadPosts();
  const trPosts = loadPosts(TR_CONTENT_DIR, 'tr');
  const enBySlug = new Map(posts.map(p => [p.slug, p]));
  const trBySlug = new Map(trPosts.map(p => [p.slug, p]));
  rmSync(OUTPUT_DIR, { recursive: true, force: true });
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(path.join(OUTPUT_DIR, 'index.html'), page({
    title: 'Journal — Not Only Artificial',
    description: 'Independent thinking on AI, human judgment, and what comes next.',
    alternates: trPosts.length ? [{ lang: 'en', path: '/blog/' }, { lang: 'tr', path: '/tr/blog/' }] : undefined,
    body: journalBody(posts, 'en', `<p class="eyebrow">The Journal</p><h1>Towards better <em>use of AI.</em></h1>
  <p class="intro-text">Ideas on people, technology and a more thoughtful future.</p>
  <p class="note"><b>Human judgment. AI research. Shared work.</b> AI helps us find sources, explore connections and synthesize research. We bring context, critical judgment and editorial direction, and take responsibility for what we publish.</p>
  ${trPosts.length ? `<a class="link other-lang" href="/tr/blog/" hreflang="tr" lang="tr">Türkçe yazılar →</a>` : ''}`),
  }));
  for (const p of posts) writePost(p, trBySlug.get(p.slug), OUTPUT_DIR, posts);
  writeFeed(posts, OUTPUT_DIR);

  rmSync(TR_OUTPUT_DIR, { recursive: true, force: true });
  if (trPosts.length) {
    mkdirSync(TR_OUTPUT_DIR, { recursive: true });
    writeFileSync(path.join(TR_OUTPUT_DIR, 'index.html'), page({
      title: 'Yazılar — Not Only Artificial',
      description: 'Yapay zekâ, insan muhakemesi ve sonrası üzerine bağımsız düşünceler.',
      lang: 'tr',
      alternates: [{ lang: 'en', path: '/blog/' }, { lang: 'tr', path: '/tr/blog/' }],
      body: journalBody(trPosts, 'tr', `<p class="eyebrow">Yazılar</p><h1>Yapay zekâyı <em>daha iyi kullanmaya doğru.</em></h1>
  <p class="intro-text">İnsanlar, teknoloji ve daha düşünceli bir gelecek üzerine.</p>
  <a class="link other-lang" href="/blog/" hreflang="en" lang="en">All essays in English →</a>`),
    }));
    for (const p of trPosts) writePost(p, enBySlug.get(p.slug), TR_OUTPUT_DIR, trPosts);
  }
  const indexPath = path.join(ROOT, 'public/index.html');
  let html = readFileSync(indexPath, 'utf8');
  const featured = posts.find(p => p.featured) || posts[0];
  const previewPosts = posts.filter(p => !featured || p.slug !== featured.slug).slice(0, 3);
  html = replaceRegion(html, 'BLOG_PREVIEW', previewPosts.map(homePostRow).join('\n') || '<p class="blog-empty">No posts yet — check back soon.</p>');
  html = replaceRegion(html, 'FEATURED_POST', featured ? homeFeatured(featured) : '');
  writeFileSync(indexPath, html);
  console.log(`[blog] built ${posts.length} post(s), ${trPosts.length} Turkish post(s) and homepage previews`);
}
build();
