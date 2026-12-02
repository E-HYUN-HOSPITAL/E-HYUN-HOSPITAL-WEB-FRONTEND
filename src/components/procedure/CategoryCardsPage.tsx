import { useEffect } from "react";
import { Link } from "react-router-dom";
import { startPrice, type SkinCategory } from "../../data/skin-procedures";
import { Header } from "../common/headers/Header";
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
  picks: { label: string; slug: string }[];
};

export const CategoryCardsPage = ({
  cat,
  concerns,
}: {
  cat: SkinCategory;
  concerns?: Concern[];
}) => {
  useEffect(() => {
    document.title = `${cat.title} | 이현한방병원`;
    window.scrollTo(0, 0);
  }, [cat.title]);

  return (
    <div className={styles.page}>
      <Header
        sectionRefs={dummyRefs}
        activeSection=""
        handleScroll={() => {}}
      />
      <section className={styles.hero}>
        <div className={styles.inner}>
          <span className={styles.eyebrow}>{cat.eng.toUpperCase()}</span>
          <h1>{cat.title}</h1>
          <p>{cat.lead}</p>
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
        </section>
      )}

      <section className={styles.inner}>
        <p className={styles.count}>
          원하는 시술을 골라 보세요{" "}
          <b>{cat.procedures.filter((p) => !p.hidden).length}</b>
        </p>
        <div className={styles.grid}>
          {cat.procedures
            .filter((p) => !p.hidden)
            .map((p) => {
              const sp = startPrice(p);
              return (
                <Link
                  key={p.slug}
                  to={`/skin/${cat.slug}/${p.linkTo ?? p.slug}`}
                  className={styles.card}
                >
                  <div
                    className={`${styles.thumb} ${p.cardCover ? styles.cover : ""}`}
                  >
                    <img src={p.cardImg ?? p.equipment?.img} alt={p.name} />
                  </div>
                  <div className={styles.body}>
                    <span className={styles.cat}>{cat.title}</span>
                    <h2>{p.name}</h2>
                    <p className={styles.summary}>{p.summary}</p>
                    {p.cardFirst && (
                      <p className={styles.first}>{p.cardFirst}</p>
                    )}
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
            })}
        </div>
        <p className={styles.note}>모든 가격 VAT 별도</p>
      </section>
      <ToolBar />
      <Footer />
    </div>
  );
};
