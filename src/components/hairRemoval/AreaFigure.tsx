import {
  AREA_SHAPES,
  HAIR_IMG,
  IMG_SIZE,
  type Area,
  type View,
} from "../../data/hair-removal";
import styles from "./hairRemoval.module.scss";

type Props = { gender: "women" | "men"; view: View; areas: Area[] };

/** 모델 사진 위에 선택한 부위를 칠해서 보여준다 */
export const AreaFigure = ({ gender, view, areas }: Props) => {
  const shapes = areas
    .map((a) => AREA_SHAPES[gender][a])
    .filter((s) => s && s.view === view)
    .flatMap((s) => s!.shapes);

  return (
    <div className={styles.figureBox}>
      <img src={HAIR_IMG(gender, view)} alt="" />
      <svg
        viewBox={`0 0 ${IMG_SIZE[view].w} ${IMG_SIZE[view].h}`}
        className={styles.overlay}
        aria-hidden
      >
        {/* 겹치는 부분이 진해지지 않게 그룹 전체에 투명도 */}
        <g className={styles.hlGroup}>
          {shapes.map((s, i) =>
            "e" in s ? (
              <ellipse
                key={i}
                cx={s.e[0]}
                cy={s.e[1]}
                rx={s.e[2]}
                ry={s.e[3]}
                className={styles.hl}
              />
            ) : "l" in s ? (
              <line
                key={i}
                x1={s.l[0]}
                y1={s.l[1]}
                x2={s.l[2]}
                y2={s.l[3]}
                strokeWidth={s.l[4]}
                className={styles.hlLine}
              />
            ) : (
              <path key={i} d={s.p} className={styles.hl} />
            ),
          )}
        </g>
      </svg>
    </div>
  );
};
