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
export const CategoryCardsPage = ({ cat }: { cat: SkinCategory }) => {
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
