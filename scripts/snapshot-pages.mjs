/**
 * Saves the readable text of every public page into dist/seo-content/, so
 * page-seo.php can send it in the HTML. AI crawlers do not run JavaScript and
 * would otherwise receive a page without content.
 *
 * Run after `vite build` (npm run build:site does both). Needs Google Chrome.
 * Pages come from the API sitemap plus the links in NavBar.tsx. The built site
 * is answered from dist/ under its real address, so nothing has to be running,
 * and only read requests to our own APIs leave this machine: analytics and
 * enquiry widgets are blocked.
 *
 * Tabs and accordions keep their text out of the page until they are clicked.
 * Mark them with data-snapshot="tab" or data-snapshot="open" to include it.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const SITE = "https://www.lbef.org";
const API = "https://lbef-server.lbef.org/api";
const API_HOSTS = ["lbef-server.lbef.org", "edusysapi.lbef.info", "evolveapi.lbef.info"];
const DIST = "dist";
const OUT = join(DIST, "seo-content");
const WORKERS = 12;
const MIN_TEXT = 200; // Shorter than this means the page did not really load.
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".mjs": "text/javascript" };

const only = process.argv.slice(2); // Optional paths, to check a few pages quickly.

const toPath = (url) => new URL(url, SITE).pathname.replace(/\/+$/, "") || "/";

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return (await res.json()).data;
}

// Ad landing pages that no menu links to. Without a snapshot page-seo.php answers 404 for them.
const CAMPAIGN = ["/camp/bsc-cs-ai", "/camp/bsc-cs-cyber-security", "/camp/bsc-cs-data-analytics"];

async function listPages() {
  const listed = new Set((await getJson(`${API}/page-seo/sitemap`)).map((entry) => toPath(entry.url)));
  const nav = await readFile("src/website/pages/home/components/NavBar.tsx", "utf8");
  const linked = [...nav.matchAll(/link: "(\/[^"]*)"/g)].map((match) => toPath(match[1]));
  // page-seo.php reads blog posts live, so new and edited ones need no rebuild.
  const paths = [...new Set([...listed, ...linked, ...CAMPAIGN])].filter((path) => !path.startsWith("/blogs/"));
  return { listed, paths: only.length ? only : paths };
}

/* Runs in the browser: the page as a list of plain HTML blocks. */
function extractBlocks() {
  const SKIP = "script,style,svg,iframe,video,audio,canvas,form,input,select,textarea,noscript,[aria-hidden=true],button:not([data-snapshot])";
  const BLOCK = "address,article,aside,blockquote,dd,details,div,dl,dt,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,li,main,nav,ol,p,pre,section,summary,table,ul,button";
  const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const clean = (html) => html.replace(/\s+/g, " ").trim();
  const hasText = (html) => /[\p{L}\p{N}]/u.test(html.replace(/<[^>]*>/g, ""));
  const isBlock = (node) => node.nodeType === 1 && (node.matches(BLOCK) || !!node.querySelector(BLOCK));

  const linkTo = (node) => {
    const raw = node.getAttribute("href") ?? "";
    if (/^(mailto:|tel:)/.test(raw)) return raw;
    if (!raw || raw.startsWith("#") || !/^https?:$/.test(node.protocol)) return null;
    return node.origin === location.origin ? node.pathname + node.search + node.hash : node.href;
  };
  const wrapLink = (node, html) => {
    const href = linkTo(node);
    return href && hasText(html) ? `<a href="${esc(href)}">${html}</a>` : html;
  };

  const inline = (node) => {
    if (node.nodeType === 3) return esc(node.textContent);
    if (node.nodeType !== 1 || node.matches(SKIP)) return "";
    if (node.tagName === "BR") return " ";
    const inner = [...node.childNodes].map(inline).join(isBlock(node) ? " " : "");
    if (node.tagName === "A") return wrapLink(node, clean(inner));
    if (/^(STRONG|B)$/.test(node.tagName) && hasText(inner)) return `<strong>${inner}</strong>`;
    return inner;
  };
  const wrap = (tag, html) => (hasText(html) ? [`<${tag}>${clean(html)}</${tag}>`] : []);

  const blocks = (node) => {
    if (node.nodeType !== 1 || node.matches(SKIP)) return [];
    // Text kept from when this accordion was open, unless it is open right now.
    if (node.__opened && node.__opened.text > node.textContent.length) return blocks(node.__opened.html);

    const tag = node.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) return wrap(tag === "h1" ? "h2" : tag, inline(node));
    if (tag === "p" || tag === "blockquote" || tag === "pre") return wrap(tag === "pre" ? "p" : tag, inline(node));
    if (tag === "button" || tag === "summary") return wrap("h4", inline(node).replace(/\s*[+−]\s*$/, ""));
    if (tag === "ul" || tag === "ol") {
      const items = [...node.children].flatMap((child) => wrap("li", inline(child)));
      return items.length ? [`<${tag}>${items.join("")}</${tag}>`] : [];
    }
    if (tag === "dl" || tag === "dt" || tag === "dd") {
      if (tag !== "dl") return wrap("p", inline(node));
    }
    if (tag === "table") {
      const rows = [...node.rows].map((row) =>
        [...row.cells].map((cell) => {
          const name = cell.tagName.toLowerCase();
          const span = ["colspan", "rowspan"].filter((a) => cell.hasAttribute(a)).map((a) => ` ${a}="${parseInt(cell.getAttribute(a)) || 1}"`).join("");
          return `<${name}${span}>${clean(inline(cell))}</${name}>`;
        }).join(""));
      return hasText(rows.join("")) ? [`<table>${rows.map((row) => `<tr>${row}</tr>`).join("")}</table>`] : [];
    }

    // A plain container: loose text between blocks becomes a paragraph.
    const out = [];
    let run = "";
    const flush = () => { out.push(...wrap("p", run)); run = ""; };
    for (const child of node.childNodes) {
      if (isBlock(child)) { flush(); out.push(...blocks(child)); }
      else run += inline(child) + (child.nodeType === 1 ? " " : "");
    }
    flush();
    if (tag === "a" && out.length) {
      out[0] = out[0].replace(/^<(\w+)>(.*)<\/\1>$/s, (all, name, inner) =>
        /^(ul|ol|table)$/.test(name) || inner.includes("<a ") ? all : `<${name}>${wrapLink(node, inner)}</${name}>`);
    }
    return out;
  };

  window.__blocks = blocks;
  const main = document.querySelector("main");
  return main ? blocks(main) : [];
}

/* Opens every marked accordion and keeps its text, since many close each other. */
async function openAccordions(page, settle) {
  for (let pass = 0; pass < 4; pass++) {
    const opened = await page.evaluate(async () => {
      const wait = () => new Promise((done) => setTimeout(done, 60));
      const keep = (box) => {
        const text = box.textContent.length;
        if (!box.__opened || text > box.__opened.text) box.__opened = { text, html: box.cloneNode(true) };
      };
      const buttons = [...document.querySelectorAll('main [data-snapshot="open"]')].filter((el) => !el.__done);
      for (const button of buttons) {
        button.__done = true;
        const box = button.parentElement;
        keep(box);
        button.click();
        await wait();
        if (box.isConnected) keep(box);
        // It was open already and that click closed it: open it again.
        if (box.isConnected && box.textContent.length < box.__opened.text) { button.click(); await wait(); }
      }
      return buttons.length;
    });
    if (!opened) return;
    await settle();
  }
}

async function readBlocks(page, settle) {
  await openAccordions(page, settle);
  return page.evaluate(extractBlocks);
}

async function snapshot(browser, path, assets, apiCache) {
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  const page = await context.newPage();
  let pending = 0;
  let lastBusy = Date.now();

  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const isPage = request.resourceType() === "document" && request.frame() === page.mainFrame();

    if (url.origin === SITE && (isPage || /^\/(assets|docs)\//.test(url.pathname))) {
      const name = isPage ? "index.html" : normalize(decodeURIComponent(url.pathname)).slice(1);
      if (!isPage && !MIME[extname(name)]) return route.abort();
      if (!assets.has(name)) assets.set(name, readFile(join(DIST, name)));
      const body = await assets.get(name).catch(() => null);
      return body ? route.fulfill({ body, contentType: MIME[extname(name)] }) : route.fulfill({ status: 404 });
    }
    if (!API_HOSTS.includes(url.hostname) || !["fetch", "xhr"].includes(request.resourceType()) || request.method() !== "GET") {
      return route.abort();
    }

    // Many pages ask for the same data; fetch each address from the live API once.
    pending++;
    try {
      const key = request.url();
      if (!apiCache.has(key)) {
        apiCache.set(key, route.fetch({ timeout: 25_000 }).then(async (res) => ({
          status: res.status(), headers: res.headers(), body: await res.body(),
        })));
      }
      await route.fulfill(await apiCache.get(key));
    } catch {
      apiCache.delete(request.url());
      await route.abort().catch(() => {});
    } finally {
      pending--;
      lastBusy = Date.now();
    }
  });

  const settle = async (quiet = 350, limit = 30_000) => {
    const end = Date.now() + limit;
    lastBusy = Date.now();
    while (Date.now() < end && (pending > 0 || Date.now() - lastBusy < quiet)) await page.waitForTimeout(50);
  };

  try {
    await page.goto(SITE + path, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("main footer, main ~ footer", { state: "attached", timeout: 30_000 });
    await settle(500);

    // Scroll through, for sections that load or count up when they become visible.
    const scrollThrough = async () => {
      for (let i = 0, last = 0; i < 12; i++) {
        const height = await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 700) {
            window.scrollTo({ top: y, behavior: "instant" });
            await new Promise((done) => setTimeout(done, 40));
          }
          window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
          return document.body.scrollHeight;
        });
        await settle(300);
        if (height === last) break;
        last = height;
      }
    };
    await scrollThrough();

    let blocks = await readBlocks(page, settle);
    const tabs = await page.locator('main [data-snapshot="tab"]').count();
    if (tabs) {
      const seen = new Set(blocks);
      for (let i = 1; i < tabs; i++) {
        const tab = page.locator('main [data-snapshot="tab"]').nth(i);
        const label = (await tab.textContent()).trim();
        await tab.evaluate((el) => el.click());
        await page.waitForTimeout(400);
        await settle(300);
        await scrollThrough();
        const added = (await readBlocks(page, settle)).filter((block) => !seen.has(block));
        added.forEach((block) => seen.add(block));
        const heading = `<h3>${label.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</h3>`;
        if (added.length) blocks = [...blocks, heading, ...added];
      }
    }

    const info = await page.evaluate(() => {
      const footer = document.querySelector("main ~ footer");
      return {
        path: location.pathname,
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
        image: document.querySelector('meta[property="og:image"]')?.content ?? "",
        schemas: [...document.querySelectorAll('script[type="application/ld+json"]')].map((el) => el.textContent),
        footer: footer ? window.__blocks(footer) : [],
      };
    });

    const text = blocks.join(" ").replace(/<[^>]*>/g, "").length;
    if (toPath(info.path) !== path) throw new Error(`redirected to ${info.path}`);
    return { ...info, path, blocks, text };
  } finally {
    await context.close();
  }
}

if (!existsSync(join(DIST, "index.html"))) throw new Error("dist/ is missing. Run npm run build first.");

const { listed, paths } = await listPages();
if (!only.length) await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const assets = new Map();
const apiCache = new Map();
const failed = [];
const thin = [];
const wrongCanonical = [];
let skipped = 0;
const queue = [...paths];

async function worker() {
  for (let path; (path = queue.shift()); ) {
    let shot;
    for (let attempt = 1; !shot && attempt <= 2; attempt++) {
      try {
        shot = await snapshot(browser, path, assets, apiCache);
      } catch (error) {
        if (attempt === 2) failed.push(`${path}: ${error.message.split("\n")[0]}`);
      }
    }
    if (!shot) continue;
    if (shot.text < MIN_TEXT) thin.push(`${path} (${shot.text} characters)`);
    // No <Seo> and hardly any text: a placeholder or "not found" screen, not worth sending.
    if (shot.text < MIN_TEXT && !shot.canonical) {
      skipped++;
      continue;
    }
    if (toPath(shot.canonical || "/") !== path) wrongCanonical.push(`${path} -> ${shot.canonical}`);

    // JSON rather than PHP, which the server could keep serving from its code cache after an upload.
    const page = {
      path,
      title: shot.title,
      description: shot.description,
      image: shot.image,
      inApi: listed.has(path),
      schemas: shot.schemas,
      html: [...shot.blocks, ...shot.footer].join("\n"),
    };
    await writeFile(join(OUT, `${createHash("sha1").update(path).digest("hex")}.json`), JSON.stringify(page));
  }
}

await Promise.all(Array.from({ length: WORKERS }, worker));
await browser.close();

const report = (title, rows) => rows.length && console.log(`\n${title}\n${rows.sort().map((row) => `  ${row}`).join("\n")}`);
console.log(`Saved ${paths.length - failed.length - skipped} of ${paths.length} pages to ${OUT}`);
report("Not in the API page list (add to LBEF-Server page-seo.pages.ts, or they stay out of the sitemap):", paths.filter((path) => !listed.has(path)));
report("Little or no text (not saved if it also has no <Seo>):", thin);
report("Canonical address points to another page (pass url to <Seo>):", wrongCanonical);
report("FAILED, these will be sent without content:", failed);
if (failed.length) process.exitCode = 1;
