// 페이지별 제목·설명·대표 주소 — 검색엔진과 AI가 페이지를 구분해서 읽도록
import { LANG, LANGS, LANG_PREFIX, tr } from "../i18n";

const SITE = "https://www.e-hyun-gumi.kr";
export const SITE_NAME = "이현한방병원";
export const HOME_TITLE = "이현한방병원 | 구미 한방병원 | 교통사고·재활·통증";
export const HOME_DESC =
  "구미 산동 이현한방병원입니다. 초음파 통증 진료, 교통사고·수술 후 입원 재활, 피부·미용 클리닉을 운영합니다.";

const meta = (sel: string, attr: string, key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/** title 은 페이지 이름만 넘기면 "이름 | 이현한방병원" 으로 붙는다. 비우면 메인 제목. */
export const setSeo = (title?: string, desc?: string) => {
  const t =
    LANG === "ko"
      ? title
        ? `${title} | ${SITE_NAME}`
        : HOME_TITLE
      : `${tr(title || HOME_TITLE)} | ${tr(SITE_NAME)}`;
  const d = tr(desc || HOME_DESC);
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const url = SITE + (path === "/" ? "/" : path + "/");
  document.title = t;
  meta('meta[name="description"]', "name", "description", d);
  meta('meta[property="og:title"]', "property", "og:title", t);
  meta('meta[property="og:description"]', "property", "og:description", d);
  meta('meta[property="og:url"]', "property", "og:url", url);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
  // 같은 페이지의 다른 언어 주소 (검색엔진용)
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((e) => e.remove());
  const rest = path.slice(LANG_PREFIX.length) || "/";
  for (const l of LANGS) {
    const a = document.createElement("link");
    a.rel = "alternate";
    a.hreflang = l.htmlLang;
    const p = l.prefix + (rest === "/" ? "" : rest);
    a.href = SITE + (p === "" ? "/" : p + "/");
    document.head.appendChild(a);
  }
};
