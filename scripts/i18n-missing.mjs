// 외국어 사전(src/i18n/*.json)에 아직 없는 한국어 문장을 찾는다.
// 쓰는 법: npm run build 뒤에  node scripts/i18n-missing.mjs  → i18n-missing.json 에 언어별 목록이 생긴다.
// 찾는 곳: ① 빌드한 한국어 페이지를 전부 열어 화면에 나온 글  ② src 안의 글자열(탭을 눌러야 나오는 글 대비)
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import puppeteer from "puppeteer-core";

const dist = "dist";
const HANGUL = /[가-힣]/;
const norm = (s) => s.replace(/\s+/g, " ").trim();
const chromePath = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/opt/pw-browsers/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && existsSync(p));

const found = new Map(); // 문장 → 처음 나온 곳
const add = (s, where) => {
  const k = norm(s);
  if (k && HANGUL.test(k) && !found.has(k)) found.set(k, where);
};

// ② 소스의 글자열
const walkDir = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walkDir(p) : [p]; });
for (const f of walkDir("src").filter((f) => /\.(ts|tsx)$/.test(f) && !f.includes("/i18n/"))) {
  const code = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
  for (const m of code.matchAll(/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'/g)) {
    const s = (m[1] ?? m[2]).replace(/\\"/g, '"').replace(/\\n/g, " ");
    add(s, f);
  }
  if (f.endsWith(".tsx")) for (const m of code.matchAll(/>([^<>{}]*[가-힣][^<>{}]*)</g)) add(m[1], f);
}
const staticOnly = new Set(found.keys());

// ① 화면에 나온 글
const template = readFileSync(join(dist, "index.html"), "utf8");
const routes = [...readFileSync(join(dist, "sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]).filter((r) => !/^\/(en|zh|vi)(\/|$)/.test(r));
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = join(dist, path);
  if (extname(path) && existsSync(file)) { res.writeHead(200, { "content-type": MIME[extname(path).toLowerCase()] ?? "application/octet-stream" }); res.end(readFileSync(file)); }
  else { res.writeHead(200, { "content-type": MIME[".html"] }); res.end(template.replace(/<div id="root"[^>]*>[\s\S]*<\/div>\s*<script/, '<div id="root"></div><script')); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ executablePath: chromePath, headless: true, args: ["--no-sandbox", "--disable-gpu"] });
const runtime = new Set();
for (const route of routes) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.setRequestInterception(true);
  page.on("request", (rq) => (rq.url().startsWith(origin) ? rq.continue() : rq.abort()));
  try {
    await page.goto(origin + route, { waitUntil: "networkidle0", timeout: 60000 });
    await page.waitForFunction(() => document.querySelector("#root header, #root h1, #root h2"), { timeout: 30000 });
    const texts = await page.evaluate(() => {
      const out = [];
      const w = document.createTreeWalker(document.getElementById("root"), NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const p = w.currentNode.parentElement; if (p && !["SCRIPT", "STYLE"].includes(p.tagName)) out.push(w.currentNode.nodeValue); }
      document.querySelectorAll("#root [alt],#root [aria-label],#root [placeholder],#root [title]").forEach((el) => ["alt", "aria-label", "placeholder", "title"].forEach((a) => el.getAttribute(a) && out.push(el.getAttribute(a))));
      out.push(document.title.replace(/ \| 이현한방병원$/, ""), document.querySelector('meta[name="description"]')?.content ?? "");
      return out;
    });
    for (const t of texts) { const k = norm(t); if (HANGUL.test(k)) { if (!runtime.has(k)) found.set(k, route); runtime.add(k); } }
  } catch (e) { console.warn("실패", route, e.message); }
  await page.close();
}
await browser.close();
server.close();

// 숫자만 다른 짧은 표현은 src/i18n/index.ts 의 규칙이 처리한다
const RULED = /^([\d,.]+만?원|원|\d+회|\d+회당|회당 [\d,]+원|\d+분|읽는 시간 \d+분|\d+샷|\d+줄|\d+cc|\d+부위|\d+개|\d+%)$/i;
const report = {};
for (const lang of ["en", "zh", "vi"]) {
  const dict = JSON.parse(readFileSync(`src/i18n/${lang}.json`, "utf8"));
  const onScreen = [...runtime].filter((k) => !dict[k] && !RULED.test(k));
  const inSource = [...staticOnly].filter((k) => !runtime.has(k) && !dict[k] && !RULED.test(k));
  report[lang] = { onScreen, inSource };
  report.where = Object.fromEntries([...runtime].map((k) => [k, found.get(k)]));
  console.log(`${lang}: 화면에 나오는데 사전에 없는 문장 ${onScreen.length}개, 소스에만 있는 문장 ${inSource.length}개`);
}
writeFileSync("i18n-missing.json", JSON.stringify(report, null, 1));
console.log(`화면 문장 ${runtime.size}개 (${routes.length}쪽). 목록: i18n-missing.json`);
