import { Link } from "react-router-dom";
import styles from "./parts.module.scss";

const PARTS = [
  {
    no: "01",
    title: "통증 클리닉",
    copy: "X-ray·초음파로 아픈 곳을 보면서 진료합니다",
    img: "/hospital-interior/Consultation-Room-(1).webp",
    to: "/pain",
    links: [
      { label: "초음파 통증 진료", to: "/pain" },
      { label: "C-arm 신경차단술", to: "/pain/c-arm" },
    ],
  },
  {
    no: "02",
    title: "입원재활",
    copy: "맛있는 식사 · 병실·족욕실 · 무릎·어깨 CPM",
    img: "/hospital-interior/Two-Person-Room-2-3-2.webp",
    to: "/rehab",
    links: [
      { label: "교통사고 입원", to: "/rehab" },
      { label: "수술 후 재활 입원", to: "/rehab" },
      { label: "산재 입원", to: "/rehab" },
      { label: "암 면역 클리닉", to: "/cancer" },
    ],
  },
  {
    no: "03",
    title: "피부·미용 클리닉",
    copy: "모든 시술 가격을 홈페이지에 공개합니다",
    img: "/hospital-interior/Skin-Treatment-Center-(2).webp",
    to: "/skin/hair-removal",
    links: [
      { label: "제모", to: "/skin/hair-removal" },
      { label: "리프팅", to: "/skin/lifting" },
      { label: "미백·기미·홍조·잡티", to: "/skin/toning" },
      { label: "여드름·모공·흉터", to: "/skin/acne" },
      { label: "피부관리", to: "/skin/care" },
      { label: "스킨부스터", to: "/skin/booster" },
      { label: "보톡스", to: "/skin/botox" },
      { label: "문신제거", to: "/skin/tattoo" },
    ],
  },
];

export const PartsSection = () => (
  <section className={styles.wrap}>
    <div className={styles.hours}>
      <div>
        <span>평일</span>
        <strong>09:00 – 20:00</strong>
      </div>
      <div>
        <span>주말·공휴일</span>
        <strong>09:00 – 15:00</strong>
      </div>
      <div className={styles.wide}>
        <span>점심시간</span>
        <strong>평일·주말 모두 점심시간 없이 진료합니다</strong>
      </div>
      <div className={styles.wide}>
        <span>365일</span>
        <strong>외래 · 입원 병동 · 미용시술</strong>
      </div>
    </div>

    <div className={styles.inner}>
      <h2 className={styles.title}>
        진료 안내<em>CLINIC</em>
      </h2>
      <div className={styles.grid}>
        {PARTS.map((p) => (
          <article key={p.no} className={styles.part}>
            <Link to={p.to} className={styles.visual}>
              <img src={p.img} alt="" loading="lazy" />
              <div className={styles.visualText}>
                <span>{p.no}</span>
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
              </div>
            </Link>
            <ul className={styles.chips}>
              {p.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);
