// 사전 렌더링 — 각 페이지의 글을 HTML 파일 안에 미리 넣어 둔다.
// 이유: 이 사이트는 접속한 뒤 자바스크립트가 글을 그리는 방식(SPA)이라,
//       자바스크립트를 실행하지 않는 AI·검색 수집기는 빈 페이지로 본다.
// 방법: 빌드 결과(dist)를 크롬으로 한 번씩 열어, 그려진 화면을 각 주소의 index.html 에 저장한다.
//       화면 모양과 동작은 그대로다.
// 크롬을 못 찾으면 건너뛴다(사이트는 정상 동작, 단 AI가 글을 못 읽는 상태로 배포됨).
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const dist = "dist";
const SITE = "https://www.e-hyun-gumi.kr";

const chromePath = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].find((p) => p && existsSync(p));

let puppeteer;
try {
  puppeteer = (await import("puppeteer-core")).default;
} catch {
  /* 설치 안 됨 */
}
if (!puppeteer || !chromePath) {
  console.warn(
    "\n[prerender] 건너뜀: 크롬 또는 puppeteer-core 를 찾지 못했습니다.\n" +
      "            이대로 배포하면 AI·검색 수집기가 페이지 글을 읽지 못합니다.\n" +
      "            크롬을 설치하거나 CHROME_PATH 환경변수로 경로를 지정하세요.\n",
  );
  process.exit(0);
}

// 사이트맵 주소(끝에 / 있음) → 페이지 경로(끝에 / 없음)
const toRoute = (loc) => loc.replace(SITE, "").replace(/\/+$/, "") || "/";

// 원본 틀(빈 index.html)과 페이지 목록
const template = readFileSync(join(dist, "index.html"), "utf8");
const pages = [
  ...readFileSync(join(dist, "sitemap.xml"), "utf8").matchAll(
    /<loc>([^<]+)<\/loc>/g,
  ),
].map((m) => toRoute(m[1]));

// dist 를 임시로 띄우는 작은 서버 (없는 주소는 빈 틀을 준다)
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".mp4": "video/mp4",
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = join(dist, path);
  if (extname(path) && existsSync(file)) {
    res.writeHead(200, {
      "content-type": MIME[extname(path).toLowerCase()] ?? "application/octet-stream",
    });
    res.end(readFileSync(file));
  } else {
    res.writeHead(200, { "content-type": MIME[".html"] });
    res.end(template);
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

let done = 0;
const failed = [];
const redirected = [];
try {
  for (const route of pages) {
    const page = await browser.newPage();
    // 모바일 기준 화면
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
    // 바깥 주소(통계·광고·지도·글꼴)는 부르지 않는다 → 방문 통계가 오염되지 않음
    await page.setRequestInterception(true);
    page.on("request", (rq) =>
      rq.url().startsWith(origin) ? rq.continue() : rq.abort(),
    );
    try {
      await page.goto(origin + route, { waitUntil: "networkidle0", timeout: 60000 });
      await page.waitForFunction(
        () => {
          const r = document.getElementById("root");
          return r && r.querySelector("header, h1, h2") && !/^\s*Loading\.\.\.\s*$/.test(r.innerText);
        },
        { timeout: 30000 },
      );
      // 외국어판은 번역이 끝난 화면을 저장한다
      const langM = route.match(/^\/(en|zh|vi)(?=\/|$)/);
      if (langM) {
        await page.waitForFunction(
          () => document.documentElement.dataset.i18n === "done",
          { timeout: 30000 },
        );
        await new Promise((r) => setTimeout(r, 150));
      }
      // 다른 주소로 넘어가는 페이지(연결용 주소)는 틀만 둔다
      const landed = await page.evaluate(() => location.pathname.replace(/\/+$/, "") || "/");
      if (landed !== route) {
        redirected.push(route);
        continue;
      }
      const data = await page.evaluate(() => ({
        html: document.getElementById("root").innerHTML,
        lang: document.documentElement.lang,
        alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')]
          .map((l) => l.outerHTML)
          .join("\n    "),
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content ?? "",
        css: [...document.querySelectorAll('link[rel="stylesheet"]')]
          .map((l) => l.getAttribute("href"))
          .filter((h) => h && h.startsWith("/")),
      }));
      const url = SITE + (route === "/" ? "/" : `${route}/`);
      let out = template
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(data.title)}</title>`)
        .replace(
          /(<meta\s+name="description"\s+content=")[^"]*(")/,
          `$1${esc(data.desc)}$2`,
        )
        .replace(
          /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
          `$1${esc(data.title)}$2`,
        )
        .replace(
          /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
          `$1${esc(data.desc)}$2`,
        )
        .replace(
          /(<meta\s+property="og:url"\s+content=")[^"]*(")/,
          `$1${url}$2`,
        );
      // 이 페이지가 쓰는 스타일을 먼저 불러 글이 깨져 보이지 않게
      const extraCss = data.css
        .filter((h) => !template.includes(`href="${h}"`))
        .map((h) => `    <link rel="stylesheet" crossorigin href="${h}" />`)
        .join("\n");
      out = out.replace(
        "</head>",
        `    <link rel="canonical" href="${url}" />\n    ${data.alternates}\n${extraCss}\n  </head>`,
      );
      if (data.lang && data.lang !== "ko")
        out = out.replace('<html lang="ko">', `<html lang="${data.lang}">`);
      if (!out.includes('<div id="root"></div>'))
        throw new Error("index.html 에서 <div id=\"root\"></div> 를 찾지 못함");
      out = out.replace(
        '<div id="root"></div>',
        () => `<div id="root" data-prerendered>${data.html}</div>`,
      );
      const dir = join(dist, ...route.split("/").filter(Boolean));
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "index.html"), out);
      done++;
    } catch (e) {
      failed.push(route);
      console.warn(`[prerender] 실패 ${route}: ${e.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
// 다른 주소로 넘어가는 연결용 주소는 사이트맵에서 뺀다 (검색엔진에는 실제 페이지만 알림)
if (redirected.length) {
  const sm = join(dist, "sitemap.xml");
  const kept = readFileSync(sm, "utf8")
    .split("\n")
    .filter((line) => {
      const m = line.match(/<loc>([^<]+)<\/loc>/);
      return !m || !redirected.includes(toRoute(m[1]));
    });
  writeFileSync(sm, kept.join("\n"));
  console.log(`sitemap.xml: 연결용 주소 ${redirected.length}개 제외`);
}
console.log(`prerender: ${done}개 페이지에 글을 넣었습니다`);
if (failed.length) {
  console.warn(`[prerender] 실패한 페이지: ${failed.join(", ")}`);
  process.exit(1);
}
