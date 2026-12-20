import type { FaqItem } from "../../../data/faq";
import styles from "./faq.module.scss";

/** AI·검색엔진용 FAQ 표기 (화면에는 안 보임) */
export const FaqSchema = ({ items }: { items: FaqItem[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }).replace(/</g, "\\u003c"),
    }}
  />
);

/** 자주 묻는 질문 — 답이 처음부터 펼쳐져 보이게 (눌러야 보이는 방식 아님) */
export const Faq = ({
  items,
  wide,
}: {
  items?: FaqItem[];
  /** 페이지 자체에 좌우 여백이 없을 때(메인·카테고리 페이지) */
  wide?: boolean;
}) => {
  if (!items?.length) return null;
  return (
    <section id="faq" className={`${styles.wrap} ${wide ? styles.wide : ""}`}>
      <h2 className={styles.title}>자주 묻는 질문</h2>
      <FaqSchema items={items} />
      <div className={styles.list}>
        {items.map((f) => (
          <div key={f.q} className={styles.item}>
            <h3>
              <span>Q.</span> {f.q}
            </h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
