import { Link } from "react-router-dom";
import { ToolBar } from "../common/toolBar/ToolBar";
import styles from "./mainPage.module.scss";

const HERO = [
  {
    src: "/clinic/hero-spine.webp",
    to: "/pain",
    label: "통증 · 척추",
    alt: "비수술 척추질환 치료는 산동 이현한방병원 · 교통사고후유증 · 목 허리디스크 · 수술 후 재활 · 365일 진료 입원실 운영",
  },
  {
    src: "/clinic/hero-cancer-meal.webp",
    to: "/rehab",
    label: "입원 재활",
    alt: "여성암 수술 후 재활 · 입원 식단 · 한의학 의학 협력 진료 산동 이현한방병원",
  },
  {
    src: "/clinic/hero-skin.webp",
    to: "/skin/hair-removal",
    label: "피부 · 미용",
    alt: "레이저제모 · 색소침착 · 피부시술 산동 이현한방병원",
  },
];

export const MainPageComponent = () => {
  return (
    <div className={styles.container}>
      {/* 모바일 첫 화면: 심의 받은 대문 이미지 3장(원본 그대로) */}
      <div className={styles.mobileHero}>
        <img
          src="/clinic/hero-spine.webp"
          alt="비수술 척추질환 치료는 산동 이현한방병원 · 교통사고후유증 · 목 허리디스크 · 수술 후 재활 · 365일 진료 입원실 운영"
          width={1159}
          height={1358}
          fetchPriority="high"
        />
        <img
          src="/clinic/hero-cancer-meal.webp"
          alt="여성암 수술 후 재활 · 입원 식단 · 한의학 의학 협력 진료 산동 이현한방병원"
          width={1147}
          height={1372}
          loading="lazy"
        />
        <img
          src="/clinic/hero-skin.webp"
          alt="레이저제모 · 색소침착 · 피부시술 산동 이현한방병원"
          width={1254}
          height={1254}
          loading="lazy"
        />
      </div>
      {/* PC 첫 화면: 같은 대문 이미지 3장을 가로로 나란히 */}
      <div className={styles.desktopHero}>
        <div className={styles.heroRow}>
          {HERO.map((h) => (
            <Link key={h.src} to={h.to} className={styles.heroCard}>
              <img src={h.src} alt={h.alt} />
              <span className={styles.heroLabel}>
                {h.label} <em>바로가기 →</em>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <ToolBar />
    </div>
  );
};
