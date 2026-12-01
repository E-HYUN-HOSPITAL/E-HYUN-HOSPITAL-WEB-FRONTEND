import type { Area, Region } from "../../data/hair-removal";
import styles from "./hairRemoval.module.scss";

// 부위 안내용 단순 선 그림. 선택된 영역만 색이 칠해진다.
// (원장님이 모델 이미지를 주시면 배경 그림만 교체)

type Props = { region: Region; active: Area[] };

const on = (active: Area[], a: Area) =>
  active.includes(a) ? styles.areaOn : styles.area;

const mirror = (d: string) =>
  d.replace(
    /(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,
    (_, x, y) => `${200 - +x} ${y}`,
  );

const Face = ({ active }: { active: Area[] }) => (
  <svg viewBox="0 0 200 230" className={styles.figure} aria-hidden>
    {/* 칠해지는 영역 */}
    <path
      className={on(active, "beard")}
      d="M42 108 Q44 162 100 180 Q156 162 158 108 Q142 126 124 128 Q112 120 100 124 Q88 120 76 128 Q58 126 42 108 Z"
    />
    <ellipse
      className={on(active, "glabella")}
      cx="100"
      cy="80"
      rx="8"
      ry="9"
    />
    <ellipse
      className={on(active, "cheeks")}
      cx="66"
      cy="118"
      rx="14"
      ry="18"
    />
    <ellipse
      className={on(active, "cheeks")}
      cx="134"
      cy="118"
      rx="14"
      ry="18"
    />
    <ellipse
      className={on(active, "philtrum")}
      cx="100"
      cy="133"
      rx="11"
      ry="6"
    />
    <ellipse className={on(active, "chin")} cx="100" cy="166" rx="20" ry="9" />
    {/* 선 */}
    <g className={styles.line}>
      <ellipse cx="100" cy="100" rx="60" ry="80" />
      <ellipse cx="38" cy="106" rx="7" ry="15" />
      <ellipse cx="162" cy="106" rx="7" ry="15" />
      <path d="M80 174 L78 218 M120 174 L122 218" />
      <path d="M68 78 Q80 71 92 77 M108 77 Q120 71 132 78" />
      <ellipse cx="80" cy="92" rx="8" ry="3.5" />
      <ellipse cx="120" cy="92" rx="8" ry="3.5" />
      <path d="M100 94 L96 120 Q100 124 104 120" />
      <path d="M86 145 Q100 140 114 145 Q100 153 86 145 Z" />
    </g>
  </svg>
);

const L = {
  upperArm: "M68 72 L56 74 L46 150 L60 152 Z",
  forearm: "M46 150 L60 152 L53 214 L40 212 Z",
  thigh: "M68 200 L98 206 L94 286 L72 286 Z",
  calf: "M72 286 L94 286 L90 364 L76 364 Z",
};

const Body = ({ region, active }: Props) => {
  const both = (a: Area, d: string) => (
    <>
      <path className={on(active, a)} d={d} />
      <path className={on(active, a)} d={mirror(d)} />
    </>
  );
  const vb = region === "lower" ? "0 180 200 215" : "0 0 200 250";
  return (
    <svg viewBox={vb} className={styles.figure} aria-hidden>
      {both("upperArm", L.upperArm)}
      {both("forearm", L.forearm)}
      {both("thigh", L.thigh)}
      {both("calf", L.calf)}
      <ellipse className={on(active, "hand")} cx="46" cy="227" rx="8" ry="12" />
      <ellipse
        className={on(active, "hand")}
        cx="154"
        cy="227"
        rx="8"
        ry="12"
      />
      <ellipse className={on(active, "foot")} cx="82" cy="374" rx="12" ry="7" />
      <ellipse
        className={on(active, "foot")}
        cx="118"
        cy="374"
        rx="12"
        ry="7"
      />
      <ellipse className={on(active, "armpit")} cx="71" cy="84" rx="5" ry="9" />
      <ellipse
        className={on(active, "armpit")}
        cx="129"
        cy="84"
        rx="5"
        ry="9"
      />
      <ellipse
        className={on(active, "chest")}
        cx="100"
        cy="104"
        rx="25"
        ry="13"
      />
      <rect
        className={on(active, "belly")}
        x="94"
        y="132"
        width="12"
        height="62"
        rx="6"
      />
      <g className={styles.line}>
        <circle cx="100" cy="36" r="20" />
        <path d="M93 55 L93 66 M107 55 L107 66" />
        <path d="M70 70 Q100 62 130 70 L134 200 Q100 210 66 200 Z" />
        <path d={L.upperArm} />
        <path d={mirror(L.upperArm)} />
        <path d={L.forearm} />
        <path d={mirror(L.forearm)} />
        <ellipse cx="46" cy="227" rx="8" ry="12" />
        <ellipse cx="154" cy="227" rx="8" ry="12" />
        <path d={L.thigh} />
        <path d={mirror(L.thigh)} />
        <path d={L.calf} />
        <path d={mirror(L.calf)} />
        <ellipse cx="82" cy="374" rx="12" ry="7" />
        <ellipse cx="118" cy="374" rx="12" ry="7" />
      </g>
    </svg>
  );
};

export const BodyMap = ({ region, active }: Props) =>
  region === "face" ? (
    <Face active={active} />
  ) : (
    <Body region={region} active={active} />
  );
