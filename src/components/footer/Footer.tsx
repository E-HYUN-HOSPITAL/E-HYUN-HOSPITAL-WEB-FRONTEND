import { ImageBtn } from "../common/imageBtn/ImageBtn";
import styles from "./footer.module.scss";
import { trackPhoneClick } from "../../lib/track";
import { LangSwitch } from "../intl/IntlPage";

export const Footer = () => {
  return (
    <div className={styles.container}>
      <div className={styles.iconBar}>
        <img src="/logo_ehyun.png" alt="로고" />
      </div>
      <div className={styles.underline}></div>
      <div className={styles.infoBox}>
        <div className={styles.nameAndIcons}>
          <div className={styles.hospitalName}>이현한방병원</div>
          <div className={styles.icons}>
            <ImageBtn
              url="/blog_icon.svg"
              onClick={() =>
                window.open("https://blog.naver.com/ehyunhospital", "_blank")
              }
            />
            <ImageBtn
              url="/map_icon.svg"
              onClick={() => window.open("https://naver.me/5HrMQWVL", "_blank")}
            />
            <ImageBtn
              url="/insta_icon.svg"
              onClick={() =>
                window.open("https://www.instagram.com/ehyun_gumi", "_blank")
              }
            />
          </div>
        </div>
        <div className={styles.address}>
          경상북도 구미시 산동읍 신당1로 3길 3, 6F 7F
        </div>
        <div className={styles.otherInfo}>
          대표 : 이연진 | 사업자등록번호 : 686-26-02248
        </div>
        <div className={styles.otherInfo}>
          <a
            href="tel:054-471-2000"
            onClick={trackPhoneClick}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            T. 054-471-2000
          </a>
        </div>
        <div className={styles.otherInfo} style={{ marginTop: "0.8rem" }}>
          <LangSwitch />
        </div>
      </div>
    </div>
  );
};
