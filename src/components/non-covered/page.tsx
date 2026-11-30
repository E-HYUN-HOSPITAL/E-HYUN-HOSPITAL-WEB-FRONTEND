import { forwardRef, useState } from "react";
import { NON_COVERED } from "../../data/non-covered";
import styles from "./nonCovered.module.scss";

const PREVIEW = 8; // 펼치기 전 보여줄 줄 수

export const NonCoveredPage = forwardRef<HTMLDivElement>((_, ref) => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);
  const group = NON_COVERED[tab];
  const items = open ? group.items : group.items.slice(0, PREVIEW);
  const more = group.items.length - PREVIEW;

  return (
    <div className={styles.pageWrapper} ref={ref}>
      <main className={styles.container}>
        <div className={styles.headerSection}>
          <h2 className={styles.title}>비급여 안내</h2>
          <p className={styles.description}>
            비급여 진료 항목과 비용을 투명하게 공개합니다.
          </p>
        </div>

        <div className={styles.tabs} role="tablist">
          {NON_COVERED.map((g, i) => (
            <button
              key={g.title}
              role="tab"
              aria-selected={tab === i}
              className={tab === i ? styles.active : ""}
              onClick={() => {
                setTab(i);
                setOpen(false);
              }}
            >
              {g.title}
            </button>
          ))}
        </div>

        <ul className={styles.list}>
          {items.map((it, i) => (
            <li key={i}>
              <span className={styles.name}>
                {it.name}
                {it.note && <small> ({it.note})</small>}
              </span>
              <span className={styles.price}>{it.price}</span>
            </li>
          ))}
        </ul>

        {more > 0 && (
          <button className={styles.more} onClick={() => setOpen(!open)}>
            {open ? "접기 ▲" : `${more}개 항목 더 보기 ▼`}
          </button>
        )}

        <p className={styles.notice}>
          ※ 비용은 진료 내용 및 환자 상태에 따라 달라질 수 있습니다.
        </p>
      </main>
    </div>
  );
});

NonCoveredPage.displayName = "NonCoveredPage";
