// Asks Bing, Yandex and the other IndexNow search engines to crawl every page in the
// live sitemap now, instead of whenever they next get round to it. Bing's index also
// powers ChatGPT search, Microsoft Copilot and DuckDuckGo.
//
//   npm run indexnow             submit after a deploy
//   npm run indexnow -- --dry-run   show what would be sent, without sending
//
// Google doesn't use IndexNow: submit the sitemap in Google Search Console instead.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://sachin.page").replace(/\/+$/, "");
const ENDPOINT = "https://api.indexnow.org/indexnow";
const dryRun = process.argv.includes("--dry-run");

// The key is both the name and the content of public/<key>.txt. Search engines fetch
// that file from the live site to confirm the request comes from the site's owner.
const publicDir = join(import.meta.dirname, "..", "public");
const keyFile = readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file found (public/<32 hex characters>.txt).");
const key = keyFile.slice(0, -".txt".length);
if (readFileSync(join(publicDir, keyFile), "utf8").trim() !== key) {
  throw new Error(`public/${keyFile} must contain exactly its own key: ${key}`);
}
const keyLocation = `${SITE}/${keyFile}`;

const RESPONSES = {
  200: "Accepted. Search engines will crawl these pages soon.",
  202: "Received. The key is still being checked; the pages will be crawled once it is confirmed.",
  400: "Bad request: the submission was malformed.",
  403: "Key not valid: the key file on the live site doesn't match.",
  422: "Some URLs don't belong to this site, or the key doesn't match the site.",
  429: "Too many requests: wait a while before submitting again.",
};

async function main() {
  // The key file has to be deployed before search engines can check it.
  const live = await fetch(keyLocation).catch(() => null);
  const keyIsLive = live?.ok && (await live.text()).trim() === key;
  if (!keyIsLive && !dryRun) {
    throw new Error(`${keyLocation} isn't live yet (HTTP ${live?.status ?? "no response"}). Deploy first, then run this again.`);
  }

  const sitemap = await fetch(`${SITE}/sitemap.xml`).then((r) => {
    if (!r.ok) throw new Error(`Couldn't load ${SITE}/sitemap.xml (HTTP ${r.status}).`);
    return r.text();
  });
  const host = new URL(SITE).host;
  const urlList = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((m) => m[1].replace(/&amp;/g, "&"))
    .filter((url) => new URL(url).host === host);
  if (!urlList.length) throw new Error("The sitemap has no URLs for this site.");

  console.log(`${urlList.length} URLs from ${SITE}/sitemap.xml`);
  console.log(`Key file: ${keyLocation} (${keyIsLive ? "live" : "NOT live yet"})`);

  if (dryRun) {
    for (const url of urlList) console.log(`  ${url}`);
    console.log("Dry run: nothing was sent.");
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
  console.log(`IndexNow: HTTP ${res.status}. ${RESPONSES[res.status] ?? (await res.text())}`);
  if (res.status >= 400) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
