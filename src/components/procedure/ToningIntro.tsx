import { Link } from "react-router-dom";
import styles from "./categoryCards.module.scss";

/** 미백·기미·홍조·잡티: 미라쥬3D 정밀분석 + 시그니처 토닝 스펙트럼 */
export const ToningIntro = () => (
  <>
    <section className={styles.analysis}>
      <div className={`${styles.inner} ${styles.analysisInner}`}>
        <img
          src="/equipments/clean/mirage-pigment-4.webp"
          alt="미라쥬3D 피부 분석 화면 (자연광 · 색소 · UV · 증강 레드)"
        />
        <div>
          <img
            className={styles.mirageDevice}
            src="/equipments/clean/mirage3d.webp"
            alt="미라쥬3D 피부 분석기"
          />
          <span className={styles.eyebrowDark}>3D SKIN ANALYSIS</span>
          <h2 className={styles.concernTitle}>
            눈에 보이는 게 전부가 아닙니다
          </h2>
          <p className={styles.concernLead}>
            미라쥬3D로 얼굴 전체를 촬영해 <b>색소 분포</b>, 아직 겉으로 올라오지
            않은 <b>잠재 색소(UV)</b>, <b>붉은기 · 혈관(증강 레드)</b>을 따로
            나눠 봅니다. 색소가 어느 깊이에, 어디에 몰려 있는지 확인한 뒤
            레이저와 출력을 정합니다.
          </p>
          <ul className={styles.analysisList}>
            <li>색소 분석: 기미 · 잡티 · ABNOM 분포</li>
            <li>UV 분석: 자외선 손상 · 앞으로 올라올 잠재 색소</li>
            <li>증강 레드: 홍조 · 모세혈관 · 염증</li>
          </ul>
          <p className={styles.analysisNote}>
            * 실제 원장 본인의 미라쥬3D 촬영 화면입니다.
          </p>
        </div>
      </div>
    </section>

    <section className={`${styles.inner} ${styles.spectrumWrap}`}>
      <span className={styles.eyebrowDark}>SIGNATURE TONING</span>
      <h2 className={styles.concernTitle}>이현 시그니처 토닝</h2>
      <p className={styles.concernLead}>
        한 번 잡으면 오래 갑니다. 색소부터 붉은기까지, 피부에 필요한 레이저를
        골라 조합합니다.
      </p>
      <div className={styles.spectrum}>
        <Link to="/skin/toning/pico" className={styles.specBox}>
          <span className={styles.specTag}>집중 케어</span>
          <strong>피코토닝</strong>
          <small>피코플러스</small>
        </Link>
        <div className={`${styles.specBox} ${styles.specMid}`}>
          <span className={styles.specTag}>집중 케어</span>
          <strong>레이저토닝</strong>
          <div className={styles.specChips}>
            <Link to="/skin/toning/laser">토닝</Link>
            <Link to="/skin/toning/laser">PTP</Link>
            <Link to="/skin/toning/laser">Q4</Link>
          </div>
          <small>헐리우드 스펙트라</small>
        </div>
        <Link to="/skin/toning/laser" className={styles.specBox}>
          <span className={styles.specTag}>유지 관리</span>
          <strong>제네시스 · 홍조</strong>
          <small>클라리티2</small>
        </Link>
      </div>
      <div className={styles.specArrow} aria-hidden />
      <div className={styles.specEnds}>
        <p>
          피부톤 개선
          <br />
          기미 · 잡티 개선
        </p>
        <p>
          붉은기 개선
          <br />
          탄력 · 모공
          <br />
          피부결 개선
        </p>
      </div>
    </section>
  </>
);
