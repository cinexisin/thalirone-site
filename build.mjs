#!/usr/bin/env node
// Builds thalirone.com into ./docs (served by GitHub Pages). Zero dependencies.
//   node build.mjs            → build (fetches live EKANI prices, falls back if offline)
//   node build.mjs --offline  → skip the pricing fetch
import {
  mkdir,
  writeFile,
  copyFile,
  rm,
  readdir,
  readFile,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE,
  CATEGORIES,
  EKANI_PRICING_FALLBACK,
  UI,
  COPY,
  BUSINESS_INFO,
  POLICIES,
  DESIGN,
  SHOP,
  PAYMENT,
  PREMIUM,
  ART_COPY,
  DRAWING,
  FORMS,
} from "./src/config.mjs";
import { paymentPage } from "./src/payment-page.mjs";
import { configurationReady } from "./src/assets/payment.mjs";
import {
  ILLUSTRATIONS,
  ICONS,
  WA_ICON,
  TRACE,
  speakerLayout,
} from "./src/illustrations.mjs";

import {
  SCENES,
  livingScene,
  cinemaScene,
  businessScene,
} from "./src/scenes.mjs";

import { BRAND_ASSETS } from "./src/brands.mjs";
import { productWorkflow } from "./src/product-workflow.mjs";
import { commercialPlan } from "./src/commercial-plan.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "docs");
const YEAR = new Date().getFullYear();
const VERSION = createHash("sha256")
  .update(await readFile(join(ROOT, "src/assets/styles.css")))
  .update(await readFile(join(ROOT, "src/assets/main.js")))
  .digest("hex")
  .slice(0, 10);
const SHOP_VERSION = createHash("sha256")
  .update(await readFile(join(ROOT, "src/assets/shop.css")))
  .digest("hex")
  .slice(0, 10);
const PAYMENT_VERSION = createHash("sha256")
  .update(await readFile(join(ROOT, "src/assets/payment.css")))
  .update(await readFile(join(ROOT, "src/assets/payment.mjs")))
  .digest("hex").slice(0, 10);
if (PAYMENT.enabled && !configurationReady(PAYMENT)) {
  throw new Error("Payment activation requires a production API and verified PhonePe checkout origins.");
}

// ---------- helpers ----------
const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const wa = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const WA_GENERAL = UI.generalEnquiry;
const waBtn = (text, label, cls = "") =>
  `<a class="btn ${cls}" href="${esc(wa(text))}" target="_blank" rel="noopener">${WA_ICON}<span>${esc(label)}</span></a>`;
const catUrl = (c) => `/${c.slug}/`;
const logo = (lazy = false) => `<picture>
  <source type="image/webp" srcset="/assets/img/logo-172.webp 172w, /assets/img/logo-344.webp 344w, /assets/img/logo-516.webp 516w" sizes="(max-width: 768px) 151px, 172px">
  <source type="image/avif" srcset="/assets/img/logo-172.avif 172w, /assets/img/logo-344.avif 344w, /assets/img/logo-516.avif 516w" sizes="(max-width: 768px) 151px, 172px">
  <img src="/assets/img/logo.png" alt="${esc(SITE.name)}" width="172" height="64" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>
</picture>`;
// Contact details shown above the header, in the menu, footer and contact page.
const contactLinks = () => ({
  whatsapp: `<a href="${esc(wa(WA_GENERAL))}" target="_blank" rel="noopener">${WA_ICON}<span>${esc(COPY.whatsapp)} ${esc(SITE.whatsappDisplay)}</span></a>`,
  call: `<a href="tel:${esc(SITE.phone)}">${ICONS.phone}<span>${esc(COPY.call)} ${esc(SITE.phoneDisplay)}</span></a>`,
  email: `<a href="mailto:${esc(SITE.email)}">${ICONS.mail}<span>${esc(SITE.email)}</span></a>`,
  hours: `${ICONS.clock}<span>${esc(SITE.hours)}</span>`,
});
function topbar() {
  const l = contactLinks();
  return `<div class="topbar"><div class="wrap">
    <p class="topbar-area">${ICONS.pin}<span>${esc(SITE.city)} · ${esc(SITE.states.join(", "))}</span></p>
    <ul aria-label="${esc(DESIGN.topbarLabel)}"><li>${l.whatsapp}</li><li>${l.call}</li><li>${l.email}</li><li class="topbar-hours">${l.hours}</li></ul>
  </div></div>`;
}
function mobileAction(current, path) {
  if (path === "/payment-validation/") return "";
  if (
    [
      "/terms/",
      "/refunds/",
      "/shipping/",
      "/privacy/",
      "/contact/",
      "/shop/",
    ].includes(path)
  )
    return `<aside class="mobile-action" aria-label="${esc(UI.contact)}">${waBtn(WA_GENERAL, UI.whatsapp)}<a class="mobile-secondary" href="mailto:${esc(SITE.email)}">${esc(BUSINESS_INFO.emailSupport)} ${ICONS.arrow}</a></aside>`;
  if (!current || current === "services" || current === "about")
    return `<aside class="mobile-action" aria-label="${esc(UI.contact)}">${waBtn(WA_GENERAL, UI.whatsapp)}<a class="mobile-secondary" href="${esc(wa(DESIGN.projectMessage))}" target="_blank" rel="noopener">${esc(DESIGN.projectShort)} ${ICONS.arrow}</a></aside>`;
  const c = CATEGORIES.find((c) => c.slug === current) || CATEGORIES[0];
  return `<aside class="mobile-action" aria-label="${esc(UI.contact)}">${waBtn(WA_GENERAL, UI.whatsapp)}<a class="mobile-secondary" href="${esc(wa(c.cta.wa))}" target="_blank" rel="noopener">${esc(c.cta.shortLabel || c.cta.label)} ${ICONS.arrow}</a></aside>`;
}
function heroDemo(u) {
  return `<div class="home-demo" data-demo>
    <div class="demo-room">${livingScene(undefined, { layout: "wide", eager: true })}
      <div class="room-caption"><span>${esc(UI.room)}</span><span class="room-status" data-on="${esc(UI.roomState)}" data-off="${esc(UI.roomStateOff)}">${esc(UI.roomState)}</span></div>
    </div>
    <div class="demo-panel">
      <div class="demo-top"><span class="eyebrow">${esc(UI.demoLabel)}</span><span class="example-tag">${esc(UI.example)}</span></div>
      <h2>${esc(DESIGN.homeDemoTitle)}</h2><p class="demo-intro">${esc(DESIGN.homeDemoIntro)}</p>
      <div class="demo-conversation" role="group" aria-label="${esc(u.chatSub)}">
        <div class="demo-chat-title">${ICONS.chat}<strong>${esc(u.chatTitle)}</strong><span>${esc(u.chatSub)}</span></div>
        <div class="demo-messages">${u.chat
          .slice(0, 4)
          .map(
            ([who, t], i) =>
              `<div class="demo-slot"><p class="msg ${who}" data-message="${i}">${esc(t)}</p><span class="typing" aria-hidden="true"><i></i><i></i><i></i></span></div>`,
          )
          .join("")}</div>
      </div>
      <div class="demo-bottom"><p>${esc(u.chatNote)}</p><button class="replay" type="button" hidden>${esc(UI.replay)} ${ICONS.arrow}</button></div>
    </div>
  </div>`;
}
// The opening of the home page: an edge-to-edge photograph with the headline over it and the
// working chat example as a card. After the example has played once, the visitor can tap
// real commands and watch the example room respond.
function luxHero(h, u) {
  const d = h.demo;
  const commands = [
    { say: u.chat[0][1], reply: u.chat[1][1], effect: "lights-on" },
    { say: d.offSay, reply: d.offReply, effect: "lights-off" },
    { say: u.chat[2][1], reply: u.chat[3][1], effect: "ac", chip: d.acChip },
    { say: u.chat[4][1], reply: u.chat[5][1], effect: "geyser", chip: d.geyserChip },
  ];
  return `<section class="lux-hero" aria-label="${esc(DESIGN.homeDemoIntro)}"><div class="lux-frame" data-demo>
    <div class="lux-media demo-room">${livingScene(undefined, { layout: "stage", eager: true })}</div>
    <div class="lux-glow" aria-hidden="true"></div>
    <div class="lux-shade" aria-hidden="true"></div>
    <span class="scene-credit">${esc(ART_COPY.concept)}</span>
    <div class="wrap lux-grid">
      <div class="lux-copy"><span class="eyebrow">${esc(h.eyebrow)}</span><h1>${esc(h.h1[0])} <br><em>${esc(h.h1[1])}</em></h1><p class="lede">${esc(h.lede)}</p><div class="btns">${waBtn(h.ctaMessage, h.cta, "gold")}</div><p class="cta-note">${esc(h.ctaNote)}</p></div>
      <div class="lux-side">
        <div class="lux-status"><div class="room-caption"><span>${esc(UI.room)}</span><span class="room-status" data-on="${esc(UI.roomState)}" data-off="${esc(UI.roomStateOff)}">${esc(UI.roomState)}</span></div><div class="lux-chips" aria-hidden="true"></div></div>
        <div class="lux-chat demo-panel">
          <div class="demo-top"><span class="eyebrow">${esc(UI.demoLabel)}</span><span class="example-tag">${esc(UI.example)}</span></div>
          <h2>${esc(DESIGN.homeDemoTitle)}</h2>
          <div class="demo-conversation" role="group" aria-label="${esc(u.chatSub)}">
            <div class="demo-chat-title">${ICONS.chat}<strong>${esc(u.chatTitle)}</strong><span>${esc(u.chatSub)}</span></div>
            <div class="demo-messages" aria-live="polite">${u.chat
              .slice(0, 4)
              .map(
                ([who, t], i) =>
                  `<div class="demo-slot"><p class="msg ${who}" data-message="${i}">${esc(t)}</p><span class="typing" aria-hidden="true"><i></i><i></i><i></i></span></div>`,
              )
              .join("")}</div>
          </div>
          <div class="lux-try" hidden><span class="lux-try-label">${esc(d.tryLabel)}</span><div class="lux-cmds">${commands.map((c) => `<button type="button" class="lux-cmd" data-say="${esc(c.say)}" data-reply="${esc(c.reply)}" data-effect="${c.effect}"${c.chip ? ` data-chip="${esc(c.chip)}"` : ""}>${esc(c.say)}</button>`).join("")}</div></div>
          <div class="demo-bottom"><p>${esc(u.chatNote)}</p><button class="replay" type="button" hidden>${esc(UI.replay)} ${ICONS.arrow}</button></div>
        </div>
      </div>
    </div>
  </div></section>`;
}

// The four services as tall picture panels. On a laptop the panel under the pointer (or the
// focused one) opens; on phones they stack, each fully open.
function servicePanels() {
  const art = (c) => {
    if (c.slug === "business-software")
      return businessScene(undefined, { layout: "card" });
    if (c.slug === "commercial-audio")
      return `<div class="panel-plan" aria-hidden="true">${["office", "hospital", "campus", "stage", "rings", "hotel"].map((k) => ICONS[k]).join("")}</div>`;
    return SCENES[c.illustration]?.(undefined, { layout: "card" }) || "";
  };
  return `<section class="band panels-section" id="services" aria-labelledby="cats-h"><div class="wrap">
    <div class="sec-head editorial-head"><span class="eyebrow">${esc(COPY.whatWeDo)}</span><h2 id="cats-h">${esc(COPY.categoriesTitle)}</h2><p class="muted">${esc(UI.homeLede)}</p></div>
    <div class="panels">${CATEGORIES.map(
      (c, i) => `<article class="panel panel-${esc(c.slug)}">
      <div class="panel-art">${art(c)}</div>
      <div class="panel-shade" aria-hidden="true"></div>
      <div class="panel-body"><span class="panel-number" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="eyebrow">${esc(c.label)}</span><h3><a href="${catUrl(c)}">${esc(c.name)}</a></h3>
        <div class="panel-more"><p>${esc(c.card.pitch)}</p><div class="panel-links"><a class="link-arrow" href="${catUrl(c)}" aria-label="${esc(UI.explore)} ${esc(c.name)}">${esc(UI.explore)} ${ICONS.arrow}</a><a class="link-arrow" href="${esc(wa(c.cta.wa))}" target="_blank" rel="noopener">${esc(c.cta.shortLabel || c.cta.label)} ${ICONS.arrow}</a></div></div>
      </div>
    </article>`,
    ).join("")}</div>
  </div></section>`;
}

// Home cinema as a full-width dark scene, with the example speaker layout beside the words.
function cinemaEpic(h, sh, revival, revivalFrom, { explore = true } = {}) {
  const cin = sh.page.cinema;
  if (!cin) return "";
  return `<section class="cinema-epic" aria-labelledby="cin-h">
    <div class="cinema-epic-media">${cinemaScene(undefined, { layout: "stage" })}</div>
    <div class="cinema-epic-shade" aria-hidden="true"></div>
    <span class="scene-credit">${esc(ART_COPY.concept)}</span>
    <div class="wrap cinema-epic-grid">
      <div class="copy"><span class="eyebrow">${esc(h.cinemaEyebrow)}</span><h2 id="cin-h">${esc(cin.title)}</h2><p>${esc(cin.body)}</p><ul class="ticks">${cin.points.map((x) => `<li>${ICONS.check}<span>${esc(x)}</span></li>`).join("")}</ul>
        <div class="benefit-links">${explore ? `<a class="link-arrow" href="${catUrl(sh)}">${esc(h.cinemaExplore)} ${ICONS.arrow}</a>` : ""}${cin.link ? `<a class="link-arrow" href="${cin.link[0]}">${esc(cin.link[1])} ${ICONS.arrow}</a>` : ""}${revival && Number.isFinite(revivalFrom) ? `<a class="link-arrow" href="/services/#${revival.slug}">${esc(h.revivalFrom)} ${inr(revivalFrom)} ${ICONS.arrow}</a>` : ""}</div>
      </div>
      <figure class="cinema-plan"><figcaption><span class="eyebrow">${esc(UI.exampleCinema)}</span><span class="example-tag">${esc(UI.example)}</span></figcaption>${speakerLayout()}</figure>
    </div>
  </section>`;
}

// The brands used in projects as one slowly moving row. The second copy only exists so the
// loop has no seam; it is hidden from assistive technology. Motion stops on hover, on focus
// and for anyone who prefers reduced motion (the row then wraps).
function brandMarquee(brands) {
  if (!brands) return "";
  const names = brands.groups.flatMap(([, list]) => list);
  const cell = (n) => {
    const logo = BRAND_ASSETS[n];
    return `<li class="marquee-item">${logo ? `<img src="${esc(logo.src)}" width="${logo.width}" height="${logo.height}" alt="${esc(n)}" loading="lazy" decoding="async">` : `<span class="brand-name">${esc(n)}</span>`}</li>`;
  };
  return `<section class="band brand-marquee" aria-labelledby="brands-h"><div class="wrap brand-heading"><h2 id="brands-h">${esc(brands.title)}</h2><p>${esc(DESIGN.brandsIntro)}</p></div>
    <div class="marquee"><ul class="marquee-track">${names.map(cell).join("")}</ul><ul class="marquee-track" aria-hidden="true">${names.map(cell).join("")}</ul></div>
  </section>`;
}

function serviceArt(c, { eager = false, compact = false } = {}) {
  if (c.illustration === "ekaniflow")
    return productWorkflow(DESIGN.product, { compact });
  if (c.illustration === "zones")
    return commercialPlan(DESIGN.commercialPlan, { compact });
  return (
    SCENES[c.illustration]?.(undefined, {
      layout: compact ? "card" : "hero",
      eager,
    }) ||
    ILLUSTRATIONS[c.illustration]?.() ||
    ""
  );
}
function brandsBlock(brands, id = "brands-h") {
  if (!brands) return "";
  return `<section class="band brand-section" aria-labelledby="${id}"><div class="wrap">
    <div class="brand-heading"><h2 id="${id}">${esc(brands.title)}</h2><p>${esc(DESIGN.brandsIntro)}</p></div>
    <div class="brand-groups">${brands.groups
      .map(
        ([k, list]) =>
          `<div class="brand-group"><h3>${esc(k)}</h3><ul class="brand-grid">${list
            .map((n) => {
              const logo = BRAND_ASSETS[n];
              return `<li class="manufacturer">${logo ? `<img src="${esc(logo.src)}" width="${logo.width}" height="${logo.height}" alt="${esc(n)}" loading="lazy" decoding="async">` : `<span class="brand-name">${esc(n)}</span>`}</li>`;
            })
            .join("")}</ul></div>`,
      )
      .join("")}</div>
  </div></section>`;
}

// Temporary owner-requested website publication pause. Remove this restriction only
// when the owner confirms the channel can be advertised again. Backend is unchanged.
const pausedChannelReference = /telegram|(?:https?:\/\/)?t\.me\//i;

// ---------- EKANI pricing (live feed → fallback) ----------
async function ekaniPricing() {
  if (process.argv.includes("--offline"))
    return { ...EKANI_PRICING_FALLBACK, live: false };
  try {
    const r = await fetch("https://api.ekanicrm.com/v1/public/pricing", {
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    // Business modules only: the personal "Money" products are never shown as business prices.
    const mods = (j.modules || []).filter(
      (m) =>
        m.active !== false &&
        !/money/i.test(m.key + " " + m.label) &&
        // Omit the listing; do not relabel a channel-specific service as WhatsApp.
        !pausedChannelReference.test([m.key, m.label, m.tagline].join(" ")),
    );
    if (!mods.length) throw new Error("no modules");
    const modules = mods.map((m) => [
      m.label,
      m.tagline,
      m.monthlyInr,
      m.originalMonthlyInr,
    ]);
    const bundleFrom = Math.min(
      ...(j.bundle?.tiers || []).map((t) => t.monthlyInr),
    );
    return {
      modules,
      moduleFrom: Math.min(...mods.map((m) => m.monthlyInr)),
      bundleFrom,
      live: true,
    };
  } catch (e) {
    console.warn(
      "! EKANI pricing feed unavailable (" + e.message + "), using fallback",
    );
    return { ...EKANI_PRICING_FALLBACK, live: false };
  }
}

// ---------- layout ----------
function layout({ path, title, description, body, current, fullTitle, faq }) {
  const full = fullTitle || `${title} · ${SITE.name}`;
  // Services is one entry: the overview page, with the four service pages beneath it.
  const inServices =
    current === "services" || CATEGORIES.some((c) => c.slug === current);
  const serviceLinks = CATEGORIES.map(
    (c) =>
      `<a href="${catUrl(c)}"${current === c.slug ? ' aria-current="page"' : ""}>${esc(c.name)}</a>`,
  ).join("");
  const here = (key) => (current === key ? ' aria-current="page"' : "");
  const tail = `<a href="/about/"${here("about")}>${esc(PREMIUM.nav.about)}</a><a href="/contact/"${here("contact")}>${esc(COPY.contact)}</a>`;
  const nav = `<div class="nav-group"><a class="nav-parent" href="/services/"${current === "services" ? ' aria-current="page"' : inServices ? ' aria-current="true"' : ""}>${esc(PREMIUM.nav.services)}<span class="nav-caret" aria-hidden="true"></span></a><div class="nav-sub">${serviceLinks}<a class="nav-sub-all" href="/services/">${esc(PREMIUM.nav.servicesAll)} ${ICONS.arrow}</a></div></div>${tail}`;
  const mobileNav = `<a href="/services/"${here("services")}>${esc(PREMIUM.nav.servicesAll)}</a><div class="menu-sub">${serviceLinks}</div>${tail}`;
  const faqLd = faq?.length
    ? `\n<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }).replace(/</g, "\\u003c")}</script>`
    : "";
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": SITE.url + "/#business",
    name: SITE.name,
    legalName: BUSINESS_INFO.registeredName,
    description: SITE.description,
    url: SITE.url,
    logo: SITE.url + "/assets/img/icon-512.png",
    image: SITE.url + "/assets/img/og.jpg",
    telephone: "+91-95136-36646",
    email: SITE.email,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:30",
        closes: "18:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:30",
        closes: "14:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: SITE.name,
      itemListElement: CATEGORIES.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        url: SITE.url + catUrl(c),
        itemListElement: (c.page.features
          ? c.page.features.map(([, h]) => h)
          : c.card.bullets
        ).map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      })),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-95136-36646",
        contactType: "sales",
        areaServed: "IN",
      },
    ],
    address: {
      "@type": "PostalAddress",
      ...BUSINESS_INFO.structuredAddress,
    },
    areaServed: SITE.states.map((name) => ({ "@type": "State", name })),
    sameAs: SITE.social.map(([, u]) => u),
  };
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">${path === "/payment-validation/" ? '\n<meta name="robots" content="noindex, nofollow"><meta name="referrer" content="strict-origin-when-cross-origin">' : ""}
<link rel="canonical" href="${SITE.url}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}/assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0A452D">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/assets/img/favicon-48.png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/nunito-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=${VERSION}">
${path === "/shop/" ? `<link rel="stylesheet" href="/assets/shop.css?v=${SHOP_VERSION}">` : ""}${path === "/payment-validation/" ? `<link rel="stylesheet" href="/assets/payment.css?v=${PAYMENT_VERSION}">` : ""}
<script type="application/ld+json">${JSON.stringify(ld)}</script>${faqLd}
</head>
<body class="${path === "/" ? "home-page" : current || "utility-page"}">
<a class="skip" href="#main">${esc(COPY.skip)}</a>
${topbar()}
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="${esc(SITE.name)} home">${logo()}</a>
    <nav class="nav" aria-label="${esc(UI.mainNav)}">${nav}${waBtn(WA_GENERAL, UI.whatsapp, "sm head-cta")}</nav>
    <details class="menu"><summary aria-controls="mobile-panel" data-open-label="${esc(UI.menu)}" data-close-label="${esc(UI.closeMenu)}"><span>${esc(UI.menu)}</span><span class="menu-icon" aria-hidden="true"></span></summary><nav id="mobile-panel" class="menu-panel" aria-label="${esc(UI.mobileNav)}">${mobileNav}${waBtn(WA_GENERAL, UI.whatsapp)}<div class="menu-contact">${contactLinks().call}${contactLinks().email}</div></nav></details>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-foot">
  <div class="wrap">
    <div class="cols">
      <div class="foot-brand">
        ${logo(true)}
        <p class="muted">${esc(SITE.tagline)} ${esc(COPY.footerBased)} ${esc(SITE.city)}, ${esc(COPY.footerServing)} ${esc(SITE.serviceArea)}.</p>
        <ul class="social" aria-label="${esc(DESIGN.follow)}">${SITE.social.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul>
      </div>
      <div><h2>${esc(COPY.whatWeDo)}</h2><ul>${CATEGORIES.map((c) => `<li><a href="${catUrl(c)}">${esc(c.name)}</a></li>`).join("")}</ul></div>
      <div><h2>${esc(DESIGN.company)}</h2><ul><li><a href="/services/"${path === "/services/" ? ' aria-current="page"' : ""}>${esc(PREMIUM.services.title)}</a></li><li><a href="/shop/"${path === "/shop/" ? ' aria-current="page"' : ""}>${esc(SHOP.nav)}</a></li><li><a href="/about/">${esc(BUSINESS_INFO.about)}</a></li><li><a href="/contact/">${esc(COPY.contact)}</a></li></ul></div>
      <div class="foot-contact"><h2>${esc(COPY.talk)}</h2><ul>
        <li>${contactLinks().whatsapp}</li>
        <li>${contactLinks().call}</li>
        <li>${contactLinks().email}</li>
        <li class="foot-hours">${contactLinks().hours}</li>
      </ul></div>
    </div>
    <div class="legal"><span>© ${YEAR} ${esc(SITE.name)} · ${esc(SITE.city)}</span><nav class="policy-links" aria-label="${esc(BUSINESS_INFO.nav)}">${policyLinks(path)}</nav></div>
  </div>
</footer>
${mobileAction(current, path)}
<script src="/assets/main.js?v=${VERSION}" defer></script>${path === "/payment-validation/" ? `\n<script type="application/json" id="payment-config">${JSON.stringify(PAYMENT).replace(/</g, "\\u003c")}</script><script type="module" src="/assets/payment.mjs?v=${PAYMENT_VERSION}"></script>` : ""}
</body>
</html>`;
}

// ---------- shared blocks ----------
// Where "Send enquiry" posts. A local preview can point it at a local API with
// THALIR_FORMS_ENDPOINT; never commit a build made that way.
const FORMS_ENDPOINT = FORMS.enabled
  ? process.env.THALIR_FORMS_ENDPOINT || FORMS.endpoint
  : "";

function composer(preselect = "") {
  const hint =
    CATEGORIES.find((c) => c.slug === preselect)?.composerHint ??
    CATEGORIES[0].composerHint ??
    "";
  const opts = CATEGORIES.map(
    (c) =>
      `<option value="${esc(c.name)}" data-hint="${esc(c.composerHint)}"${preselect === c.slug ? " selected" : ""}>${esc(c.name)}</option>`,
  ).join("");
  const direct = Boolean(FORMS_ENDPOINT);
  return `<noscript><p class="no-script">${esc(UI.noScript)} ${waBtn(WA_GENERAL, UI.whatsapp)}</p></noscript>
  <form class="composer" id="composer" data-wa="${SITE.whatsapp}" data-greeting="${esc(UI.formGreeting)}" data-name-prefix="${esc(UI.namePrefix)}" data-area-prefix="${esc(UI.areaPrefix)}" data-topic-prefix="${esc(UI.topicPrefix)}"${direct ? ` data-endpoint="${esc(FORMS_ENDPOINT)}" data-sending="${esc(FORMS.sending)}" data-sent="${esc(FORMS.sent)}" data-sent-link="${esc(FORMS.sentLink)}" data-failed="${esc(FORMS.failed)}" data-failed-phone="${esc(FORMS.failedPhone)}" data-handoff="${esc(UI.handoff)}" data-open="${esc(UI.openMessage)}"` : ""} hidden novalidate>
  <div class="row">
    <label for="c-name">${esc(UI.nameLabel)}<input id="c-name" name="name" autocomplete="name" maxlength="120" required aria-describedby="name-error"><span class="field-error" id="name-error" hidden>${esc(UI.nameError)}</span></label>
    <label for="c-area">${esc(UI.areaLabel)}<input id="c-area" name="area" autocomplete="address-level2" maxlength="200" placeholder="${esc(UI.areaPlaceholder)}"></label>
  </div>
  ${direct ? `<label for="c-phone">${esc(FORMS.phoneLabel)}<input id="c-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="${esc(FORMS.phonePlaceholder)}" aria-describedby="phone-error"><span class="field-error" id="phone-error" hidden>${esc(FORMS.phoneError)}</span></label>
  <div class="composer-trap" aria-hidden="true"><label for="c-keep-empty">${esc(FORMS.honeypotLabel)}<input id="c-keep-empty" name="keep-empty" tabindex="-1" autocomplete="off"></label></div>` : ""}
  <label for="c-topic">${esc(UI.topicLabel)}<select id="c-topic" name="topic">${opts}<option value="${esc(UI.otherTopic)}">${esc(UI.otherTopic)}</option></select></label>
  <label for="c-msg">${esc(UI.messageLabel)}<textarea id="c-msg" name="msg" maxlength="3000" placeholder="${esc(hint)}"></textarea></label>
  ${
    direct
      ? `<div class="composer-actions"><button class="btn" type="submit" data-send><span>${esc(FORMS.send)}</span></button><button class="btn ghost" type="button" data-whatsapp>${WA_ICON}<span>${esc(UI.continue)}</span></button></div>
  <p class="fine">${esc(FORMS.note)}</p>`
      : `<button class="btn" type="submit">${WA_ICON}<span>${esc(UI.continue)}</span></button>
  <p class="fine">${esc(UI.formNote)} ${esc(SITE.whatsappDisplay)}${esc(UI.formNoteEnd)}</p>`
  }
  <div class="form-result" hidden><p role="status">${esc(UI.handoff)}</p><a class="link-arrow" href="${esc(wa(WA_GENERAL))}" target="_blank" rel="noopener">${esc(UI.openMessage)} ${ICONS.arrow}</a></div>
</form>`;
}
function reachBand(preselect) {
  return `<section class="reach band" id="contact" aria-labelledby="reach-h">
  <div class="wrap">
    <div class="copy">
      <span class="eyebrow">${esc(COPY.talk)}</span>
      <h2 id="reach-h">${esc(COPY.reachTitle)}</h2>
      <p>${esc(COPY.reachIntro)}</p>
      <dl>
        <dt>${esc(COPY.whatsapp)}</dt><dd><a href="${esc(wa(WA_GENERAL))}" target="_blank" rel="noopener">${esc(SITE.whatsappDisplay)}</a></dd>
        <dt>${esc(COPY.call)}</dt><dd><a href="tel:${esc(SITE.phone)}">${esc(SITE.phoneDisplay)}</a></dd>
        <dt>${esc(COPY.email)}</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd>
        <dt>${esc(COPY.hours)}</dt><dd>${esc(SITE.hours)}</dd>
        <dt>${esc(COPY.cover)}</dt><dd>${esc(SITE.states.join(", "))}</dd>
        <dt>${esc(COPY.based)}</dt><dd>${esc(SITE.city)}, Karnataka</dd>
      </dl>
    </div>
    ${composer(preselect)}
  </div>
</section>`;
}
function uspBlock(u, { compact = false, link = null, eyebrow = null } = {}) {
  if (!u) return "";
  const chat = compact
    ? `<div class="usp-proof"><ul class="ticks">${u.points.map((x) => `<li>${ICONS.check}<span>${esc(x)}</span></li>`).join("")}</ul></div>`
    : `<div class="chatdemo" role="img" aria-label="${esc(u.chatLabel)}">
    <div class="chat-head">${WA_ICON}<span>${esc(u.chatTitle)}</span><span class="chat-sub">${esc(u.chatSub)}</span></div>
    <div class="chat-body">${u.chat.map(([who, t]) => `<p class="msg ${who === "me" ? "me" : "home"}">${esc(t)}</p>`).join("")}</div>
    <p class="flow-note">${esc(u.chatNote)}</p>
  </div>`;
  const groups = (compact ? u.groups.slice(0, 8) : u.groups)
    .map(
      ([h, items], i) =>
        `<div class="cap">${ICONS[["bulb", "snow", "curtain", "spark", "gate", "shield", "remote", "plan"][i]] || ICONS.check}<h3>${esc(h)}</h3><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`,
    )
    .join("");
  return `<section class="band usp" id="chat-control" aria-labelledby="usp-h"><div class="wrap">
  <div class="usp-top">
    <div class="copy"><span class="eyebrow">${esc(eyebrow || u.eyebrow)}</span><h2 id="usp-h">${esc(compact ? u.groupsTitle : u.title)}</h2><p class="lede">${esc(u.lede)}</p>
      ${compact ? "" : `<ul class="ticks">${u.points.map((x) => `<li>${ICONS.check}<span>${esc(x)}</span></li>`).join("")}</ul>`}
      ${link ? `<a class="link-arrow" href="${link[0]}">${esc(link[1])} ${ICONS.arrow}</a>` : ""}
    </div>
    ${chat}
  </div>
  ${compact ? '<div class="caps-space"></div>' : `<div class="sec-head" style="margin-top:clamp(36px,5vw,56px)"><h3 class="caps-title">${esc(u.groupsTitle)}</h3></div>`}
  <div class="caps">${groups}</div>
  ${u.footnote ? `<p class="muted usp-foot">${esc(u.footnote)}</p>` : ""}
</div></section>`;
}

const faqBlock = (items) =>
  `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="faq-answer"><p>${esc(a)}</p></div></details>`).join("")}</div>`;

// Approved FAQ answers, looked up by [category slug, index]. The third value names the service
// the question is about, shown as a small tag where questions from several services are mixed.
const faqRefs = (refs) =>
  refs.map(([slug, i]) => {
    const c = CATEGORIES.find((x) => x.slug === slug);
    const [q, a] = c.page.faq[i];
    return [q, a, c.name];
  });
const faqTagged = (items) =>
  `<div class="faq faq-tagged">${items.map(([q, a, tag]) => `<details><summary><span class="faq-q"><span class="faq-tag">${esc(tag)}</span>${esc(q)}</span></summary><div class="faq-answer"><p>${esc(a)}</p></div></details>`).join("")}</div>`;
const stepsList = (steps, cls = "") =>
  `<ol class="steps${cls ? " " + cls : ""}">${steps.map(([h, t]) => `<li><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join("")}</ol>`;

function trustStrip() {
  const t = PREMIUM.home;
  return `<section class="trust-strip" aria-label="${esc(t.trustLabel)}"><div class="wrap"><ul>${t.trust.map(([ic, h, d]) => `<li>${ICONS[ic] || ICONS.check}<div><strong>${esc(h)}</strong><span>${esc(d)}</span></div></li>`).join("")}</ul></div></section>`;
}

// Real customer words only: renders nothing while the list in config is empty.
function testimonialsBlock() {
  const t = PREMIUM.home.testimonials;
  if (!t.items.length) return "";
  return `<section class="band voices" aria-labelledby="voices-h"><div class="wrap"><div class="sec-head"><span class="eyebrow">${esc(t.eyebrow)}</span><h2 id="voices-h">${esc(t.title)}</h2></div><div class="voices-grid">${t.items.map((v) => `<figure class="voice"><blockquote><p>${esc(v.quote)}</p></blockquote><figcaption><strong>${esc(v.name)}</strong><span>${esc([v.project, v.place].filter(Boolean).join(" · "))}</span></figcaption></figure>`).join("")}</div></div></section>`;
}

// ---------- pages ----------
// Home follows the eight-step brief: one headline and one button, a strip of facts, three
// benefits (chat control, measured cinema, how a project is delivered), proof, a short story,
// the questions people ask first, then the enquiry form.
function home() {
  const h = PREMIUM.home;
  const sh =
    CATEGORIES.find((c) => c.slug === "smart-home-cinema") || CATEGORIES[0];
  const revival = CATEGORIES.find((c) => c.slug === "cinema-revival");
  const commercial = CATEGORIES.find((c) => c.slug === "commercial-audio");
  const cin = sh.page.cinema;
  const d = h.delivery;
  const revivalFrom = Math.min(
    ...SHOP.services
      .filter((s) => s.priceInr !== null && s.href.startsWith("/cinema-revival/"))
      .map((s) => s.priceInr),
  );
  return `${luxHero(h, sh.page.usp)}
  ${trustStrip()}
  ${servicePanels()}
  ${sh.page.usp ? uspBlock(sh.page.usp, { compact: true, link: [catUrl(sh) + "#chat-control", UI.heroDetail], eyebrow: h.chatEyebrow }) : ""}
  ${cinemaEpic(h, sh, revival, revivalFrom)}
  ${brandMarquee(sh.page.brands)}
  <section class="band benefit-delivery" aria-labelledby="del-h"><div class="wrap">
    <div class="sec-head editorial-head"><span class="eyebrow">${esc(d.eyebrow)}</span><h2 id="del-h">${esc(d.title)}</h2><p class="muted">${esc(d.body)}</p></div>
    ${stepsList(sh.page.process)}
    <div class="delivery-foot">${commercial ? `<div class="spaces"><span class="eyebrow">${esc(d.spacesLabel)}</span><ul>${commercial.page.sectors.map(([n]) => `<li>${esc(n)}</li>`).join("")}</ul></div>` : ""}<div class="benefit-links">${commercial ? `<a class="link-arrow" href="${catUrl(commercial)}">${esc(UI.explore)} ${esc(commercial.name)} ${ICONS.arrow}</a>` : ""}<a class="link-arrow" href="/services/">${esc(d.pricesLink)} ${ICONS.arrow}</a></div></div>
  </div></section>
  ${testimonialsBlock()}
  <section class="band cream story" aria-labelledby="story-h"><div class="wrap">
    <p class="story-statement">${esc(h.story.statement[0])} <em>${esc(h.story.statement[1])}</em></p>
    <div class="story-grid">
      <div class="story-copy"><span class="eyebrow">${esc(h.story.eyebrow)}</span><h2 id="story-h">${esc(h.story.title)}</h2>${h.story.body.map((x) => `<p>${esc(x)}</p>`).join("")}<a class="link-arrow" href="/about/">${esc(h.story.link)} ${ICONS.arrow}</a></div>
      <dl class="story-facts">${[...h.story.facts, [COPY.hours, SITE.hours]].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
  </div></section>
  <section class="band faq-section" id="faq" aria-labelledby="faq-h"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">${esc(COPY.questions)}</span><h2 id="faq-h">${esc(COPY.questionsTitle)}</h2><a class="link-arrow" href="/contact/#faq">${esc(h.faqMore)} ${ICONS.arrow}</a></div>
    ${faqTagged(faqRefs(h.faq))}
  </div></section>
  ${reachBand()}`;
}

// One package or price card, used on the services page.
function packageCard({ label, title, description, includes, price, unit, quoted, note, action }) {
  return `<article class="pkg"><span class="eyebrow">${esc(label)}</span><h4>${esc(title)}</h4>${description ? `<p class="pkg-desc">${esc(description)}</p>` : ""}${includes?.length ? `<ul class="pkg-includes">${includes.map((x) => `<li>${ICONS.check}<span>${esc(x)}</span></li>`).join("")}</ul>` : ""}<div class="pkg-foot"><p class="pkg-price${quoted ? " pkg-price--quote" : ""}">${quoted ? esc(quoted) : `${price}${unit ? `<small>${esc(unit)}</small>` : ""}`}</p>${note ? `<p class="fine">${esc(note)}</p>` : ""}${action}</div></article>`;
}

// Services & prices: what each service includes, how it starts and how it is priced, with the
// real packages and prices from the shop and the live EKANI feed. Ordering stays on /shop/.
function servicesPage(pricing) {
  const s = PREMIUM.services;
  const blocks = CATEGORIES.map((c, i) => {
    const src = s.sources[c.slug] || {};
    const software = c.slug === "business-software";
    const { starts, priced } = serviceFacts(c);
    const cards = [];
    if (s.projects[c.slug]) {
      const [label, title, description] = s.projects[c.slug];
      cards.push(
        packageCard({ label, title, description, quoted: s.quoted, note: SHOP.quoteNote, action: waBtn(c.cta.wa, c.cta.label) }),
      );
    }
    for (const item of SHOP.services.filter((x) => x.href.startsWith(catUrl(c))))
      cards.push(
        packageCard({
          label: item.label,
          title: item.title,
          description: item.description,
          includes: item.includes,
          price: item.priceInr === null ? "" : inr(item.priceInr),
          unit: item.priceUnit,
          quoted: item.priceInr === null ? s.quoted : "",
          note: item.priceNote || SHOP.quoteNote,
          action: waBtn(item.wa, item.priceInr === null ? SHOP.serviceCta : SHOP.bookingCta, "ghost"),
        }),
      );
    if (software) {
      cards.push(
        packageCard({ label: UI.bundleNote, title: UI.bundleTitle, description: s.softwareBundle, price: `<span>${esc(UI.from)}</span> ${inr(pricing.bundleFrom)}`, unit: UI.month, action: waBtn(c.cta.wa, c.cta.label) }),
        packageCard({ label: UI.moduleEyebrow, title: s.softwareModules, description: s.softwareModulesNote, price: `<span>${esc(UI.from)}</span> ${inr(pricing.moduleFrom)}`, unit: UI.month, action: `<a class="btn ghost" href="${catUrl(c)}#pricing">${esc(s.softwareAll)}</a>` }),
      );
    }
    return `<section class="band svc-block${i % 2 ? " cream" : ""}" id="${esc(c.slug)}" aria-labelledby="svc-${esc(c.slug)}"><div class="wrap">
    <div class="svc-head"><div><span class="eyebrow"><span class="svc-number" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>${esc(c.label)}</span><h2 id="svc-${esc(c.slug)}">${esc(c.name)}</h2><p class="lede">${esc(c.card.pitch)}</p></div><a class="link-arrow" href="${catUrl(c)}">${esc(s.explore)} ${ICONS.arrow}</a></div>
    <div class="svc-body"><div class="svc-facts"><div><h3>${esc(s.whatYouGet)}</h3><ul class="ticks">${c.card.bullets.map((x) => `<li>${ICONS.check}<span>${esc(x)}</span></li>`).join("")}</ul></div><div><h3>${esc(s.howStarts)}</h3><p>${esc(starts)}</p></div><div><h3>${esc(s.howPriced)}</h3><p>${esc(priced)}</p></div></div>
    <div class="pkg-grid">${cards.join("")}</div></div>
    <p class="fine svc-tax">${esc(software ? SHOP.taxNote : SHOP.serviceTaxNote)}${software ? ` ${esc(UI.pricingSource)} <a href="${esc(c.page.pricingUrl)}" target="_blank" rel="noopener">${esc(UI.pricingSourceLabel)}</a>.` : ""}</p>
  </div></section>`;
  }).join("");
  return `
<section class="hero page-hero services-hero"><div class="wrap" style="grid-template-columns:1fr">
  <div class="hero-copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h1>${esc(s.h1)}</h1><p class="lede">${esc(s.lede)}</p></div>
</div></section>
<nav class="page-nav" aria-label="${esc(UI.pageNav)}"><div class="wrap">${CATEGORIES.map((c) => `<a href="#${esc(c.slug)}">${esc(c.name)}</a>`).join("")}<a class="page-nav-cta" href="${esc(wa(PREMIUM.home.ctaMessage))}" target="_blank" rel="noopener">${esc(PREMIUM.home.cta)} ${ICONS.arrow}</a></div></nav>
${blocks}
<section class="band process" id="ordering" aria-labelledby="order-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(s.orderEyebrow)}</span><h2 id="order-h">${esc(s.orderTitle)}</h2></div>
  ${stepsList(SHOP.steps, "steps-3")}
  <p class="muted order-note">${esc(SHOP.paymentNote)}</p>
  <a class="link-arrow" href="/shop/#ordering">${esc(s.orderLink)} ${ICONS.arrow}</a>
</div></section>
<section class="band cream faq-section" id="faq" aria-labelledby="faq-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(COPY.questions)}</span><h2 id="faq-h">${esc(s.faqTitle)}</h2></div>
  ${faqTagged(faqRefs(s.faq))}
</div></section>
${reachBand()}`;
}

// How a service starts and how it is priced, in the words the process and the questions
// already use. Shared by Services & prices and by each service page.
function serviceFacts(c) {
  const s = PREMIUM.services;
  const src = s.sources[c.slug] || {};
  const software = c.slug === "business-software";
  return {
    starts: software
      ? s.softwareStart
      : c.page.process?.[src.start]?.[1] || "",
    priced: software
      ? `${s.softwarePriced} ${UI.moduleNote}`
      : c.page.faq?.[src.priced]?.[1] || "",
  };
}

// The opening of a service page. Edge to edge like the home page: a photograph where we
// have one, a deep-green drawing sheet with the example drawing where we do not. Beside
// the headline sits whatever a buyer of that service looks for first.
function svcHero(c) {
  const p = c.page;
  const sp = PREMIUM.servicePage;
  const words = p.h1.split(" ");
  const n = sp.heroBreak[c.slug] || Math.ceil(words.length / 2);
  const photo = { floorplan: livingScene, revival: cinemaScene }[c.illustration];
  const fixed = SHOP.services.filter(
    (x) => x.href.startsWith(catUrl(c)) && x.priceInr !== null,
  );
  let aside;
  if (!photo)
    aside = `<div class="svc-figure svc-figure-${esc(c.illustration)}">${serviceArt(c, { eager: true })}</div>`;
  else if (fixed.length)
    aside = `<div class="svc-card svc-prices"><span class="eyebrow">${esc(sp.fixedLabel)}</span><ul>${fixed.map((x) => `<li><div><strong>${esc(x.title)}</strong><span>${esc(x.label)}</span></div><p>${inr(x.priceInr)}<small>${esc(x.priceUnit)}</small></p></li>`).join("")}</ul><a class="link-arrow" href="/services/#${esc(c.slug)}">${esc(PREMIUM.home.delivery.pricesLink)} ${ICONS.arrow}</a><p class="fine">${esc(SHOP.serviceTaxNote)}</p></div>`;
  else
    aside = `<div class="svc-card svc-glance"><span class="eyebrow">${esc(PREMIUM.services.whatYouGet)}</span><ul class="ticks">${c.card.bullets.map((x) => `<li>${ICONS.check}<span>${esc(x)}</span></li>`).join("")}</ul></div>`;
  return `<section class="lux-hero svc-hero svc-hero-${esc(c.slug)}"><div class="lux-frame svc-frame${photo ? "" : " svc-frame-plain"}">
    ${photo ? `<div class="lux-media">${photo(undefined, { layout: "stage", eager: true })}</div><div class="lux-glow" aria-hidden="true"></div><div class="lux-shade" aria-hidden="true"></div><span class="scene-credit">${esc(ART_COPY.concept)}</span>` : '<div class="svc-ground" aria-hidden="true"></div>'}
    <div class="wrap lux-grid">
      <div class="lux-copy"><span class="eyebrow">${esc(p.eyebrow)}</span><h1>${esc(words.slice(0, n).join(" "))} <br><em>${esc(words.slice(n).join(" "))}</em></h1><p class="lede">${esc(p.lede)}</p>
        <div class="btns">${waBtn(c.cta.wa, c.cta.label, "gold")}${p.pricingUrl ? `<a class="btn ghost" href="${p.pricingUrl}" target="_blank" rel="noopener">${esc(COPY.seePricing)}</a>` : ""}</div>
        ${p.signInUrl ? `<p class="cta-note">${esc(COPY.alreadyCustomer)} <a href="${p.signInUrl}" target="_blank" rel="noopener">${esc(COPY.signIn)}</a></p>` : ""}
      </div>
      <div class="lux-side svc-side">${aside}</div>
    </div>
  </div></section>`;
}

// Three answers before the detail: how it starts, how it is priced, where we work.
function svcFactsStrip(c) {
  const s = PREMIUM.services;
  const { starts, priced } = serviceFacts(c);
  const facts = [
    [s.howStarts, starts],
    [s.howPriced, priced],
    [COPY.cover, `${SITE.serviceArea}.`],
  ];
  return `<section class="svc-facts-strip" aria-label="${esc(PREMIUM.servicePage.glanceLabel)}"><div class="wrap"><dl>${facts.map(([k, v], i) => `<div><dt><span aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div></section>`;
}

// What a service covers, as numbered tiles that turn deep green under the pointer.
const tiles = (items) =>
  `<div class="tiles${items.length % 3 === 1 ? " tiles-tail" : ""}">${items.map(([ic, h, t], i) => `<article class="tile"><span class="tile-number" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>${ICONS[ic] || ICONS.check}<h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join("")}</div>`;

// Cinema Revival: the checklist is a real one. Ticking a row adds it to the WhatsApp
// message; with nothing ticked (or without JavaScript) the button sends the usual message.
function revivalCheck(c) {
  const k = PREMIUM.servicePage.check;
  return `<section class="band revival-check" aria-labelledby="check-h"><div class="wrap revival-check-grid">
    <figure class="cinema-plan"><figcaption><span class="eyebrow">${esc(UI.exampleCinema)}</span><span class="example-tag">${esc(UI.example)}</span></figcaption>${speakerLayout()}</figure>
    <div class="checklist" data-checklist data-wa="${SITE.whatsapp}" data-message="${esc(c.cta.wa)}" data-line="${esc(k.messageLine)}" data-none="${esc(k.none)}" data-one="${esc(k.one)}" data-many="${esc(k.many)}">
      <span class="eyebrow">${esc(DRAWING.revivalTitle)}</span><h2 id="check-h">${esc(k.title)}</h2><p class="checklist-lede">${esc(k.prompt)}</p>
      <ul>${DRAWING.revivalRows.map(([h, t]) => `<li><label><input type="checkbox" value="${esc(h)}"><span class="check-box" aria-hidden="true">${ICONS.check}</span><span class="check-text"><b>${esc(h)}</b><span>${esc(t)}</span></span></label></li>`).join("")}</ul>
      <div class="checklist-foot"><p class="checklist-count" aria-live="polite">${esc(k.none)}</p><a class="btn gold" data-checklist-send href="${esc(wa(c.cta.wa))}" target="_blank" rel="noopener">${WA_ICON}<span>${esc(c.cta.label)}</span></a></div>
      <p class="fine">${esc(DRAWING.revivalNote)}</p>
    </div>
  </div></section>`;
}

// Business Software: every module with its listed price, as a list the visitor can pick
// from. The bar adds up the listed prices of the picks and puts them in the WhatsApp message.
function modulePicker(c, pricing) {
  const p = c.page;
  const k = PREMIUM.servicePage.picker;
  const icons = ["chat", "globe", "plan", "spark", "dial", "gate", "curtain", "shield", "remote", "bulb"];
  return `<section class="band picker-section" id="features" aria-labelledby="m-h"><div class="wrap">
  <div class="sec-head" id="pricing"><span class="eyebrow">${esc(UI.moduleEyebrow)}</span><h2 id="m-h">${esc(p.featuresTitle)}</h2><p class="muted">${esc(UI.moduleNote)} ${esc(k.prompt)}</p></div>
  <div class="picker" data-picker data-wa="${SITE.whatsapp}" data-message="${esc(k.message)}" data-end="${esc(k.messageEnd)}" data-none="${esc(k.none)}" data-one="${esc(k.one)}" data-many="${esc(k.many)}" data-month="${esc(UI.month)}" data-bundle="${Number(pricing.bundleFrom)}">
    <ul class="picker-grid">${pricing.modules.map(([n, t, price, orig], i) => `<li><label class="pick"><input type="checkbox" value="${esc(n)}" data-price="${Number(price)}"><span class="pick-mark" aria-hidden="true">${ICONS.check}</span>${ICONS[icons[i % 10]]}<span class="pick-name">${esc(n)}</span><span class="pick-text">${esc(t)}</span><span class="price">${inr(price)}<small>${esc(UI.month)}</small>${orig && orig > price ? `<s>${inr(orig)}</s>` : ""}</span></label></li>`).join("")}</ul>
    <aside class="picker-bar">
      <div class="picker-sum" aria-live="polite"><span class="picker-count">${esc(k.none)}</span><p class="picker-total" hidden><span>${esc(k.total)}</span><strong></strong></p></div>
      <div class="picker-bundle"><span class="eyebrow">${esc(UI.bundleNote)}</span><p><strong>${esc(UI.bundleTitle)}</strong><span>${esc(UI.from)} ${inr(pricing.bundleFrom)}<small>${esc(UI.month)}</small></span></p></div>
      <a class="btn gold" data-picker-send data-default="${esc(wa(c.cta.wa))}" href="${esc(wa(c.cta.wa))}" target="_blank" rel="noopener">${WA_ICON}<span data-default="${esc(c.cta.label)}" data-picked="${esc(k.cta)}">${esc(c.cta.label)}</span></a>
    </aside>
  </div>
  <p class="price-note">${esc(SHOP.taxNote)} ${esc(UI.pricingSource)} <a href="${p.pricingUrl}" target="_blank" rel="noopener">${esc(UI.pricingSourceLabel)}</a>. ${esc(UI.annualNote)}</p>
</div></section>`;
}

function categoryPage(c, pricing) {
  const p = c.page;
  const software = c.slug === "business-software";
  const revival = CATEGORIES.find((x) => x.slug === "cinema-revival");
  const sections = [
    ...(p.sectors ? [["sectors", DESIGN.sectors]] : []),
    ...(p.features || software ? [["features", UI.features]] : []),
    ...(software ? [["pricing", UI.pricing]] : []),
    ...(p.process ? [["how-it-works", UI.how]] : []),
    ...(p.faq ? [["faq", UI.faq]] : []),
  ];
  const sectorIcons = ["office", "hospital", "campus", "stage", "rings", "hotel"];
  let s = `${svcHero(c)}
<nav class="page-nav" aria-label="${esc(UI.pageNav)}"><div class="wrap">${sections.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join("")}<a class="page-nav-cta" href="${esc(wa(c.cta.wa))}" target="_blank" rel="noopener">${esc(c.cta.shortLabel || c.cta.label)} ${ICONS.arrow}</a></div></nav>
${svcFactsStrip(c)}`;
  if (p.sectors)
    s += `<section class="band sectors-section" id="sectors" aria-labelledby="sectors-h"><div class="wrap"><div class="sec-head editorial-head"><span class="eyebrow">${esc(DESIGN.sectors)}</span><h2 id="sectors-h">${esc(p.sectorsTitle)}</h2><p>${esc(p.sectorsIntro)}</p></div><div class="sector-wall">${p.sectors.map(([h, t], i) => `<article class="sector">${ICONS[sectorIcons[i]] || ""}<span class="sector-number" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join("")}</div></div></section>`;
  if (c.illustration === "revival") s += revivalCheck(c);
  if (p.usp) s += uspBlock(p.usp);
  if (p.features)
    s += `
<section class="band tiles-section" id="features" aria-labelledby="f-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(c.name)}</span><h2 id="f-h">${esc(p.featuresTitle)}</h2></div>
  ${tiles(p.features)}
</div></section>`;
  if (software)
    s += `${modulePicker(c, pricing)}
<section class="band cream audience" aria-labelledby="who-h"><div class="wrap split">
  <div class="copy"><span class="eyebrow">${esc(COPY.builtFor)}</span><h2 id="who-h">${esc(COPY.audienceTitle)}</h2><p class="muted">${esc(COPY.audienceBody)}</p><div class="pill-row">${p.audience.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div></div>
  <div class="copy"><span class="eyebrow">${esc(COPY.languages)}</span><h3>${esc(COPY.languagesTitle)}</h3><div class="pill-row">${p.languages.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div><p class="muted" style="font-size:.92rem">${esc(COPY.webLanguage)}</p></div>
</div></section>
<section class="band benefit-delivery svc-trust" aria-labelledby="t-h"><div class="wrap svc-trust-grid">
  <div class="sec-head"><span class="eyebrow">${esc(COPY.data)}</span><h2 id="t-h">${esc(COPY.dataTitle)}</h2></div>
  <ul class="ticks">${p.trust.map(([x]) => `<li>${ICONS.shield}<span>${esc(x)}</span></li>`).join("")}</ul>
</div></section>`;
  if (p.spotlight)
    s += `
<section class="band cream spotlight" aria-labelledby="sp-h"><div class="wrap split">
  <div class="copy"><span class="eyebrow">${esc(p.spotlight.eyebrow)}</span><h2 id="sp-h">${esc(p.spotlight.title)}</h2>${p.spotlight.body.map((x) => `<p class="muted">${esc(x)}</p>`).join("")}</div>
  <div class="art spotlight-plan">${ILLUSTRATIONS.floorplan()}</div>
</div></section>`;
  if (p.cinema)
    s += cinemaEpic(
      PREMIUM.home,
      c,
      revival,
      revivalFrom,
      { explore: false },
    );
  if (p.process)
    s += `
<section class="band benefit-delivery svc-process" id="how-it-works" aria-labelledby="pr-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(COPY.how)}</span><h2 id="pr-h">${esc(p.processTitle || COPY.processTitle)}</h2></div>
  ${stepsList(p.process)}
</div></section>`;
  if (p.brands) s += brandMarquee(p.brands);
  if (p.faq)
    s += `
<section class="band faq-section" id="faq" aria-labelledby="faq-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(COPY.questions)}</span><h2 id="faq-h">${esc(COPY.questionsTitle)}</h2></div>
  ${faqBlock(p.faq)}
</div></section>`;
  return s + reachBand(c.slug);
}

function contactPage() {
  return `
<section class="hero page-hero contact-hero"><div class="wrap" style="grid-template-columns:1fr">
  <div class="hero-copy"><span class="eyebrow">${esc(COPY.contact)}</span><h1>${esc(COPY.contactTitle)}</h1><p class="lede">${esc(COPY.contactIntro)}</p></div>
</div></section>
<section class="reach-ways" aria-labelledby="ways-h"><div class="wrap">
  <h2 id="ways-h" class="sr-only">${esc(DESIGN.reachWays)}</h2>
  <ul class="ways">
    <li><a class="way way-primary" href="${esc(wa(WA_GENERAL))}" target="_blank" rel="noopener">${WA_ICON}<span class="way-label">${esc(COPY.whatsapp)}</span><strong>${esc(SITE.whatsappDisplay)}</strong><span class="way-action">${esc(DESIGN.reachActions.whatsapp)} ${ICONS.arrow}</span></a></li>
    <li><a class="way" href="tel:${esc(SITE.phone)}">${ICONS.phone}<span class="way-label">${esc(COPY.call)}</span><strong>${esc(SITE.phoneDisplay)}</strong><span class="way-action">${esc(DESIGN.reachActions.call)} ${ICONS.arrow}</span></a></li>
    <li><a class="way" href="mailto:${esc(SITE.email)}">${ICONS.mail}<span class="way-label">${esc(COPY.email)}</span><strong>${esc(SITE.email)}</strong><span class="way-action">${esc(DESIGN.reachActions.email)} ${ICONS.arrow}</span></a></li>
  </ul>
  <p class="ways-hours">${ICONS.clock}<span>${esc(SITE.hours)}</span></p>
</div></section>
${reachBand()}
<section class="band next-steps" aria-labelledby="next-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(PREMIUM.contact.nextEyebrow)}</span><h2 id="next-h">${esc(PREMIUM.contact.nextTitle)}</h2></div>
  ${stepsList(PREMIUM.contact.next.map(([h, t], i) => [h, i === 1 ? `${t} ${SITE.hours}.` : t]), "steps-3")}
</div></section>
<section class="band cream faq-section" id="faq" aria-labelledby="faq-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(PREMIUM.contact.faqEyebrow)}</span><h2 id="faq-h">${esc(PREMIUM.contact.faqTitle)}</h2></div>
  ${faqTagged(faqRefs(PREMIUM.contact.faq))}
</div></section>
<section class="band tight" aria-labelledby="payment-support"><div class="wrap prose">
  <span class="eyebrow">${esc(BUSINESS_INFO.policies)}</span>
  <h2 id="payment-support">${esc(BUSINESS_INFO.paymentTitle)}</h2>
  <p>${esc(BUSINESS_INFO.paymentBody)}</p>
  ${businessDetails()}
  ${supportBlock()}
  <nav class="policy-links" aria-label="${esc(BUSINESS_INFO.nav)}">${policyLinks()}</nav>
  ${grievanceBlock()}
</div></section>`;
}

function shopPage(pricing) {
  return `<section class="shop-hero"><div class="wrap">
    <span class="eyebrow">${esc(SHOP.eyebrow)}</span>
    <div class="shop-intro"><h1>${esc(SHOP.heading)}</h1><p class="lede">${esc(SHOP.intro)}</p></div>
    <a class="shop-starting" href="#${esc(SHOP.services[0].id)}"><span>${esc(SHOP.startingLabel)}</span><strong>${inr(SHOP.services[0].priceInr)}</strong><small>${esc(SHOP.startingNote)}</small>${ICONS.arrow}</a>
    <nav class="shop-jump" aria-label="${esc(BUSINESS_INFO.onPage)}"><a href="#services">${esc(SHOP.servicesLabel)} ${ICONS.arrow}</a><a href="#software">${esc(SHOP.softwareLabel)} ${ICONS.arrow}</a><a href="#ordering">${esc(SHOP.orderLabel)} ${ICONS.arrow}</a></nav>
    <p class="shop-seller-line"><span>${esc(BUSINESS_INFO.seller)}</span><strong>${esc(BUSINESS_INFO.registeredName)}</strong><a href="#seller">${esc(BUSINESS_INFO.address)} ${ICONS.arrow}</a></p>
  </div></section>
  <section class="band cream" id="services" aria-labelledby="shop-services-heading"><div class="wrap">
    <div class="shop-section-head"><div><span class="eyebrow">${esc(SHOP.servicesLabel)}</span><h2 id="shop-services-heading">${esc(SHOP.servicesHeading)}</h2></div><p>${esc(SHOP.servicesIntro)}</p></div>
    <p class="shop-tax">${esc(SHOP.serviceTaxNote)}</p>
    <div class="shop-services">${SHOP.services.map((s) => `<article class="shop-card" id="${esc(s.id)}"><div class="shop-card-top">${ICONS[s.icon] || ""}<span class="eyebrow">${esc(s.label)}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p>${s.includes?.length ? `<ul class="shop-includes">${s.includes.map((text) => `<li>${esc(text)}</li>`).join("")}</ul>` : ""}<div class="shop-card-bottom"><p class="shop-service-price${s.priceInr === null ? "" : " shop-service-price--fixed"}">${s.priceInr === null ? esc(SHOP.quotePrice) : `${inr(s.priceInr)}<small>${esc(s.priceUnit)}</small>`}</p><p class="fine">${esc(s.priceNote || SHOP.quoteNote)}</p>${waBtn(s.wa, s.priceInr === null ? SHOP.serviceCta : SHOP.bookingCta)}<a class="shop-detail" href="${esc(s.href)}">${esc(SHOP.detailsCta)} ${ICONS.arrow}</a></div></article>`).join("")}</div>
    <div class="shop-project"><p>${esc(SHOP.otherServices)}</p>${waBtn(DESIGN.projectMessage, SHOP.projectCta, "ghost")}</div>
  </div></section>
  <section class="band" id="software" aria-labelledby="shop-software-heading"><div class="wrap">
    <div class="shop-section-head"><div><span class="eyebrow">${esc(SHOP.softwareLabel)}</span><h2 id="shop-software-heading">${esc(SHOP.softwareHeading)}</h2></div><p>${esc(SHOP.softwareIntro)}</p></div>
    <p class="shop-tax">${esc(SHOP.taxNote)}</p>
    <article class="shop-bundle"><div><h3>${esc(SHOP.bundleTitle)}</h3><p>${esc(SHOP.bundleDescription)}</p></div><p class="shop-subscription-price"><span>${esc(SHOP.from)}</span> ${inr(pricing.bundleFrom)}<small>${esc(SHOP.monthly)}</small></p>${waBtn(SHOP.bundleMessage, SHOP.softwareCta)}</article>
    <ul class="shop-modules">${pricing.modules.map(([name, description, price]) => `<li><div><h3>${esc(name)}</h3><p>${esc(description)}</p></div><p class="shop-subscription-price">${inr(price)}<small>${esc(SHOP.monthly)}</small></p>${waBtn(SHOP.softwareMessage.replace("{product}", name), SHOP.softwareCta, "ghost")}</li>`).join("")}</ul>
    <p class="shop-source">${esc(SHOP.sourceNote)} <a href="${esc(SHOP.sourceUrl)}" target="_blank" rel="noopener">${esc(SHOP.sourceLabel)}</a>. ${esc(UI.annualNote)}</p>
  </div></section>
  <section class="band cream" id="ordering" aria-labelledby="shop-order-heading"><div class="wrap">
    <span class="eyebrow">${esc(SHOP.orderLabel)}</span><h2 id="shop-order-heading">${esc(SHOP.orderHeading)}</h2>
    <ol class="shop-steps">${SHOP.steps.map(([title, description], i) => `<li><span aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(title)}</h3><p>${esc(description)}</p></li>`).join("")}</ol>
    <p class="shop-fulfilment">${esc(SHOP.fulfilment)}</p><p class="shop-payment-note">${esc(SHOP.paymentNote)}</p>
    <div class="shop-policies"><h3>${esc(SHOP.policiesHeading)}</h3><nav class="policy-links" aria-label="${esc(BUSINESS_INFO.nav)}">${policyLinks()}<a href="/contact/">${esc(COPY.contact)}</a><a href="/about/">${esc(BUSINESS_INFO.about)}</a></nav></div>
  </div></section>
  <section class="band" id="seller" aria-labelledby="shop-seller-heading"><div class="wrap shop-business"><div><span class="eyebrow">${esc(BUSINESS_INFO.registeredName)}</span><h2 id="shop-seller-heading">${esc(SHOP.sellerHeading)}</h2><p>${esc(SHOP.sellerIntro)}</p>${businessDetails()}</div>${supportBlock()}</div></section>`;
}

function policyLinks(current = "") {
  return [
    ...POLICIES.map((p) => [`/${p.slug}/`, p.title]),
    ["/privacy/", COPY.privacy],
  ]
    .map(
      ([url, label]) =>
        `<a href="${url}"${current === url ? ' aria-current="page"' : ""}>${esc(label)}</a>`,
    )
    .join("");
}

function businessDetails() {
  if (!BUSINESS_INFO.registeredName || !BUSINESS_INFO.postalAddress.length)
    return "";
  return `<dl class="business-details"><dt>${esc(BUSINESS_INFO.seller)}</dt><dd>${esc(BUSINESS_INFO.registeredName)}</dd><dt>${esc(BUSINESS_INFO.address)}</dt><dd><address>${BUSINESS_INFO.postalAddress.map(esc).join("<br>")}</address></dd></dl>`;
}

function supportBlock() {
  return `<aside class="policy-support" aria-label="${esc(BUSINESS_INFO.helpTitle)}"><h2>${esc(BUSINESS_INFO.helpTitle)}</h2><p>${esc(BUSINESS_INFO.helpBody)}</p><div class="support-links"><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><a href="${esc(wa(WA_GENERAL))}" target="_blank" rel="noopener">${esc(COPY.whatsapp)} ${esc(SITE.whatsappDisplay)}</a><a href="tel:${esc(SITE.phone)}">${esc(COPY.call)} ${esc(SITE.phoneDisplay)}</a></div><p class="fine">${esc(SITE.hours)}</p></aside>`;
}

function grievanceBlock() {
  return `<section class="policy-support" aria-labelledby="grievance"><h2 id="grievance">${esc(BUSINESS_INFO.grievanceTitle)}</h2>${BUSINESS_INFO.grievanceName ? `<p><strong>${esc(BUSINESS_INFO.grievanceName)}</strong> · ${esc(BUSINESS_INFO.grievanceRole)}</p>` : ""}<p>${esc(BUSINESS_INFO.grievanceBody)}</p><a href="mailto:${esc(SITE.email)}">${esc(BUSINESS_INFO.emailLabel)}</a><p>${esc(BUSINESS_INFO.grievanceEscalation)}</p><a href="https://consumerhelpline.gov.in/" target="_blank" rel="noopener">${esc(BUSINESS_INFO.grievanceLink)}</a></section>`;
}

// About: a clear story, the promises a customer can hold us to, how a project runs, then the
// registered details that the payment provider and policies need.
function aboutPage() {
  const a = PREMIUM.about;
  const sh =
    CATEGORIES.find((c) => c.slug === "smart-home-cinema") || CATEGORIES[0];
  return `
<section class="hero page-hero about-hero"><div class="wrap" style="grid-template-columns:1fr">
  <div class="hero-copy"><span class="eyebrow">${esc(a.eyebrow)}</span><h1>${esc(a.h1)}</h1><p class="lede">${esc(a.lede)}</p></div>
</div></section>
<section class="band about-story" aria-labelledby="story-h"><div class="wrap story-grid">
  <div class="story-copy"><span class="eyebrow">${esc(a.storyEyebrow)}</span><h2 id="story-h">${esc(a.storyTitle)}</h2>${a.story.map((x) => `<p>${esc(x)}</p>`).join("")}${a.signature ? `<p class="story-sign">${esc(a.signature)}</p>` : ""}</div>
  <figure class="story-figure"><picture><source type="image/webp" srcset="/assets/img/mark-220.webp 220w, /assets/img/mark-440.webp 440w" sizes="210px"><img src="/assets/img/thalir-mark.png" alt="" width="540" height="720" loading="lazy" decoding="async"></picture><figcaption>${esc(SITE.tagline)}</figcaption></figure>
</div></section>
<section class="band cream promises" aria-labelledby="promises-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(a.promisesEyebrow)}</span><h2 id="promises-h">${esc(a.promisesTitle)}</h2></div>
  <div class="features">${a.promises.map(([ic, h, t]) => `<div class="feature">${ICONS[ic] || ICONS.check}<h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}</div>
</div></section>
<section class="band process" aria-labelledby="work-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(a.workEyebrow)}</span><h2 id="work-h">${esc(a.workTitle)}</h2></div>
  ${stepsList(sh.page.process)}
</div></section>
<section class="band cream about-what" aria-labelledby="what-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${esc(a.servicesEyebrow)}</span><h2 id="what-h">${esc(a.servicesTitle)}</h2></div>
  <div class="about-services">${CATEGORIES.map((c) => `<article><span class="eyebrow">${esc(c.label)}</span><h3><a href="${catUrl(c)}">${esc(c.name)}</a></h3><p>${esc(c.card.pitch)}</p></article>`).join("")}</div>
  <a class="link-arrow" href="/services/">${esc(PREMIUM.home.delivery.pricesLink)} ${ICONS.arrow}</a>
</div></section>
<section class="band tight about-company" aria-labelledby="company-h"><div class="wrap about-details"><div><span class="eyebrow">${esc(a.companyEyebrow)}</span><h2 id="company-h">${esc(a.companyTitle)}</h2>${businessDetails()}<p class="company-line"><strong>${esc(a.hoursLabel)}</strong> ${esc(SITE.hours)}</p><p class="company-line">${esc(BUSINESS_INFO.aboutLocation)}</p></div>${supportBlock()}</div></section>
${reachBand()}`;
}

function policyPage(p) {
  return `<section class="band policy-page"><div class="wrap">
    <header class="policy-heading"><span class="eyebrow">${esc(BUSINESS_INFO.policies)}</span><h1>${esc(p.title)}</h1><p class="lede">${esc(p.intro)}</p><p class="fine">${esc(COPY.lastUpdated)} <time datetime="${BUSINESS_INFO.updated}">${esc(BUSINESS_INFO.updatedLabel)}</time></p></header>
    <div class="policy-layout">
      <nav class="policy-toc" aria-label="${esc(BUSINESS_INFO.onPage)}"><span class="eyebrow">${esc(BUSINESS_INFO.onPage)}</span><ol>${p.sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`).join("")}</ol></nav>
      <div class="policy-body">${businessDetails()}${p.sections.map((s) => `<section aria-labelledby="${esc(s.id)}"><h2 id="${esc(s.id)}">${esc(s.title)}</h2>${s.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}${s.links ? `<ul class="policy-related">${s.links.map(([url, label]) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join("")}</ul>` : ""}</section>`).join("")}${supportBlock()}</div>
    </div>
  </div></section>`;
}

function privacyPage() {
  return `<section class="band privacy"><div class="wrap prose">
  <span class="eyebrow">${esc(COPY.privacy)}</span>
  <h1 style="font-size:2.2rem">${esc(COPY.privacyTitle)}</h1>
  <p class="muted">${esc(COPY.lastUpdated)} <time datetime="${FORMS_ENDPOINT ? FORMS.privacyUpdated : BUSINESS_INFO.updated}">${esc(FORMS_ENDPOINT ? FORMS.privacyUpdatedLabel : BUSINESS_INFO.updatedLabel)}</time></p>
  <h2>${esc(COPY.privacySite)}</h2>
  <p>${esc(UI.privacyWebsite)}</p>
  <p>${esc(FORMS_ENDPOINT ? FORMS.privacyForm : UI.privacyFormWhatsApp)}</p>
  <h2>${esc(COPY.privacyMessage)}</h2>
  <p>${esc(COPY.privacyMessagePrefix)} ${esc(SITE.whatsappDisplay)} ${esc(COPY.privacyMessageBody)}</p>
  <h2>${esc(COPY.privacyShare)}</h2>
  <p>${esc(COPY.privacySharing)}</p>
  <h2>${esc(BUSINESS_INFO.privacyPaymentsTitle)}</h2>
  <p>${esc(BUSINESS_INFO.privacyPaymentsBody)}</p>
  <h2>${esc(BUSINESS_INFO.privacyExternalTitle)}</h2>
  <p>${esc(BUSINESS_INFO.privacyExternalBody)}</p>
  <h2>${esc(COPY.privacyChoices)}</h2>
  <p>${esc(COPY.privacyChoicesPrefix)} <a href="mailto:${SITE.email}">${SITE.email}</a> ${esc(COPY.privacyChoicesBody)}</p>
  <h2>${esc(COPY.contact)}</h2>
  <p>${esc(SITE.name)}, ${esc(SITE.city)}, ${esc(COPY.location)} · <a href="mailto:${SITE.email}">${SITE.email}</a></p>
  ${businessDetails()}
</div></section>`;
}

function notFound() {
  return `<section class="band not-found"><div class="wrap" style="display:grid;gap:18px;justify-items:start">${TRACE}
  <span class="eyebrow">${esc(COPY.notFoundNumber)}</span><h1>${esc(COPY.notFoundTitle)}</h1>
  <p class="lede">${esc(COPY.notFoundBody)}</p>
  <div class="btns"><a class="btn" href="/">${esc(COPY.home)}</a>${CATEGORIES.map((c) => `<a class="btn ghost" href="${catUrl(c)}">${esc(c.name)}</a>`).join("")}</div>
</div></section>`;
}

// ---------- write ----------
async function page(path, file, args) {
  const dest = join(OUT, file);
  await mkdir(dirname(dest), { recursive: true });
  const html = layout({ path, ...args }).replace(/[ \t]+$/gm, "");
  if (pausedChannelReference.test(html))
    throw new Error(`Paused channel reference in generated page: ${path}`);
  await writeFile(dest, html);
  console.log("  " + file);
}
async function copyDir(src, dst) {
  await mkdir(dst, { recursive: true });
  for (const e of await readdir(src, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    if (e.isDirectory()) await copyDir(join(src, e.name), join(dst, e.name));
    else await copyFile(join(src, e.name), join(dst, e.name));
  }
}

const pricing = await ekaniPricing();
const revivalFrom = Math.min(
  ...SHOP.services
    .filter((s) => s.priceInr !== null && s.href.startsWith("/cinema-revival/"))
    .map((s) => s.priceInr),
);
// Search text may carry {from} (lowest live EKANI module price) and {revival} (lowest Cinema
// Revival package price); both are filled here so a price is never typed into the copy.
const seoText = (text) =>
  text
    .replaceAll("{from}", inr(pricing.moduleFrom))
    .replaceAll("{revival}", inr(revivalFrom));
console.log(
  `EKANI pricing: ${pricing.live ? "live feed" : "fallback"} · modules from ${inr(pricing.moduleFrom)} · One from ${inr(pricing.bundleFrom)}`,
);
await rm(OUT, { recursive: true, force: true });
await copyDir(join(ROOT, "src/assets"), join(OUT, "assets"));
await page("/", "index.html", {
  title: SITE.name,
  fullTitle: PREMIUM.home.title,
  description: PREMIUM.home.metaDescription,
  body: home(),
  faq: faqRefs(PREMIUM.home.faq),
});
await page("/services/", "services/index.html", {
  title: PREMIUM.services.title,
  description: seoText(PREMIUM.seo.services.description),
  body: servicesPage(pricing),
  current: "services",
  faq: faqRefs(PREMIUM.services.faq),
});
for (const c of CATEGORIES) {
  await page(catUrl(c), `${c.slug}/index.html`, {
    title: PREMIUM.seo[c.slug]?.title || c.page.title,
    description: seoText(
      PREMIUM.seo[c.slug]?.description || c.page.metaDescription,
    ),
    body: categoryPage(c, pricing),
    current: c.slug,
    faq: c.page.faq,
  });
}
await page("/contact/", "contact/index.html", {
  title: COPY.contact,
  description: `WhatsApp ${SITE.whatsappDisplay}, call ${SITE.phoneDisplay} or email ${SITE.email}. ${SITE.name}, ${SITE.city}.`,
  body: contactPage(),
  current: "contact",
  faq: faqRefs(PREMIUM.contact.faq),
});
await page("/shop/", "shop/index.html", {
  title: SHOP.title,
  description: SHOP.description,
  body: shopPage(pricing),
});
await page("/payment-validation/", "payment-validation/index.html", {
  title: PAYMENT.copy.eyebrow,
  description: PAYMENT.copy.description,
  current: "payment-utility",
  body: paymentPage({ copy: PAYMENT.copy, business: BUSINESS_INFO, site: SITE, esc, enabled: PAYMENT.enabled }),
});
await page("/privacy/", "privacy/index.html", {
  title: COPY.privacy,
  description: `How ${SITE.name} handles your information.`,
  body: privacyPage(),
});
await page("/about/", "about/index.html", {
  title: BUSINESS_INFO.about,
  description: PREMIUM.about.metaDescription,
  body: aboutPage(),
  current: "about",
});
for (const p of POLICIES) {
  await page(`/${p.slug}/`, `${p.slug}/index.html`, {
    title: p.title,
    description: p.description,
    body: policyPage(p),
  });
}
await page("/404.html", "404.html", {
  title: COPY.notFoundMeta,
  description: SITE.description,
  body: notFound(),
});

const urls = [
  "/",
  "/services/",
  ...CATEGORIES.map(catUrl),
  "/about/",
  "/contact/",
  "/shop/",
  "/privacy/",
  ...POLICIES.map((p) => `/${p.slug}/`),
];
await writeFile(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE.url}${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
await writeFile(
  join(OUT, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`,
);
await writeFile(join(OUT, "CNAME"), SITE.domain + "\n");
// IndexNow ownership key (Bing, Yandex and partners): lets us ping new pages.
await writeFile(join(OUT, `${SITE.indexNowKey}.txt`), SITE.indexNowKey);
await writeFile(join(OUT, ".nojekyll"), "");
console.log("built → docs/");
