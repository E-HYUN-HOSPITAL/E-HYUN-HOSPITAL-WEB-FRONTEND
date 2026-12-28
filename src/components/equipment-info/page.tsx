import styles from "./equipmentInfo.module.scss";
import { forwardRef, useState } from "react";

type Eq = { name: string; eng: string; img?: string };

const DATA: Record<"skin" | "pain", Eq[]> = {
  skin: [
    {
      name: "인모드",
      eng: "InMode FX · Forma",
      img: "/equipments/clean/inmode.webp",
    },
    { name: "포텐자", eng: "Potenza", img: "/equipments/clean/potenza.webp" },
    {
      name: "올리지오",
      eng: "Oligio",
      img: "/equipments/dermatology/올리지오.webp",
    },
    {
      name: "슈링크 유니버스",
      eng: "Shurink Universe",
      img: "/equipments/dermatology/shrink_universe.webp",
    },
    {
      name: "피코플러스",
      eng: "PicoPlus",
      img: "/equipments/clean/picoplus.webp",
    },
    {
      name: "헐리우드 스펙트라",
      eng: "Hollywood Spectra",
      img: "/equipments/clean/hollywood.webp",
    },
    {
      name: "클라리티2",
      eng: "Clarity II",
      img: "/equipments/clean/clarity2.webp",
    },
    {
      name: "더마샤인프로",
      eng: "Derma Shine Pro",
      img: "/equipments/dermatology/dermashinepro.png",
    },
    {
      name: "인소닉 물방울리프팅",
      eng: "Insonic",
      img: "/equipments/clean/insonic.webp",
    },
    {
      name: "아쿠아필",
      eng: "AquaPeel",
      img: "/equipments/clean/aquapeel.webp",
    },
    { name: "케어7", eng: "Care7", img: "/equipments/clean/care7.webp" },
  ],
  pain: [
    {
      name: "삼성 초음파 V7",
      eng: "Samsung Medison V7",
      img: "/equipments/clean/v7.webp",
    },
    {
      name: "X-ray",
      eng: "Digital Radiography",
      img: "/equipments/western_medicine/xr.webp",
    },
    {
      name: "C-arm",
      eng: "C-arm Fluoroscopy",
      img: "/equipments/clean/c-arm.webp",
    },
    {
      name: "무릎 CPM",
      eng: "Knee CPM",
      img: "/equipments/western_medicine/KneeCPM_1.webp",
    },
    {
      name: "어깨 CPM",
      eng: "CARETECH Shoulder CPM",
      img: "/equipments/clean/shoulder-cpm.webp",
    },
    {
      name: "체외충격파",
      eng: "ESWT",
      img: "/equipments/western_medicine/체외충격파치료기.webp",
    },
    {
      name: "터보싸소",
      eng: "Turbo SSASO",
      img: "/equipments/western_medicine/터보싸소_다이얼.webp",
    },
    {
      name: "크라이오테라피",
      eng: "Cryotherapy",
      img: "/equipments/clean/cryomaster.webp",
    },
    {
      name: "페인스크램블러",
      eng: "Pain Scrambler",
      img: "/equipments/clean/pain-scrambler.webp",
    },
    {
      name: "간섭파 치료기",
      eng: "Interferential Current",
      img: "/equipments/clean/interference.webp",
    },
    {
      name: "전기침 치료기",
      eng: "Electro-acupuncture",
      img: "/equipments/clean/electro-acupuncture.webp",
    },
  ],
};

export const EquipmentInfo = forwardRef<HTMLDivElement, object>((_, ref) => {
  const [tab, setTab] = useState<"skin" | "pain">("skin");

  return (
    <section className={styles.container} ref={ref}>
      <div className={styles.inner}>
        <span className={styles.eyebrow}>EQUIPMENT</span>
        <h2 className={styles.title}>장비 소개</h2>
        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "skin"}
            className={tab === "skin" ? `${styles.on} ${styles.onSkin}` : ""}
            onClick={() => setTab("skin")}
          >
            피부·미용
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "pain"}
            className={tab === "pain" ? styles.on : ""}
            onClick={() => setTab("pain")}
          >
            통증·재활
          </button>
        </div>
        <ul className={styles.grid}>
          {DATA[tab].map((eq) => (
            <li key={eq.name} className={styles.card}>
              <div className={styles.img}>
                {eq.img ? (
                  <img src={eq.img} alt={eq.name} loading="lazy" />
                ) : (
                  <span>{eq.eng}</span>
                )}
              </div>
              <strong>{eq.name}</strong>
              <em>{eq.eng}</em>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
