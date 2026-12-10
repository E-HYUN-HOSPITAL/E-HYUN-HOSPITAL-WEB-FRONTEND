import styles from "./promise.module.scss";

const PROMISES = [
  {
    no: "01",
    title: "보면서 진료합니다",
    desc: "통증은 X-ray와 초음파로 원인을 확인하고, 환자분과 화면을 함께 보며 설명드립니다.",
  },
  {
    no: "02",
    title: "가격을 숨기지 않습니다",
    desc: "피부·미용 시술 가격은 모두 홈페이지에 공개합니다. 상담 후 예상하지 못한 비용이 생기지 않게 하겠습니다.",
  },
  {
    no: "03",
    title: "회복의 시간을 함께합니다",
    desc: "입원 환자분의 식사와 재활 환경에 가장 공을 들입니다. 무릎·어깨 CPM과 암환자식까지 준비했습니다.",
  },
  {
    no: "04",
    title: "기다리지 않게 하겠습니다",
    desc: "평일 저녁 8시까지, 주말·공휴일에도 점심시간 없이 진료합니다. 외래·입원·미용시술 모두 365일입니다. 단, 의사 진료가 필요한 마운자로·C-arm 신경차단술·보톡스는 평일 09:30~18:30에 가능합니다.",
  },
];

export const PromisePage = () => {
  return (
    <section className={styles.container}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>OUR PROMISE</span>
        <h2 className={styles.title}>환자분께 드리는 약속</h2>
        <ol className={styles.list}>
          {PROMISES.map((p) => (
            <li key={p.no}>
              <span className={styles.no}>{p.no}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
