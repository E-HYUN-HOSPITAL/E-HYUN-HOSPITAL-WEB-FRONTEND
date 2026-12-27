import { useEffect } from "react";
import { Link } from "../../lib/Link";
import { Header } from "../common/headers/Header";
import { ToolBar } from "../common/toolBar/ToolBar";
import { Footer } from "../footer/Footer";
import { FaqSchema } from "../common/faq/Faq";
import { setSeo } from "../../lib/seo";
import { CONTACT } from "../../data/contact";
import {
  COLUMNS,
  COLUMN_NOTICE,
  clinicOf,
  columnsFor,
  type ColumnPost,
} from "../../data/columns";
import styles from "./column.module.scss";
import { trackKakaoClick, trackNaverBookingClick } from "../../lib/track";

const SITE = "https://www.e-hyun-gumi.kr";
const AUTHOR = "이현한방병원 진료팀";
const dummyRefs = {
  introduce: { current: null },
  doctor: { current: null },
  equipment: { current: null },
  hospital: { current: null },
  noncovered: { current: null },
  route: { current: null },
};
const dot = (d: string) => d.replace(/-/g, ".");

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className={styles.page}>
    <Header sectionRefs={dummyRefs} activeSection="" handleScroll={() => {}} />
    {children}
    <ToolBar />
    <Footer />
  </div>
);

/** 목록 한 줄: 분류 · 제목 · 핵심 요약 · 날짜 (썸네일 없음) */
export const ColumnRow = ({ post }: { post: ColumnPost }) => (
  <Link to={post.path} className={styles.row}>
    <span className={styles.cat}>{post.cat}</span>
    <strong>{post.title}</strong>
    <p>{post.summary[0]}</p>
    <time dateTime={post.date}>{dot(post.date)}</time>
  </Link>
);

/** /column — 칼럼 목록 */
export const ColumnListPage = () => {
  useEffect(() => {
    setSeo(
      "칼럼",
      "이현한방병원 진료실에서 자주 받는 질문을 정리했습니다. 허리·어깨·무릎 통증, 디스크, 교통사고 후 치료에 대한 글입니다.",
    );
    window.scrollTo(0, 0);
  }, []);
  return (
    <Shell>
      <section className={styles.hero}>
        <div className={styles.inner}>
          <span className={styles.eyebrow}>COLUMN</span>
          <h1>칼럼</h1>
          <p>이현한방병원 진료실에서 자주 받는 질문을 정리해 두었습니다.</p>
        </div>
      </section>
      <div className={`${styles.inner} ${styles.list}`}>
        {COLUMNS.map((p) => (
          <ColumnRow key={p.slug} post={p} />
        ))}
      </div>
    </Shell>
  );
};

/** 메인 화면 아래쪽: 최근 칼럼 3개 */
export const RecentColumns = () => (
  <section className={`${styles.inner} ${styles.recent}`}>
    <div className={styles.recentHead}>
      <h2>칼럼</h2>
      <Link to="/column">전체 보기</Link>
    </div>
    <div className={styles.list}>
      {COLUMNS.slice(0, 3).map((p) => (
        <ColumnRow key={p.slug} post={p} />
      ))}
    </div>
  </section>
);

/** 진료 페이지 아래쪽: 그 진료와 관련된 칼럼 (없으면 칸 자체를 그리지 않는다) */
export const ClinicColumns = ({ path }: { path: string }) => {
  const posts = columnsFor(path).slice(0, 4);
  if (!posts.length) return null;
  return (
    <section className={styles.clinicColumns}>
      <div className={styles.recentHead}>
        <h2>관련 칼럼</h2>
        <Link to="/column">전체 보기</Link>
      </div>
      <div className={styles.list}>
        {posts.map((p) => (
          <ColumnRow key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
};

const ArticleSchema = ({ post }: { post: ColumnPost }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        headline: post.title,
        description: post.summary.join(". "),
        image: SITE + post.cover,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: "ko",
        mainEntityOfPage: SITE + post.path + "/",
        author: { "@type": "Organization", name: "이현한방병원", url: SITE },
        publisher: {
          "@type": "Organization",
          name: "이현한방병원",
          logo: { "@type": "ImageObject", url: SITE + "/e-hyun-logo.png" },
        },
      }).replace(/</g, "\\u003c"),
    }}
  />
);

/** /column/:slug — 칼럼 글 */
export const ColumnArticlePage = ({ post }: { post: ColumnPost }) => {
  useEffect(() => {
    setSeo(post.title, post.summary.join(". ") + ".");
    window.scrollTo(0, 0);
  }, [post]);

  const i = COLUMNS.findIndex((p) => p.slug === post.slug);
  const newer = COLUMNS[i - 1];
  const older = COLUMNS[i + 1];
  const related = COLUMNS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const clinic = clinicOf(post);

  return (
    <Shell>
      <article className={`${styles.inner} ${styles.article}`}>
        <ArticleSchema post={post} />
        <FaqSchema items={post.faq} />
        <nav className={styles.crumb}>
          <Link to="/">홈</Link> › <Link to="/column">칼럼</Link> › {post.cat}
        </nav>
        <h1>{post.title}</h1>
        <p className={styles.meta}>
          <time dateTime={post.date}>{dot(post.date)}</time> · {AUTHOR} · 읽는
          시간 {post.minutes}분
        </p>

        <nav className={styles.toc}>
          <b>목차</b>
          <ol>
            {post.sections.map((s, n) => (
              <li key={s.h}>
                <a href={`#s${n + 1}`}>{s.h}</a>
              </li>
            ))}
            <li>
              <a href="#faq">자주 받는 질문</a>
            </li>
          </ol>
        </nav>

        <section className={styles.summary}>
          <b>핵심 요약</b>
          <ul>
            {post.summary.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <img
            src={post.cover}
            alt={post.title}
            width={1080}
            height={1080}
          />
        </section>

        {post.intro.map((t) => (
          <p key={t}>{t}</p>
        ))}

        {post.sections.map((s, n) => (
          <section key={s.h} id={`s${n + 1}`} className={styles.sec}>
            <h2>
              <span>{n + 1}</span>
              {s.h}
            </h2>
            {s.blocks.map((b, k) =>
              "p" in b ? (
                <p key={k}>{b.p}</p>
              ) : "ul" in b ? (
                <ul key={k} className={styles.check}>
                  {b.ul.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : (
                <figure key={k}>
                  <img
                    src={b.img}
                    alt={b.cap}
                    width={1080}
                    height={1080}
                    loading="lazy"
                  />
                  <figcaption>{b.cap}</figcaption>
                </figure>
              ),
            )}
          </section>
        ))}

        <section id="faq" className={styles.sec}>
          <h2>자주 받는 질문</h2>
          {post.faq.map((f) => (
            <div key={f.q} className={styles.qa}>
              <h3>
                <span>Q.</span> {f.q}
              </h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        {clinic && (
          <Link to={clinic.to} className={styles.clinicLink}>
            <small>관련 진료 안내</small>
            {clinic.label}
            <i aria-hidden>→</i>
          </Link>
        )}

        <p className={styles.notice}>※ {COLUMN_NOTICE}</p>

        <aside className={styles.hospital}>
          <b>이현한방병원</b>
          <p>
            경북 구미시 산동읍 신당리 1430, 6·7층
            <br />
            평일 9~20시 · 주말·공휴일 9~15시 (점심시간 없음)
            <br />
            {CONTACT.phone}
          </p>
          <div>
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
              카카오톡 상담
            </a>
          </div>
        </aside>

        <nav className={styles.prevNext}>
          {older ? (
            <Link to={older.path}>
              <small>이전 글</small>
              {older.title}
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link to={newer.path} className={styles.next}>
              <small>다음 글</small>
              {newer.title}
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <section className={styles.related}>
          <h2>같이 보면 좋은 글</h2>
          <div className={styles.list}>
            {related.map((p) => (
              <ColumnRow key={p.slug} post={p} />
            ))}
          </div>
        </section>

        <Link to="/column" className={styles.toList}>
          목록으로
        </Link>
      </article>
    </Shell>
  );
};
