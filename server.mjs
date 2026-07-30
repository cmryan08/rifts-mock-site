import { createReadStream, existsSync, statSync } from "node:fs";
import { appendFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 5188);
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".obj": "text/plain; charset=utf-8",
  ".mtl": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".usdz": "model/vnd.usdz+zip",
  ".webp": "image/webp",
};

function sendJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

async function handleSubmission(request, response) {
  try {
    const body = JSON.parse(await readBody(request) || "{}");
    const errors = {};
    if (!body.type) errors.type = "Site type is required.";
    if (!body.websiteUrl) errors.websiteUrl = "Website URL is required.";
    if (!body.name) errors.name = "Name is required.";
    if (!body.email || !/\S+@\S+\.\S+/.test(body.email)) errors.email = "A valid email is required.";
    if (!body.costNow || Number(body.costNow) <= 0) errors.costNow = "Hosting cost must be positive.";

    if (Object.keys(errors).length) {
      sendJson(response, 400, { errors });
      return;
    }

    const record = {
      ...body,
      createdAt: new Date().toISOString(),
    };
    await appendFile(join(root, "submissions.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
    sendJson(response, 201, { ok: true });
  } catch (error) {
    sendJson(response, 500, { error: "An error occurred while saving the submission." });
  }
}

async function handleAgencyApplication(request, response) {
  try {
    const body = JSON.parse(await readBody(request) || "{}");
    const errors = {};
    const required = {
      name: "Name is required.",
      email: "Work email is required.",
      agencyName: "Agency name is required.",
      agencyWebsite: "Agency website is required.",
      sitesManaged: "Select the number of WordPress sites you manage.",
      suitableSites: "Enter an approximate number of suitable sites.",
      currentHosts: "Tell us which host or hosts you use.",
      monthlySpend: "Select your monthly infrastructure spend.",
      nodeLocation: "Select a possible node location.",
      mainGoal: "Select your main goal.",
    };
    for (const [field, message] of Object.entries(required)) {
      if (body[field] === undefined || String(body[field]).trim() === "") errors[field] = message;
    }
    if (body.email && !/\S+@\S+\.\S+/.test(body.email)) errors.email = "Enter a valid work email.";
    if (body.agencyWebsite) {
      try {
        const agencyUrl = new URL(body.agencyWebsite);
        if (!["http:", "https:"].includes(agencyUrl.protocol)) throw new Error("Invalid protocol");
      } catch {
        errors.agencyWebsite = "Enter a full website URL including https://";
      }
    }
    if (body.suitableSites !== undefined && (!Number.isInteger(Number(body.suitableSites)) || Number(body.suitableSites) < 0)) {
      errors.suitableSites = "Enter a whole number of sites.";
    }
    if (!Array.isArray(body.workloadFlags) || body.workloadFlags.length === 0) {
      errors.workloadFlags = "Select at least one workload option.";
    }
    if (body.pilotAcknowledgement !== true) {
      errors.pilotAcknowledgement = "Confirm the pilot and rollback requirement.";
    }

    if (Object.keys(errors).length) {
      sendJson(response, 400, { errors });
      return;
    }

    const record = {
      ...body,
      type: "agency-pilot-application",
      createdAt: new Date().toISOString(),
    };
    await appendFile(join(root, "agency-applications.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
    sendJson(response, 201, { ok: true });
  } catch {
    sendJson(response, 500, { error: "The application could not be saved." });
  }
}

async function handleProbe(url, response) {
  let site = url.searchParams.get("url");
  if (!site) {
    sendJson(response, 400, { error: "Missing url param" });
    return;
  }
  if (!/^https?:\/\//i.test(site)) site = `https://${site}`;

  const fallback = { t: 0.2, c: 0.75, mMB: 128, pageKB: 800, fallback: true };
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    // Make two requests back-to-back so we can compare uncached vs warm.
    // The first cold request, then a warmer one — gap tells us if a CDN/proxy
    // is in front of the origin.
    const start = Date.now();
    const result = await fetch(site, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 RiftsCalculator/1.0", "Cache-Control": "no-cache" },
    });
    const text = await result.text();
    const coldMs = Date.now() - start;

    const warmStart = Date.now();
    let warmMs = coldMs;
    try {
      await fetch(site, {
        signal: controller.signal,
        headers: { "User-Agent": "Mozilla/5.0 RiftsCalculator/1.0" },
      });
      warmMs = Date.now() - warmStart;
    } catch { /* keep coldMs as warm */ }
    clearTimeout(timeout);

    // Detect CDNs by response headers (lower-cased by fetch).
    const headers = result.headers;
    const server = (headers.get("server") || "").toLowerCase();
    const xPoweredBy = (headers.get("x-powered-by") || "").toLowerCase();
    const cfRay = headers.get("cf-ray");
    const cdnCache = headers.get("cdn-cache-control") || headers.get("x-cache") || "";
    const isCloudflare = !!cfRay || /cloudflare/.test(server);
    const isFastly = /fastly/.test(server) || /fastly/.test(cdnCache);
    const isCdn = isCloudflare || isFastly || /akamai|cloudfront|netlify|vercel/.test(server);

    // Cache hit ratio:
    //   - With a CDN in front, sites typically see 80–90% hit at edge.
    //   - No CDN → fall through to caller's site-type default (return undefined so
    //     evaluateProbe uses TYPE[type].cache).
    let c;
    if (isCloudflare) c = 0.85;
    else if (isCdn) c = 0.8;
    // else: leave undefined → site-type default applies

    // Backend time estimate. coldMs includes TCP+TLS+TTFB; subtract ~250ms for
    // network setup, then clamp to a sane PHP execution range.
    const seconds = Math.max(0.05, Math.min(2, (coldMs - 250) / 1000));

    // Plugin / engine detection (per-worker RAM heuristic).
    const scripts = text.match(/<script[^>]*src=/gi)?.length || 0;
    const styles = text.match(/<link[^>]*stylesheet/gi)?.length || 0;
    const images = text.match(/<img[^>]*src=/gi)?.length || 0;
    let mMB = 64;
    if (/woocommerce/i.test(text)) mMB *= 1.6;
    if (/elementor|divi|beaver builder/i.test(text)) mMB *= 1.3;
    if (/learndash|lifterlms|tutor lms/i.test(text)) mMB *= 1.5;
    if (/buddypress|bbpress/i.test(text)) mMB *= 1.3;
    if (/wordpress|wp-content/i.test(text)) mMB *= 1.1;
    if (/wp-content.*plugin/i.test(text)) mMB *= 1.2;
    const pageKB = Math.max(100, Math.min(3000, text.length / 1024 + scripts * 50 + styles * 20 + images * 100));

    const payload = {
      t: Math.round(seconds * 100) / 100,
      mMB: Math.round(mMB),
      pageKB: Math.round(pageKB),
      cloudflare: isCloudflare,
      cdn: isCdn,
      coldMs,
      warmMs,
    };
    if (c !== undefined) payload.c = c;

    sendJson(response, 200, payload);
  } catch {
    sendJson(response, 200, fallback);
  }
}

createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host}`);

  if (request.method === "POST" && url.pathname === "/api/submission") {
    await handleSubmission(request, response);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/agency-application") {
    await handleAgencyApplication(request, response);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/probe") {
    await handleProbe(url, response);
    return;
  }

  const requested = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  let filePath = join(root, requested === "/" ? "index.html" : requested);

  if (!existsSync(filePath)) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  if (statSync(filePath).isDirectory()) {
    filePath = join(filePath, "index.html");
  }

  response.writeHead(200, {
    "Content-Type": types[extname(filePath)] || "application/octet-stream",
    "Cross-Origin-Opener-Policy": "same-origin",
  });
  createReadStream(filePath).pipe(response);
}).listen(port, host, () => {
  console.log(`Rifts mock site running at http://${host}:${port}`);
});
