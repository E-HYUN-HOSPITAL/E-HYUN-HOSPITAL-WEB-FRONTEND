import { forwardRef } from "react";

import { ToolBar } from "../common/toolBar/ToolBar";
import styles from "./routeToCome.module.scss";
import { trackPhoneClick } from "../../lib/track";

export const RouteToComePage = forwardRef<HTMLDivElement, object>((_, ref) => {
  return (
    <div className={styles.container} ref={ref}>
      <div className={styles.content}>
        <div className={styles.mapBox}>
          <img
            src="/clinic/parking-map.webp"
            alt="주차 안내 모식도 — 가람주차장, 건물 지하주차장, 산동 우항공영주차장"
            className={styles.mapImg}
            loading="lazy"
          />
          <a
            href="https://naver.me/5HrMQWVL"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapBtn}
          >
            네이버 지도에서 길찾기 →
          </a>
        </div>

        <div className={styles.infoContainer}>
          <h2 className={styles.title}>Location</h2>
          <p className={styles.address}>
            경상북도 구미시 산동읍 신당1로3길 3, 6F 7F
          </p>
          <p className={styles.tel}>
            <a
              href="tel:054-471-2000"
              onClick={trackPhoneClick}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              T. 054-471-2000
            </a>
          </p>

          <div className={styles.hours}>
            <h3>진료 시간</h3>
            <ul>
              <li>
                <span>평일</span>
                <span>AM 09:00 ~ PM 20:00</span>
              </li>
              <li>
                <span>주말 및 공휴일</span>
                <span>AM 09:00 ~ PM 15:00</span>
              </li>
              <li>
                <span>점심시간</span>
                <span>점심시간 없이 진료합니다</span>
              </li>
            </ul>
          </div>

          <div className={styles.parking}>
            <h3>주차장</h3>
            <p> 가람주차장, 우항공원 주차장, 건물 지하주차장 지원합니다</p>
          </div>
          <p className={styles.notice}>
            {/* TODO(원장님 확인): 주차 지원 시간 (기존 문구: 외래 최대 2시간 / 주차안내 이미지: 최대 3시간) */}
            *입원환자 당일무료 / 외래환자 최대 3시간 무료
          </p>
        </div>
      </div>
      <ToolBar />
    </div>
  );
});
