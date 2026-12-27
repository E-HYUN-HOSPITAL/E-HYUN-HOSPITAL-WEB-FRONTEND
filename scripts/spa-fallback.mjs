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

// 외국어판: 같은 주소를 /en /zh /vi 아래에도 만든다
const LANG_PREFIXES = ["/en", "/zh", "/vi"];
for (const r of [...routes])
  for (const l of LANG_PREFIXES) routes.add(l + (r === "/" ? "" : r));
routes.delete("/");
for (const p of [...pages])
  for (const l of LANG_PREFIXES) pages.add(l + (p === "/" ? "" : p));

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
    const bare = p.replace(/^\/(en|zh|vi)(?=\/|$)/, "") || "/";
    const foreign = bare !== p;
    const priority = foreign
      ? "0.5"
      : bare === "/"
        ? "1.0"
        : bare.split("/").length <= 2
          ? "0.8"
          : "0.6";
    return `  <url><loc>${SITE}${p === "/" ? "/" : `${p}/`}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${pages.size}개 페이지`);

// llms.txt — AI 검색(ChatGPT 등)이 병원 기본 사실과 페이지 목록을 한 번에 읽도록 정리한 파일.
// 이미 홈페이지에 적혀 있는 사실만 옮긴다. 진료 페이지·칼럼 목록은 자료 파일에서 자동으로 뽑는다.
{
  const u = (p) => `${SITE}${p}/`;
  const read = (f) => readFileSync(f, "utf8");
  const clinic = [
    ...read("src/data/clinic-pages.ts").matchAll(
      /\n  path: "(\/[^"]+)",\n  title: "([^"]+)"/g,
    ),
  ].map((m) => ({ path: m[1], title: m[2] }));
  const skinCats = [
    ...read("src/data/skin-procedures.ts").matchAll(
      /\n  slug: "([^"]+)",\n(?:  [a-zA-Z]+: [^\n]*\n)*?  title: "([^"]+)"/g,
    ),
  ].map((m) => ({ path: `/skin/${m[1]}`, title: m[2] }));
  const columns = [
    ...read("src/data/columns.ts").matchAll(
      /path: "(\/column\/[^"]+)",\s*cat: "([^"]+)",\s*title: "([^"]+)",\s*date: "([^"]+)"/g,
    ),
  ].map((m) => ({ path: m[1], cat: m[2], title: m[3], date: m[4] }));
  const line = (x) => `- [${x.title}](${u(x.path)})`;
  const medical = clinic.filter((c) => !c.path.startsWith("/skin"));
  const txt = `# 이현한방병원 (구미 산동)

> 경상북도 구미시 산동읍에 있는 한방병원입니다. 초음파 통증 진료, 교통사고·수술 후 입원 재활, 피부·미용 클리닉을 운영합니다. 365일 진료하며 점심시간 없이 진료합니다.

## 기본 정보
- 주소: 경상북도 구미시 산동읍 신당1로3길 3, 6층·7층
- 전화: 054-471-2000
- 진료시간: 평일 09:00~20:00, 주말·공휴일 09:00~15:00, 점심시간 없음
- 주차: 가람주차장, 우항공원 주차장, 건물 지하주차장
- 예약: 네이버 예약, 카카오톡 채널 상담, 전화
- 홈페이지: ${SITE}/

## 통증·입원재활·기타 진료
${medical.map(line).join("\n")}

## 피부·미용 (시술 가격을 홈페이지에 공개)
${skinCats.map(line).join("\n")}

## 칼럼
- [칼럼 전체 목록](${u("/column")})
${columns.map((c) => `- [${c.title}](${u(c.path)}) (${c.cat}, ${c.date})`).join("\n")}
`;
  writeFileSync(join(dist, "llms.txt"), txt);
  console.log(`llms.txt: 진료 ${medical.length + skinCats.length}개, 칼럼 ${columns.length}편`);
}
console.log(`spa-fallback: ${count}개 경로 + 404.html 생성`);
