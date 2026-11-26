const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { publicRoutes, redirects } = require("./site-pages.js");

const root = __dirname;
const port = Number(process.env.PORT) || 4173;
const host = "0.0.0.0";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const publicFiles = new Set(["/styles.css", "/content.js", "/geo-content.js", "/main.js", "/robots.txt", "/sitemap.xml"]);
const publicAssetExtensions = new Set([".png", ".webp", ".jpg", ".jpeg", ".svg", ".ico", ".woff", ".woff2"]);

const redirect = (response, location) => {
  response.writeHead(301, {
    Location: location,
    "Cache-Control": "no-cache, max-age=0"
  });
  response.end();
};

const parseRequestPath = (urlPath) => {
  const parsed = new URL(urlPath || "/", "http://localhost");
  return {
    pathname: decodeURIComponent(parsed.pathname),
    search: parsed.search
  };
};

const resolveFile = (pathname) => {
  // Only serve the corporate site's public files, never workspace source or private data.
  const isAsset = pathname.startsWith("/assets/") &&
    pathname.split("/").every((part) => !part.startsWith(".")) &&
    publicAssetExtensions.has(path.extname(pathname).toLowerCase());
  if (!publicRoutes[pathname] && !publicFiles.has(pathname) && !isAsset) return null;
  const routeFile = publicRoutes[pathname] || pathname;
  const resolved = path.normalize(path.join(root, routeFile));

  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    return null;
  }

  return resolved;
};

const createServer = () => http.createServer((request, response) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  const fail = (status, message) => {
    response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" });
    response.end(request.method === "HEAD" ? undefined : message);
  };
  if (!["GET", "HEAD"].includes(request.method)) {
    response.setHeader("Allow", "GET, HEAD");
    fail(405, "Method not allowed");
    return;
  }
  let pathname, search;
  try {
    ({ pathname, search } = parseRequestPath(request.url || "/"));
    if (pathname.startsWith("//") || /[\\\x00-\x1f\x7f]/.test(pathname)) throw new Error("Invalid path");
  } catch {
    fail(400, "Bad request");
    return;
  }

  if (pathname.length > 1 && pathname.endsWith("/")) {
    redirect(response, `${pathname.slice(0, -1)}${search}`);
    return;
  }

  if (redirects[pathname]) {
    redirect(response, `${redirects[pathname]}${search}`);
    return;
  }

  const requestedFile = resolveFile(pathname);

  if (!requestedFile) {
    fail(404, "Not found");
    return;
  }

  fs.readFile(requestedFile, (error, data) => {
    if (error) {
      fail(404, "Not found");
      return;
    }

    const extension = path.extname(requestedFile).toLowerCase();
    response.writeHead(200, {
      "Content-Type": mimeTypes[extension] || "application/octet-stream",
      "Cache-Control": "no-cache, max-age=0"
    });
    response.end(request.method === "HEAD" ? undefined : data);
  });
});

if (require.main === module) {
  createServer().listen(port, host, () => {
    console.log(`Jump Qutaris website running on http://${host}:${port}`);
  });
}

module.exports = { createServer };
