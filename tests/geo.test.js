const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { pageFiles, publicRoutes, redirects } = require("../site-pages.js");
const { renderPage, buildStructuredData, content } = require("../main.js");
const { buildDocument } = require("../scripts/build-static.js");
const { createServer } = require("../server.js");
const root = path.resolve(__dirname, "..");
const documents = Object.fromEntries(Object.entries(pageFiles).map(([key, file]) => [key, fs.readFileSync(path.join(root, file), "utf8").replaceAll("\r\n", "\n")]));

test("all 17 public pages contain the same complete body with or without JavaScript", () => {
  assert.equal(Object.keys(documents).length, 17);
  for (const [key, document] of Object.entries(documents)) {
    assert.equal(document, buildDocument(key), `${key}: regenerate with npm run build`);
    assert.ok(document.includes(`<main id="main" data-render-page data-prerendered>${renderPage(key)}</main>`.replace(/[ \t]+$/gm, "")), key);
    assert.equal((document.match(/<h1(?:\s|>)/g) || []).length, 1, key);
    assert.ok(document.includes('content="index, follow, max-image-preview:large"'), key);
    assert.doesNotMatch(document, /noindex|noai|nofollow/i, key);
  }
});

test("each page has a unique title and matching canonical and structured data", () => {
  const titles = new Set();
  for (const [key, document] of Object.entries(documents)) {
    const title = document.match(/<title[^>]*>([^<]+)<\/title>/)[1];
    assert.ok(!titles.has(title), key);
    titles.add(title);
    assert.ok(document.includes(`href="${content.site.url}${content.routes[key]}" data-canonical`), key);
    const schema = JSON.parse(document.match(/<script type="application\/ld\+json" data-structured-data>(.*?)<\/script>/s)[1]);
    assert.deepEqual(schema, buildStructuredData(key));
    assert.doesNotMatch(JSON.stringify(schema), /aggregateRating|reviewRating|award|sameAs|SEC-approved/);
    const article = schema.find((item) => item["@type"] === "Article");
    if (article) {
      assert.ok(document.includes(`<time datetime="${article.datePublished}">`));
      assert.ok(document.includes("AI-assisted educational guide"));
    }
  }
});

test("internal page links and fragment destinations resolve without redirects", () => {
  for (const [key, document] of Object.entries(documents)) {
    const current = content.routes[key];
    for (const [, href] of document.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:)/.test(href)) continue;
      const url = new URL(href, `http://localhost${current}`);
      assert.ok(publicRoutes[url.pathname], `${key}: ${href}`);
      assert.equal(redirects[url.pathname], undefined, `${key}: ${href}`);
      if (url.hash) {
        const target = fs.readFileSync(path.join(root, publicRoutes[url.pathname]), "utf8");
        assert.ok(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${key}: ${href}`);
      }
    }
    for (const [, src] of document.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
      assert.ok(src.startsWith("/assets/"), `${key}: ${src}`);
      assert.ok(fs.existsSync(path.join(root, src)), `${key}: ${src}`);
    }
  }
});

test("sitemap contains only canonical public pages and robots permits discovery", () => {
  const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(urls, Object.keys(pageFiles).map((key) => `${content.site.url}${content.routes[key]}`));
  assert.doesNotMatch(sitemap, /\.html|careers|qutara\/|lastmod/);
  const robots = fs.readFileSync(path.join(root, "robots.txt"), "utf8");
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.doesNotMatch(robots, /Disallow:\s*\//);
  assert.ok(robots.includes(`Sitemap: ${content.site.url}/sitemap.xml`));
});

test("public copy separates product status, company claims, and educational evidence", () => {
  assert.doesNotMatch(documents.trading, /Company Timeline|1999 -|2020 -|2023 -|2024 -/);
  assert.doesNotMatch(documents.compliance, /has completed applicable filings/);
  assert.ok(documents.compliance.includes("not provide a verified SEC filing identifier"));
  assert.ok(documents.compliance.includes('href="https://www.sec.gov/search-filings"'));
  assert.ok(documents.product.includes('id="status"'));
  assert.ok(documents.product.includes("does not accept public funds or custody customer assets"));
  assert.ok(documents.product.includes("does not provide a virtual trading account"));
  assert.ok(documents.analysisGuide.includes("Hypothetical reading exercise"));
  assert.ok(documents.workflowGuide.includes("not a description of a live Qutara feature"));
});

test("HTTP routes, search bot parity, errors, and private-file boundaries", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const origin = `http://127.0.0.1:${port}`;
  try {
    for (const [route, file] of Object.entries(publicRoutes)) {
      const response = await fetch(origin + route);
      assert.equal(response.status, 200, route);
      assert.equal(await response.text(), fs.readFileSync(path.join(root, file), "utf8"));
      assert.equal(response.headers.get("x-robots-tag"), null);
      const head = await fetch(origin + route, { method: "HEAD" });
      assert.equal(head.status, 200);
      assert.equal(await head.text(), "");
    }
    const regular = await (await fetch(`${origin}/product`)).text();
    for (const agent of ["Googlebot", "OAI-SearchBot", "bingbot", "Claude-SearchBot"]) {
      const response = await fetch(`${origin}/product`, { headers: { "User-Agent": agent } });
      assert.equal(response.status, 200);
      assert.equal(await response.text(), regular);
    }
    for (const [alias, target] of Object.entries(redirects)) {
      const response = await fetch(origin + alias + "?ref=test", { redirect: "manual" });
      assert.equal(response.status, 301, alias);
      assert.equal(response.headers.get("location"), `${target}?ref=test`);
    }
    for (const file of ["/server.js", "/site-pages.js", "/package.json", "/.git/config", "/.env", "/docs/geo-implementation.md", "/qutara", "/qutara/index.html", "/api/trades", "/visitor-check/data/db.sqlite", "/assets/../server.js", "/not-a-page"]) {
      const response = await fetch(origin + file);
      assert.equal(response.status, 404, file);
      assert.equal(response.headers.get("x-robots-tag"), "noindex");
      assert.equal(await response.text(), "Not found");
    }
    const malformed = await new Promise((resolve, reject) => {
      http.get({ host: "127.0.0.1", port, path: "/%ZZ" }, (response) => { response.resume(); response.on("end", () => resolve(response.statusCode)); }).on("error", reject);
    });
    assert.equal(malformed, 400);
    assert.equal((await fetch(origin)).status, 200);
    assert.equal((await fetch(`${origin}/`, { method: "POST" })).status, 405);
    const trailing = await fetch(`${origin}/research/methodology/`, { redirect: "manual" });
    assert.equal(trailing.headers.get("location"), "/research/methodology");
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
