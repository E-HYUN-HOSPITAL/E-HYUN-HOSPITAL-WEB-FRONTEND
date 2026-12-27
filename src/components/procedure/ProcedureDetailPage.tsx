import { useEffect } from "react";
import { Link } from "../../lib/Link";
import { CONTACT } from "../../data/contact";
import { setSeo } from "../../lib/seo";
import type { FaqItem } from "../../data/faq";
import { FaqSchema } from "../common/faq/Faq";
import { SKIN_CAUTIONS_BASE } from "../../data/clinic-pages";
import type { ProcedureDetail } from "../../data/lifting-detail";
import {
  discountRate,
  showRegular,
  type SkinCategory,
  type SkinProcedure,
} from "../../data/skin-procedures";
import { Header } from "../common/headers/Header";
import { ToolBar } from "../common/toolBar/ToolBar";
import { Footer } from "../footer/Footer";
import styles from "../hairRemoval/hairRemoval.module.scss";
import { trackKakaoClick, trackNaverBookingClick } from "../../lib/track";

const dummyRefs = {
  introduce: { current: null },
  doctor: { current: null },
  equipment: { current: null },
  hospital: { current: null },
  noncovered: { current: null },
  route: { current: null },
};

const num = (v: string) => Number(v.replace(/[^\d]/g, "")) || 0;
const fmt = (n: number) => n.toLocaleString("ko-KR");

const NAV = [
  { id: "price", label: "가격" },
  { id: "detail", label: "시술정보" },
  { id: "qna", label: "Q&A" },
  { id: "care", label: "주의사항" },
];

type Props = {
  cat: SkinCategory;
  proc: SkinProcedure;
  detail: ProcedureDetail;
  /** 카테고리 첫 화면으로 쓰일 때 함께 보여 줄 승인된 FAQ (src/data/faq.ts) */
  extraFaq?: FaqItem[];
};

/** 제모 페이지와 같은 틀의 시술 상세 페이지 (리프팅 등) */
export const ProcedureDetailPage = ({
  cat,
  proc,
  detail: d,
  extraFaq,
}: Props) => {
  // 승인된 FAQ를 먼저, 그 뒤에 시술별 Q&A (같은 질문은 한 번만)
  const qna = [
    ...(extraFaq ?? []),
    ...d.qna.filter((q) => !extraFaq?.some((f) => f.q === q.q)),
  ];
  const headers = proc.eventHeaders ?? [];
  const rows = proc.events ?? [];

  useEffect(() => {
    setSeo(proc.name, proc.summary);
    window.scrollTo(0, 0);
  }, [proc.name, proc.summary]);

  const others = cat.procedures.filter(
    (p) => !p.linkTo && p.slug !== proc.slug,
  );

  const renderHL = (
    h: NonNullable<ProcedureDetail["highlights"]>[number],
    i: number,
  ) => (
    <section
      key={h.title}
      className={`${styles.section} ${i % 2 ? "" : styles.tint}`}
    >
      <div
        className={`${styles.inner} ${styles.highlight} ${h.imgs?.length ? "" : styles.hlTextOnly}`}
      >
        {!!h.imgs?.length && (
          <div>
            <div className={styles.hlImgs}>
              {h.imgs.map((src) => (
                <img key={src} src={src} alt={h.title} />
              ))}
            </div>
            {h.caption && <p className={styles.hlCaption}>{h.caption}</p>}
          </div>
        )}
        <div>
          {h.tag && <span className={styles.tag}>{h.tag}</span>}
          <h2>{h.title}</h2>
          <p>{h.body}</p>
        </div>
      </div>
    </section>
  );

  return (
    <div className={styles.page}>
      <Header
        sectionRefs={dummyRefs}
        activeSection=""
        handleScroll={() => {}}
      />

      {/* 배너: 사진이 먼저 */}
      <section className={styles.heroPhoto}>
        <div className={styles.heroPhotoInner}>
          <div
            className={`${styles.heroImg} ${(d.heroImg ?? "").match(/banner|-card/) ? styles.heroImgCover : ""}`}
          >
            <img
              src={d.heroImg ?? proc.cardImg ?? proc.equipment?.img}
              alt={proc.name}
            />
          </div>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>{d.eyebrow}</span>
            <h1>{proc.name}</h1>
            <p className={styles.heroSub}>{d.heroSub}</p>
            {d.hooks && (
              <ul className={styles.hooks}>
                {d.hooks.map((h, i) => (
                  <li key={h} className={i === 0 ? styles.hookMain : ""}>
                    {h}
                  </li>
                ))}
              </ul>
            )}
            {proc.first?.length ? (
              <div className={styles.heroPrice}>
                <span>첫 시술 EVENT</span>
                <strong>
                  {proc.cardPrice ??
                    [...proc.first].sort(
                      (a, b) => num(a.price) - num(b.price),
                    )[0].price}
                  원~
                </strong>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* 소개 */}
      <section className={styles.inner}>
        <div className={styles.introBox}>
          <h2>{d.introTitle}</h2>
          <p>{d.intro}</p>
          {d.notes && (
            <ul>
              {d.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <nav className={styles.nav}>
        <div className={styles.navInner}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 가격 */}
      {d.highlights?.filter((h) => h.beforePrice).map(renderHL)}

      <section id="price" className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>PRICE</span>
          <h2>가격</h2>
        </div>

        {proc.priceByConsult && (
          <div className={styles.consult}>
            <b>상담 후 안내</b>
            <p>
              피부 상태와 시술 범위에 따라 구성이 달라 상담 후 안내해 드립니다.
            </p>
            <a
              href={CONTACT.kakao}
              target="_blank"
              rel="noreferrer"
              onClick={trackKakaoClick}
            >
              카톡으로 가격 문의
            </a>
          </div>
        )}

        {proc.first?.length ? (
          <div className={styles.firstWrap}>
            {proc.first.map((f) => (
              <div key={f.name} className={styles.firstCard}>
                <span className={styles.badge}>첫 시술 EVENT</span>
                <h3>
                  {f.name} 1회
                  {f.sub && <small> ({f.sub})</small>}
                </h3>
                <p className={styles.limit}>★ 1인 1회 한정</p>
                <div className={styles.priceLine}>
                  <strong>{f.price}원</strong>
                  {showRegular(f.regular, f.price) && (
                    <>
                      <s>{f.regular}원</s>
                      <em>{discountRate(f.regular, f.price)}%</em>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {rows.length > 0 && (
          <>
            <h3 className={styles.subTitle}>
              {proc.first?.length ? "[EVENT] 가격" : "가격"}
            </h3>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>구성</th>
                    {headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => [
                    r.group ? (
                      <tr key={"g-" + r.group} className={styles.groupRow}>
                        <th colSpan={headers.length + 1}>{r.group}</th>
                      </tr>
                    ) : null,
                    <tr key={r.name + (r.sub ?? "")}>
                      <th>
                        {r.name}
                        {r.sub && <small>{r.sub}</small>}
                      </th>
                      {r.prices.map((p, i) => {
                        const n = parseInt(headers[i]) || 1;
                        return (
                          <td key={i}>
                            {p === "-" ? (
                              <span className={styles.na}>-</span>
                            ) : (
                              <>
                                {p}
                                {n > 1 && (
                                  <small>
                                    회당 {fmt(Math.round(num(p) / n))}
                                  </small>
                                )}
                              </>
                            )}
                          </td>
                        );
                      })}
                    </tr>,
                  ])}
                </tbody>
              </table>
            </div>
            <p className={styles.note}>단위: 원 · VAT 별도</p>
          </>
        )}
      </section>

      {d.highlights
        ?.filter((h) => !h.beforePrice && !h.beforeCautions)
        .map(renderHL)}

      {/* 시술 특징 */}
      <section id="detail" className={`${styles.section} ${styles.soft}`}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className={styles.tag}>TREATMENT DETAIL</span>
            <h2>{d.pointsTitle ?? "이렇게 시술합니다"}</h2>
          </div>
          <div className={styles.deviceRowLight}>
            <img
              src={
                proc.cardCover
                  ? (proc.equipment?.img ?? proc.cardImg)
                  : (proc.cardImg ?? proc.equipment?.img)
              }
              alt={proc.equipment?.name ?? proc.name}
            />
            <div className={styles.hairTypes}>
              {d.points.map((p) => (
                <div key={p.title}>
                  <span>{p.title}</span>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
          <ol className={styles.steps}>
            {d.steps.map((s, i) => (
              <li key={s}>
                <span className={styles.stepNo}>{i + 1}</span>
                <div>
                  <b>{s}</b>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.infoGrid}>
            {d.info.map((i) => (
              <div key={i.label}>
                <span>{i.label}</span>
                <b>{i.title}</b>
                <p>{i.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 추천 */}
      <section className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>RECOMMEND</span>
          <h2>이런 분께 권합니다</h2>
        </div>
        <ul className={styles.checks}>
          {d.recommend.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      {/* Q&A */}
      <section id="qna" className={`${styles.section} ${styles.soft}`}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className={styles.tag}>Q&amp;A</span>
            <h2>자주 묻는 질문</h2>
          </div>
          <FaqSchema items={qna} />
          <div className={styles.qna}>
            {qna.map((q) => (
              <div key={q.q}>
                <h3>
                  <span>Q.</span> {q.q}
                </h3>
                <p>{q.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 주의사항 */}
      {d.highlights?.filter((h) => h.beforeCautions).map(renderHL)}

      <section id="care" className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>AFTERCARE</span>
          <h2>주의사항 · 부작용</h2>
        </div>
        <ul className={styles.dots}>
          {[...d.cautions, ...SKIN_CAUTIONS_BASE].map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className={styles.cta}>
          <a
            href={CONTACT.naverBooking}
            target="_blank"
            rel="noreferrer"
            onClick={trackNaverBookingClick}
          >
            네이버 예약
          </a>
          <a
            href={CONTACT.kakao}
            target="_blank"
            rel="noreferrer"
            onClick={trackKakaoClick}
          >
            카톡 상담
          </a>
        </div>
      </section>

      {/* 다른 시술 */}
      <section className={`${styles.section} ${styles.soft}`}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className={styles.tag}>MORE</span>
            <h2>{cat.title} 다른 시술</h2>
          </div>
          <div className={styles.otherList}>
            {others.map((o) => (
              <Link key={o.slug} to={`/skin/${cat.slug}/${o.slug}`}>
                {o.name} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ToolBar />
      <Footer />
    </div>
  );
};
