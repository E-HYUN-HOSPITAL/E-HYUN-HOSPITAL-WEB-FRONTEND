import { Link } from "react-router-dom";
import styles from "./parts.module.scss";

const PARTS = [
  {
    no: "01",
    title: "통증 클리닉",
    copy: "아픈 곳을 초음파로 보면서 진료합니다",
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
    copy: "식사 · 무릎·어깨 CPM · 365일 입원 병동",
    img: "/hospital-interior/Two-Person-Room-2-3-2.webp",
    to: "/rehab",
    links: [
      { label: "입원재활", to: "/rehab" },
      { label: "암 면역 클리닉", to: "/cancer" },
    ],
  },
  {
    no: "03",
    title: "피부·미용 클리닉",
    copy: "모든 시술 가격을 홈페이지에 공개합니다",
    img: "/hospital-interior/Skin-Treatment-Center-(2).webp",
    to: "/skin/toning",
    links: [
      { label: "레이저토닝", to: "/skin/toning" },
      { label: "리프팅", to: "/skin/lifting" },
      { label: "홍조·여드름·모공", to: "/skin/acne" },
      { label: "스킨부스터", to: "/skin/booster" },
      { label: "보톡스", to: "/skin/botox" },
      { label: "제모", to: "/skin/hair-removal" },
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
      <div>
        <span>점심시간</span>
        <strong>없음</strong>
      </div>
      <div>
        <span>입원 병동</span>
        <strong>365일</strong>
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
