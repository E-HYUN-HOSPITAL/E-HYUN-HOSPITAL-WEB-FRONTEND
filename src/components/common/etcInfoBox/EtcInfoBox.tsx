import { ImageBtn } from "../imageBtn/ImageBtn";
import styles from "./etcInfoBox.module.scss";

export const EtcInfoBox = () => {
  return (
    <div className={styles.container}>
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
  );
};
