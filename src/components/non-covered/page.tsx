import { forwardRef } from "react";
import { NON_COVERED } from "../../data/non-covered";
import styles from "./nonCovered.module.scss";

export const NonCoveredPage = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div className={styles.pageWrapper} ref={ref}>
      <main className={styles.container}>
        <div className={styles.headerSection}>
          <h2 className={styles.title}>비급여 안내</h2>
          <p className={styles.description}>
            비급여 진료 항목과 비용을 투명하게 공개합니다.
          </p>
        </div>

        <div className={styles.grid}>
          {[[NON_COVERED[0], NON_COVERED[2]], [NON_COVERED[1]]].map(
            (col, ci) => (
              <div key={ci} className={styles.col}>
                {col.map((g) => (
                  <div
                    key={g.title}
                    className={`${styles.group} ${g.title === "비급여 서류" ? styles.docs : ""}`}
                  >
                    <div className={styles.groupTitle}>{g.title}</div>
                    <ul className={styles.list}>
                      {g.items.map((it, i) => (
                        <li key={i}>
                          <span className={styles.name}>
                            {it.name}
                            {it.note && <small> ({it.note})</small>}
                          </span>
                          <span className={styles.price}>{it.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ),
          )}
        </div>

        <p className={styles.notice}>
          ※ 비용은 진료 내용 및 환자 상태에 따라 달라질 수 있습니다.
        </p>
      </main>
    </div>
  );
});

NonCoveredPage.displayName = "NonCoveredPage";
