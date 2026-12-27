import { useEffect, useState } from "react";
import { Link } from "../../lib/Link";
import { CONTACT } from "../../data/contact";
import { setSeo } from "../../lib/seo";
import { FaqSchema } from "../common/faq/Faq";
import { SKIN_CAUTIONS_BASE } from "../../data/clinic-pages";
import {
  AREA_MAP,
  AREA_SHAPES,
  DEFAULT_VIEW,
  DEVICE_SPECS,
  HAIR_TYPES,
  INFO,
  PREP,
  QNA,
  RECOMMEND,
  REGION_LABEL,
  STEPS,
  type Region,
} from "../../data/hair-removal";
import {
  SKIN_CATEGORIES,
  discountRate,
  showRegular,
} from "../../data/skin-procedures";
import { AreaFigure } from "./AreaFigure";
import { Header } from "../common/headers/Header";
import { ToolBar } from "../common/toolBar/ToolBar";
import { Footer } from "../footer/Footer";

const dummyRefs = {
  introduce: { current: null },
  doctor: { current: null },
  equipment: { current: null },
  hospital: { current: null },
  noncovered: { current: null },
  route: { current: null },
};
import styles from "./hairRemoval.module.scss";
import { trackKakaoClick, trackNaverBookingClick } from "../../lib/track";

type Gender = "women" | "men";
const REGIONS: Region[] = ["face", "upper", "lower"];

const num = (v: string) => Number(v.replace(/[^\d]/g, "")) || 0;
const fmt = (n: number) => n.toLocaleString("ko-KR");

const NAV = [
  { id: "price", label: "가격" },
  { id: "area", label: "부위" },
  { id: "detail", label: "시술정보" },
  { id: "device", label: "장비" },
  { id: "qna", label: "Q&A" },
  { id: "care", label: "주의사항" },
];

export const HairRemovalPage = ({ initial }: { initial?: Gender }) => {
  const cat = SKIN_CATEGORIES.find((c) => c.slug === "hair-removal")!;
  const [gender, setGender] = useState<Gender>(initial ?? "women");
  const proc = cat.procedures.find((p) => p.slug === gender)!;
  const headers = proc.eventHeaders ?? [];
  const rows = proc.events ?? [];

  // 가격표 탭
  const [tab, setTab] = useState<Region | "all">("all");
  const shown = rows.filter(
    (r) => tab === "all" || AREA_MAP[r.name]?.region === tab,
  );

  // 부위 안내
  const [mapRegion, setMapRegion] = useState<Region>("face");
  const mapItems = rows.filter((r) => AREA_MAP[r.name]?.region === mapRegion);
  const [picked, setPicked] = useState<string>("");
  useEffect(() => setPicked(mapItems[0]?.name ?? ""), [gender, mapRegion]); // eslint-disable-line react-hooks/exhaustive-deps
  const pickedRow = rows.find((r) => r.name === picked);
  // 손처럼 다른 사진에서 보이는 부위면 그 사진으로
  const firstArea = AREA_MAP[picked]?.areas[0];
  const figView =
    (firstArea && AREA_SHAPES[gender][firstArea]?.view) ||
    DEFAULT_VIEW[mapRegion];

  useEffect(() => {
    setSeo(
      "레이저 제모",
      "여성·남성 부위별 레이저 제모. 클라리티2 냉각 기능과 함께 진행합니다.",
    );
    window.scrollTo(0, 0);
  }, []);

  const GenderToggle = () => (
    <div className={styles.gender}>
      {(["women", "men"] as Gender[]).map((g) => (
        <button
          key={g}
          className={gender === g ? styles.on : ""}
          onClick={() => setGender(g)}
        >
          {g === "women" ? "여성" : "남성"}
        </button>
      ))}
    </div>
  );

  return (
    <div className={styles.page}>
      <Header
        sectionRefs={dummyRefs}
        activeSection=""
        handleScroll={() => {}}
      />
      {/* 1. 대표 배너: 사진이 먼저 */}
      <section className={styles.heroPhoto}>
        <div className={styles.heroPhotoInner}>
          <div className={styles.heroImg}>
            <img
              src="/equipments/clean/hair-hero.webp"
              alt="클라리티2 레이저 제모"
              className={styles.heroCover}
            />
          </div>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>LASER HAIR REMOVAL</span>
            <h1>레이저 제모</h1>
            <p className={styles.heroSub}>
              클라리티2 · 755nm / 1064nm 듀얼 파장
            </p>
            <ul className={styles.hooks}>
              <li className={styles.hookMain}>[제모 3대장 클라리티2]</li>
              <li>냉각가스는 아끼지 않고 매번 최대로</li>
              <li>부위마다, 털마다 다르게 맞춥니다</li>
              <li>고객이 OK할 때까지 꼼꼼하게</li>
            </ul>
            <div className={styles.heroPrice}>
              <span>첫 시술 EVENT</span>
              <strong>4,900원~</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 한 줄 소개 */}
      <section className={styles.inner}>
        <div className={styles.introBox}>
          <h2>[클라리티2] 부위·털 맞춤 레이저 제모</h2>
          <p>
            같은 부위라도 털의 굵기와 색, 피부톤에 따라 맞는 세팅이 다릅니다.
            이현한방병원은 시술 부위를 직접 확인하고, 시술 중에도 피부 반응을
            보면서 출력과 쿨링을 조절합니다.
          </p>
          <ul>
            <li>* 모든 가격 VAT 별도</li>
            <li>* 첫 시술 EVENT는 1인 1회 한정</li>
            <li>* 시술 부위는 미리 면도하고 오세요</li>
          </ul>
        </div>
      </section>

      {/* 3. 고정 탭 */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 4. 가격 */}
      <section id="price" className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>PRICE</span>
          <h2>가격</h2>
        </div>
        <GenderToggle />

        {proc.first && (
          <div className={styles.firstWrap}>
            {proc.first.map((f) => (
              <div key={f.name} className={styles.firstCard}>
                <span className={styles.badge}>첫 시술 EVENT</span>
                <h3>
                  {proc.name.replace(" 제모", "")} {f.name} 1회
                  {f.sub && <small> ({f.sub})</small>}
                </h3>
                <p className={styles.limit}>★ 1인 1회 한정</p>
                <div className={styles.priceLine}>
                  <strong>{f.price}원</strong>
                  {showRegular(f.regular, f.price) && (
                    <>
                      <s>{f.regular}원</s>
                      <em>{discountRate(f.regular, f.price)}%</em>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <h3 className={styles.subTitle}>[EVENT] 부위별 가격</h3>
        <div className={styles.chips}>
          {(["all", ...REGIONS] as const).map((r) => (
            <button
              key={r}
              className={tab === r ? styles.on : ""}
              onClick={() => setTab(r)}
            >
              {r === "all" ? "전체" : REGION_LABEL[r]}
            </button>
          ))}
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>부위</th>
                {headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.name}>
                  <th>
                    {r.name}
                    {r.sub && <small>{r.sub}</small>}
                  </th>
                  {r.prices.map((p, i) => {
                    const n = parseInt(headers[i]) || 1;
                    return (
                      <td key={i}>
                        {p === "-" ? (
                          <span className={styles.na}>-</span>
                        ) : (
                          <>
                            {p}
                            {n > 1 && (
                              <small>회당 {fmt(Math.round(num(p) / n))}</small>
                            )}
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>단위: 원 · VAT 별도</p>
      </section>

      {/* 5. 부위 안내 */}
      <section id="area" className={`${styles.section} ${styles.soft}`}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className={styles.tag}>TREATMENT AREA</span>
            <h2>제모 부위 안내</h2>
            <p>부위를 누르면 시술 범위와 가격이 표시됩니다.</p>
          </div>
          <div className={styles.mapBox}>
            <div className={styles.mapFigure}>
              <AreaFigure
                gender={gender}
                view={figView}
                areas={AREA_MAP[picked]?.areas ?? []}
              />
            </div>
            <div className={styles.mapSide}>
              <GenderToggle />
              <div className={styles.segment}>
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    className={mapRegion === r ? styles.on : ""}
                    onClick={() => setMapRegion(r)}
                  >
                    {REGION_LABEL[r]}
                  </button>
                ))}
              </div>
              <div className={styles.areaChips}>
                {mapItems.map((r) => (
                  <button
                    key={r.name}
                    className={picked === r.name ? styles.on : ""}
                    onClick={() => setPicked(r.name)}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              {pickedRow && (
                <div className={styles.pickedPrice}>
                  <strong>
                    {pickedRow.name}
                    {pickedRow.sub && <small> {pickedRow.sub}</small>}
                  </strong>
                  <ul>
                    {headers.map((h, i) => (
                      <li key={h}>
                        <span>{h}</span>
                        <b>
                          {pickedRow.prices[i] === "-"
                            ? "-"
                            : `${pickedRow.prices[i]}원`}
                        </b>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 시술 상세 */}
      <section id="detail" className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>TREATMENT DETAIL</span>
          <h2>털에 맞춰 설계합니다</h2>
          <p>
            제모는 많이 쏘는 것보다 <b>어디에, 어떻게</b> 쏘느냐가 중요합니다.
            <br />
            부위를 놓치면 남는 털이 생기고, 세팅이 맞지 않으면 자극이 커집니다.
          </p>
        </div>
        <div className={styles.hairTypes}>
          {HAIR_TYPES.map((h) => (
            <div key={h.type}>
              <span>{h.type}</span>
              <p>{h.how}</p>
            </div>
          ))}
        </div>
        <ol className={styles.steps}>
          {STEPS.map((s, i) => (
            <li key={s.when}>
              <span className={styles.stepNo}>{i + 1}</span>
              <div>
                <b>{s.when}</b>
                <p>{s.what}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.infoGrid}>
          {INFO.map((i) => (
            <div key={i.label}>
              <span>{i.label}</span>
              <b>{i.title}</b>
              <p>{i.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. 장비 */}
      <section id="device" className={`${styles.section} ${styles.dark}`}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className={styles.tag}>EQUIPMENT</span>
            <h2>제모 3대장, 클라리티2</h2>
            <p>
              레이저 제모 3대장으로 꼽히는 젠틀맥스 · 아포지 · 클라리티2.
              <br />
              이현한방병원은 클라리티2로 시술합니다.
            </p>
          </div>
          <div className={styles.deviceRow}>
            <img src="/equipments/clean/clarity2.webp" alt="클라리티2" />
            <ul className={styles.devicePoints}>
              <li>
                <b>냉각가스는 아끼지 않고, 매번 최대로</b>
                냉각가스는 소모품이지만, 통증을 줄이기 위해 시술할 때마다 항상
                최대로 틀어 사용합니다.
              </li>
              <li>
                <b>두 가지 쿨링</b>
                레이저 직전에 냉각가스를 뿌리는 방식과 찬 바람 방식을 모두 쓸 수
                있어, 부위와 민감도에 맞춰 고릅니다.
              </li>
              <li>
                <b>듀얼 파장</b>
                755nm와 1064nm를 한 장비에서 바꿔 가며 털과 피부톤에 맞춥니다.
              </li>
              <li>
                <b>최대 25mm 스팟</b>
                넓은 부위도 빠르게 진행합니다.
              </li>
              <li>
                <b>원장이 직접 받아보고 고른 장비</b>
              </li>
            </ul>
          </div>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.specTable}`}>
              <thead>
                <tr>
                  <th />
                  {DEVICE_SPECS.headers.map((h, i) => (
                    <th key={h} className={i === 0 ? styles.ours : ""}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DEVICE_SPECS.rows.map((r) => (
                  <tr key={r.label}>
                    <th>{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={i} className={i === 0 ? styles.ours : ""}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            ※ 제조사·인허가 공개 자료 기준이며, 모델·옵션에 따라 다를 수
            있습니다.
          </p>
        </div>
      </section>

      {/* 8. 추천 대상 */}
      <section className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>RECOMMEND</span>
          <h2>이런 분께 권합니다</h2>
        </div>
        <ul className={styles.checks}>
          {RECOMMEND.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      {/* 9. Q&A */}
      <section id="qna" className={`${styles.section} ${styles.soft}`}>
        <div className={styles.inner}>
          <div className={styles.head}>
            <span className={styles.tag}>Q&amp;A</span>
            <h2>자주 묻는 질문</h2>
          </div>
          <FaqSchema items={QNA} />
          <div className={styles.qna}>
            {QNA.map((q) => (
              <div key={q.q}>
                <h3>
                  <span>Q.</span> {q.q}
                </h3>
                <p>{q.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. 주의사항 */}
      <section id="care" className={`${styles.section} ${styles.inner}`}>
        <div className={styles.head}>
          <span className={styles.tag}>AFTERCARE</span>
          <h2>주의사항 · 부작용</h2>
        </div>
        <ul className={styles.dots}>
          {[...PREP, ...SKIN_CAUTIONS_BASE].map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className={styles.cta}>
          <a
            href={CONTACT.naverBooking}
            target="_blank"
            rel="noreferrer"
            onClick={trackNaverBookingClick}
          >
            네이버 예약
          </a>
          <a
            href={CONTACT.kakao}
            target="_blank"
            rel="noreferrer"
            onClick={trackKakaoClick}
          >
            카톡 상담
          </a>
        </div>
        <Link to="/skin/lifting" className={styles.more}>
          다른 피부·미용 시술 보기 →
        </Link>
      </section>
      <ToolBar />
      <Footer />
    </div>
  );
};
