import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const port = Number(process.env.PORT || 3000);

if (!existsSync(join(root, "index.html"))) {
  console.error("No static build found. Run `npm run build` first.");
  process.exit(1);
}

const contentTypes = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function sendFile(res, file, status = 200, method = "GET") {
  const type = contentTypes[extname(file)] || "application/octet-stream";
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-cache",
  });
  if (method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
}

const server = createServer((req, res) => {
  const method = req.method === "HEAD" ? "HEAD" : "GET";
  const url = new URL(req.url ?? "/", "http://localhost");
  let pathname;

  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  if (basePath) {
    if (pathname === basePath) {
      res.writeHead(308, { Location: `${basePath}/` });
      res.end();
      return;
    }
    if (!pathname.startsWith(`${basePath}/`)) {
      const notFound = join(root, "404.html");
      if (existsSync(notFound)) {
        sendFile(res, notFound, 404, method);
      } else {
        res.writeHead(404);
        res.end("Not found");
      }
      return;
    }
    pathname = pathname.slice(basePath.length);
  }

  let relative = pathname;
  if (relative.endsWith("/")) relative += "index.html";
  else if (!extname(relative) && existsSync(join(root, relative, "index.html"))) {
    relative += "/index.html";
  }

  const file = resolve(join(root, relative));
  if (file !== root && !file.startsWith(`${root}${sep}`)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (existsSync(file) && statSync(file).isFile()) {
    sendFile(res, file, 200, method);
    return;
  }

  const notFound = join(root, "404.html");
  if (existsSync(notFound)) {
    sendFile(res, notFound, 404, method);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(
    `Serving the static export from out/ at http://localhost:${port}${basePath}/`,
  );
});
