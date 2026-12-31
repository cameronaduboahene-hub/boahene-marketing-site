// Static site generator for boahenemarketing. Run: node build.mjs  → dist/
import fs from "node:fs";
import path from "node:path";
import { SITE, SERVICES, INDUSTRIES, PROCESS, HOME_FAQS, FOUNDER, CLIENT_WORK, REVIEWS } from "./content.mjs";
import { ARTICLES } from "./articles.mjs";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DIST = path.join(ROOT, "dist");
const TODAY = new Date().toISOString().slice(0, 10);
const V = Date.now().toString(36);

fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "src"), DIST, { recursive: true });

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const abs = (p) => SITE.url + p;
const sameAs = [SITE.gbp, ...SITE.social.filter((s) => s.href).map((s) => s.href)].filter(Boolean);

const ORG = {
  "@type": "ProfessionalService",
  "@id": abs("/#organization"),
  name: SITE.name,
  url: abs("/"),
  logo: abs("/assets/brand/logo-mark.png"),
  image: abs("/assets/og/og-default.jpg"),
  description:
    "Digital marketing and web design agency helping small and medium-sized businesses build a powerful online presence, attract more customers and grow.",
  slogan: SITE.tagline,
  email: SITE.email,
  telephone: SITE.phoneE164,
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: "US" },
  areaServed: [{ "@type": "City", name: `${SITE.city}, ${SITE.region}` }, { "@type": "Country", name: SITE.areaServed }],
  founder: { "@type": "Person", "@id": abs("/about/#founder"), name: FOUNDER.name, jobTitle: FOUNDER.role, image: abs(FOUNDER.photo), worksFor: { "@id": abs("/#organization") } },
  knowsAbout: [
    "Web design",
    "Website redesign",
    "Search engine optimization",
    "Local SEO",
    "Lead generation",
    "Digital marketing",
    "Contractor marketing",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website and marketing services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: abs(`/services/${s.slug}/`) },
    })),
  },
  ...(sameAs.length ? { sameAs } : {}),
};
const WEBSITE = { "@type": "WebSite", "@id": abs("/#website"), name: SITE.name, url: abs("/"), publisher: { "@id": ORG["@id"] } };

function breadcrumb(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })),
  };
}
function faqLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/* ------------------------------------------------------------------ chrome */
const ICON = {
  arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
  diag: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>',
  check: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="m6 10.3 2.6 2.6L14.2 7"/></svg>',
  chev: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>',
};
const MARK = `<svg class="mark" viewBox="0 0 100 90" aria-hidden="true"><defs><linearGradient id="mk" x1="20" y1="50" x2="80" y2="86" gradientUnits="userSpaceOnUse"><stop stop-color="#6A97FF"/><stop offset="1" stop-color="#2F6BFF"/></linearGradient></defs><path fill="url(#mk)" fill-rule="evenodd" d="M32 52H58A16.5 16.5 0 0 1 58 85H32Z M33 63H56A5.5 5.5 0 0 1 56 74H33Z"/><path fill="currentColor" fill-rule="evenodd" d="M18 16H70V31A17 17 0 0 1 53 48H33V85H18Z M33 29H51A5 5 0 0 1 51 39H33Z"/><rect x="74" y="5" width="8" height="8" rx="1.5" fill="url(#mk)"/></svg>`;
const LOGO = `<span class="logo">${MARK}<span class="logo-text"><b>BOAHENE</b><i>MARKETING</i></span></span>`;

function header(active) {
  const svcLinks = SERVICES.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join("");
  const indLinks = INDUSTRIES.map((s) => `<li><a href="/industries/${s.slug}/">${esc(s.title)}</a></li>`).join("");
  const item = (href, label, key) =>
    `<li><a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="nav-bar">
    <a href="/" class="nav-brand" aria-label="${SITE.name} home">${LOGO}</a>
    <nav class="nav-links" aria-label="Primary">
      <ul>
        ${item("/", "Home", "home")}
        <li class="has-menu"><a href="/services/"${active === "services" ? ' aria-current="page"' : ""}>Services ${ICON.chev}</a><ul class="menu">${svcLinks}</ul></li>
        <li class="has-menu"><a href="/industries/"${active === "industries" ? ' aria-current="page"' : ""}>Industries ${ICON.chev}</a><ul class="menu">${indLinks}</ul></li>
        ${item("/work/", "Portfolio", "work")}
        ${item("/about/", "About", "about")}
        ${item("/contact/", "Contact", "contact")}
      </ul>
    </nav>
    <a href="/contact/" class="btn-nav">Get Started ${ICON.arrow}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="Open menu"><span></span><span></span></button>
  </div>
  <div class="mmenu" id="mmenu" hidden>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/services/">Services</a></li>
      <li><a href="/industries/">Industries</a></li>
      <li><a href="/work/">Portfolio</a></li>
      <li><a href="/about/">About</a></li>
      <li><a href="/resources/">Resources</a></li>
      <li><a href="/contact/">Contact</a></li>
    </ul>
    <a href="/contact/" class="btn-primary btn-block">Get Started ${ICON.arrow}</a>
  </div>
</header>`;
}

function footer() {
  const social = SITE.social.filter((s) => s.href);
  return `<footer class="foot">
  <div class="shell foot-grid">
    <div class="foot-brand">
      ${LOGO}
      <p>${esc(SITE.tagline)}</p>
      <a class="btn-ghost" href="/contact/">Start a project ${ICON.diag}</a>
    </div>
    <nav aria-label="Services"><p class="foot-h">Services</p><ul>${SERVICES.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join("")}</ul></nav>
    <nav aria-label="Industries"><p class="foot-h">Industries</p><ul>${INDUSTRIES.map((s) => `<li><a href="/industries/${s.slug}/">${esc(s.title)}</a></li>`).join("")}</ul></nav>
    <div><p class="foot-h">Company</p><ul>
      <li><a href="/about/">About</a></li><li><a href="/work/">Portfolio</a></li><li><a href="/process/">Process</a></li>
      <li><a href="/resources/">Resources</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy</a></li></ul>
      <p class="foot-h foot-h--gap">Contact</p>
      <ul><li><a href="tel:${SITE.phoneE164}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="${SITE.gbp}" target="_blank" rel="noopener">Google Business Profile</a></li><li>Based in ${SITE.city}, ${SITE.region}. Serving businesses across the United States.</li></ul>
      ${social.length ? `<ul class="foot-social">${social.map((s) => `<li><a href="${esc(s.href)}" rel="noopener" target="_blank">${esc(s.label)}</a></li>`).join("")}</ul>` : ""}
    </div>
  </div>
  <div class="shell foot-bottom"><p>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p><a href="#main">Back to top</a></div>
</footer>`;
}

function layout({ path: p, title, desc, body, active, ld = [], ogImage = "/assets/og/og-default.jpg", preload = "", noindex = false, ogType = "website" }) {
  const graph = { "@context": "https://schema.org", "@graph": [ORG, WEBSITE, ...ld] };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(p)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#05070B">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(p)}">
<meta property="og:image" content="${abs(ogImage)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs(ogImage)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap">
${preload}
<link rel="stylesheet" href="/assets/css/site.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<div class="cur" aria-hidden="true"><span class="cur-ring"></span><span class="cur-dot"></span></div>
<script src="/assets/vendor/gsap.min.js?v=${V}" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js?v=${V}" defer></script>
<script src="/assets/vendor/lenis.min.js?v=${V}" defer></script>
<script src="/assets/js/site.js?v=${V}" defer></script>
</body>
</html>`;
}

/* --------------------------------------------------------------- partials */
const img = (name, alt, cls = "", eager = false) =>
  `<img class="${cls}" src="/assets/img/${name}-800.webp" srcset="/assets/img/${name}-800.webp 800w, /assets/img/${name}-1600.webp 1600w" sizes="(max-width: 900px) 100vw, 50vw" alt="${esc(alt)}" width="1600" height="900" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

function crumbs(items) {
  return `<nav class="crumbs shell" aria-label="Breadcrumb"><ol>${items
    .map(([n, p], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`))
    .join("")}</ol></nav>`;
}

function faqBlock(faqs, heading = "Frequently asked questions") {
  return `<section class="sec faq" aria-labelledby="faq-h"><div class="shell faq-grid">
  <div><p class="kicker">FAQ</p><h2 id="faq-h" class="h2" data-reveal>${heading}</h2><p class="lede">Still have a question? <a class="link" href="/contact/">Ask us directly</a>.</p></div>
  <div class="faq-list">${faqs
    .map(([q, a]) => `<details class="faq-item"><summary><span>${esc(q)}</span>${ICON.chev}</summary><p>${esc(a)}</p></details>`)
    .join("")}</div></div></section>`;
}

function ctaBand(title = "Ready to Take Your Business to the Next Level?", sub = "Let's build a digital presence that makes your business impossible to overlook.") {
  return `<section class="cta-band" aria-labelledby="cta-h"><div class="cta-glow" aria-hidden="true"></div><div class="cta-orb" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="shell cta-inner"><h2 id="cta-h" class="h-cta" data-reveal>${title}</h2><p class="lede">${sub}</p>
  <a class="btn-primary btn-lg" href="/contact/">Start Your Project ${ICON.arrow}</a></div></section>`;
}

function processBlock() {
  return `<section class="sec process" aria-labelledby="proc-h"><div class="shell proc-grid">
  <div class="proc-side"><p class="kicker">Our process</p><h2 id="proc-h" class="h2" data-reveal>From Vision to Launch.</h2>
  <p class="lede">A clear, collaborative path with no surprises. You always know what is happening, what comes next and what we need from you.</p>
  <p class="proc-meter" aria-hidden="true"><span data-proc-pct>0</span>%<small>Journey to launch</small></p></div>
  <ol class="proc-steps" data-proc><span class="proc-rail" aria-hidden="true"><span class="proc-fill" data-proc-fill></span></span>
  ${PROCESS.map(([t, d], i) => `<li class="proc-step"><span class="proc-node" aria-hidden="true"></span><div class="proc-card"><p class="proc-num">Step 0${i + 1}</p><h3>${t}</h3><p>${d}</p></div></li>`).join("")}
  </ol></div></section>`;
}

function founderBlock(headingTag = "h2", withLink = true) {
  return `<section class="sec founder" id="founder" aria-labelledby="founder-h"><div class="shell founder-grid">
  <figure class="founder-photo"><img src="${FOUNDER.photo}" width="440" height="550" loading="lazy" decoding="async" alt="${esc(FOUNDER.name)}, ${esc(FOUNDER.role.toLowerCase())} of ${SITE.name}"><figcaption><b>${esc(FOUNDER.name)}</b><span>${esc(FOUNDER.role)}</span></figcaption></figure>
  <div class="founder-copy"><p class="kicker">About me</p><${headingTag} id="founder-h" class="h2" data-reveal>${esc(FOUNDER.headline)}</${headingTag}>
  ${FOUNDER.bio.map((b) => `<p class="founder-p">${esc(b)}</p>`).join("")}
  <div class="actions"><a class="btn-primary" href="/contact/">Work with Cameron ${ICON.arrow}</a><a class="btn-ghost" href="tel:${SITE.phoneE164}">Call ${SITE.phone}</a>${withLink ? `<a class="link-arrow founder-more" href="/about/">More about Boahene Marketing ${ICON.arrow}</a>` : ""}</div></div>
  </div></section>`;
}

const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"/></svg>';

function workShowcase(list = CLIENT_WORK, headingTag = "h3") {
  return `<ul class="cw-grid">${list
    .map(
      (w, i) => `<li class="cw${i === 0 ? " cw--lead" : ""}">
    <div class="cw-media" aria-hidden="true">
      <div class="cw-desk"><div class="cw-bar"><i></i><i></i><i></i><span>${esc(w.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</span></div><img src="/assets/img/work/${w.img}-desktop.webp" alt="" loading="lazy" decoding="async" width="1200" height="750"></div>
      <div class="cw-phone"><img src="/assets/img/work/${w.img}-mobile.webp" alt="" loading="lazy" decoding="async" width="400" height="866"></div>
    </div>
    <div class="cw-body"><p class="cw-meta"><span class="tag">${esc(w.industry)}</span><span>${esc(w.location)}</span></p>
      <${headingTag}>${esc(w.name)}</${headingTag}><p>${esc(w.summary)}</p>
      <a class="link-arrow" href="${esc(w.url)}" target="_blank" rel="noopener">Visit the live site<span class="sr-only"> for ${esc(w.name)} (opens in a new tab)</span> ${ICON.diag}</a></div>
  </li>`,
    )
    .join("")}</ul>`;
}

function reviewsBlock() {
  const has = REVIEWS.length > 0;
  const cards = REVIEWS.map(
    (r) => `<li class="rv"><div class="rv-stars" aria-label="${r.rating} out of 5 stars">${STAR.repeat(r.rating)}</div><blockquote><p>${esc(r.text)}</p></blockquote>
    <p class="rv-who"><b>${esc(r.name)}</b>${r.business ? `<span>${esc(r.business)}</span>` : ""}${r.date ? `<time datetime="${r.date}">${r.date}</time>` : ""}</p></li>`,
  ).join("");
  return `<section class="sec reviews" id="reviews" aria-labelledby="rv-h"><div class="shell">
  <div class="sec-head rv-head"><div><p class="kicker">Testimonials</p><h2 id="rv-h" class="h2" data-reveal>What clients say about working with Boahene Marketing.</h2></div>
  <div class="rv-google"><span class="rv-g" aria-hidden="true">G</span><div><b>Reviews on Google</b><span>Verified on our Google Business Profile</span></div></div></div>
  ${has ? `<ul class="rv-grid">${cards}</ul>` : `<div class="rv-empty"><p>Read reviews from real clients on our Google Business Profile, or share your own experience.</p></div>`}
  <div class="actions"><a class="btn-primary" href="${SITE.gbp}" target="_blank" rel="noopener">Read our Google reviews ${ICON.diag}</a><a class="btn-ghost" href="${SITE.gbp}" target="_blank" rel="noopener">Leave a review</a></div>
  </div></section>`;
}

function contactForm(id = "contact") {
  const svc = [...SERVICES.map((s) => s.name), "Not sure yet"];
  const budgets = ["Under $1,500", "$1,500 to $3,000", "$3,000 to $6,000", "$6,000+", "Not sure yet"];
  return `<form class="form" action="/api/inquiry" method="post" novalidate data-form id="${id}-form">
  <p class="form-req">Fields marked <span aria-hidden="true">*</span><span class="sr-only">with an asterisk</span> are required.</p>
  <div class="row2">
    <div class="field"><label for="f-name">Full name <span aria-hidden="true">*</span></label><input id="f-name" name="fullName" autocomplete="name" required minlength="2" maxlength="120"><p class="err" id="e-fullName"></p></div>
    <div class="field"><label for="f-biz">Business name <span aria-hidden="true">*</span></label><input id="f-biz" name="businessName" autocomplete="organization" required minlength="2" maxlength="160"><p class="err" id="e-businessName"></p></div>
  </div>
  <div class="row2">
    <div class="field"><label for="f-email">Email address <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="200"><p class="err" id="e-email"></p></div>
    <div class="field"><label for="f-phone">Phone number <span aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required maxlength="40"><p class="err" id="e-phone"></p></div>
  </div>
  <div class="row2">
    <div class="field"><label for="f-svc">Type of service needed <span aria-hidden="true">*</span></label><select id="f-svc" name="service" required><option value="">Select a service</option>${svc.map((s) => `<option>${esc(s)}</option>`).join("")}</select><p class="err" id="e-service"></p></div>
    <div class="field"><label for="f-url">Current website URL <small>Optional</small></label><input id="f-url" name="websiteUrl" inputmode="url" autocomplete="url" maxlength="300" placeholder="www.yourbusiness.com"><p class="err" id="e-websiteUrl"></p></div>
  </div>
  <fieldset class="field"><legend>Project budget <span aria-hidden="true">*</span></legend><div class="chips">${budgets
    .map((b, i) => `<label class="chip"><input type="radio" name="budget" value="${esc(b)}"${i === 0 ? " required" : ""}><span>${esc(b)}</span></label>`)
    .join("")}</div><p class="err" id="e-budget"></p></fieldset>
  <div class="field"><label for="f-details">Additional project details <small>Optional</small></label><textarea id="f-details" name="details" rows="5" maxlength="4000" placeholder="What do you offer, who are your ideal customers, and what should the new website help you achieve?"></textarea></div>
  <div class="hp" aria-hidden="true"><label for="f-company">Company</label><input id="f-company" name="company" tabindex="-1" autocomplete="off"></div>
  <p class="form-status" role="status" aria-live="polite"></p>
  <button class="btn-primary btn-lg" type="submit">Request a Consultation ${ICON.arrow}</button>
  <p class="form-note">We reply within one business day. Your details are only used to respond to your inquiry. <a class="link" href="/privacy/">Privacy</a></p>
</form>`;
}

function contactSection() {
  return `<section class="sec contact" id="contact" aria-labelledby="contact-h"><div class="shell contact-grid">
  <div><p class="kicker">Contact</p><h2 id="contact-h" class="h2" data-reveal>Let's Build Something Great.</h2>
  <p class="lede">Tell us about your business and what you want your website to do. We review every inquiry and reply within one business day with next steps.</p>
  <ol class="next-steps"><li><b>Send your details</b><span>A few basics about your business and goals.</span></li><li><b>Free consultation</b><span>A short call to understand what you need.</span></li><li><b>Clear proposal</b><span>Scope, timeline and price, with no obligation.</span></li></ol>
  <p class="direct">Prefer to talk? Call or text <a class="link" href="tel:${SITE.phoneE164}">${SITE.phone}</a> or email <a class="link" href="mailto:${SITE.email}">${SITE.email}</a>. You can also <a class="link" href="${SITE.gbp}" target="_blank" rel="noopener">find us on Google</a>.</p></div>
  <div class="card-form">${contactForm()}</div></div></section>`;
}

const serviceCards = (list = SERVICES, h = "h3") =>
  `<ul class="svc-grid">${list
    .map(
      (s, i) => `<li class="svc" data-tilt><a href="/services/${s.slug}/"><span class="svc-vis svc-vis--${i + 1}" aria-hidden="true"><i></i><i></i><i></i></span><span class="svc-num">0${i + 1}</span><${h}>${esc(s.name)}</${h}><p>${esc(s.short)}</p><span class="more">Learn more ${ICON.diag}</span></a></li>`,
    )
    .join("")}</ul>`;

const GFX = {
  landscaping: '<svg viewBox="0 0 120 64"><path d="M4 56h112" class="ln"/><ellipse cx="34" cy="24" rx="16" ry="16"/><path d="M34 40v16M34 46l-6-5M34 44l6-5" class="ln"/><path d="M58 56a10 10 0 0 1 20 0z"/><path d="M76 56a12 12 0 0 1 24 0z"/><ellipse cx="98" cy="14" rx="6" ry="6"/><path d="M98 3v3M98 22v3M87 14h3M106 14h3" class="ln"/></svg>',
  construction: '<svg viewBox="0 0 120 64"><path d="M24 58V8M24 8h62M24 16 40 8M86 8v10" class="ln"/><path d="M24 8 14 18h10" class="ln"/><rect x="80" y="18" width="12" height="8" rx="1.5"/><rect x="52" y="34" width="26" height="24" rx="2"/><rect x="80" y="40" width="26" height="18" rx="2"/><path d="M60 40h10M60 46h10M88 46h10" class="ln"/><path d="M4 58h112" class="ln"/></svg>',
  painting: '<svg viewBox="0 0 120 64"><rect x="10" y="8" width="54" height="16" rx="4"/><path d="M64 16h8v14H40v10" class="ln"/><rect x="35" y="40" width="10" height="20" rx="3"/><path d="M82 58V36a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v22z"/><path d="M82 42h28" class="ln"/><path d="M14 30c6 4 12 4 18 0" class="ln"/></svg>',
  home: '<svg viewBox="0 0 120 64"><path d="M10 30 40 8l30 22"/><path d="M16 26v32h48V26"/><rect x="34" y="40" width="12" height="18" rx="1.5"/><rect x="22" y="32" width="9" height="8" rx="1"/><rect x="50" y="32" width="9" height="8" rx="1"/><path d="M84 54 104 34" class="ln"/><path d="M98 24l12 12-6 6-12-12z"/><path d="M4 58h112" class="ln"/></svg>',
  truck: '<svg viewBox="0 0 120 64"><rect x="4" y="12" width="70" height="38" rx="4"/><path d="M74 24h22l16 14v12H74z"/><circle cx="26" cy="54" r="8"/><circle cx="92" cy="54" r="8"/><path d="M14 22h22M14 30h34M14 38h18" class="ln"/></svg>',
  hvac: '<svg viewBox="0 0 120 64"><rect x="6" y="6" width="62" height="52" rx="5"/><circle cx="37" cy="32" r="17"/><path d="M37 15v34M20 32h34M25 20l24 24M49 20 25 44" class="ln"/><circle cx="37" cy="32" r="3.5"/><rect x="80" y="10" width="34" height="44" rx="8"/><circle cx="97" cy="30" r="10"/><path d="M97 23v7l4 3M88 46h18" class="ln"/></svg>',
};

const industryCards = () =>
  `<ul class="ind-grid">${INDUSTRIES.map(
    (s, i) => `<li class="ind"><a href="/industries/${s.slug}/" aria-label="${esc(s.title)}"><span class="ind-media">${
      s.image ? img(s.image, `${s.name} professional at work`, "ind-img") : `<span class="ind-img ind-img--gfx" aria-hidden="true">${GFX[s.graphic] || GFX.truck}</span>`
    }<span class="ind-num" aria-hidden="true">0${i + 1}</span></span><span class="ind-body"><span class="ind-trade">${esc(s.name)}</span><h3>${esc(s.title)}</h3><p>${esc(s.card)}</p><span class="ind-link">Explore ${esc(s.name === s.name.toUpperCase() ? s.name : s.name.toLowerCase())} websites ${ICON.arrow}</span></span></a></li>`,
  ).join("")}</ul>`;

/* ------------------------------------------------------------------ pages */
const pages = [];
const add = (p, html) => pages.push([p, html]);

// HOME
add(
  "/",
  layout({
    path: "/",
    active: "home",
    title: "Boahene Marketing | Web Design & SEO for Small Businesses and Contractors",
    desc: "Boahene Marketing builds high-performance websites, SEO and lead generation for small businesses and home service companies across the US. Request a free consultation.",
    preload: '<link rel="preload" as="image" href="/assets/img/hero-poster.webp" fetchpriority="high">',
    ld: [faqLd(HOME_FAQS)],
    body: `
<section class="hero" aria-labelledby="hero-h">
  <div class="hero-media" aria-hidden="true">
    <video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="/assets/img/hero-poster.webp">
      <source src="/assets/video/hero-loop.webm" type="video/webm"><source src="/assets/video/hero-loop.mp4" type="video/mp4">
    </video>
  </div>
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="shell hero-copy">
    <p class="eyebrow"><span class="dot"></span>Web design and digital marketing studio</p>
    <h1 id="hero-h" class="h1" data-hero>Your Business Deserves a <em>Better Digital Presence.</em></h1>
    <p class="hero-sub">Boahene Marketing builds high-performance websites and digital experiences that help businesses stand out, attract customers, and turn visitors into opportunities.</p>
    <div class="actions"><a class="btn-primary btn-lg" href="/contact/">Build Your Website ${ICON.arrow}</a><a class="btn-ghost btn-lg" href="/work/">Explore Our Work</a></div>
    <ul class="hero-points"><li>${ICON.check}Mobile-first design</li><li>${ICON.check}SEO-ready from day one</li><li>${ICON.check}Serving businesses nationwide</li></ul>
  </div>
  <button class="hero-pause" type="button" aria-label="Pause background video" data-video-toggle>Pause</button>
</section>

<section class="showcase" aria-labelledby="show-h" data-scrub-section>
  <div class="showcase-pin">
    <div class="shell showcase-grid">
      <div class="showcase-copy">
        <p class="kicker">The experience</p>
        <h2 id="show-h" class="h2" data-reveal>Websites that feel as good as the work you do.</h2>
        <ol class="showcase-steps">
          <li data-step="0"><b>A first impression that holds attention</b><span>Bold, modern design that makes your business look established from the first second.</span></li>
          <li data-step="1"><b>Clarity that builds trust</b><span>Your services, proof and process laid out so customers understand why to choose you.</span></li>
          <li data-step="2"><b>A clear next step</b><span>Calls to action placed exactly where visitors are ready to reach out.</span></li>
        </ol>
      </div>
      <div class="device device--laptop"><div class="device-screen">
        <video class="scrub" muted playsinline preload="auto" poster="/assets/img/showcase-poster.webp" data-scrub><source src="/assets/video/showcase-scrub.mp4" type="video/mp4"></video>
      </div><div class="device-base"></div></div>
    </div>
  </div>
</section>

<section class="sec services" aria-labelledby="svc-h"><div class="shell">
  <div class="sec-head split">
    <div><p class="kicker">Services</p><h2 id="svc-h" class="h2" data-reveal>Everything Your Business Needs to Grow Online.</h2>
    <p class="lede">One focused partner for the full journey: a website that earns trust, the visibility that brings people to it, and the structure that turns them into calls and inquiries.</p>
    <a class="link-arrow" href="/services/">All services ${ICON.arrow}</a></div>
    <div class="device device--tablet"><div class="device-screen"><video class="loop" muted playsinline loop preload="none" poster="/assets/img/services-poster.webp" data-autoplay><source src="/assets/video/services-scrub.mp4" type="video/mp4"></video></div></div>
  </div>
  ${serviceCards()}
</div></section>

<section class="sec industries" aria-labelledby="ind-h"><div class="shell">
  <div class="sec-head"><p class="kicker">Industries</p><h2 id="ind-h" class="h2" data-reveal>Built for home service and local businesses.</h2>
  <p class="lede">We know how homeowners choose a contractor, so every site is designed around the way your customers decide to call.</p></div>
  ${industryCards()}
</div></section>

<section class="sec work-home" aria-labelledby="cw-h"><div class="shell">
  <div class="sec-head"><p class="kicker">Recent work</p><h2 id="cw-h" class="h2" data-reveal>Websites we've built for real local businesses.</h2>
  <p class="lede">Every one of these is live, designed and built by Cameron for a home service business. <a class="link" href="/work/">See the full portfolio</a>.</p></div>
  ${workShowcase(CLIENT_WORK.slice(0, 3))}
</div></section>

${reviewsBlock()}

<section class="sec promo" aria-labelledby="promo-h"><div class="shell promo-grid">
  <div class="promo-video"><video controls muted playsinline loop preload="none" poster="/assets/img/promo-poster.webp" data-autoplay><source src="/assets/video/promo.mp4" type="video/mp4"></video>
  <p class="caption">Illustrative interface. Figures shown on screen are sample data, not client results.</p></div>
  <div><p class="kicker">Our approach</p><h2 id="promo-h" class="h2" data-reveal>Design, technology and marketing working as one.</h2>
  <p class="lede">Your website, your search visibility and your marketing should pull in the same direction. We plan them together so every visit has a clear path to becoming a customer.</p>
  <a class="btn-ghost" href="/about/">About Boahene Marketing ${ICON.diag}</a></div>
</div></section>

<section class="sec why" aria-labelledby="why-h"><div class="shell">
  <div class="sec-head"><p class="kicker">Why choose us</p><h2 id="why-h" class="h2" data-reveal>We Don't Just Build Websites. We Build Opportunities.</h2></div>
  <ul class="why-grid">
    ${[
      ["Modern, professional designs", "Clean layouts and confident typography that make a small business look established."],
      ["Mobile-first development", "Most local customers find you on a phone, so every page is designed for small screens first."],
      ["Conversion-focused layouts", "Clear calls to action, click-to-call and short forms placed where visitors are ready to act."],
      ["Clear communication", "Plain-language updates, a shared timeline and one point of contact from kickoff to launch."],
      ["Customized solutions", "Structure, copy and visuals shaped around your services and your market."],
      ["Performance-focused experiences", "Optimized media and lean code so pages load fast and search engines can read them."],
    ]
      .map(([t, d], i) => `<li class="why-item"><span class="why-n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
      .join("")}
  </ul>
  <div class="commit"><p class="commit-title">Our commitments on every project</p><ul class="commit-row">
    <li><b data-count="100">100</b><span>%</span><p>Custom designed. Every site starts from a blank canvas, never a template.</p></li>
    <li><b data-count="3">3</b><p>Screen sizes designed and tested on every page: desktop, tablet and mobile.</p></li>
    <li><b data-count="4">4</b><p>Clear steps from discovery to launch, with your approval at each one.</p></li>
    <li><b data-count="1">1</b><p>Dedicated point of contact for your entire project.</p></li>
  </ul></div>
</div></section>

${founderBlock()}
${processBlock()}
${faqBlock(HOME_FAQS)}
${ctaBand()}
${contactSection()}`,
  }),
);

// SERVICES HUB
add(
  "/services/",
  layout({
    path: "/services/",
    active: "services",
    title: "Web Design, SEO and Lead Generation Services | Boahene Marketing",
    desc: "Custom website design, website redesign, SEO, lead generation and digital marketing for small businesses and home service companies across the US.",
    ld: [breadcrumb([["Home", "/"], ["Services", "/services/"]])],
    body: `${crumbs([["Home", "/"], ["Services", "/services/"]])}
<section class="page-hero"><div class="shell"><p class="kicker">Services</p><h1 class="h1 h1--page" data-reveal>Everything your business needs to grow online.</h1>
<p class="lede lede--lg">From a custom website to the search visibility and marketing that bring customers to it, each service is built to produce calls, quote requests and booked jobs.</p></div></section>
<section class="sec sec--tight"><div class="shell">${serviceCards(SERVICES, "h2")}</div></section>
${processBlock()}${ctaBand()}`,
  }),
);

// SERVICE PAGES
for (const s of SERVICES) {
  const p = `/services/${s.slug}/`;
  const rel = s.related.map((r) => SERVICES.find((x) => x.slug === r));
  add(
    p,
    layout({
      path: p,
      active: "services",
      title: s.metaTitle,
      desc: s.metaDesc,
      ld: [
        breadcrumb([["Home", "/"], ["Services", "/services/"], [s.name, p]]),
        { "@type": "Service", name: s.title, serviceType: s.name, description: s.metaDesc, url: abs(p), provider: { "@id": ORG["@id"] }, areaServed: { "@type": "Country", name: SITE.areaServed } },
        faqLd(s.faqs),
      ],
      body: `${crumbs([["Home", "/"], ["Services", "/services/"], [s.name, p]])}
<section class="page-hero"><div class="shell"><p class="kicker">${esc(s.name)}</p><h1 class="h1 h1--page" data-reveal>${esc(s.h1)}</h1>
<p class="lede lede--lg">${esc(s.intro)}</p><div class="actions"><a class="btn-primary btn-lg" href="/contact/">Request a Consultation ${ICON.arrow}</a><a class="btn-ghost btn-lg" href="/work/">See our work</a></div></div></section>
<section class="sec sec--tight"><div class="shell"><h2 class="h2 h2--sm">What's included</h2><ul class="inc-grid">${s.includes
        .map(([t, d]) => `<li>${ICON.check}<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`)
        .join("")}</ul></div></section>
<section class="sec sec--tight"><div class="shell prose-grid"><h2 class="h2 h2--sm">How ${esc(s.name.toLowerCase())} helps your business</h2><div class="prose">${s.body.map((b) => `<p>${esc(b)}</p>`).join("")}
<p>We work with businesses across the United States and specialize in <a class="link" href="/industries/">home service and local businesses</a>.</p></div></div></section>
${processBlock()}${faqBlock(s.faqs, `${s.name} questions`)}
<section class="sec sec--tight"><div class="shell"><h2 class="h2 h2--sm">Related services</h2>${serviceCards(rel)}</div></section>
${ctaBand()}`,
    }),
  );
}

// INDUSTRIES HUB
add(
  "/industries/",
  layout({
    path: "/industries/",
    active: "industries",
    title: "Website Design for Contractors and Home Service Businesses | Boahene Marketing",
    desc: "Website design and SEO for landscaping, construction, HVAC, painting, junk removal and home improvement companies across the US.",
    ld: [breadcrumb([["Home", "/"], ["Industries", "/industries/"]])],
    body: `${crumbs([["Home", "/"], ["Industries", "/industries/"]])}
<section class="page-hero"><div class="shell"><p class="kicker">Industries</p><h1 class="h1 h1--page" data-reveal>Websites for contractors and home service businesses.</h1>
<p class="lede lede--lg">Homeowners choose service providers differently than they choose most products. We design around that decision, industry by industry.</p></div></section>
<section class="sec sec--tight"><div class="shell">${industryCards()}</div></section>${ctaBand()}`,
  }),
);

// INDUSTRY PAGES
for (const s of INDUSTRIES) {
  const p = `/industries/${s.slug}/`;
  const media = s.image
    ? img(s.image, `${s.name} website example photo`, "ind-hero-img")
    : `<div class="ind-hero-gfx ind-img--gfx" aria-hidden="true">${GFX[s.graphic] || GFX.truck}</div>`;
  add(
    p,
    layout({
      path: p,
      active: "industries",
      title: s.metaTitle,
      desc: s.metaDesc,
      ld: [
        breadcrumb([["Home", "/"], ["Industries", "/industries/"], [s.title, p]]),
        { "@type": "Service", name: s.title, serviceType: "Website design", audience: { "@type": "BusinessAudience", name: s.trade }, description: s.metaDesc, url: abs(p), provider: { "@id": ORG["@id"] }, areaServed: { "@type": "Country", name: SITE.areaServed } },
        faqLd(s.faqs),
      ],
      body: `${crumbs([["Home", "/"], ["Industries", "/industries/"], [s.title, p]])}
<section class="page-hero"><div class="shell page-hero-split"><div><p class="kicker">${esc(s.name)}</p><h1 class="h1 h1--page" data-reveal>${esc(s.h1)}</h1>
<p class="lede lede--lg">${esc(s.intro)}</p><div class="actions"><a class="btn-primary btn-lg" href="/contact/">Get a Free Consultation ${ICON.arrow}</a></div></div><div class="page-hero-media">${media}</div></div></section>
<section class="sec sec--tight"><div class="shell"><h2 class="h2 h2--sm">What ${esc(s.trade)} need from a website</h2><ul class="inc-grid">${s.needs
        .map(([t, d]) => `<li>${ICON.check}<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`)
        .join("")}</ul></div></section>
<section class="sec sec--tight"><div class="shell prose-grid"><h2 class="h2 h2--sm">Built to be found and to convert</h2><div class="prose">
<p>Every website we build for ${esc(s.trade)} includes a mobile-first design, fast loading, dedicated service pages and SEO foundations such as structured data, clean headings and descriptive page titles. That gives search engines a clear picture of what you do and where you work.</p>
<p>We pair that with <a class="link" href="/services/seo/">SEO and local visibility work</a>, including Google Business Profile guidance and a simple review process, and with <a class="link" href="/services/lead-generation/">lead generation</a> features like click-to-call and short quote forms.</p></div></div></section>
${faqBlock(s.faqs, `${s.name} website questions`)}
<section class="sec sec--tight"><div class="shell"><h2 class="h2 h2--sm">Services for ${esc(s.trade)}</h2>${serviceCards(SERVICES.slice(0, 3))}</div></section>
${ctaBand(`Ready for a website that wins more ${s.name.toLowerCase()} jobs?`)}`,
    }),
  );
}

// WORK
add(
  "/work/",
  layout({
    path: "/work/",
    active: "work",
    title: "Portfolio: Websites for HVAC, Remodeling, Concrete and Junk Removal Companies | Boahene Marketing",
    desc: "Live websites designed and built by Boahene Marketing for HVAC, remodeling, concrete, handyman and junk removal companies.",
    ld: [
      breadcrumb([["Home", "/"], ["Portfolio", "/work/"]]),
      { "@type": "CollectionPage", name: "Boahene Marketing portfolio", url: abs("/work/"), hasPart: CLIENT_WORK.map((w) => ({ "@type": "WebSite", name: w.name, url: w.url, creator: { "@id": ORG["@id"] } })) },
    ],
    body: `${crumbs([["Home", "/"], ["Portfolio", "/work/"]])}
<section class="page-hero"><div class="shell"><p class="kicker">Portfolio</p><h1 class="h1 h1--page" data-reveal>Digital Experiences Built to Make Businesses Stand Out.</h1>
<p class="lede lede--lg">Live websites designed and built for home service businesses. Each one is built around how that company's customers decide to call.</p></div></section>
<section class="sec sec--tight"><div class="shell">${workShowcase(CLIENT_WORK, "h2")}</div></section>
${reviewsBlock()}${ctaBand()}`,
  }),
);

// ABOUT
add(
  "/about/",
  layout({
    path: "/about/",
    active: "about",
    title: "About Boahene Marketing | Web Design and Digital Marketing Agency",
    desc: "Boahene Marketing is a web design and digital marketing agency helping small and medium-sized businesses build a powerful online presence and grow.",
    ld: [
      breadcrumb([["Home", "/"], ["About", "/about/"]]),
      { "@type": "AboutPage", name: "About Boahene Marketing", url: abs("/about/"), about: { "@id": ORG["@id"] } },
      { "@type": "Person", "@id": abs("/about/#founder"), name: FOUNDER.name, jobTitle: FOUNDER.role, image: abs(FOUNDER.photo), description: FOUNDER.bio.join(" "), worksFor: { "@id": ORG["@id"] }, homeLocation: { "@type": "Place", name: `${SITE.city}, ${SITE.region}` } },
    ],
    body: `${crumbs([["Home", "/"], ["About", "/about/"]])}
<section class="page-hero"><div class="shell"><p class="kicker">About</p><h1 class="h1 h1--page" data-reveal>We Don't Just Build Websites. We Build Opportunities.</h1>
<p class="lede lede--lg">Boahene Marketing is a web design and digital marketing studio based in Atlanta, Georgia, helping small and medium-sized businesses across the United States establish a powerful online presence, attract more customers and grow.</p></div></section>
${founderBlock("h2", false)}
${reviewsBlock()}
<section class="sec sec--tight"><div class="shell prose-grid"><h2 class="h2 h2--sm">What we believe</h2><div class="prose">
<p>Small businesses deserve the same quality of website as the biggest names in their market. A well-designed site earns trust before the first phone call, and for many local customers it is the deciding factor.</p>
<p>We combine premium design with practical marketing. Every decision, from the headline to the placement of a button, is made to help a real customer take the next step.</p>
<p>We are straightforward about what we can deliver. We do not invent statistics, guarantee rankings or promise overnight results. We focus on proven work that compounds over time.</p></div></div></section>
<section class="sec why"><div class="shell"><ul class="why-grid">${[
      ["Clear communication", "Plain-language updates and one point of contact."],
      ["Honest expectations", "Realistic timelines and no inflated promises."],
      ["Built for results", "Every page has a job: earning trust and generating inquiries."],
    ]
      .map(([t, d], i) => `<li class="why-item"><span class="why-n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
      .join("")}</ul></div></section>
${processBlock()}${ctaBand()}`,
  }),
);

// PROCESS
add(
  "/process/",
  layout({
    path: "/process/",
    title: "Our Website Design Process | Boahene Marketing",
    desc: "How Boahene Marketing designs and launches websites: discovery, design, development and launch, with your approval at every step.",
    ld: [breadcrumb([["Home", "/"], ["Process", "/process/"]])],
    body: `${crumbs([["Home", "/"], ["Process", "/process/"]])}
<section class="page-hero"><div class="shell"><p class="kicker">Process</p><h1 class="h1 h1--page" data-reveal>From Vision to Launch.</h1><p class="lede lede--lg">Four clear steps, with your approval at each one.</p></div></section>
${processBlock()}${faqBlock(HOME_FAQS.slice(3))}${ctaBand()}`,
  }),
);

// CONTACT
add(
  "/contact/",
  layout({
    path: "/contact/",
    active: "contact",
    title: "Contact Boahene Marketing | Request a Free Website Consultation",
    desc: "Request a free consultation for website design, redesign, SEO or lead generation. Boahene Marketing replies within one business day.",
    ld: [breadcrumb([["Home", "/"], ["Contact", "/contact/"]]), { "@type": "ContactPage", name: "Contact Boahene Marketing", url: abs("/contact/") }],
    body: `${crumbs([["Home", "/"], ["Contact", "/contact/"]])}${contactSection().replace('<h2 id="contact-h" class="h2" data-reveal>', '<h1 id="contact-h" class="h1 h1--page" data-reveal>').replace("Let's Build Something Great.</h2>", "Let's Build Something Great.</h1>")}`,
  }),
);

// THANK YOU (no-JS form fallback)
add(
  "/thank-you/",
  layout({
    path: "/thank-you/",
    noindex: true,
    title: "Thank You | Boahene Marketing",
    desc: "Your consultation request has been received.",
    body: `<section class="page-hero page-hero--center"><div class="shell"><p class="kicker">Received</p><h1 class="h1 h1--page">Thank you. Your request is in.</h1><p class="lede lede--lg">We will reply within one business day.</p><a class="btn-primary" href="/">Back to home</a></div></section>`,
  }),
);

// PRIVACY
add(
  "/privacy/",
  layout({
    path: "/privacy/",
    title: "Privacy Policy | Boahene Marketing",
    desc: "How Boahene Marketing collects and uses the information you send through this website.",
    body: `${crumbs([["Home", "/"], ["Privacy", "/privacy/"]])}<section class="page-hero"><div class="shell prose"><h1 class="h1 h1--page">Privacy Policy</h1><p>Last updated ${TODAY}.</p>
<h2>Information we collect</h2><p>When you submit the contact form we receive the details you enter: your name, business name, email address, phone number, the service you are interested in, your current website, your budget range and any project details you choose to share.</p>
<h2>How we use it</h2><p>We use this information only to respond to your inquiry and to discuss a potential project with you. We do not sell your information.</p>
<h2>Service providers</h2><p>Form submissions are delivered to us through email and hosting providers that process data on our behalf.</p>
<h2>Your choices</h2><p>To ask us to update or delete your information, email <a class="link" href="mailto:${SITE.email}">${SITE.email}</a>.</p></div></section>`,
  }),
);

// RESOURCES
add(
  "/resources/",
  layout({
    path: "/resources/",
    title: "Website and Marketing Resources for Small Businesses | Boahene Marketing",
    desc: "Practical guides on websites, SEO and lead generation for small businesses and home service companies.",
    ld: [breadcrumb([["Home", "/"], ["Resources", "/resources/"]])],
    body: `${crumbs([["Home", "/"], ["Resources", "/resources/"]])}<section class="page-hero"><div class="shell"><p class="kicker">Resources</p><h1 class="h1 h1--page" data-reveal>Practical guides for growing online.</h1></div></section>
<section class="sec sec--tight"><div class="shell"><ul class="art-list">${ARTICLES.map((a) => `<li><a href="/resources/${a.slug}/"><span class="tag">Guide</span><h2>${esc(a.title)}</h2><p>${esc(a.desc)}</p><span class="more">Read ${ICON.diag}</span></a></li>`).join("")}</ul></div></section>${ctaBand()}`,
  }),
);
for (const a of ARTICLES) {
  const p = `/resources/${a.slug}/`;
  add(
    p,
    layout({
      path: p,
      ogType: "article",
      title: `${a.title} | Boahene Marketing`,
      desc: a.desc,
      ld: [
        breadcrumb([["Home", "/"], ["Resources", "/resources/"], [a.title, p]]),
        { "@type": "BlogPosting", headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.date, url: abs(p), author: { "@id": ORG["@id"] }, publisher: { "@id": ORG["@id"] }, image: abs("/assets/og/og-default.jpg") },
      ],
      body: `${crumbs([["Home", "/"], ["Resources", "/resources/"], [a.title, p]])}<article class="sec sec--tight"><div class="shell prose prose--article"><p class="kicker">Guide</p><h1 class="h1 h1--page">${esc(a.title)}</h1><p class="meta"><time datetime="${a.date}">${a.date}</time></p>${a.html}</div></article>${ctaBand()}`,
    }),
  );
}

// 404
pages.push([
  "/404.html",
  layout({
    path: "/404",
    noindex: true,
    title: "Page Not Found | Boahene Marketing",
    desc: "This page could not be found.",
    body: `<section class="page-hero page-hero--center"><div class="shell"><p class="kicker">404</p><h1 class="h1 h1--page">This page has moved on.</h1><p class="lede lede--lg">Try one of these instead.</p><div class="actions"><a class="btn-primary" href="/">Home</a><a class="btn-ghost" href="/services/">Services</a><a class="btn-ghost" href="/contact/">Contact</a></div></div></section>`,
  }),
]);

/* ------------------------------------------------------------------ write */
for (const [p, html] of pages) {
  const file = p.endsWith(".html") ? path.join(DIST, p) : path.join(DIST, p, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
const indexable = pages.filter(([p]) => !p.endsWith(".html") && p !== "/thank-you/");
fs.writeFileSync(
  path.join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map(([p]) => `  <url><loc>${abs(p)}</loc><lastmod>${TODAY}</lastmod><priority>${p === "/" ? "1.0" : p.split("/").length > 3 ? "0.8" : "0.9"}</priority></url>`)
    .join("\n")}\n</urlset>\n`,
);
fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thank-you/\n\nSitemap: ${abs("/sitemap.xml")}\n`);
fs.writeFileSync(
  path.join(DIST, "llms.txt"),
  `# ${SITE.name}\n\n> Web design and digital marketing agency for small and medium-sized businesses and home service companies across the United States.\n\n## Services\n${SERVICES.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.short}`).join("\n")}\n\n## Industries\n${INDUSTRIES.map((s) => `- [${s.title}](${abs(`/industries/${s.slug}/`)})`).join("\n")}\n\n## Contact\n- [Request a consultation](${abs("/contact/")})\n- Email: ${SITE.email}\n`,
);
console.log(`Built ${pages.length} pages to dist/ for ${SITE.url}`);
