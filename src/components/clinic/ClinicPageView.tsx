import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "../../lib/Link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

import { Header } from "../common/headers/Header";
import { Footer } from "../footer/Footer";
import { ToolBar } from "../common/toolBar/ToolBar";
import styles from "./clinicPage.module.scss";
import type { Block, ClinicPage, Equipment } from "../../data/clinic-pages";
import type { TreatmentCategory } from "../../data/treatment-data";
import { PriceList, ProcedureCards } from "./SkinPrice";
import { CONTACT } from "../../data/contact";
import { setSeo } from "../../lib/seo";
import { FAQ } from "../../data/faq";
import { Faq } from "../common/faq/Faq";
import { ClinicColumns } from "../column/ColumnPages";
import {
  trackKakaoClick,
  trackNaverBookingClick,
  trackPhoneClick,
} from "../../lib/track";

const dummyRefs = {
  introduce: { current: null },
  doctor: { current: null },
  equipment: { current: null },
  hospital: { current: null },
  noncovered: { current: null },
  route: { current: null },
};

const isNone = (p: string) => p === "-" || p.trim() === "";

const PriceTables = ({
  tables,
  notice,
}: {
  tables: TreatmentCategory[];
  notice?: string[];
}) => (
  <div className={styles.prices}>
    {tables.map((t) => (
      <div key={t.title} className={styles.priceGroup}>
        <h3 className={styles.priceTitle}>{t.title}</h3>
        {t.note && <p className={styles.priceNote}>{t.note}</p>}
        <ul className={styles.priceList}>
          {t.items.map((item) => (
            <li key={item.name} className={styles.priceItem}>
              <div className={styles.priceName}>
                <strong>{item.name}</strong>
                {item.description && <span>{item.description}</span>}
              </div>
              <dl className={styles.priceValues}>
                {item.prices.map((price, i) => {
                  const header = t.headers[i] ?? "";
                  if (isNone(price)) return null;
                  const isRegular = header.startsWith("정가");
                  return (
                    <div
                      key={i}
                      className={`${styles.priceCell} ${
                        isRegular ? styles.regular : ""
                      }`}
                    >
                      <dt>{header}</dt>
                      <dd>
                        {price}
                        {/^[\d,]+$/.test(price) && <small>원</small>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    ))}
    <p className={styles.priceNotice}>※ 모든 시술 VAT 별도</p>
    {notice?.map((n) => (
      <p key={n} className={styles.priceNotice}>
        ※ {n}
      </p>
    ))}
  </div>
);

const EquipmentList = ({ items }: { items: Equipment[] }) => (
  <div className={styles.equipGrid}>
    {items.map((eq) => (
      <article key={eq.name} className={styles.equipCard}>
        <div className={styles.equipImg}>
          {eq.img ? (
            <img src={eq.img} alt={eq.name} loading="lazy" />
          ) : (
            <span className={styles.equipPlaceholder}>{eq.engName}</span>
          )}
        </div>
        <div className={styles.equipText}>
          <h4>
            {eq.name}
            {eq.engName && <em>{eq.engName}</em>}
          </h4>
          <p>{eq.desc}</p>
        </div>
      </article>
    ))}
  </div>
);

const BlockView = ({ block }: { block: Block }) => {
  switch (block.type) {
    case "text":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          {block.body.map((p) => (
            <p key={p} className={styles.body}>
              {p}
            </p>
          ))}
        </section>
      );
    case "cards":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          {block.lead && <p className={styles.sectionLead}>{block.lead}</p>}
          <div className={styles.cards}>
            {block.items.map((c) => (
              <div key={c.title} className={styles.card}>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>
      );
    case "steps":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          <ol className={styles.steps}>
            {block.items.map((s, i) => (
              <li key={s.title}>
                <span className={styles.stepNo}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "equipment":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title ?? "사용 장비"}</h2>
          <EquipmentList items={block.items} />
        </section>
      );
    case "feature":
      return (
        <section
          id={block.id}
          className={`${styles.section} ${styles.feature} ${
            block.img ? "" : styles.featureNoImg
          }`}
        >
          {block.img && (
            <div className={styles.featureImg}>
              <img src={block.img} alt={block.imgAlt ?? ""} loading="lazy" />
            </div>
          )}
          <div className={styles.featureText}>
            {block.eyebrow && (
              <span className={styles.eyebrow}>{block.eyebrow}</span>
            )}
            <h2 className={styles.featureTitle}>{block.title}</h2>
            {block.body.map((p) => (
              <p key={p} className={styles.body}>
                {p}
              </p>
            ))}
            {block.points && (
              <ul className={styles.points}>
                {block.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      );
    case "image":
      return (
        <section id={block.id} className={styles.section}>
          {block.title && <h2 className={styles.h2}>{block.title}</h2>}
          <img
            className={styles.infographic}
            src={block.src}
            alt={block.alt}
            loading="lazy"
          />
        </section>
      );
    case "procedures":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title ?? "시술 · 가격"}</h2>
          <ProcedureCards category={block.category} />
        </section>
      );
    case "priceList":
      return (
        <section id={block.id ?? "price"} className={styles.section}>
          <h2 className={styles.h2}>{block.title ?? "가격"}</h2>
          <PriceList p={block.procedure} />
        </section>
      );
    case "profile":
      return (
        <section id={block.id} className={`${styles.section}`}>
          <div className={styles.profile}>
            {block.eyebrow && (
              <span className={styles.eyebrow}>{block.eyebrow}</span>
            )}
            <h2 className={styles.featureTitle}>{block.title}</h2>
            {block.body.map((p) => (
              <p key={p} className={styles.profileBody}>
                {p}
              </p>
            ))}
            <ul className={styles.profileBadges}>
              {block.badges.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "gallery":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          {block.lead && <p className={styles.sectionLead}>{block.lead}</p>}
          <div
            className={`${styles.gallery} ${
              block.contain ? styles.galleryContain : ""
            } ${block.square ? styles.gallerySquare : ""}`}
          >
            {block.images.map((im) => (
              <figure key={im.src}>
                <img src={im.src} alt={im.alt} loading="lazy" />
                <figcaption>{im.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      );
    case "prices":
      return (
        <section id={block.id ?? "price"} className={styles.section}>
          <h2 className={styles.h2}>{block.title ?? "가격"}</h2>
          <PriceTables tables={block.tables} notice={block.notice} />
        </section>
      );
    case "info":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          <dl className={styles.info}>
            {block.items.map((it) => (
              <div key={it.label}>
                <dt>{it.label}</dt>
                <dd>{it.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "list":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          <ul className={styles.list}>
            {block.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>
      );
    case "faq":
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title ?? "자주 묻는 질문"}</h2>
          {/* AI·검색엔진용 FAQ 표기 (화면에는 안 보임) */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: block.items.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }).replace(/</g, "\\u003c"),
            }}
          />
          <div className={styles.faq}>
            {block.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      );
    case "links":
      if (!block.items.length) return null;
      return (
        <section id={block.id} className={styles.section}>
          <h2 className={styles.h2}>{block.title}</h2>
          <div className={styles.links}>
            {block.items.map((l) => (
              <Link key={l.to} to={l.to} className={styles.linkCard}>
                <strong>{l.label}</strong>
                <span>{l.desc}</span>
                <i aria-hidden>→</i>
              </Link>
            ))}
          </div>
        </section>
      );
  }
};

export const ClinicPageView = ({ page }: { page: ClinicPage }) => {
  const location = useLocation();

  useEffect(() => {
    setSeo(page.title, page.lead);
  }, [page.title, page.lead]);

  // /rehab#meal 처럼 들어오면 해당 섹션으로 이동
  useEffect(() => {
    const id = decodeURIComponent(location.hash.replace("#", ""));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const headerH =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-height",
          ),
        ) * 16 || 72;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - headerH - 12,
        behavior: "smooth",
      });
    }, 150);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  return (
    <div className={styles.page}>
      <Header
        sectionRefs={dummyRefs}
        activeSection=""
        handleScroll={() => {}}
      />

      <header
        className={`${styles.hero} ${page.heroImage ? "" : styles.heroPlain}`}
        style={
          page.heroImage
            ? { backgroundImage: `url(${page.heroImage})` }
            : undefined
        }
      >
        <div className={styles.heroInner}>
          <span className={styles.heroEng}>{page.eng}</span>
          <h1 className={styles.heroTitle}>{page.title}</h1>
          {page.mdNote && <span className={styles.mdBadge}>{page.mdNote}</span>}
          <p className={styles.heroLead}>{page.lead}</p>
        </div>
      </header>

      <main className={styles.main}>
        {/* 승인된 FAQ(src/data/faq.ts)가 있는 페이지는 그것을 쓰고, 예전 FAQ 블록은 숨긴다 */}
        {page.blocks
          .filter((b) => !(FAQ[page.path] && b.type === "faq"))
          .map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        <Faq items={FAQ[page.path]} />
        <ClinicColumns path={page.path} />

        <section className={styles.cta}>
          <h2>상담 · 예약</h2>
          <p>평일 09:00~20:00 · 주말·공휴일 09:00~15:00 · 점심시간 없음</p>
          <div className={styles.ctaButtons}>
            <a
              href={CONTACT.naverBooking}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaNaver}
              onClick={trackNaverBookingClick}
            >
              <CalendarCheck size={18} /> 네이버 예약
            </a>
            <a
              href={CONTACT.kakao}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaKakao}
              onClick={trackKakaoClick}
            >
              <MessageCircle size={18} /> 카톡 상담
            </a>
            <a
              href={`tel:${CONTACT.phone}`}
              className={styles.ctaPhone}
              onClick={trackPhoneClick}
            >
              <Phone size={18} /> {CONTACT.phone}
            </a>
          </div>
        </section>
      </main>

      <ToolBar />
      <Footer />
    </div>
  );
};
