import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  startPrice,
  type SkinCategory,
  type SkinProcedure,
} from "../../data/skin-procedures";
import { Header } from "../common/headers/Header";
import { setSeo } from "../../lib/seo";
import { FAQ } from "../../data/faq";
import { Faq } from "../common/faq/Faq";
import { ToolBar } from "../common/toolBar/ToolBar";
import { Footer } from "../footer/Footer";
import styles from "./categoryCards.module.scss";

const dummyRefs = {
  introduce: { current: null },
  doctor: { current: null },
  equipment: { current: null },
  hospital: { current: null },
  noncovered: { current: null },
  route: { current: null },
};

/** 시술 카테고리 첫 화면: 카드에서 시술 하나를 고른다 (끗한의원 방식) */
type Concern = {
  name: string;
  depth: string;
  body: string;
  img?: string;
  picks: { label: string; slug: string }[];
};

export const CategoryCardsPage = ({
  cat,
  concerns,
  intro,
  groups,
}: {
  cat: SkinCategory;
  concerns?: Concern[];
  intro?: ReactNode;
  groups?: { key: string; tag: string; title: string; desc: string }[];
}) => {
  const visible = cat.procedures.filter((p) => !p.hidden);
  useEffect(() => {
    setSeo(cat.title, cat.lead);
    window.scrollTo(0, 0);
  }, [cat.title, cat.lead]);

  const renderCard = (p: SkinProcedure) => {
    const sp = startPrice(p);
    return (
      <Link
        key={p.slug}
        to={
          p.linkTo?.startsWith("/")
            ? p.linkTo
            : `/skin/${cat.slug}/${p.linkTo ?? p.slug}`
        }
        className={styles.card}
      >
        <div className={`${styles.thumb} ${p.cardCover ? styles.cover : ""}`}>
          {p.cardImg || p.equipment?.img ? (
            <img src={p.cardImg ?? p.equipment?.img} alt={p.name} />
          ) : (
            <div className={styles.thumbText}>
              <small>{p.eng}</small>
              <strong>{p.name}</strong>
            </div>
          )}
        </div>
        <div className={styles.body}>
          <span className={styles.cat}>{cat.title}</span>
          <h2>{p.name}</h2>
          <p className={styles.summary}>{p.summary}</p>
          {p.cardFirst && <p className={styles.first}>{p.cardFirst}</p>}
          <p className={styles.price}>
            {p.priceByConsult ? (
              <span className={styles.consult}>상담 후 안내</span>
            ) : sp ? (
              <>
                <strong>{sp.price}원</strong> ~
              </>
            ) : null}
          </p>
        </div>
      </Link>
    );
  };

  return (
    <div className={styles.page}>
      <Header
        sectionRefs={dummyRefs}
        activeSection=""
        handleScroll={() => {}}
      />
      <section className={styles.hero}>
        <div
          className={`${styles.inner} ${cat.heroImg ? (cat.heroFull ? styles.heroFullRow : styles.heroRow) : ""}`}
        >
          <div>
            <span className={styles.eyebrow}>{cat.eng.toUpperCase()}</span>
            <h1>{cat.title}</h1>
            <p>{cat.lead}</p>
          </div>
          {cat.heroImg && (
            <img
              className={cat.heroFull ? styles.heroFullImg : styles.heroDoc}
              src={cat.heroImg}
              alt={cat.title}
            />
          )}
        </div>
      </section>

      {concerns && (
        <section className={`${styles.inner} ${styles.concernWrap}`}>
          <span className={styles.eyebrowDark}>SKIN CONCERN</span>
          <h2 className={styles.concernTitle}>색소, 보이는 것과 다릅니다</h2>
          <p className={styles.concernLead}>
            비슷해 보여도 있는 깊이와 원인이 다르면 필요한 레이저가 달라집니다.
            고민을 고르면 맞는 시술을 안내해 드려요.
          </p>
          <div className={styles.concerns}>
            {concerns.map((c) => (
              <div key={c.name} className={styles.concern}>
                {c.img ? (
                  <img className={styles.concernImg} src={c.img} alt={c.name} />
                ) : concerns.some((x) => x.img) ? (
                  <div className={styles.concernImgEmpty}>{c.name}</div>
                ) : null}
                <div className={styles.concernHead}>
                  <h3>{c.name}</h3>
                  <span>{c.depth}</span>
                </div>
                <p>{c.body}</p>
                <div className={styles.picks}>
                  {c.picks.map((pk) => (
                    <Link key={pk.slug} to={`/skin/${cat.slug}/${pk.slug}`}>
                      {pk.label} →
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {concerns.some((c) => c.img) && (
            <p className={styles.note}>* 이해를 돕기 위한 예시 이미지입니다.</p>
          )}
        </section>
      )}

      {intro}

      <section className={styles.inner}>
        <p className={styles.count}>
          원하는 시술을 골라 보세요 <b>{visible.length}</b>
        </p>
        {groups ? (
          groups.map((g) => {
            const list = visible.filter((p) => p.group === g.key);
            if (!list.length) return null;
            return (
              <div key={g.key} className={styles.group}>
                <div className={styles.groupHead}>
                  <span>{g.tag}</span>
                  <h2>{g.title}</h2>
                  <p>{g.desc}</p>
                </div>
                <div className={styles.grid}>{list.map(renderCard)}</div>
              </div>
            );
          })
        ) : (
          <div className={styles.grid}>{visible.map(renderCard)}</div>
        )}
        <p className={styles.note}>모든 가격 VAT 별도</p>
      </section>
      <Faq items={FAQ[`/skin/${cat.slug}`]} wide />
      <ToolBar />
      <Footer />
    </div>
  );
};
