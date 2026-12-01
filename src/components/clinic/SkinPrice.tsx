import { Link } from "react-router-dom";
import styles from "./skinPrice.module.scss";
import {
  SKIN_CATEGORIES,
  showRegular,
  startPrice,
  type SkinProcedure,
} from "../../data/skin-procedures";

const isNone = (v?: string) => !v || v === "-";

export const PriceList = ({ p }: { p: SkinProcedure }) => (
  <div className={styles.priceWrap}>
    {p.first && p.first.length > 0 && (
      <div className={styles.block}>
        <div className={styles.blockHead}>
          <span className={styles.tagFirst}>첫시술 EVENT</span>
          <small>첫 방문 1회 적용</small>
        </div>
        <ul className={styles.rows}>
          {p.first.map((f) => (
            <li key={f.name} className={styles.row}>
              <div className={styles.name}>
                <strong>{f.name}</strong>
                {f.sub && <span>{f.sub}</span>}
              </div>
              <div className={styles.firstPrice}>
                {showRegular(f.regular, f.price) && <del>{f.regular}</del>}
                <b>
                  {f.price}
                  <small>원</small>
                </b>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )}

    {p.events && p.events.length > 0 && (
      <div className={styles.block}>
        <div className={styles.blockHead}>
          <span className={styles.tagEvent}>EVENT</span>
        </div>
        <ul className={styles.rows}>
          {p.events.map((e) => (
            <li key={e.name} className={`${styles.row} ${styles.eventRow}`}>
              <div className={styles.name}>
                <strong>
                  {e.name}
                  {e.best && <em className={styles.best}>BEST</em>}
                </strong>
                {e.sub && <span>{e.sub}</span>}
              </div>
              <dl className={styles.cells}>
                {showRegular(
                  e.regular,
                  e.prices.find((v) => !isNone(v)),
                ) && (
                  <div className={styles.cell}>
                    <dt>정가</dt>
                    <dd>
                      <del>{e.regular}</del>
                    </dd>
                  </div>
                )}
                {e.prices.map((v, i) =>
                  isNone(v) ? null : (
                    <div key={i} className={styles.cell}>
                      <dt>{p.eventHeaders?.[i] ?? ""}</dt>
                      <dd>
                        {v}
                        <small>원</small>
                      </dd>
                    </div>
                  ),
                )}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    )}

    <p className={styles.notice}>※ 모든 가격 VAT 별도</p>
    {p.notices?.map((n) => (
      <p key={n} className={styles.notice}>
        ※ {n}
      </p>
    ))}
  </div>
);

export const ProcedureCards = ({ category }: { category: string }) => {
  const cat = SKIN_CATEGORIES.find((c) => c.slug === category);
  if (!cat) return null;

  // 시술이 1개뿐이면 카드 대신 가격표를 바로 보여줌
  if (cat.procedures.length === 1) {
    return <PriceList p={cat.procedures[0]} />;
  }

  return (
    <div className={styles.cards}>
      {cat.procedures.map((p) => {
        const sp = startPrice(p);
        const firstReg = p.first?.find((f) => f.price === sp?.price)?.regular;
        return (
          <Link
            key={p.slug}
            to={`/skin/${cat.slug}/${p.slug}`}
            className={styles.card}
          >
            <div className={styles.cardImg}>
              {p.equipment?.img ? (
                <img src={p.equipment.img} alt="" loading="lazy" />
              ) : (
                <span>{p.eng}</span>
              )}
            </div>
            <div className={styles.cardBody}>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              {sp && (
                <div className={styles.cardPrice}>
                  <span
                    className={
                      sp.label === "EVENT" ? styles.tagEvent : styles.tagFirst
                    }
                  >
                    {sp.label}
                  </span>
                  {showRegular(firstReg, sp.price) && <del>{firstReg}</del>}
                  <b>
                    {sp.price}
                    <small>원~</small>
                  </b>
                </div>
              )}
            </div>
            <i className={styles.arrow} aria-hidden>
              →
            </i>
          </Link>
        );
      })}
    </div>
  );
};
