import { forwardRef, useRef } from "react";
import styles from "./hospitalPicture.module.scss";

const Images: { src: string; alt: string }[] = [
  { src: "/hospital-interior/Lobby-(2).webp", alt: "로비" },
  { src: "/hospital-interior/Two-Person-Room-2-3-2.webp", alt: "2인 병실" },
  { src: "/hospital-interior/7th-Floor-(2).webp", alt: "7층 병동" },
  { src: "/hospital-interior/7th-Floor-(3).webp", alt: "7층 병동" },
  { src: "/hospital-interior/Physical-Therapy-Room.webp", alt: "물리치료실" },
  { src: "/hospital-interior/Exercise-Therapy-Room.webp", alt: "운동치료실" },
  { src: "/hospital-interior/Consultation-Room-(1).webp", alt: "진료실" },
  { src: "/hospital-interior/Consultation-Room-(3).webp", alt: "진료실" },
  {
    src: "/hospital-interior/Skin-Treatment-Center-(1).webp",
    alt: "피부 시술실",
  },
  {
    src: "/hospital-interior/Skin-Treatment-Center-(4).webp",
    alt: "피부 시술실",
  },
  {
    src: "/hospital-interior/Skin-Treatment-Center-(5).webp",
    alt: "피부 시술실",
  },
  { src: "/hospital-interior/Powder-Room-(2).webp", alt: "파우더룸" },
  { src: "/hospital-interior/Lobby-(4).webp", alt: "로비" },
  { src: "/hospital-interior/Hallway.webp", alt: "복도" },
  { src: "/hospital-interior/Service-Table.webp", alt: "서비스 테이블" },
];

export const HospitalPicturePage = forwardRef<HTMLDivElement, object>(
  (_, ref) => {
    const track = useRef<HTMLUListElement>(null);
    const move = (dir: number) => {
      const el = track.current;
      if (!el) return;
      el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
    };
    return (
      <section className={styles.container} ref={ref}>
        <div className={styles.head}>
          <div>
            <span className={styles.eyebrow}>INTERIOR</span>
            <h2 className={styles.title}>병원 내부</h2>
            <p className={styles.desc}>
              로비부터 병실, 재활 공간, 피부 시술실까지 실제 공간입니다.
            </p>
          </div>
          <div className={styles.nav}>
            <button
              type="button"
              aria-label="이전 사진"
              onClick={() => move(-1)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="다음 사진"
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
        </div>
        <ul className={styles.track} ref={track}>
          {Images.map((im, i) => (
            <li key={i}>
              <img src={im.src} alt={im.alt} loading="lazy" />
              <span>{im.alt}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  },
);
