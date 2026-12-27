// 외국어판 (영어·중국어·베트남어)
// 방식: 주소가 /en, /zh, /vi 로 시작하면 같은 화면을 그린 뒤, 화면의 한국어 문장을 사전(en.json 등)으로 바꿔 끼운다.
//       → 한국어 페이지를 고치면 외국어판 구조도 같이 바뀌고, 사전에 없는 문장은 한국어 그대로 보인다.
//       사전에 없는 문장 찾기: node scripts/i18n-missing.mjs (빌드 후)
// 한국어 방문자는 사전 파일을 내려받지 않는다.

export const LANGS = [
  { code: "ko", prefix: "", name: "한국어", htmlLang: "ko" },
  { code: "en", prefix: "/en", name: "English", htmlLang: "en" },
  { code: "zh", prefix: "/zh", name: "中文", htmlLang: "zh-Hans" },
  { code: "vi", prefix: "/vi", name: "Tiếng Việt", htmlLang: "vi" },
] as const;

export type LangCode = (typeof LANGS)[number]["code"];

const m = window.location.pathname.match(/^\/(en|zh|vi)(?=\/|$)/);
/** 지금 보고 있는 언어 */
export const LANG: LangCode = (m?.[1] as LangCode) ?? "ko";
/** 주소 앞에 붙는 언어 경로 ("" | "/en" | "/zh" | "/vi") */
export const LANG_PREFIX = m ? m[0] : "";

let dict: Record<string, string> = {};
const HANGUL = /[가-힣]/;
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

// 숫자가 섞여 문장마다 달라지는 짧은 표현 (가격·횟수·시간)
type Rule = [RegExp, (m: RegExpMatchArray) => string];
const RULES: Record<string, Rule[]> = {
  en: [
    [/^([\d,]+)원$/, (m) => `₩${m[1]}`],
    [/^원$/, () => " KRW"],
    [/^([\d,.]+)만원$/, (m) => `₩${m[1]}0,000`],
    [/^(\d+)회$/, (m) => (m[1] === "1" ? "1 session" : `${m[1]} sessions`)],
    [/^(\d+)회당$/, (m) => `per session (${m[1]}-session plan)`],
    [/^회당 ([\d,]+)원$/, (m) => `₩${m[1]} per session`],
    [/^(\d+)분$/, (m) => `${m[1]} min`],
    [/^읽는 시간 (\d+)분$/, (m) => `${m[1]} min read`],
    [/^(\d+)샷$/, (m) => `${m[1]} shots`],
    [/^(\d+)줄$/, (m) => `${m[1]} lines`],
    [/^(\d+)cc$/i, (m) => `${m[1]} cc`],
    [/^(\d+)부위$/, (m) => `${m[1]} areas`],
    [/^(\d+)개$/, (m) => `${m[1]}`],
    [/^(\d+)%$/, (m) => `${m[1]}%`],
  ],
  zh: [
    [/^([\d,]+)원$/, (m) => `${m[1]}韩元`],
    [/^원$/, () => "韩元"],
    [/^(\d+)회$/, (m) => `${m[1]}次`],
    [/^(\d+)회당$/, (m) => `单次价（${m[1]}次疗程）`],
    [/^회당 ([\d,]+)원$/, (m) => `每次${m[1]}韩元`],
    [/^(\d+)분$/, (m) => `${m[1]}分钟`],
    [/^읽는 시간 (\d+)분$/, (m) => `阅读约${m[1]}分钟`],
    [/^(\d+)샷$/, (m) => `${m[1]}发`],
    [/^(\d+)줄$/, (m) => `${m[1]}线`],
    [/^(\d+)부위$/, (m) => `${m[1]}个部位`],
    [/^(\d+)개$/, (m) => `${m[1]}个`],
  ],
  vi: [
    [/^([\d,]+)원$/, (m) => `${m[1]} won`],
    [/^원$/, () => " won"],
    [/^(\d+)회$/, (m) => `${m[1]} lần`],
    [/^(\d+)회당$/, (m) => `mỗi lần (gói ${m[1]} lần)`],
    [/^회당 ([\d,]+)원$/, (m) => `${m[1]} won mỗi lần`],
    [/^(\d+)분$/, (m) => `${m[1]} phút`],
    [/^읽는 시간 (\d+)분$/, (m) => `Đọc khoảng ${m[1]} phút`],
    [/^(\d+)샷$/, (m) => `${m[1]} shot`],
    [/^(\d+)줄$/, (m) => `${m[1]} đường`],
    [/^(\d+)부위$/, (m) => `${m[1]} vùng`],
    [/^(\d+)개$/, (m) => `${m[1]}`],
  ],
};

/** 한국어 문장 하나를 지금 언어로. 사전에 없으면 그대로 돌려준다. */
export const tr = (ko: string): string => {
  if (LANG === "ko" || !HANGUL.test(ko)) return ko;
  const key = norm(ko);
  const hit = dict[key];
  if (hit) return hit;
  for (const [re, fn] of RULES[LANG] ?? []) {
    const mm = key.match(re);
    if (mm) return fn(mm);
  }
  return ko;
};

const ATTRS = ["alt", "aria-label", "placeholder", "title"];
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

const trText = (n: Text) => {
  const v = n.nodeValue ?? "";
  if (!HANGUL.test(v)) return;
  const p = n.parentElement;
  if (!p || SKIP.has(p.tagName) || p.closest("[lang='ko']")) return;
  const out = tr(v);
  if (out === v) return;
  // 앞뒤 공백은 그대로 둔다 (낱말 사이가 붙지 않게)
  const lead = v.match(/^\s*/)![0];
  const tail = v.match(/\s*$/)![0];
  n.nodeValue = lead + out + tail;
};
const trEl = (el: Element) => {
  if (el.closest("[lang='ko']")) return;
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v && HANGUL.test(v)) {
      const out = tr(v);
      if (out !== v) el.setAttribute(a, out);
    }
  }
};
const walk = (root: Node) => {
  if (root.nodeType === Node.TEXT_NODE) return trText(root as Text);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const el = root as Element;
  if (SKIP.has(el.tagName)) return;
  trEl(el);
  el.querySelectorAll("[alt],[aria-label],[placeholder],[title]").forEach(trEl);
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) trText(w.currentNode as Text);
};

/** 앱을 그리기 전에 한 번 부른다. 한국어면 아무 일도 하지 않는다. */
export const initI18n = async () => {
  if (LANG === "ko") return;
  const loaders = {
    en: () => import("./en.json"),
    zh: () => import("./zh.json"),
    vi: () => import("./vi.json"),
  };
  dict = (await loaders[LANG]()).default as Record<string, string>;
  const info = LANGS.find((l) => l.code === LANG)!;
  document.documentElement.lang = info.htmlLang;
  const root = document.getElementById("root")!;
  new MutationObserver((list) => {
    for (const mu of list) {
      if (mu.type === "characterData") trText(mu.target as Text);
      else if (mu.type === "attributes") trEl(mu.target as Element);
      else mu.addedNodes.forEach(walk);
    }
    document.documentElement.dataset.i18n = "done";
  }).observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });
};

/** 같은 페이지의 다른 언어 주소. 끝에 "/" 를 붙인다
 *  (/en/pain 은 /en/pain/ 으로 넘어가므로, 구글이 "리디렉션이 포함된 페이지"로 본다) */
export const pathInLang = (prefix: string) => {
  const rest = window.location.pathname.slice(LANG_PREFIX.length) || "/";
  const path = (prefix + rest).replace(/\/{2,}/g, "/");
  return path.endsWith("/") ? path : `${path}/`;
};
