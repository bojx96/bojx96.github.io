// Local-only image position editor. Run: npm run admin
import http from "node:http";
import { createHash } from "node:crypto";
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PORT = Number(process.env.IMAGE_ADMIN_PORT ?? 4000);
const HOST = "127.0.0.1";
const POSITIONS_FILE = path.join(ROOT, "data/image-positions.json");
const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml" };

// lib/cafes.js is an ES module with no imports, so load it from a data URL.
async function loadCafeImages() {
  const source = await fs.readFile(path.join(ROOT, "lib/cafes.js"), "utf8");
  const { cafes } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
  return cafes.flatMap((c) =>
    c.photos.map((src, i) => ({ src, label: c.photos.length > 1 ? `${c.name} (${i + 1}/${c.photos.length})` : c.name })),
  );
}

function positionsVersion(contents) {
  return `"${createHash("sha256").update(contents).digest("hex")}"`;
}

function send(res, status, body, type = "application/json") {
  res.writeHead(status, { "Content-Type": type });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

async function readBody(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 100_000) throw new Error("body too large");
  }
  return JSON.parse(data);
}

const server = http.createServer(async (req, res) => {
  try {
    const { port } = server.address();
    if (req.headers.host !== `${HOST}:${port}` && req.headers.host !== `localhost:${port}`) {
      return send(res, 403, { error: "forbidden host" });
    }
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/") {
      return send(res, 200, await fs.readFile(path.join(ROOT, "scripts/admin/index.html")), "text/html; charset=utf-8");
    }
    if (req.method === "GET" && url.pathname === "/api/state") {
      const images = await loadCafeImages();
      const contents = await fs.readFile(POSITIONS_FILE, "utf8");
      return send(res, 200, { images, positions: JSON.parse(contents), version: positionsVersion(contents) });
    }
    if (req.method === "GET" && url.pathname.startsWith("/img/")) {
      const file = path.join(ROOT, "public", decodeURIComponent(url.pathname.slice(4)));
      if (!file.startsWith(path.join(ROOT, "public") + path.sep)) return send(res, 403, { error: "forbidden" });
      const type = MIME[path.extname(file).toLowerCase()];
      if (!type) return send(res, 404, { error: "not found" });
      return send(res, 200, await fs.readFile(file), type);
    }
    if (req.method === "POST" && url.pathname === "/api/positions") {
      // Custom header forces a CORS preflight, so other websites cannot post here.
      if (req.headers["x-admin"] !== "1") return send(res, 403, { error: "missing header" });
      const incoming = await readBody(req);
      if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
        return send(res, 400, { error: "expected image positions" });
      }
      const known = new Set((await loadCafeImages()).map((i) => i.src));
      const next = {};
      for (const [src, pos] of Object.entries(incoming)) {
        const inRange = (n, min, max) => typeof n === "number" && n >= min && n <= max;
        const valid = known.has(src) && inRange(pos?.x, 0, 100) && inRange(pos?.y, 0, 100) && inRange(pos?.zoom ?? 1, 0.3, 3) && inRange(pos?.ratio ?? 1, 0.05, 20);
        if (!valid) return send(res, 400, { error: `invalid entry: ${src}` });
        next[src] = { x: Math.round(pos.x), y: Math.round(pos.y), zoom: Math.round((pos.zoom ?? 1) * 100) / 100 };
        if (pos.ratio) next[src].ratio = Math.round(pos.ratio * 10000) / 10000;
      }
      if (Object.keys(next).length !== known.size) {
        return send(res, 400, { error: "positions are required for every café photo" });
      }
      // Keep the version check and replacement in one turn so two requests cannot both pass.
      if (req.headers["if-match"] !== positionsVersion(readFileSync(POSITIONS_FILE))) {
        return send(res, 412, { error: "Image positions changed since this tab loaded. Reload before saving again." });
      }
      const contents = JSON.stringify(next, null, 2) + "\n";
      const tempFile = `${POSITIONS_FILE}.${process.pid}.tmp`;
      try {
        writeFileSync(tempFile, contents);
        renameSync(tempFile, POSITIONS_FILE);
      } finally {
        rmSync(tempFile, { force: true });
      }
      return send(res, 200, { ok: true, version: positionsVersion(contents) });
    }
    send(res, 404, { error: "not found" });
  } catch (err) {
    send(res, 500, { error: err.message });
  }
});

server.listen(PORT, HOST, () => console.log(`Image admin: http://${HOST}:${server.address().port}`));
