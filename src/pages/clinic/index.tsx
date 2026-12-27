import { Navigate, useLocation } from "react-router-dom";
import { withSlash } from "../../lib/path";
import { ClinicPageView } from "../../components/clinic/ClinicPageView";
import {
  CLINIC_PAGES,
  LEGACY_REDIRECTS,
  type ClinicPage,
} from "../../data/clinic-pages";
import { SKIN_CATEGORIES } from "../../data/skin-procedures";
import { HairRemovalPage } from "../../components/hairRemoval/HairRemovalPage";
import { CategoryCardsPage } from "../../components/procedure/CategoryCardsPage";
import { ProcedureDetailPage } from "../../components/procedure/ProcedureDetailPage";
import { LIFTING_DETAIL } from "../../data/lifting-detail";
import {
  ACNE_DETAIL,
  BOOSTER_DETAIL,
  BOTOX_DETAIL,
  CARE_DETAIL,
  TATTOO_DETAIL,
} from "../../data/other-detail";
import { TONING_CONCERNS, TONING_DETAIL } from "../../data/toning-detail";
import { ToningIntro } from "../../components/procedure/ToningIntro";
import { FAQ } from "../../data/faq";
import { COLUMNS } from "../../data/columns";
import { INTL_PAGES } from "../../data/intl";
import { IntlPageView } from "../../components/intl/IntlPage";
import {
  ColumnArticlePage,
  ColumnListPage,
} from "../../components/column/ColumnPages";

// 카드형 목록 + 전용 상세 페이지를 쓰는 카테고리
const CARD_CATEGORIES: Record<string, typeof LIFTING_DETAIL> = {
  lifting: LIFTING_DETAIL,
  toning: TONING_DETAIL,
  acne: ACNE_DETAIL,
  booster: BOOSTER_DETAIL,
  botox: BOTOX_DETAIL,
  tattoo: TATTOO_DETAIL,
  care: CARE_DETAIL,
};

/** /skin/:category/:slug → 시술 상세 페이지 */
const procedurePage = (path: string): ClinicPage | null => {
  const m = path.match(/^\/skin\/([^/]+)\/([^/]+)$/);
  if (!m) return null;
  const cat = SKIN_CATEGORIES.find((c) => c.slug === m[1]);
  const proc = cat?.procedures.find((p) => p.slug === m[2]);
  const parent = CLINIC_PAGES.find((p) => p.path === `/skin/${m[1]}`);
  if (!cat || !proc || !parent) return null;
  const cautions = parent.blocks.filter(
    (b) => b.type === "list" || b.type === "info" || b.type === "faq",
  );
  return {
    path,
    title: proc.name,
    eng: proc.eng,
    lead: proc.summary,
    mdNote: proc.md ? "[MD 원장님 시술합니다]" : undefined,
    heroImage: parent.heroImage,
    blocks: [
      { type: "priceList", title: "가격", procedure: proc },
      { type: "text", title: "시술 안내", body: proc.desc },
      ...(proc.equipment?.img
        ? [
            {
              type: "equipment" as const,
              items: [
                {
                  name: proc.equipment.name,
                  img: proc.equipment.img,
                  desc: proc.summary,
                },
              ],
            },
          ]
        : []),
      ...cautions,
      {
        type: "links",
        title: `${cat.title} 다른 시술`,
        items: cat.procedures
          .filter((p) => p.slug !== proc.slug)
          .map((p) => ({
            label: p.name,
            desc: p.summary,
            to: `/skin/${cat.slug}/${p.slug}`,
          })),
      },
    ],
  };
};

const normalize = (p: string) => p.replace(/\/+$/, "") || "/";

const ClinicRoute = () => {
  const { pathname } = useLocation();
  const path = normalize(pathname);

  // 외국어 안내 페이지 (/en /zh /vi)
  const intl = INTL_PAGES.find((p) => p.path === path);
  if (intl) return <IntlPageView key={intl.lang} page={intl} />;

  // 칼럼
  if (path === "/column") return <ColumnListPage />;
  if (path.startsWith("/column/")) {
    const post = COLUMNS.find((c) => c.path === path);
    return post ? (
      <ColumnArticlePage key={post.slug} post={post} />
    ) : (
      <Navigate to="/column/" replace />
    );
  }

  // 제모: 전용 페이지 (여성/남성 주소는 성별만 미리 선택)
  if (path === "/skin/hair-removal" || path.startsWith("/skin/hair-removal/")) {
    const g = path.endsWith("/men") ? "men" : "women";
    return <HairRemovalPage key={g} initial={g} />;
  }

  // 카드형 카테고리 (리프팅 …)
  const cm = path.match(/^\/skin\/([^/]+)(?:\/([^/]+))?$/);
  if (cm && CARD_CATEGORIES[cm[1]]) {
    const cat = SKIN_CATEGORIES.find((c) => c.slug === cm[1]);
    const only = cat?.procedures.filter((p) => !p.hidden) ?? [];
    if (
      cat &&
      !cm[2] &&
      only.length === 1 &&
      CARD_CATEGORIES[cm[1]][only[0].slug]
    )
      return (
        <ProcedureDetailPage
          key={only[0].slug}
          cat={cat}
          proc={only[0]}
          detail={CARD_CATEGORIES[cm[1]][only[0].slug]}
          extraFaq={FAQ[`/skin/${cm[1]}`]}
        />
      );
    if (cat && !cm[2])
      return (
        <CategoryCardsPage
          cat={cat}
          concerns={cm[1] === "toning" ? TONING_CONCERNS : undefined}
          intro={cm[1] === "toning" ? <ToningIntro /> : undefined}
        />
      );
    const proc = cat?.procedures.find((p) => p.slug === cm[2]);
    if (proc?.linkTo)
      return (
        <Navigate
          to={withSlash(
            proc.linkTo.startsWith("/")
              ? proc.linkTo
              : `/skin/${cm[1]}/${proc.linkTo}`,
          )}
          replace
        />
      );
    const detail = cm[2] ? CARD_CATEGORIES[cm[1]][cm[2]] : undefined;
    if (cat && proc && detail)
      return (
        <ProcedureDetailPage
          key={proc.slug}
          cat={cat}
          proc={proc}
          detail={detail}
        />
      );
  }

  const page = CLINIC_PAGES.find((p) => p.path === path) ?? procedurePage(path);
  if (page) return <ClinicPageView page={page} />;

  // 예전 주소 → 새 주소
  const legacy =
    LEGACY_REDIRECTS.find((r) => r.from === path) ??
    LEGACY_REDIRECTS.find((r) => path.startsWith(r.from + "/"));
  if (legacy) return <Navigate to={withSlash(legacy.to)} replace />;

  return <Navigate to="/" replace />;
};

export default ClinicRoute;
