import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tokenomicsBody, tokenomicsStyles } from "./tokenomics-page.mjs";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const SITE_URL = "https://billwhalenmsft.github.io";
export const RELEASE_DATE = "2026-09-14";

const themeVariables = `:root {
  color-scheme: light;
  --cp-bg: #f7f4ef;
  --cp-bg-elevated: #fcfbf8;
  --cp-surface: #ffffff;
  --cp-surface-soft: #f5f5f5;
  --cp-border: #dedede;
  --cp-border-strong: #919191;
  --cp-text: #242424;
  --cp-text-muted: #5c5c5c;
  --cp-text-soft: #6f6f6f;
  --cp-accent: #b11f4b;
  --cp-accent-hover: #9a1a41;
  --cp-accent-soft: rgba(177, 31, 75, 0.08);
  --cp-accent-fg: #ffffff;
  --cp-success: #16a34a;
  --cp-danger: #dc2626;
  --cp-warning: #f59e0b;
  --cp-link: #0078d4;
  --cp-shadow: 0 18px 48px rgba(0, 0, 0, 0.12);
  --cp-overlay: rgba(255, 255, 255, 0.8);
  --cp-panel: rgba(255, 255, 255, 0.86);
  --cp-panel-strong: rgba(255, 255, 255, 0.96);
  --cp-sheen: rgba(255, 255, 255, 0.55);
  --cp-highlight: rgba(177, 31, 75, 0.12);
}
html[data-theme="dark"] {
  color-scheme: dark;
  --cp-bg: #3d3b3a;
  --cp-bg-elevated: #343231;
  --cp-surface: #292929;
  --cp-surface-soft: #2e2e2e;
  --cp-border: #474747;
  --cp-border-strong: #5f5f5f;
  --cp-text: #dedede;
  --cp-text-muted: #919191;
  --cp-text-soft: #b0b0b0;
  --cp-accent: #fd8ea1;
  --cp-accent-hover: #fb7b91;
  --cp-accent-soft: rgba(253, 142, 161, 0.14);
  --cp-accent-fg: #1a1a1a;
  --cp-success: #4ade80;
  --cp-danger: #f87171;
  --cp-warning: #fbbf24;
  --cp-link: #4da6ff;
  --cp-shadow: 0 18px 48px rgba(0, 0, 0, 0.32);
  --cp-overlay: rgba(41, 41, 41, 0.88);
  --cp-panel: rgba(41, 41, 41, 0.72);
  --cp-panel-strong: rgba(41, 41, 41, 0.96);
  --cp-sheen: rgba(255, 255, 255, 0.04);
  --cp-highlight: rgba(253, 142, 161, 0.12);
}`;

const siteCss = `${themeVariables}
html[data-brand="atomic"] {
  color-scheme: light;
  --cp-bg: #FFFFFF;
  --cp-bg-elevated: #FFFFFF;
  --cp-surface: #FFFFFF;
  --cp-surface-soft: #EAF3FF;
  --cp-border: #B9CAE0;
  --cp-border-strong: #0057B8;
  --cp-text: #142D4E;
  --cp-text-muted: #003B7A;
  --cp-text-soft: #142D4E;
  --cp-accent: #0057B8;
  --cp-accent-hover: #003B7A;
  --cp-accent-soft: #EAF3FF;
  --cp-accent-fg: #FFFFFF;
  --cp-link: #003B7A;
  --cp-shadow: 0 0 2px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.14);
  --cp-overlay: rgba(20, 45, 78, 0.48);
  --cp-panel: #FFFFFF;
  --cp-panel-strong: #FFFFFF;
  --cp-sheen: #FFFFFF;
  --cp-highlight: #EAF3FF;
  --cp-grid: rgba(185, 202, 224, 0.42);
}
html[data-brand="atomic"][data-theme="dark"] {
  color-scheme: dark;
  --cp-bg: #07182C;
  --cp-bg-elevated: #0A1E36;
  --cp-surface: #0D2745;
  --cp-surface-soft: #122F52;
  --cp-border: #365D85;
  --cp-border-strong: #78B4F8;
  --cp-text: #F5F9FF;
  --cp-text-muted: #B9D8FA;
  --cp-text-soft: #DFEEFF;
  --cp-accent: #78B4F8;
  --cp-accent-hover: #A8D2FF;
  --cp-accent-soft: #122F52;
  --cp-accent-fg: #07182C;
  --cp-link: #A8D2FF;
  --cp-shadow: 0 0 2px rgba(120, 180, 248, 0.24), 0 1px 2px rgba(0, 0, 0, 0.3);
  --cp-overlay: rgba(2, 12, 24, 0.78);
  --cp-panel: #0D2745;
  --cp-panel-strong: #0D2745;
  --cp-sheen: #0D2745;
  --cp-highlight: #173B64;
  --cp-grid: rgba(54, 93, 133, 0.24);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 6rem; }
body {
  min-width: 0;
  margin: 0;
  overflow-x: hidden;
  background: var(--cp-bg);
  color: var(--cp-text);
  font-family: "Segoe UI", Aptos, Calibri, -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  text-rendering: optimizeLegibility;
}
body::before {
  position: fixed;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(to right, var(--cp-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--cp-grid) 1px, transparent 1px);
  background-size: 5rem 5rem;
  content: "";
  opacity: 0.3;
  pointer-events: none;
}
a { color: var(--cp-link); }
button, input { font: inherit; }
button, a { -webkit-tap-highlight-color: var(--cp-accent-soft); }
button { color: inherit; }
svg { display: block; max-width: 100%; }
h1, h2, h3, p { margin-top: 0; }
h1, h2, h3 { line-height: 1.08; letter-spacing: -0.035em; }
h1 { max-width: 15ch; font-size: clamp(2.75rem, 8vw, 5.5rem); }
h2 { font-size: clamp(1.85rem, 4vw, 3rem); }
h3 { font-size: 1.15rem; }
.shell { width: min(100% - 2rem, 77.5rem); margin-inline: auto; }
.skip-link {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 50;
  padding: 0.65rem 0.85rem;
  border-radius: 0.625rem;
  background: var(--cp-accent);
  color: var(--cp-accent-fg);
  font-weight: 800;
  transform: translateY(-160%);
}
.skip-link:focus { transform: translateY(0); }
:focus-visible { outline: 3px solid var(--cp-accent); outline-offset: 3px; }
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--cp-border);
  background: var(--cp-panel-strong);
}
.nav {
  display: flex;
  min-height: 5.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--cp-text);
  text-decoration: none;
}
.brand-mark {
  display: grid;
  width: 2.55rem;
  height: 2.55rem;
  place-items: center;
  border: 1px solid var(--cp-border-strong);
  border-radius: 0.625rem;
  background: var(--cp-surface);
  color: var(--cp-accent);
  font-family: Consolas, "Courier New", Courier, monospace;
  font-size: 0.78rem;
  font-weight: 800;
}
.brand-copy { display: grid; color: var(--cp-text); line-height: 1.1; }
.brand-copy small {
  margin-top: 0.28rem;
  color: var(--cp-text-muted);
  font-size: 0.61rem;
  font-weight: 700;
  letter-spacing: 0.17em;
}
.nav-links, .footer-links, .hero-actions, .card-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.85rem;
}
.nav-links a, .footer-links a {
  color: var(--cp-text-muted);
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none;
}
.nav-links a:hover, .footer-links a:hover { color: var(--cp-accent); }
.icon-button {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid var(--cp-border);
  border-radius: 0.625rem;
  background: var(--cp-surface);
  cursor: pointer;
}
.icon-button:hover { border-color: var(--cp-border-strong); color: var(--cp-accent); }
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(18rem, 0.9fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(4.5rem, 9vw, 7rem);
}
.hero-copy { max-width: 46rem; color: var(--cp-text-muted); font-size: clamp(1rem, 2.4vw, 1.22rem); }
.eyebrow, .section-kicker, .label {
  color: var(--cp-accent);
  font-family: Consolas, "Courier New", Courier, monospace;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}
.button {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 0.95rem;
  border: 1px solid var(--cp-border);
  border-radius: 0.625rem;
  background: var(--cp-surface);
  color: var(--cp-text);
  font-weight: 750;
  text-decoration: none;
}
.button:hover { border-color: var(--cp-border-strong); }
.button-primary { border-color: var(--cp-accent); background: var(--cp-accent); color: var(--cp-accent-fg); }
.button-primary:hover { background: var(--cp-accent-hover); }
.button-small { min-height: 2.75rem; padding: 0.48rem 0.72rem; font-size: 0.82rem; }
.evidence-card, .panel, .release-card {
  border: 1px solid var(--cp-border);
  border-radius: 16px;
  background: var(--cp-surface);
  box-shadow: var(--cp-shadow);
}
.evidence-card { padding: 1.5rem; }
.evidence-card strong { display: block; margin: 0.5rem 0; font-size: 1.25rem; }
.evidence-card p { margin-bottom: 0; color: var(--cp-text-muted); }
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--cp-text-muted);
  font-family: Consolas, "Courier New", Courier, monospace;
  font-size: 0.7rem;
  font-weight: 750;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.status::before {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--cp-success);
  content: "";
}
.status-info::before { background: var(--cp-warning); }
.section { padding-block: clamp(4rem, 8vw, 6.5rem); border-top: 1px solid var(--cp-border); }
.section-heading {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.65fr);
  align-items: end;
  gap: 2rem;
  margin-bottom: 2rem;
}
.section-heading p { margin-bottom: 0; color: var(--cp-text-muted); }
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.filter-chip {
  min-height: 2.75rem;
  padding: 0.5rem 0.8rem;
  border: 1px solid var(--cp-border);
  border-radius: 999px;
  background: var(--cp-surface);
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 700;
}
.filter-chip[aria-pressed="true"] { border-color: var(--cp-accent); background: var(--cp-accent); color: var(--cp-accent-fg); }
.search {
  width: min(20rem, 100%);
  min-height: 2.75rem;
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--cp-border);
  border-radius: 0.625rem;
  background: var(--cp-surface);
  color: var(--cp-text);
}
.release-grid, .detail-grid, .flow-grid, .split-grid {
  display: grid;
  gap: 1rem;
}
.release-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.release-card {
  display: flex;
  min-height: 24rem;
  flex-direction: column;
  padding: 1.3rem;
}
.release-card p { color: var(--cp-text-muted); }
.release-card .card-actions { margin-top: auto; padding-top: 1rem; }
.tag-list, .plain-list, .source-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tag-list { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1rem; }
.tag-list li {
  padding: 0.3rem 0.55rem;
  border: 1px solid var(--cp-border);
  border-radius: 999px;
  background: var(--cp-surface-soft);
  color: var(--cp-text-muted);
  font-size: 0.72rem;
  font-weight: 700;
}
.flow-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.panel { min-width: 0; padding: clamp(1.25rem, 3vw, 2rem); overflow-wrap: anywhere; }
.panel p:last-child, .panel ul:last-child { margin-bottom: 0; }
.panel p, .plain-list, .source-list { color: var(--cp-text-muted); }
.plain-list li, .source-list li { position: relative; padding: 0.65rem 0 0.65rem 1.1rem; border-bottom: 1px solid var(--cp-border); }
.plain-list li:last-child, .source-list li:last-child { border-bottom: 0; }
.plain-list li::before, .source-list li::before {
  position: absolute;
  top: 1.28rem;
  left: 0;
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;
  background: var(--cp-accent);
  content: "";
}
.source-list small { display: block; margin-top: 0.25rem; color: var(--cp-text-muted); }
.detail-grid { grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.65fr); }
.split-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.architecture {
  padding: clamp(1rem, 3vw, 2rem);
  overflow: hidden;
  border: 1px solid var(--cp-border);
  border-radius: 16px;
  background: var(--cp-surface-soft);
}
.architecture svg { width: 100%; height: auto; color: var(--cp-text); }
.architecture .node { fill: var(--cp-surface); stroke: var(--cp-border-strong); }
.architecture .arrow { stroke: var(--cp-accent); }
.architecture text { fill: var(--cp-text); font-family: "Segoe UI", Aptos, Calibri, -apple-system, BlinkMacSystemFont, sans-serif; }
.architecture .node-index { fill: var(--cp-accent); font-family: Consolas, "Courier New", Courier, monospace; font-weight: 800; }
.architecture-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; margin-top: 1rem; }
.architecture-note { padding: 1rem; border: 1px solid var(--cp-border); border-radius: 0.625rem; background: var(--cp-surface); }
.architecture-note p { margin: 0.35rem 0 0; color: var(--cp-text-muted); font-size: 0.88rem; }
.callout {
  margin: 1.5rem 0;
  padding: 1rem 1.2rem;
  border-left: 3px solid var(--cp-accent);
  background: var(--cp-accent-soft);
}
.callout p:last-child { margin-bottom: 0; }
.article-body { width: min(100%, 52rem); }
.article-body > p { color: var(--cp-text-muted); font-size: 1.05rem; }
.article-body h2 { margin-top: 3rem; }
.meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 1rem;
  margin: 1rem 0 1.5rem;
  color: var(--cp-text-muted);
  font-family: Consolas, "Courier New", Courier, monospace;
  font-size: 0.76rem;
}
.activity-line {
  margin: 0 0 1rem;
  color: var(--cp-text-muted);
  font-family: Consolas, "Courier New", Courier, monospace;
  font-size: 0.76rem;
}
.result-count { margin: -0.5rem 0 1rem; color: var(--cp-text-muted); font-size: 0.82rem; }
.journal-lane + .journal-lane { margin-top: 3rem; }
.lane-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}
.lane-heading h3 { margin: 0; font-size: clamp(1.4rem, 3vw, 2rem); }
.lane-heading p { max-width: 40rem; margin: 0; color: var(--cp-text-muted); font-size: 0.88rem; }
.info-boundary {
  margin: 0 0 1rem;
  padding: 1rem 1.15rem;
  border-left: 3px solid var(--cp-warning);
  background: var(--cp-surface);
  color: var(--cp-text-muted);
}
.no-results { padding: 2rem; border: 1px dashed var(--cp-border-strong); border-radius: 16px; text-align: center; }
.site-footer { padding-block: 2rem; border-top: 1px solid var(--cp-border); }
.footer-inner { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; }
.footer-inner p { max-width: 48rem; margin: 0; color: var(--cp-text-muted); font-size: 0.8rem; }
@media (max-width: 62rem) {
  .release-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hero, .detail-grid { grid-template-columns: 1fr; }
}
@media (max-width: 46rem) {
  html { scroll-padding-top: 5rem; }
  .shell { width: min(100% - 1.25rem, 77.5rem); }
  .nav { min-height: 4.5rem; flex-wrap: wrap; padding-block: 0.5rem; }
  .nav-links { order: 3; width: 100%; justify-content: space-between; padding-bottom: 0.5rem; }
  .section-heading, .flow-grid, .release-grid, .split-grid, .architecture-notes { grid-template-columns: 1fr; }
  .filter-bar { align-items: stretch; flex-direction: column; }
  .lane-heading { align-items: flex-start; flex-direction: column; }
  .search { width: 100%; }
  .release-card { min-height: auto; }
  .footer-inner { align-items: flex-start; flex-direction: column; }
}
@media (max-width: 23rem) {
  .brand-copy small { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeXml(value) {
  return escapeHtml(value);
}

function safeJson(value) {
  return JSON.stringify(value, null, 2).replaceAll("<", "\\u003c");
}

function evidenceLabel(level) {
  return `${level[0].toUpperCase()}${level.slice(1)} value`;
}

export function orderedReleases(catalog) {
  return catalog.releases
    .filter((release) => release.publicationMode === "public-release")
    .sort((left, right) =>
    right.publicActivity.lastPublicPush.localeCompare(left.publicActivity.lastPublicPush)
      || left.title.localeCompare(right.title)
  );
}

export function orderedInfoOnly(catalog) {
  return catalog.releases
    .filter((release) => release.publicationMode === "info-only")
    .sort((left, right) =>
      right.ownerReviewedAsOf.localeCompare(left.ownerReviewedAsOf)
        || (left.homepageRank ?? Number.MAX_SAFE_INTEGER) - (right.homepageRank ?? Number.MAX_SAFE_INTEGER)
        || left.title.localeCompare(right.title)
    );
}

function evidenceUrls(release) {
  return [
    ...release.sourceUrls,
    ...(release.publicLinks || []).map((link) => link.url)
  ];
}

const blogPostCss = `.hero.shell { grid-template-columns: minmax(0, 1fr); }
.hero.shell h1 {
  max-width: none;
  font-size: clamp(2.25rem, 4.5vw, 4rem);
  line-height: 1.08;
  text-wrap: balance;
}
.article-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) min(100%, 72ch) minmax(0, 1fr);
  width: min(100% - 2rem, 77.5rem);
}
.article-body > * { grid-column: 2; min-width: 0; }
.article-body > .table-wrap, .article-body > .cards { grid-column: 1 / -1; }
@media (max-width: 46rem) { .article-body { width: min(100% - 1.25rem, 77.5rem); } }`;

const blogComponentsCss = `.theme-control { color: var(--cp-text-muted); font-size: 0.82rem; font-weight: 700; }
.theme-select {
  min-height: 2.75rem;
  margin-left: 0.35rem;
  padding: 0.4rem 0.65rem;
  border: 1px solid var(--cp-border);
  border-radius: 0.625rem;
  background: var(--cp-surface);
  color: var(--cp-text);
  font: inherit;
}
.theme-select:focus-visible { outline: 3px solid var(--cp-accent); outline-offset: 3px; }
.table-wrap { max-width: 100%; margin: 1rem 0; overflow-x: auto; }
.article-table { width: 100%; min-width: 38rem; border-collapse: collapse; }
.article-table th, .article-table td {
  padding: 0.65rem 0.75rem;
  border: 1px solid var(--cp-border);
  text-align: left;
  vertical-align: top;
}
.article-table th { background: var(--cp-surface-soft); color: var(--cp-text); }
.article-table td { color: var(--cp-text-muted); }
.article-body a { overflow-wrap: anywhere; }
.article-body .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 1rem; margin-block: 1rem; }
.article-body .card, .article-body .tldr { padding: 1rem; border: 1px solid var(--cp-border); border-radius: 0.75rem; background: var(--cp-surface); }
.article-body .card p { margin: 0.75rem 0 0; }
.article-body .naming-update { border-left: 4px solid var(--cp-warning); }
.article-body .src, .article-body footer { color: var(--cp-text-muted); font-size: 0.9rem; }`;

function page({ title, description, canonical, type = "website", jsonLd, body, script = "", styles = "" }) {
  if (type === "article" && canonical.startsWith(`${SITE_URL}/blog/`)) {
    styles = `${blogPostCss}\n${blogComponentsCss}${styles ? `\n${styles}` : ""}`;
  }
  return `<!DOCTYPE html>
<html lang="en" data-brand="atomic">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="author" content="Bill Whalen">
  <meta name="theme-color" content="#0057B8">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="application/rss+xml" title="Bill Whalen solution journal RSS" href="${SITE_URL}/feeds/rss.xml">
  <link rel="alternate" type="application/atom+xml" title="Bill Whalen solution journal Atom" href="${SITE_URL}/feeds/atom.xml">
  <meta property="og:type" content="${type}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M10 12h18c9 0 14 4 14 11 0 5-3 8-7 10 6 1 10 5 10 11 0 8-6 12-16 12H10V12Zm10 9v8h8c3 0 5-1 5-4s-2-4-5-4h-8Zm0 17v9h9c4 0 6-1 6-4 0-4-2-5-6-5h-9Z' fill='currentColor'/%3E%3C/svg%3E">
  <title>${escapeHtml(title)}</title>
  <script src="/assets/site-theme.js"></script>
  <script type="application/ld+json">
${safeJson(jsonLd).split("\n").map((line) => `    ${line}`).join("\n")}
  </script>
  <style>
${siteCss.split("\n").map((line) => `    ${line}`).join("\n")}${styles ? `\n${styles.split("\n").map((line) => `    ${line}`).join("\n")}` : ""}
  </style>
  <link rel="stylesheet" href="/assets/site-chrome.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header data-site-header></header>
  <main id="main">
${body}
  </main>
  <footer data-site-footer></footer>
  <script src="/assets/site-chrome.js"></script>
  ${script ? `<script>\n${script}\n</script>` : ""}
</body>
</html>
`;
}

function architectureSvg(release, prefix) {
  const nodes = release.visual.nodes.slice(0, 4);
  const width = 210;
  const gap = 30;
  const start = 20;
  const nodeMarkup = nodes.map((node, index) => {
    const x = start + index * (width + gap);
    const arrow = index < nodes.length - 1
      ? `<path class="arrow" d="M${x + width} 145H${x + width + gap - 8}" fill="none" stroke-width="4" marker-end="url(#${prefix}-arrow)"/>`
      : "";
    return `<g>
      <rect class="node" x="${x}" y="70" width="${width}" height="150" rx="16"/>
      <text class="node-index" x="${x + 18}" y="102" font-size="16">0${index + 1}</text>
      <text x="${x + width / 2}" y="148" font-size="18" font-weight="700" text-anchor="middle">${escapeHtml(node)}</text>
      ${arrow}
    </g>`;
  }).join("\n");

  return `<div class="architecture">
  <svg viewBox="0 0 960 290" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
    <title id="${prefix}-title">${escapeHtml(release.title)} architecture</title>
    <desc id="${prefix}-desc">${escapeHtml(release.visual.alt)}</desc>
    <defs>
      <marker id="${prefix}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--cp-accent)"/>
      </marker>
    </defs>
    ${nodeMarkup}
  </svg>
</div>`;
}

function releaseCard(release) {
  const infoOnly = release.publicationMode === "info-only";
  const searchable = [
    release.title,
    release.summary,
    release.category,
    release.maturity,
    release.publicationMode,
    release.valueEvidence.level,
    ...release.tags
  ].join(" ").toLowerCase();
  const activity = infoOnly
    ? `Owner-reviewed as of <time datetime="${release.ownerReviewedAsOf}">${release.ownerReviewedAsOf}</time> &middot; not a code, adoption, or activity signal`
    : `Last public push <time datetime="${release.publicActivity.lastPublicPush}">${release.publicActivity.lastPublicPush}</time>`;
  const actions = infoOnly
    ? `<a class="button button-primary button-small" href="/journal/${release.slug}/">Info-only showcase</a>`
    : `<a class="button button-primary button-small" href="/journal/${release.slug}/">Solution entry</a>
    <a class="button button-small" href="/blog/${release.article.slug}/">Read the article</a>`;

  return `<article class="release-card" data-release="${escapeHtml(release.slug)}" data-mode="${release.publicationMode}" data-category="${escapeHtml(release.category)}" data-search="${escapeHtml(searchable)}">
  <span class="status${infoOnly ? " status-info" : ""}">${escapeHtml(release.maturity)}</span>
  <p class="eyebrow">${escapeHtml(release.category)}</p>
  <h2>${escapeHtml(release.title)}</h2>
  <p>${escapeHtml(release.summary)}</p>
  <p class="activity-line">${activity}</p>
  <ul class="tag-list">${release.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
  <p><strong>Evidence:</strong> ${escapeHtml(release.valueEvidence.statement)}</p>
${infoOnly ? `<p><strong>Public boundary:</strong> ${escapeHtml(release.publicBoundary)}</p>` : ""}
  <div class="card-actions">
    ${actions}
  </div>
</article>`;
}

function journalIndex(catalog) {
  const releases = orderedReleases(catalog);
  const infoOnly = orderedInfoOnly(catalog);
  const entries = [...releases, ...infoOnly];
  const categories = [...new Set(entries.map((release) => release.category))].sort();
  const filters = [
    `<button class="filter-chip" type="button" data-filter="all" aria-pressed="true">All</button>`,
    `<button class="filter-chip" type="button" data-filter="public-release" aria-pressed="false">Public releases</button>`,
    `<button class="filter-chip" type="button" data-filter="info-only" aria-pressed="false">Info-only entries</button>`,
    ...categories.map((category) => `<button class="filter-chip" type="button" data-filter="${escapeHtml(category)}" aria-pressed="false">${escapeHtml(category)}</button>`)
  ].join("\n");
  const body = `    <section class="hero shell" aria-labelledby="journal-title">
      <div>
        <p class="eyebrow">Public-safe solution journal</p>
        <h1 id="journal-title">Build notes with the evidence attached.</h1>
        <p class="hero-copy">${releases.length} sourced public releases and ${infoOnly.length} information-only showcases explain the original state, what is being built, designed value, human controls, and the boundary around what is not published.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#releases">Explore the journal</a>
          <a class="button" href="/subscribe/">Follow the journal</a>
        </div>
      </div>
      <aside class="evidence-card" aria-label="Journal evidence policy">
        <span class="label">Evidence policy</span>
        <strong>Two clearly separated lanes.</strong>
        <p>Public releases cite public proof. Info-only entries provide no source or download links and disclose what is not published.</p>
      </aside>
    </section>
    <section class="section" id="releases" aria-labelledby="releases-title">
      <div class="shell">
        <div class="section-heading">
          <div><span class="section-kicker">Journal catalog</span><h2 id="releases-title">Current entries.</h2></div>
          <p>Public releases use exact repository push facts. Info-only work uses an owner-reviewed as-of date that is not a code, adoption, or activity signal.</p>
        </div>
        <div class="filter-bar">
          <div class="filters" role="group" aria-label="Filter journal entries">${filters}</div>
          <label><span class="label">Search</span><input class="search" id="releaseSearch" type="search" autocomplete="off" placeholder="Search journal"></label>
        </div>
        <p class="result-count" id="releaseCount" aria-live="polite">${entries.length} entries &middot; ${releases.length} public releases &middot; ${infoOnly.length} info-only showcases</p>
        <section class="journal-lane" id="publicLane" aria-labelledby="public-lane-title">
          <div class="lane-heading">
            <h3 id="public-lane-title">Public releases</h3>
            <p>Source-backed entries ordered by exact last public repository push.</p>
          </div>
          <div class="release-grid">${releases.map(releaseCard).join("\n")}</div>
        </section>
        <section class="journal-lane" id="infoLane" aria-labelledby="info-lane-title">
          <div class="lane-heading">
            <h3 id="info-lane-title">Info-only entries</h3>
            <p>Owner-reviewed descriptions ordered by the disclosed as-of date, not by code, deployment, adoption, or results.</p>
          </div>
          <p class="info-boundary"><strong>Information-only.</strong> Source and operational materials are not published. These descriptions do not establish deployment, adoption, or results.</p>
          <div class="release-grid">${infoOnly.map(releaseCard).join("\n")}</div>
        </section>
        <div class="no-results" id="noResults" hidden>No journal entries match that filter. Try another category or clear the search.</div>
      </div>
    </section>
    <section class="section" aria-labelledby="journal-writing-title">
      <div class="shell">
        <div class="section-heading"><div><span class="section-kicker">Recent writing</span><h2 id="journal-writing-title">Builder's Log.</h2></div></div>
        <div class="release-grid">${blogCard({ ...coworkCrmPost, href: `/blog/${coworkCrmPost.slug}/`, lane: "builders-log" })}</div>
      </div>
    </section>`;

  const script = `
  const cards = [...document.querySelectorAll("#releases .release-card")];
  const filters = [...document.querySelectorAll(".filter-chip")];
  const search = document.getElementById("releaseSearch");
  const count = document.getElementById("releaseCount");
  const noResults = document.getElementById("noResults");
  const publicLane = document.getElementById("publicLane");
  const infoLane = document.getElementById("infoLane");
  let activeFilter = "all";
  function applyFilters() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const show = (activeFilter === "all" || card.dataset.mode === activeFilter || card.dataset.category === activeFilter)
        && (!query || card.dataset.search.includes(query));
      card.hidden = !show;
      if (show) visible += 1;
    });
    publicLane.hidden = ![...publicLane.querySelectorAll(".release-card")].some((card) => !card.hidden);
    infoLane.hidden = ![...infoLane.querySelectorAll(".release-card")].some((card) => !card.hidden);
    count.textContent = \`\${visible} \${visible === 1 ? "entry" : "entries"}\`;
    noResults.hidden = visible !== 0;
  }
  filters.forEach((filter) => filter.addEventListener("click", () => {
    activeFilter = filter.dataset.filter;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === filter)));
    applyFilters();
  }));
  search.addEventListener("input", applyFilters);`;

  return page({
    title: "Solution journal | Bill Whalen",
    description: "Public-safe solution entries and illustrated build notes from Bill Whalen's Atomic Collection.",
    canonical: `${SITE_URL}/journal/`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Bill Whalen solution journal",
      url: `${SITE_URL}/journal/`,
      description: "Customer-neutral public releases and clearly separated information-only active-work showcases.",
      numberOfItems: entries.length,
      hasPart: entries.map((release) => ({
        "@type": "CreativeWork",
        name: release.title,
        url: `${SITE_URL}/journal/${release.slug}/`
      }))
    },
    body,
    script
  });
}

function architectureNotes(release) {
  return `<div class="architecture-notes">${release.architecture.map((step, index) => `<article class="architecture-note">
  <span class="label">0${index + 1} / ${escapeHtml(step.label)}</span>
  <p>${escapeHtml(step.detail)}</p>
</article>`).join("\n")}</div>`;
}

function sourceList(release) {
  const sources = [
    ...release.provenance,
    {
      label: "GitHub public repository metadata",
      url: release.publicActivity.source,
      note: `Repository created ${release.publicActivity.repositoryCreated}; last public push ${release.publicActivity.lastPublicPush}. These are repository facts, not adoption evidence.`
    },
    ...(release.publicLinks || []).map((link) => ({
      label: link.label,
      url: link.url,
      note: `Public ${link.type} link declared by the project.`
    })),
    ...(release.attribution || []).map((item) => ({
      label: `Attribution: ${item.name}`,
      url: item.url,
      note: `${item.relationship} License: ${item.license}.`
    }))
  ];
  return `<ul class="source-list">${sources.map((source) => `<li>
  <a href="${escapeHtml(source.url)}" rel="noreferrer">${escapeHtml(source.label)}</a>
  <small>${escapeHtml(source.note)}</small>
</li>`).join("\n")}</ul>`;
}

function solutionPage(release) {
  const canonical = `${SITE_URL}/journal/${release.slug}/`;
  const body = `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow">Solution entry &middot; ${escapeHtml(release.category)}</p>
          <h1>${escapeHtml(release.title)}</h1>
          <p class="hero-copy">${escapeHtml(release.summary)}</p>
          <div class="meta-row">
            <span>Published ${release.published}</span>
            <span>Updated ${release.updated}</span>
            <span>Repository created ${release.publicActivity.repositoryCreated}</span>
            <span>Last public push ${release.publicActivity.lastPublicPush}</span>
            <span>${escapeHtml(release.maturity)}</span>
          </div>
          <div class="hero-actions">
            <a class="button button-primary" href="${escapeHtml(release.sourceUrls[0])}" rel="noreferrer">Explore public proof</a>
${(release.publicLinks || []).map((link) => `<a class="button" href="${escapeHtml(link.url)}" rel="noreferrer">${escapeHtml(link.label)}</a>`).join("\n")}
            <a class="button" href="/blog/${release.article.slug}/">Read the field note</a>
          </div>
        </div>
        <aside class="evidence-card">
          <span class="label">Evidence label</span>
          <strong>${escapeHtml(release.valueEvidence.statement)}</strong>
          <p>This label is part of the release record. It distinguishes intended or observed value from a measured result.</p>
        </aside>
      </header>
      <section class="section" aria-labelledby="${release.slug}-flow">
        <div class="shell">
          <div class="section-heading">
            <div><span class="section-kicker">Original state to outcome</span><h2 id="${release.slug}-flow">What changed in the design.</h2></div>
            <p>Customer-neutral framing keeps the pattern reusable without claiming private results.</p>
          </div>
          <div class="flow-grid">
            <article class="panel"><span class="label">01 / Original state</span><h3>Before the solution</h3><p>${escapeHtml(release.originalState)}</p></article>
            <article class="panel"><span class="label">02 / Delivered</span><h3>What was built</h3><p>${escapeHtml(release.delivered)}</p></article>
            <article class="panel"><span class="label">03 / Outcome</span><h3>Value enabled</h3><p>${escapeHtml(release.outcome)}</p></article>
          </div>
        </div>
      </section>
      <section class="section" aria-labelledby="${release.slug}-architecture">
        <div class="shell">
          <div class="section-heading">
            <div><span class="section-kicker">Architecture</span><h2 id="${release.slug}-architecture">How the public pattern fits together.</h2></div>
            <p>${escapeHtml(release.visual.alt)}</p>
          </div>
          ${architectureSvg(release, `solution-${release.slug}`)}
          ${architectureNotes(release)}
        </div>
      </section>
      <section class="section" aria-labelledby="${release.slug}-boundaries">
        <div class="shell detail-grid">
          <div>
            <span class="section-kicker">Capabilities</span>
            <h2>What the project demonstrates.</h2>
            <ul class="plain-list">${release.capabilities.map((capability) => `<li>${escapeHtml(capability)}</li>`).join("")}</ul>
          </div>
          <div>
            <article class="panel">
              <span class="label">Human control and guardrails</span>
              <ul class="plain-list">${release.guardrails.map((guardrail) => `<li>${escapeHtml(guardrail)}</li>`).join("")}</ul>
            </article>
            <article class="panel" style="margin-top: 1rem;">
              <span class="label">Limitations</span>
              <ul class="plain-list">${release.limitations.map((limitation) => `<li>${escapeHtml(limitation)}</li>`).join("")}</ul>
            </article>
          </div>
        </div>
      </section>
      <section class="section" aria-labelledby="${release.slug}-sources">
        <div class="shell split-grid">
          <div><span class="section-kicker">Public provenance</span><h2 id="${release.slug}-sources">Follow the evidence.</h2><p>These public sources support the entry. No private customer material or internal evidence was used.</p></div>
          <div>${sourceList(release)}</div>
        </div>
      </section>
    </article>`;

  return page({
    title: `${release.title} | Solution journal`,
    description: release.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      headline: release.title,
      description: release.summary,
      datePublished: release.published,
      dateModified: release.updated,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      url: canonical,
      isBasedOn: evidenceUrls(release),
      dateCreated: release.publicActivity.repositoryCreated
    },
    body
  });
}

function infoOnlyPage(release) {
  const canonical = `${SITE_URL}/journal/${release.slug}/`;
  const isDocumentationSummary = release.maturity === "Information-only / Public documentation summary";
  const body = `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow">${isDocumentationSummary ? "Info-only journal entry" : "Info-only active work"} &middot; ${escapeHtml(release.category)}</p>
          <h1>${escapeHtml(release.title)}</h1>
          <p class="hero-copy">${escapeHtml(release.summary)}</p>
          <div class="meta-row">
            <span>Information-only</span>
            <span>${isDocumentationSummary ? "Public documentation summary" : "Private active build"}</span>
            <span>Owner-reviewed as of ${release.ownerReviewedAsOf}</span>
            <span>Not a code, adoption, or activity signal</span>
          </div>
          <div class="hero-actions">
            <a class="button button-primary" href="/journal/#infoLane">Browse ${isDocumentationSummary ? "info-only entries" : "info-only work"}</a>
          </div>
        </div>
        <aside class="evidence-card">
          <span class="label">Public boundary</span>
          <strong>${escapeHtml(release.publicBoundary)}</strong>
          <p>No source, download, repository, operational-data, or private architecture links are provided for this showcase.</p>
        </aside>
      </header>
      <section class="section" aria-labelledby="${release.slug}-flow">
        <div class="shell">
          <div class="section-heading">
            <div><span class="section-kicker">Original state to designed value</span><h2 id="${release.slug}-flow">${isDocumentationSummary ? "What this entry explores." : "What the private build is exploring."}</h2></div>
            <p>Customer-neutral framing only. This description does not establish deployment, adoption, or results.</p>
          </div>
          <div class="flow-grid">
            <article class="panel"><span class="label">01 / Original state</span><h3>Before the pattern</h3><p>${escapeHtml(release.originalState)}</p></article>
            <article class="panel"><span class="label">${isDocumentationSummary ? "02 / Description" : "02 / Being built"}</span><h3>${isDocumentationSummary ? "What this entry covers" : "What is being delivered"}</h3><p>${escapeHtml(release.delivered)}</p></article>
            <article class="panel"><span class="label">03 / Designed value</span><h3>Value hypothesis</h3><p>${escapeHtml(release.outcome)}</p></article>
          </div>
          <div class="callout"><p><strong>Evidence label:</strong> ${escapeHtml(release.valueEvidence.statement)}</p></div>
${release.foundationNote ? `<div class="callout"><p><strong>Foundation attribution:</strong> ${escapeHtml(release.foundationNote)}</p></div>` : ""}
        </div>
      </section>
      <section class="section" aria-labelledby="${release.slug}-architecture">
        <div class="shell">
          <div class="section-heading">
            <div><span class="section-kicker">Synthetic overview</span><h2 id="${release.slug}-architecture">A high-level public-safe pattern.</h2></div>
            <p>${escapeHtml(release.visual.alt)}</p>
          </div>
          ${architectureSvg(release, `info-${release.slug}`)}
          ${architectureNotes(release)}
        </div>
      </section>
      <section class="section" aria-labelledby="${release.slug}-controls">
        <div class="shell detail-grid">
          <div>
            <span class="section-kicker">Capabilities</span>
            <h2 id="${release.slug}-controls">What the concept is designed to support.</h2>
            <ul class="plain-list">${release.capabilities.map((capability) => `<li>${escapeHtml(capability)}</li>`).join("")}</ul>
          </div>
          <div>
            <article class="panel">
              <span class="label">Human control and guardrails</span>
              <ul class="plain-list">${release.guardrails.map((guardrail) => `<li>${escapeHtml(guardrail)}</li>`).join("")}</ul>
            </article>
            <article class="panel" style="margin-top: 1rem;">
              <span class="label">Limitations and disclosure</span>
              <ul class="plain-list">${release.limitations.map((limitation) => `<li>${escapeHtml(limitation)}</li>`).join("")}</ul>
            </article>
          </div>
        </div>
      </section>
    </article>`;

  return page({
    title: `${release.title} | ${isDocumentationSummary ? "Info-only journal entry" : "Info-only active work"}`,
    description: release.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      headline: release.title,
      description: release.summary,
      dateModified: release.ownerReviewedAsOf,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      url: canonical,
      usageInfo: release.publicBoundary
    },
    body
  });
}

function articlePage(release) {
  const canonical = `${SITE_URL}/blog/${release.article.slug}/`;
  const body = `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow">Field note &middot; ${escapeHtml(release.category)}</p>
          <h1>${escapeHtml(release.article.title)}</h1>
          <p class="hero-copy">${escapeHtml(release.article.dek)}</p>
          <div class="meta-row"><span>Bill Whalen</span><span>${release.published}</span><span>Last public push ${release.publicActivity.lastPublicPush}</span><span>${evidenceLabel(release.valueEvidence.level)}</span></div>
          <div class="hero-actions">
            <a class="button button-primary" href="/journal/${release.slug}/">Open solution entry</a>
            <a class="button" href="${escapeHtml(release.sourceUrls[0])}" rel="noreferrer">View public source</a>
${(release.publicLinks || []).map((link) => `<a class="button" href="${escapeHtml(link.url)}" rel="noreferrer">${escapeHtml(link.label)}</a>`).join("\n")}
          </div>
        </div>
        <aside class="evidence-card">
          <span class="label">Public-safe note</span>
          <strong>Pattern, not customer story.</strong>
          <p>This article describes a public project and a reusable workflow pattern. It does not report customer adoption or private business results.</p>
        </aside>
      </header>
      <section class="section">
        <div class="shell article-body">
          <p>${escapeHtml(release.summary)}</p>
          <h2>The workflow before the build</h2>
          <p>${escapeHtml(release.originalState)}</p>
          <h2>What the public project delivers</h2>
          <p>${escapeHtml(release.delivered)}</p>
          <ul class="plain-list">${release.capabilities.map((capability) => `<li>${escapeHtml(capability)}</li>`).join("")}</ul>
          <h2>The value case, stated honestly</h2>
          <p>${escapeHtml(release.outcome)}</p>
          <div class="callout"><p><strong>Evidence label:</strong> ${escapeHtml(release.valueEvidence.statement)}</p></div>
          <h2>Architecture in one view</h2>
          <p>${escapeHtml(release.visual.alt)}</p>
          ${architectureSvg(release, `article-${release.slug}`)}
          ${architectureNotes(release)}
          <h2>Human control and guardrails</h2>
          <ul class="plain-list">${release.guardrails.map((guardrail) => `<li>${escapeHtml(guardrail)}</li>`).join("")}</ul>
          <h2>Where the pattern stops</h2>
          <ul class="plain-list">${release.limitations.map((limitation) => `<li>${escapeHtml(limitation)}</li>`).join("")}</ul>
          <h2>Explore the public proof</h2>
          ${sourceList(release)}
        </div>
      </section>
    </article>`;

  return page({
    title: `${release.article.title} | Bill Whalen`,
    description: release.article.dek,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: release.article.title,
      description: release.article.dek,
      datePublished: release.published,
      dateModified: release.updated,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical,
      isBasedOn: evidenceUrls(release),
      dateCreated: release.publicActivity.repositoryCreated
    },
    body
  });
}

const softwareFactoryPost = {
  slug: "software-factory-pattern",
  title: "The one-person software factory",
  summary: "A private, issue-first pattern where every build request becomes a spec'd GitHub issue, a coding agent opens a small pull request, and I review every one before merging.",
  category: "Agent patterns",
  date: "2026-10-24"
};

const tokenomicsPlannerPost = {
  slug: "tokenomics-planner",
  title: "Tokenomics planner",
  headline: "Tokenomics planner: what will this AI agent actually cost, and is it worth it?",
  summary: "Size an AI agent's monthly running cost as an honest low / likely / high range, pick the right harness, and weigh cost against business value. Unconfirmed rates are flagged on purpose, with the reason why.",
  category: "Decision support",
  date: "2026-10-27"
};

const costEstimatorPost = {
  slug: "which-ai-cost-estimator",
  title: "Which AI cost estimator do I open?",
  summary: "Five official estimators answer five different bills. Here is how I pick, and how I check the estimate once things are live.",
  category: "AI cost planning",
  date: "2026-11-13"
};

const harnessPost = {
  slug: "copilot-studio-harnesses",
  title: "The Microsoft Copilot harness (formerly GitHub Copilot): a plain-English guide to Copilot Studio harnesses",
  summary: "Microsoft renamed the GitHub Copilot harness to the Microsoft Copilot harness. Here's what each Copilot Studio harness is for, which to pick, and how to think about agents you've already built.",
  category: "Agent patterns",
  date: "2026-10-29"
};

const tenantMigrationPost = {
  slug: "copilot-tenant-to-tenant-migration",
  title: "Moving Copilot between tenants after an acquisition",
  headline: "Moving Copilot between tenants after an acquisition: what moves, what doesn't",
  summary: "Copilot moves in three pieces: people and content, memory, and agents. Here's what moves and what doesn't.",
  dek: "There's no single \"move Copilot\" button. Copilot moves in three pieces, and each piece has its own path.",
  category: "Microsoft 365 Copilot",
  date: "2026-11-05"
};

const salesSuitePost = {
  slug: "sales-agent-cowork-sales-suite",
  title: "Sales agent, Dynamics 365 in Cowork, and the Sales Extension Suite: how the pieces fit",
  summary: "What to turn on for sellers: the Sales agent in Microsoft 365 Copilot, Dynamics 365 Sales skills in Copilot Cowork, and an optional accelerator that makes briefs, follow-ups and handoffs consistent.",
  category: "Sales assistance",
  date: "2026-10-30"
};

const coworkCrmPost = {
  slug: "cowork-crm-plugins",
  title: "Your CRM just joined Cowork: what to turn on, and what it changes",
  summary: "A guide to Cowork's CRM plugins, how to enable them, and the decisions they bring for Dynamics 365 and Salesforce.",
  category: "Copilot Cowork and business apps",
  date: "2026-11-11"
};

function coworkCrmPage(article) {
  const canonical = `${SITE_URL}/blog/${coworkCrmPost.slug}/`;
  return page({
    title: coworkCrmPost.title,
    description: coworkCrmPost.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: coworkCrmPost.title,
      datePublished: coworkCrmPost.date,
      dateModified: coworkCrmPost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body: `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow">Builder's Log · Copilot Cowork and business apps · November 2026</p>
          <h1>${coworkCrmPost.title}</h1>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
${article}
        </div>
      </section>
    </article>`
  });
}

function harnessPage(article) {
  const canonical = `${SITE_URL}/blog/${harnessPost.slug}/`;
  return page({
    title: harnessPost.title,
    description: harnessPost.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: harnessPost.title,
      datePublished: harnessPost.date,
      dateModified: harnessPost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body: `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow">Builder's Log · Copilot Studio · October 2026</p>
          <h1>${harnessPost.title}</h1>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
${article}
        </div>
      </section>
    </article>`
  });
}

function tenantMigrationPage(article) {
  const canonical = `${SITE_URL}/blog/${tenantMigrationPost.slug}/`;
  return page({
    title: tenantMigrationPost.headline,
    description: tenantMigrationPost.dek,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: tenantMigrationPost.headline,
      description: tenantMigrationPost.dek,
      datePublished: tenantMigrationPost.date,
      dateModified: tenantMigrationPost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body: `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow">Builder's Log · ${tenantMigrationPost.category} · November 2026</p>
          <h1>${tenantMigrationPost.headline}</h1>
          <p class="hero-copy">${tenantMigrationPost.dek}</p>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
${article}
        </div>
      </section>
    </article>`
  });
}

function salesSuitePage(article) {
  const canonical = `${SITE_URL}/blog/${salesSuitePost.slug}/`;
  return page({
    title: salesSuitePost.title,
    description: salesSuitePost.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: salesSuitePost.title,
      datePublished: salesSuitePost.date,
      dateModified: salesSuitePost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body: `    <article>
      <header class="hero shell">
        <div>
          <p class="eyebrow"><strong>Accelerators &amp; Prototypes</strong> · October 30, 2026</p>
          <h1>${salesSuitePost.title}</h1>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
${article}
        </div>
      </section>
    </article>`
  });
}

function blogCard({ title, summary, category, date, href, lane }) {
  return `<article class="release-card blog-card" data-lane="${lane}" data-date="${date}">
  <span class="status${lane === "builders-log" ? " status-info" : ""}">${lane === "builders-log" ? "Builder's Log" : "Accelerators &amp; Prototypes"}</span>
  <p class="eyebrow">${escapeHtml(category)}</p>
  <h2>${escapeHtml(title)}</h2>
  <p>${escapeHtml(summary)}</p>
  <p class="activity-line"><time datetime="${date}">${date}</time></p>
  <div class="card-actions"><a class="button button-primary button-small" href="${href}">Read post</a></div>
</article>`;
}

function blogIndex(catalog) {
  const posts = [
    ...orderedReleases(catalog).map((release) => ({
      title: release.article.title,
      summary: release.article.dek,
      category: release.category,
      date: release.published,
      href: `/blog/${release.article.slug}/`,
      lane: "accelerators"
    })),
    {
      ...softwareFactoryPost,
      href: `/blog/${softwareFactoryPost.slug}/`,
      lane: "builders-log"
    },
    {
      ...tokenomicsPlannerPost,
      href: `/blog/${tokenomicsPlannerPost.slug}/`,
      lane: "builders-log"
    },
    {
      ...costEstimatorPost,
      href: `/blog/${costEstimatorPost.slug}/`,
      lane: "builders-log"
    },
    {
      ...harnessPost,
      href: `/blog/${harnessPost.slug}/`,
      lane: "builders-log"
    },
    {
      ...tenantMigrationPost,
      href: `/blog/${tenantMigrationPost.slug}/`,
      lane: "builders-log"
    },
    {
      ...coworkCrmPost,
      href: `/blog/${coworkCrmPost.slug}/`,
      lane: "builders-log"
    },
    {
      ...salesSuitePost,
      href: `/blog/${salesSuitePost.slug}/`,
      lane: "accelerators"
    }
  ].sort((left, right) => right.date.localeCompare(left.date));
  const filters = [
    `<button class="filter-chip" type="button" data-filter="all" aria-pressed="true">All</button>`,
    `<button class="filter-chip" type="button" data-filter="accelerators" aria-pressed="false">Accelerators &amp; Prototypes</button>`,
    `<button class="filter-chip" type="button" data-filter="builders-log" aria-pressed="false">Builder's Log</button>`
  ].join("\n");
  const body = `    <section class="hero shell" aria-labelledby="blog-title">
      <div>
        <p class="eyebrow">Blog</p>
        <h1 id="blog-title">Build notes and ideas.</h1>
        <p class="hero-copy">Accelerators, prototypes, and build notes. Personal projects; views are my own.</p>
      </div>
    </section>
    <section class="section" aria-labelledby="blog-posts-title">
      <div class="shell">
        <div class="section-heading">
          <div><span class="section-kicker">Recent writing</span><h2 id="blog-posts-title">Latest posts.</h2></div>
          <p>Personal project notes, separated by lane.</p>
        </div>
        <div class="filters" role="group" aria-label="Filter blog posts">${filters}</div>
        <p class="result-count" id="blogCount" aria-live="polite">${posts.length} posts</p>
        <div class="release-grid" id="blogPosts">${posts.map(blogCard).join("\n")}</div>
        <p class="no-results" id="blogNoResults" hidden>No blog posts match this filter.</p>
      </div>
    </section>`;
  const script = `
  const cards = [...document.querySelectorAll(".blog-card")];
  const filters = [...document.querySelectorAll(".filter-chip")];
  const count = document.getElementById("blogCount");
  const noResults = document.getElementById("blogNoResults");
  let activeFilter = "all";
  function applyFilter() {
    let visible = 0;
    cards.forEach((card) => {
      const show = activeFilter === "all" || card.dataset.lane === activeFilter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    count.textContent = \`\${visible} \${visible === 1 ? "post" : "posts"}\`;
    noResults.hidden = visible !== 0;
  }
  filters.forEach((filter) => filter.addEventListener("click", () => {
    activeFilter = filter.dataset.filter;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === filter)));
    applyFilter();
  }));`;

  return page({
    title: "Blog | Bill Whalen",
    description: "Accelerators, prototypes, and build notes from Bill Whalen's personal projects.",
    canonical: `${SITE_URL}/blog/`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Bill Whalen's Blog",
      url: `${SITE_URL}/blog/`,
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${SITE_URL}${post.href}`,
        datePublished: post.date
      }))
    },
    body,
    script
  });
}

function softwareFactoryPage() {
  const canonical = `${SITE_URL}/blog/${softwareFactoryPost.slug}/`;
  const body = `    <article>
      <header class="hero shell">
        <div>
          <p class="status status-info">Information-only / Private active build</p>
          <h1>${softwareFactoryPost.title}</h1>
          <p class="meta-row">Owner-reviewed as of <time datetime="2026-10-24">2026-10-24</time> &middot; not a code, adoption, or activity signal</p>
          <div class="hero-actions"><a class="button button-primary" href="/blog/">Browse the blog</a></div>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
          <h2>Original state</h2>
          <p>Good build ideas came from everywhere (email threads, chats, meetings, newsletters), and each one started from a blank editor. Requirements lived in my head, guardrails were applied inconsistently, and there was no single place to see what was asked for, what was built, or who approved it.</p>
          <h2>What I built</h2>
          <p>A private repository that turns every build request into the same governed path:</p>
          <p><strong>Issue (intake) &rarr; spec &rarr; coding agent &rarr; pull request &rarr; human review &rarr; merge</strong></p>
          <ol>
            <li><strong>Intake.</strong> I capture the request, from any channel, in one structured issue form: problem, users, data sources, acceptance tests, and guardrails. The form itself warns: no secrets, no customer names, sample data only.</li>
            <li><strong>Spec.</strong> I write a short Markdown spec for each build and link it from the issue.</li>
            <li><strong>Coding agent.</strong> I assign the issue to GitHub Copilot's cloud agent. It works in its own branch and follows one repo-wide instruction file: TypeScript + React (Vite), a visible Light/Dark/Auto toggle, Segoe UI and a blue accent, tests and a README for every build, and config in environment variables.</li>
            <li><strong>Pull request.</strong> The agent opens a small PR that references its issue.</li>
            <li><strong>Human gate.</strong> A CODEOWNERS file requests my review on every PR, and I review each one before merging. (Turn on branch protection if you want that enforced.)</li>
          </ol>
          <p>The first real build through the factory was a sample-data Copilot Credits sizing planner. Its pull request went from opened to merged, with tests, in under 90 minutes.</p>
          <h2>Designed value</h2>
          <ul>
            <li><strong>Every build has a paper trail:</strong> request &rarr; spec &rarr; PR &rarr; review.</li>
            <li><strong>Guardrails are written once</strong> (in the issue form and agent instructions), not remembered per project.</li>
            <li><strong>The agent does the typing; a person keeps the judgment.</strong></li>
            <li><strong>One look and feel</strong> across builds, so prototypes are demo-ready on day one.</li>
            <li><strong>Builds land as static apps</strong> that can run on Microsoft Copilot Managed Runtime (preview) or any static host.</li>
          </ul>
          <h2>Human controls</h2>
          <ul>
            <li>Every pull request is routed to me for code-owner review; I do the merging.</li>
            <li>Issue-first by practice: every build starts from a build-request issue.</li>
            <li>Sample data only; no tenant connections in builds.</li>
            <li>Labels make state visible: <code>build-request</code>, <code>spec-ready</code>, <code>in-progress</code>, <code>needs-review</code>, <code>blocked</code>.</li>
          </ul>
          <h2>Try the pattern (about 15 minutes)</h2>
          <p>You'll need a Copilot plan with the cloud agent enabled. You don't need my repo, only three files in any GitHub repo you own:</p>
          <ol>
            <li><code>.github/ISSUE_TEMPLATE/build-request.yml</code>: an issue form with problem, users, data, acceptance tests and guardrails.</li>
            <li><code>.github/copilot-instructions.md</code>: your stack, design rules and "never commit secrets or customer data".</li>
            <li><code>.github/CODEOWNERS</code>: <code>* @your-handle</code>, plus a branch rule requiring code-owner approval.</li>
          </ol>
          <p>Then open an issue with the form and assign it to Copilot.</p>
          <h2>Public products referenced</h2>
          <ul>
            <li><strong>GitHub Copilot cloud agent</strong> (see GitHub Docs for plan availability): <a href="https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-github-copilot-agents" rel="noreferrer">https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-github-copilot-agents</a></li>
            <li><strong>Microsoft Copilot Managed Runtime</strong> (preview): <a href="https://learn.microsoft.com/en-us/microsoft-365/managed-apps/?view=o365-worldwide" rel="noreferrer">https://learn.microsoft.com/en-us/microsoft-365/managed-apps/?view=o365-worldwide</a></li>
          </ul>
          <div class="callout"><p><strong>Public boundary: Information-only.</strong> Source and operational materials are not published. Personal project showcase. Built and demonstrated with fictional data. Not a Microsoft product or supported offering; views are my own.</p></div>
        </div>
      </section>
    </article>`;

  return page({
    title: `${softwareFactoryPost.title} | Builder's Log`,
    description: softwareFactoryPost.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: softwareFactoryPost.title,
      description: softwareFactoryPost.summary,
      datePublished: softwareFactoryPost.date,
      dateModified: softwareFactoryPost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body
  });
}

function costEstimatorPage() {
  const canonical = `${SITE_URL}/blog/${costEstimatorPost.slug}/`;
  const body = `    <article>
      <header class="hero shell">
        <div>
          <p class="status status-info">Builder's Log</p>
          <h1>${costEstimatorPost.title}</h1>
          <p class="hero-copy">${costEstimatorPost.summary}</p>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
          <p>Every AI conversation I have ends at the same question: what will this cost to run? Microsoft and GitHub already publish good estimators. The mistake I see is opening the wrong one, or treating its answer as a quote.</p>
          <h2>Pick by the bill</h2>
          <div class="table-wrap estimator-table-wrap">
            <table class="article-table estimator-table">
              <thead><tr><th>If you're pricing…</th><th>Open this</th><th>Unit</th><th>See actual use in</th></tr></thead>
              <tbody>
                <tr><td data-label="If you're pricing…">Cowork, Work IQ API, Copilot Code, Teams Phone Agent, apps on Copilot Managed Runtime</td><td data-label="Open this"><a href="https://nptnlopcost-ppe-h8b6dtchacfcgqhk.b02.azurefd.net/#/estimator" target="_blank" rel="noopener">Copilot Credit Estimator</a> · <a href="https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits" target="_blank" rel="noopener">Microsoft Learn</a></td><td data-label="Unit">Copilot Credits</td><td data-label="See actual use in">Microsoft 365 admin center → Copilot → Cost management; in Cowork, type /cost</td></tr>
                <tr><td data-label="If you're pricing…">Copilot Studio and Dynamics 365 agents</td><td data-label="Open this"><a href="https://microsoft.github.io/copilot-studio-estimator/" target="_blank" rel="noopener">Copilot Studio agent usage estimator</a></td><td data-label="Unit">Copilot Credits ($0.01 each, list)</td><td data-label="See actual use in">Power Platform admin center → Licensing</td></tr>
                <tr><td data-label="If you're pricing…">Security Copilot</td><td data-label="Open this"><a href="https://securitycopilot.microsoft.com/calculator" target="_blank" rel="noopener">Security Copilot SCU calculator</a></td><td data-label="Unit">Security Compute Units</td><td data-label="See actual use in">Security Copilot usage dashboard</td></tr>
                <tr><td data-label="If you're pricing…">GitHub Copilot, Actions, Codespaces</td><td data-label="Open this"><a href="https://github.com/pricing/calculator" target="_blank" rel="noopener">GitHub pricing calculator</a></td><td data-label="Unit">Seats, minutes, AI credits</td><td data-label="See actual use in">GitHub billing settings</td></tr>
                <tr><td data-label="If you're pricing…">Foundry models, Azure OpenAI</td><td data-label="Open this"><a href="https://azure.microsoft.com/en-us/pricing/calculator/" target="_blank" rel="noopener">Azure pricing calculator</a></td><td data-label="Unit">Azure meters</td><td data-label="See actual use in">Azure Cost Management + Billing</td></tr>
              </tbody>
            </table>
          </div>
          <h2>Try one in 60 seconds</h2>
          <p>Open the <a href="https://microsoft.github.io/copilot-studio-estimator/" target="_blank" rel="noopener">Copilot Studio agent usage estimator</a>. Pick <em>Copilot Studio</em>, add one employee-facing agent, enter 500 users and 10 chats a user a month, and read the monthly total on the right. Then change how many users have Microsoft 365 Copilot and watch the total drop.</p>
          <h2>Three habits that keep estimates honest</h2>
          <ol>
            <li><strong>Estimate a range, not a number.</strong> Run low, likely and high volumes. Microsoft's own guidance is to add a 10–20% buffer.</li>
            <li><strong>Licenses change the math.</strong> Microsoft 365 Copilot licenses cover some Copilot Studio use for licensed employees, and Microsoft 365 E5/E7 includes a monthly SCU allowance for Security Copilot. Ask who's already licensed before you size.</li>
            <li><strong>Measure after go-live.</strong> In Cowork, type /cost to see what a task used. Admins see the full picture in Microsoft 365 admin center → Copilot → Cost management, Power Platform admin center → Licensing, the Security Copilot usage dashboard, or GitHub billing settings. Re-size every quarter.</li>
          </ol>
          <h2>Fine print</h2>
          <p>These are estimators, not price quotes. Rates and packaging change, so check each linked page before you share a number with anyone. Facts checked 2026-11-13. Personal project notes; views are my own.</p>
        </div>
      </section>
    </article>`;

  return page({
    title: `${costEstimatorPost.title} | Builder's Log`,
    description: costEstimatorPost.summary,
    canonical,
    type: "article",
    styles: `.estimator-table { min-width: 0; }
@media (max-width: 46rem) {
  .estimator-table, .estimator-table tbody, .estimator-table tr { display: block; width: 100%; }
  .estimator-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); }
  .estimator-table tr { margin-bottom: 1rem; border: 1px solid var(--cp-border); border-radius: 0.625rem; overflow: hidden; }
  .estimator-table td { display: grid; grid-template-columns: minmax(7rem, 35%) minmax(0, 1fr); gap: 0.5rem; border: 0; border-bottom: 1px solid var(--cp-border); }
  .estimator-table td:last-child { border-bottom: 0; }
  .estimator-table td::before { content: attr(data-label); color: var(--cp-text); font-weight: 700; }
}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: costEstimatorPost.title,
      description: costEstimatorPost.summary,
      datePublished: costEstimatorPost.date,
      dateModified: costEstimatorPost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body
  });
}

function tokenomicsPlannerPage() {
  const canonical = `${SITE_URL}/blog/${tokenomicsPlannerPost.slug}/`;
  const body = `    <article>
      <header class="hero shell">
        <div>
          <p class="status status-info">Builder's Log &middot; Information-only / Private active build</p>
          <h1>${tokenomicsPlannerPost.headline}</h1>
          <p class="meta-row">Owner-reviewed as of <time datetime="${tokenomicsPlannerPost.date}">${tokenomicsPlannerPost.date}</time> &middot; not a code, adoption, or activity signal</p>
          <div class="hero-actions"><a class="button button-primary" href="/blog/">Browse the blog</a><a class="button button-primary" href="/tools/tokenomics/">Try the live planner →</a></div>
        </div>
      </header>
      <section class="section">
        <div class="shell article-body">
          <h2>Original state</h2>
          <p>"What will this agent cost to run?" kept coming up, and the honest answer was always "it depends." The math was scattered across rate cards, licensing guides and research papers. Nobody wanted to work out tokens per task in a meeting, and cost alone never answered the question that matters: <strong>is it worth it?</strong></p>
          <h2>What I built</h2>
          <p>A sample-data planner, built through my software factory, that turns a use case into a decision on one page.</p>
          <ul>
            <li><strong>Estimate.</strong> Pick a use case (sales assist, daily briefing, customer care, voice, document flows, a small business app, a Dynamics 365 Customer Service agent, or a Dynamics 365 Field Service agent) and set how many people use it and how often. You get a <strong>T-shirt size (S/M/L/XL)</strong>, a <strong>low / likely / high</strong> monthly Copilot Credits range, list-price options (pay-as-you-go and P3 pre-purchase), and governance controls that fit the size.<br>
              <code>credits per month = users × runs per user per month × credits per run × harness factor</code></li>
            <li><strong>Pick the right harness.</strong> The planner has a picker for Copilot Studio's three harnesses, with Microsoft's own guidance on when to use each:
              <ul>
                <li><strong>Standard</strong> for rule-based work;</li>
                <li><strong>Microsoft Copilot harness</strong> for complex, multi-step reasoning, usage-billed in Copilot Credits;</li>
                <li><strong>Customer Conversation</strong> for customer-facing voice and chat, with human escalation.</li>
              </ul>
              It also warns that <strong>bigger isn't better</strong>: a simple task on the most capable harness can cost more without a better result.</li>
            <li><strong>Value, not token maxing.</strong> A Value tab puts cost next to return. You can measure return as hours saved × loaded rate, outcomes × value per outcome, or a custom metric. You get cost per outcome, a value-to-cost ratio, and a simple <strong>Expand / Hold / Scale back</strong> call (defaults: Expand at 3× or more, Scale back below 1×), plus a portfolio view across use cases.</li>
          </ul>
          <div class="callout">
            <h2>⚠️ Read this first: why some numbers are ranges, not answers</h2>
            <p>Some rates in this planner are <strong>unconfirmed</strong>, and it says so on screen. That isn't a gap I'm hiding. It is the honest state of the market.</p>
            <p><strong>Why it's a question</strong></p>
            <ul>
              <li>The newest capabilities, such as agents that plan their own multi-step work and natural-sounding voice, are shipping faster than their costs settle.</li>
              <li>For the Microsoft Copilot harness, Microsoft publishes <strong>light / medium / heavy planning bands</strong> instead of a fixed per-event rate, because cost depends on how much work each task turns out to need. Billing on that harness also <strong>starts while you build and test</strong>, not only after you publish.</li>
              <li>Reasoning models make listed prices unreliable. A Microsoft Research study found that in <strong>21.8% of model comparisons the cheaper-listed model cost more</strong>, by up to <strong>28×</strong>, and the thinking tokens used on the same query varied up to <strong>9.7×</strong> from run to run. The planner widens its ranges for reasoning-heavy work for exactly this reason.</li>
            </ul>
            <p><strong>The facts (US list prices published Oct 2026; check the sources)</strong></p>
            <div class="table-wrap" role="region" aria-label="Copilot Credits list prices and confidence" tabindex="0">
              <table class="article-table">
                <thead><tr><th>Item</th><th>Public figure</th><th>Confidence</th></tr></thead>
                <tbody>
                  <tr><td>Pay-as-you-go</td><td>$0.01 per Copilot Credit</td><td>✅ Published</td></tr>
                  <tr><td>Pre-purchase plan</td><td>One-year pool, tiered discounts of about 5–20%</td><td>✅ Published</td></tr>
                  <tr><td>Standard harness rate card</td><td>1 / 2 / 5 / 10 credits (scripted answer / generative answer / action / tenant grounding)</td><td>✅ Published</td></tr>
                  <tr><td>Voice (standard harness)</td><td>Per minute, by tier (classic / generative / premium)</td><td>✅ Published</td></tr>
                  <tr><td>Microsoft Copilot harness, per task</td><td><strong>Noticeably higher</strong> than a comparable standard run; Microsoft publishes planning bands</td><td>⚠️ Range, varies by task</td></tr>
                  <tr><td>Voice on newer harnesses</td><td><strong>Early signals point lower</strong> than today's premium voice</td><td>⚠️ Early, unconfirmed</td></tr>
                  <tr><td>AI Builder</td><td>After <strong>Nov 1, 2026</strong>, new premium licenses no longer include seeded AI Builder credits. Existing credits are honored to the end of term, and add-ons reach end of life. Usage draws AI Builder credits first, then Copilot Credits, and is otherwise blocked. Usage tracking can be delayed 5 or more days.</td><td>✅ Published</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>How I expect this to change (my view, not Microsoft's)</strong></p>
            <ul>
              <li><strong>The frontier costs the most.</strong> If you want the most experimental capability today, budget for it on purpose and treat it as an investment in learning.</li>
              <li><strong>Today's premium is tomorrow's default.</strong> Each model generation has pushed yesterday's capability toward cheap or free. Plan to review costs quarterly, not annually.</li>
              <li><strong>The scales move both ways.</strong> Cheaper capability brings more usage, so your total can rise even as unit prices fall. Put limits, alerts and owners in place with the same care as the budget.</li>
              <li><strong>Measure, then re-size.</strong> Start with the ranges, run a short pilot, enter your <strong>measured</strong> credits per run, and let the planner re-size you.</li>
            </ul>
          </div>
          <h2>Human controls</h2>
          <ul>
            <li>Sample data only; no tenant connection, no sign-in, nothing transmitted. Value inputs stay in your browser.</li>
            <li>An Internal/Customer toggle. Customer mode, a share-safe view for customer conversations, hides internal notes and <strong>withholds</strong> any cost or ratio that depends on an unconfirmed rate rather than showing a misleading number.</li>
            <li>Every dollar figure is labeled a list-price estimate, not a quote.</li>
          </ul>
          <h2>Public sources</h2>
          <ul>
            <li>Harnesses in Copilot Studio: <a href="https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview" rel="noreferrer">https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview</a></li>
            <li>Copilot Studio billing rates: <a href="https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management" rel="noreferrer">https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management</a></li>
            <li>Usage-based billing (Microsoft Copilot harness): <a href="https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview" rel="noreferrer">https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview</a></li>
            <li>Governing harness consumption: <a href="https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/govern-credit-consumption" rel="noreferrer">https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/govern-credit-consumption</a></li>
            <li>End of AI Builder credits: <a href="https://learn.microsoft.com/en-us/ai-builder/endofaibcredits" rel="noreferrer">https://learn.microsoft.com/en-us/ai-builder/endofaibcredits</a></li>
            <li>Copilot Credits Guide (Oct 2026, PDF): <a href="https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Copilot-Credits-Guide.pdf" rel="noreferrer">https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Copilot-Credits-Guide.pdf</a></li>
            <li>The Price Reversal Phenomenon (Microsoft Research, Mar 2026): <a href="https://www.microsoft.com/en-us/research/publication/the-price-reversal-phenomenon-when-cheaper-reasoning-models-end-up-costing-more/" rel="noreferrer">https://www.microsoft.com/en-us/research/publication/the-price-reversal-phenomenon-when-cheaper-reasoning-models-end-up-costing-more/</a></li>
          </ul>
          <div class="callout"><p><strong>Public boundary: Information-only.</strong> Source and operational materials are not published yet. Personal project showcase. Built and demonstrated with fictional data. Estimates, not quotes or licensing guidance; for actual pricing, talk to your Microsoft account team or partner. Not a Microsoft product or supported offering; views are my own.</p></div>
        </div>
      </section>
    </article>`;

  return page({
    title: `${tokenomicsPlannerPost.title} | Builder's Log`,
    description: tokenomicsPlannerPost.summary,
    canonical,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: tokenomicsPlannerPost.headline,
      description: tokenomicsPlannerPost.summary,
      datePublished: tokenomicsPlannerPost.date,
      dateModified: tokenomicsPlannerPost.date,
      author: { "@type": "Person", name: "Bill Whalen", url: SITE_URL },
      mainEntityOfPage: canonical
    },
    body
  });
}

function subscribePage(catalog) {
  const releaseCount = orderedReleases(catalog).length;
  const body = `    <section class="hero shell" aria-labelledby="subscribe-title">
      <div>
        <p class="eyebrow">Follow the public journal</p>
        <h1 id="subscribe-title">Subscribe without a subscriber list.</h1>
        <p class="hero-copy">RSS and Atom carry all ${releaseCount} approved public releases. Info-only active work is deliberately excluded. Add either feed URL to the reader you already use; this site does not collect email addresses.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="/feeds/rss.xml">Open RSS 2.0</a>
          <a class="button" href="/feeds/atom.xml">Open Atom</a>
        </div>
      </div>
      <aside class="evidence-card">
        <span class="label">What is live</span>
        <strong>RSS 2.0 and Atom for ${releaseCount} public releases.</strong>
        <p>No email newsletter, signup form, tracking pixel, or subscriber database is connected.</p>
      </aside>
    </section>
    <section class="section" aria-labelledby="feed-help">
      <div class="shell split-grid">
        <article class="panel">
          <span class="label">RSS 2.0</span>
          <h2 id="feed-help">Use the feed your reader expects.</h2>
          <p>Copy <code>${SITE_URL}/feeds/rss.xml</code> into an RSS reader. New approved companion articles appear there.</p>
          <a class="button button-small" href="/feeds/rss.xml">View RSS</a>
        </article>
        <article class="panel">
          <span class="label">Atom</span>
          <h2>Same releases, Atom format.</h2>
          <p>Copy <code>${SITE_URL}/feeds/atom.xml</code> into an Atom-compatible reader. It is generated from the same approved release records.</p>
          <a class="button button-small" href="/feeds/atom.xml">View Atom</a>
        </article>
      </div>
      <div class="shell callout">
        <p><strong>Info-only work is not syndicated.</strong> Those showcases describe private active builds without source or operational materials and do not appear in RSS or Atom.</p>
      </div>
      <div class="shell callout">
        <p><strong>Planned, not live:</strong> a future separately hosted MCP service may expose only approved public manifest records through read-only operations. GitHub Pages cannot host that service, and there is no MCP endpoint on this site today.</p>
      </div>
    </section>`;

  return page({
    title: "Subscribe to the solution journal | Bill Whalen",
    description: "Follow Bill Whalen's public solution journal through live RSS 2.0 or Atom feeds.",
    canonical: `${SITE_URL}/subscribe/`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Subscribe to Bill Whalen's solution journal",
      url: `${SITE_URL}/subscribe/`,
      description: "RSS and Atom subscription options for the public solution journal."
    },
    body
  });
}

function manifest(catalog) {
  const releases = orderedReleases(catalog);
  const infoOnly = orderedInfoOnly(catalog);
  return {
    version: 6,
    title: "Bill Whalen solution journal manifest",
    updated: catalog.updated,
    policy: {
      publicationModes: ["public-release", "info-only"],
      evidence: "Public releases cite public sources; info-only showcases publish descriptions only",
      valueLabels: ["measured", "observed", "designed"],
      activityLabel: "Last public push is a repository-history fact, not adoption evidence",
      infoOnlyLabel: "Owner-reviewed as-of is not a code, deployment, adoption, or activity signal",
      excludedSurfaces: ["private evidence", "customer-identifying content", "source for info-only work", "email subscriptions", "live MCP endpoint"]
    },
    recordCount: releases.length + infoOnly.length,
    releaseCount: releases.length,
    infoOnlyCount: infoOnly.length,
    releases: releases.map((release) => ({
      ...release,
      urls: {
        solution: `${SITE_URL}/journal/${release.slug}/`,
        article: `${SITE_URL}/blog/${release.article.slug}/`
      }
    })),
    infoOnly: infoOnly.map((release) => ({
      ...release,
      urls: {
        showcase: `${SITE_URL}/journal/${release.slug}/`
      }
    }))
  };
}

function rss(catalog) {
  const items = orderedReleases(catalog).filter((release) => release.article.feed).map((release) => {
    const url = `${SITE_URL}/blog/${release.article.slug}/`;
    const description = `${release.summary} ${release.valueEvidence.statement}`;
    return `    <item>
      <title>${escapeXml(release.article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${release.published}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>
      <category>${escapeXml(release.category)}</category>
    </item>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Bill Whalen solution journal</title>
    <link>${SITE_URL}/journal/</link>
    <description>Customer-neutral public solution entries and illustrated build notes.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(`${catalog.updated}T12:00:00Z`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feeds/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

function atom(catalog) {
  const entries = orderedReleases(catalog).filter((release) => release.article.feed).map((release) => {
    const url = `${SITE_URL}/blog/${release.article.slug}/`;
    return `  <entry>
    <title>${escapeXml(release.article.title)}</title>
    <id>${url}</id>
    <link href="${url}"/>
    <published>${release.published}T12:00:00Z</published>
    <updated>${release.updated}T12:00:00Z</updated>
    <summary>${escapeXml(release.summary)}</summary>
    <category term="${escapeXml(release.category)}"/>
    <author><name>Bill Whalen</name></author>
  </entry>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Bill Whalen solution journal</title>
  <id>${SITE_URL}/journal/</id>
  <link href="${SITE_URL}/journal/"/>
  <link href="${SITE_URL}/feeds/atom.xml" rel="self"/>
  <updated>${catalog.updated}T12:00:00Z</updated>
  <author><name>Bill Whalen</name></author>
${entries}
</feed>
`;
}

export function sitemapEntries(catalog) {
  const releases = orderedReleases(catalog);
  const infoOnly = orderedInfoOnly(catalog);
  return [
    { url: `${SITE_URL}/`, updated: catalog.updated, priority: "1.0" },
    { url: `${SITE_URL}/journal/`, updated: catalog.updated, priority: "0.9" },
    { url: `${SITE_URL}/blog/`, updated: coworkCrmPost.date, priority: "0.8" },
    { url: `${SITE_URL}/subscribe/`, updated: catalog.updated, priority: "0.5" },
    { url: `${SITE_URL}/tools/tokenomics/`, updated: "2026-10-29", priority: "0.7" },
    { url: `${SITE_URL}/tools/`, updated: "2026-10-29", priority: "0.7" },
    ...releases.flatMap((release) => [
      { url: `${SITE_URL}/journal/${release.slug}/`, updated: release.updated, priority: "0.8" },
      { url: `${SITE_URL}/blog/${release.article.slug}/`, updated: release.updated, priority: "0.7" }
    ]),
    ...infoOnly.map((release) => ({
      url: `${SITE_URL}/journal/${release.slug}/`,
      updated: release.ownerReviewedAsOf,
      priority: "0.6"
    })),
    {
      url: `${SITE_URL}/blog/${softwareFactoryPost.slug}/`,
      updated: softwareFactoryPost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/blog/${tokenomicsPlannerPost.slug}/`,
      updated: tokenomicsPlannerPost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/blog/${costEstimatorPost.slug}/`,
      updated: costEstimatorPost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/blog/${harnessPost.slug}/`,
      updated: harnessPost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/blog/${tenantMigrationPost.slug}/`,
      updated: tenantMigrationPost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/blog/${coworkCrmPost.slug}/`,
      updated: coworkCrmPost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/blog/${salesSuitePost.slug}/`,
      updated: salesSuitePost.date,
      priority: "0.7"
    },
    {
      url: `${SITE_URL}/crm-human-interface/`,
      updated: "2026-12-18",
      priority: "0.8"
    }
  ];
}

function sitemap(catalog) {
  const urls = sitemapEntries(catalog).map((entry) => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.updated}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function toolsPage(tools) {
  const cards = tools.map((tool) => `<article class="release-card tool-card">
          <span class="status">${escapeHtml(tool.status)}</span>
          <h2>${escapeHtml(tool.name)}</h2>
          <p>${escapeHtml(tool.description)}</p>
          <ul class="tag-list">${tool.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
          <div class="card-actions">${tool.links.map((link, index) => `<a class="button${index === 0 ? " button-primary" : ""} button-small" href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`).join("")}</div>
        </article>`).join("\n");
  const estimators = [
    {
      title: "Copilot Credit Estimator",
      description: "Cowork, Work IQ API, Copilot Code, Teams Phone Agent and apps on Copilot Managed Runtime, in Copilot Credits. If the tool link ever stops working, the Learn page has the current one.",
      tags: ["Microsoft", "Copilot Credits", "Cowork"],
      links: [
        ["Open tool", "https://nptnlopcost-ppe-h8b6dtchacfcgqhk.b02.azurefd.net/#/estimator"],
        ["Microsoft Learn", "https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits"]
      ]
    },
    {
      title: "Copilot Studio agent usage estimator",
      description: "Copilot Studio and Dynamics 365 agents. Counts what Microsoft 365 Copilot licenses already cover, and exports a PDF.",
      tags: ["Microsoft", "Copilot Studio", "Dynamics 365"],
      links: [
        ["Open tool", "https://microsoft.github.io/copilot-studio-estimator/"],
        ["Read the guide", "https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-usage-estimator"]
      ]
    },
    {
      title: "Security Copilot SCU calculator",
      description: "Peak SCUs per hour and provisioned/overage options from your user counts. Sign-in required.",
      tags: ["Microsoft", "Security", "SCUs"],
      links: [
        ["Open tool", "https://securitycopilot.microsoft.com/calculator"],
        ["FAQ", "https://learn.microsoft.com/en-us/copilot/security/faq-security-copilot"],
        ["Pricing", "https://www.microsoft.com/en-us/security/pricing/microsoft-security-copilot/"]
      ]
    },
    {
      title: "GitHub pricing calculator",
      description: "Seats, GitHub Copilot plans and AI credits, Actions, Codespaces and Advanced Security. Exports CSV.",
      tags: ["GitHub", "Developer"],
      links: [["Open tool", "https://github.com/pricing/calculator"]]
    },
    {
      title: "Azure pricing calculator",
      description: "Foundry models, Azure OpenAI and every other Azure meter. Sign in to see your agreement pricing.",
      tags: ["Microsoft", "Azure"],
      links: [["Open tool", "https://azure.microsoft.com/en-us/pricing/calculator/"]]
    }
  ];
  const estimatorCards = estimators.map((estimator) => `<article class="release-card official-estimator-card">
          <h3>${estimator.title}</h3>
          <p>${estimator.description}</p>
          <ul class="tag-list">${estimator.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
          <div class="card-actions">${estimator.links.map(([label, url], index) => `<a class="button${index === 0 ? " button-primary" : ""} button-small" href="${url}" target="_blank" rel="noopener">${label} →</a>`).join("")}</div>
        </article>`).join("\n");
  return page({
    title: "Tools | Bill Whalen",
    description: "Live tools and public releases you can use, with write-ups, guides and public source.",
    canonical: `${SITE_URL}/tools/`,
    styles: `${blogComponentsCss}
.tools-hero { padding-block: 3rem 2rem; }
.tools-hero h1 { max-width: none; font-size: clamp(2rem, 4vw, 3.25rem); }
.tool-card, .official-estimator-card { min-width: 0; }
.tool-card h2, .tool-card h3 { font-size: 1.65rem; }
.official-estimator-card h3 { font-size: 1.65rem; }
.tool-card .card-actions, .official-estimator-card .card-actions { margin-top: auto; }`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Tools",
      url: `${SITE_URL}/tools/`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: new URL(tool.links[0].url, SITE_URL).href
        }))
      }
    },
    body: `    <header class="shell tools-hero">
      <p class="eyebrow">Tools</p>
      <h1>Tools you can use.</h1>
      <p>Live tools and public releases, with write-ups and public resources.</p>
    </header>
    <section class="section" aria-label="Available tools">
      <div class="shell release-grid">${cards}</div>
    </section>`
      + `\n    <section class="section" aria-labelledby="official-estimators-title">
      <div class="shell">
        <div class="section-heading">
          <div><span class="section-kicker">Official tools</span><h2 id="official-estimators-title">Official cost estimators</h2></div>
          <p>Not mine. These are the official Microsoft and GitHub estimators I open before every AI cost conversation. Pick by the bill you're trying to predict. They give estimates, not quotes.</p>
        </div>
        <div class="release-grid">${estimatorCards}</div>
        <p class="meta-row">Need a low / likely / high range with the reason behind every number? Use my <a href="/tools/tokenomics/">Tokenomics planner</a>. Facts checked 2026-11-13.</p>
      </div>
    </section>`
  });
}

export async function loadCatalog() {
  return JSON.parse(await readFile(resolve(ROOT, "content", "releases.json"), "utf8"));
}

export async function buildOutputs() {
  const catalog = await loadCatalog();
  const harnessArticle = await readFile(resolve(ROOT, "content", "copilot-studio-harnesses.html"), "utf8");
  const tenantMigrationArticle = await readFile(resolve(ROOT, "content", "copilot-tenant-to-tenant-migration.html"), "utf8");
  const coworkCrmArticle = await readFile(resolve(ROOT, "content", "cowork-crm-plugins.html"), "utf8");
  const salesSuiteArticle = await readFile(resolve(ROOT, "content", "sales-agent-cowork-sales-suite.html"), "utf8");
  const tools = JSON.parse(await readFile(resolve(ROOT, "tools", "tools.json"), "utf8"));
  const outputs = new Map([
    ["tools/index.html", toolsPage(tools)],
    ["tools/tokenomics/index.html", page({
      title: "Tokenomics planner | Bill Whalen",
      description: "Estimate Copilot Credit costs with transparent ranges, sources, harness choices, and business value.",
      canonical: `${SITE_URL}/tools/tokenomics/`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Tokenomics planner",
        url: `${SITE_URL}/tools/tokenomics/`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser"
      },
      body: tokenomicsBody,
      styles: tokenomicsStyles
    })],
    ["journal/index.html", journalIndex(catalog)],
    ["blog/index.html", blogIndex(catalog)],
    [`blog/${softwareFactoryPost.slug}/index.html`, softwareFactoryPage()],
    [`blog/${tokenomicsPlannerPost.slug}/index.html`, tokenomicsPlannerPage()],
    [`blog/${costEstimatorPost.slug}/index.html`, costEstimatorPage()],
    [`blog/${harnessPost.slug}/index.html`, harnessPage(harnessArticle)],
    [`blog/${tenantMigrationPost.slug}/index.html`, tenantMigrationPage(tenantMigrationArticle)],
    [`blog/${coworkCrmPost.slug}/index.html`, coworkCrmPage(coworkCrmArticle)],
    [`blog/${salesSuitePost.slug}/index.html`, salesSuitePage(salesSuiteArticle)],
    ["subscribe/index.html", subscribePage(catalog)],
    ["feeds/rss.xml", rss(catalog)],
    ["feeds/atom.xml", atom(catalog)],
    ["releases.json", `${JSON.stringify(manifest(catalog), null, 2)}\n`],
    ["sitemap.xml", sitemap(catalog)]
  ]);

  for (const release of orderedReleases(catalog)) {
    outputs.set(`journal/${release.slug}/index.html`, solutionPage(release));
    outputs.set(`blog/${release.article.slug}/index.html`, articlePage(release));
  }
  for (const release of orderedInfoOnly(catalog)) {
    outputs.set(`journal/${release.slug}/index.html`, infoOnlyPage(release));
  }

  return { catalog, outputs };
}
