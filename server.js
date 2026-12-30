"use strict";

const http = require("node:http");
const { version } = require("./package.json");

const started = new Date();
let requests = 0;

const page = () => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Isostrata test app</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fff; color: #11181c; font: 16px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  main { width: min(440px, calc(100% - 40px)); }
  h1 { margin: 0 0 4px; font-size: 24px; line-height: 32px; letter-spacing: -0.015em; }
  p { margin: 0 0 24px; color: #5b666d; }
  dl { margin: 0; border: 1px solid #e4e8ea; border-radius: 8px; }
  dl div { display: flex; justify-content: space-between; gap: 16px; padding: 12px 16px; }
  dl div + div { border-top: 1px solid #e4e8ea; }
  dt { color: #5b666d; }
  dd { margin: 0; font-variant-numeric: tabular-nums; }
</style>
</head>
<body>
<main>
<h1>Isostrata test app</h1>
<p>Deployed from GitHub. Each push to the main branch creates a new version.</p>
<dl>
<div><dt>Version</dt><dd>${version}</dd></div>
<div><dt>Started</dt><dd>${started.toISOString().slice(0, 19).replace("T", " ")} UTC</dd></div>
<div><dt>Page views since start</dt><dd>${requests}</dd></div>
<div><dt>Node.js</dt><dd>${process.versions.node}</dd></div>
</dl>
</main>
</body>
</html>
`;

const server = http.createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  if (pathname === "/health") {
    response.writeHead(200, { "Content-Type": "text/plain" }).end("ok\n");
    return;
  }
  if (pathname !== "/") {
    response.writeHead(404, { "Content-Type": "text/plain" }).end("Not found\n");
    return;
  }
  requests += 1;
  console.log(`Page view ${requests}`);
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }).end(page());
});

server.listen(process.env.PORT || 3000, "0.0.0.0", () => console.log(`Version ${version} is listening on port ${server.address().port}`));

process.on("SIGTERM", () => server.close(() => process.exit(0)));
