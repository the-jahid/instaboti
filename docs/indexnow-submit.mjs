// Tells Bing and the other IndexNow search engines which URLs are new or
// changed, so they don't wait for a crawl. ChatGPT search and Copilot draw on
// Bing's index, so this is the fastest way to get a new post in front of them.
//
// Run it AFTER a deploy, once https://<host>/<key>.txt is live:
//   node docs/indexnow-submit.mjs            every URL in the live sitemap
//   node docs/indexnow-submit.mjs /blog      only URLs under that path
//
// It sends public URLs only and needs no account or token. The key below is
// public by design: it matches public/<key>.txt, which proves the site is ours.
// Docs: https://www.indexnow.org/documentation
const host = process.env.SITE_HOST ?? "instaboti.com";
const key = "a40bd6ac38b46ca5cec10d0043f83f49";

const prefixes = process.argv.slice(2);
const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((url) => prefixes.length === 0 || prefixes.some((p) => new URL(url).pathname.startsWith(p)));

const check = await fetch(`https://${host}/${key}.txt`);
if (!check.ok || (await check.text()).trim() !== key) {
  throw new Error(`The key file isn't live at https://${host}/${key}.txt yet. Deploy first.`);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }),
});
console.log(`Submitted ${urls.length} URLs: HTTP ${res.status}`, await res.text());
