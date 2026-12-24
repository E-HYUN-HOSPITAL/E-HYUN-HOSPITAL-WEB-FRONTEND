// GitHub Pages는 SPA 하위 주소(/care/botox 등)를 모르기 때문에
// 빌드 결과(dist/index.html)를 각 메뉴 주소와 404.html로 복사한다.
// → 하위 주소로 바로 들어오거나 새로고침해도 빈 화면 없이 정상 표시(HTTP 200).
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const indexHtml = join(dist, "index.html");

const src =
  readFileSync("src/data/menu.ts", "utf8") +
  readFileSync("src/data/clinic-pages.ts", "utf8") +
  readFileSync("src/data/columns.ts", "utf8");
// 메뉴 key, 페이지 path, 예전 주소(from) 모두 포함
const routes = new Set(
  [...src.matchAll(/(?:key|path|from):\s*"(\/[^"#]*)/g)].map((m) => m[1]),
);
// 사이트맵용 실제 페이지 목록 (예전 주소 from 은 제외)
const pages = new Set(
  ["/", ...[...src.matchAll(/(?:key|path):\s*"(\/[^"#]*)/g)].map((m) => m[1])],
);
// 피부·미용 시술 상세 페이지 (/skin/카테고리/시술)
{
  const skin = readFileSync("src/data/skin-procedures.ts", "utf8");
  let cat = null;
  for (const line of skin.split("\n")) {
    const c = line.match(/^  slug: "([^"]+)"/);
    if (c) cat = c[1];
    const p = line.match(/^      slug: "([^"]+)"/);
    if (p && cat) {
      routes.add(`/skin/${cat}/${p[1]}`);
      pages.add(`/skin/${cat}/${p[1]}`);
    }
  }
}
// 각 메뉴의 상위 경로도 포함 (/care, /acne ...)
for (const r of [...routes]) {
  const top = r.split("/").filter(Boolean)[0];
  if (top) routes.add(`/${top}`);
}

let count = 0;
for (const route of routes) {
  const dir = join(dist, ...route.split("/").filter(Boolean));
  mkdirSync(dir, { recursive: true });
  copyFileSync(indexHtml, join(dir, "index.html"));
  count++;
}
copyFileSync(indexHtml, join(dist, "404.html"));
// sitemap.xml (네이버 서치어드바이저·구글 제출용)
const SITE = "https://www.e-hyun-gumi.kr";
const today = new Date().toISOString().slice(0, 10);
const urls = [...pages]
  .sort()
  .map((p) => {
    const priority = p === "/" ? "1.0" : p.split("/").length <= 2 ? "0.8" : "0.6";
    return `  <url><loc>${SITE}${p === "/" ? "/" : `${p}/`}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${pages.size}개 페이지`);
console.log(`spa-fallback: ${count}개 경로 + 404.html 생성`);
