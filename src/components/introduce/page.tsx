import { ToolBar } from "../common/toolBar/ToolBar";
import { forwardRef } from "react";
import styles from "./introduce.module.scss";

export const IntroducePage = forwardRef<HTMLDivElement, object>((_, ref) => {
  return (
    <div className={styles.container} ref={ref}>
      <div className={styles.intro}>
        <h3 className={styles.subtitle}>E-HYUN HOSPITAL</h3>
        <h1 className={styles.title}>이현한방병원을 소개합니다</h1>
        <p className={styles.lead}>
          아픈 곳은 보면서 치료하고, 회복은 끝까지 곁에서 돕고,
          <br className={styles.br} /> 피부는 가격부터 투명하게.
        </p>
        <p className={styles.desc}>
          이현한방병원은 한의사와 의사가 함께 진료하는 구미 산동의 병원입니다.
          통증은 X-ray와 초음파로 원인을 직접 확인한 뒤 치료하고, 교통사고·수술
          후 회복이 필요한 분께는 식사와 재활 환경을 갖춘 입원 병동을
          운영합니다.
        </p>
        <p className={styles.desc}>
          피부·미용 클리닉은 모든 시술 가격을 홈페이지에 공개하고, 피부 상태에
          꼭 필요한 시술만 안내합니다. 평일 저녁 8시까지, 주말·공휴일에도
          점심시간 없이 진료합니다.
        </p>
        <ul className={styles.keys}>
          <li>
            <strong>통증</strong>
            <span>초음파 · X-ray 확인 진료</span>
          </li>
          <li>
            <strong>입원재활</strong>
            <span>식사 · CPM · 365일 병동</span>
          </li>
          <li>
            <strong>피부·미용</strong>
            <span>전 시술 가격 공개</span>
          </li>
        </ul>
      </div>
      <div className={styles.images}>
        <div className={styles.imageCard}>
          <img
            src="/hospital-interior/intro_img1.png"
            alt="7층 병동"
            loading="lazy"
          />
          <span>7층 병동</span>
        </div>
        <div className={styles.imageCard}>
          <img
            src="/hospital-interior/intro_img2.png"
            alt="레이저 집중치료실"
            loading="lazy"
          />
          <span>레이저 집중치료실</span>
        </div>
      </div>
      <ToolBar />
    </div>
  );
});
