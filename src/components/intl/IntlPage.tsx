import { useEffect } from "react";
import { CalendarCheck, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "../../lib/Link";
import { CONTACT } from "../../data/contact";
import { ADDRESS_KO, INTL_PAGES, type IntlPage } from "../../data/intl";
import { setSeo } from "../../lib/seo";
import {
  trackKakaoClick,
  trackNaverBookingClick,
  trackPhoneClick,
} from "../../lib/track";
import styles from "./intl.module.scss";

/** 언어 선택 줄 — 한국어 머리말과 외국어 페이지에서 같이 쓴다 */
export const LangSwitch = ({ current }: { current?: string }) => (
  <nav className={styles.langs} aria-label="Language">
    <Link to="/" className={current ? "" : styles.langOn} lang="ko">
      한국어
    </Link>
    {INTL_PAGES.map((p) => (
      <Link
        key={p.lang}
        to={p.path}
        className={current === p.lang ? styles.langOn : ""}
        lang={p.htmlLang}
      >
        {p.name}
      </Link>
    ))}
  </nav>
);

/** /en /zh /vi — 외국어 안내 페이지 */
export const IntlPageView = ({ page }: { page: IntlPage }) => {
  useEffect(() => {
    setSeo(page.title, page.desc);
    document.title = page.title;
    document.documentElement.lang = page.htmlLang;
    window.scrollTo(0, 0);
    return () => {
      document.documentElement.lang = "ko";
    };
  }, [page]);

  return (
    <div className={styles.page} lang={page.htmlLang}>
      <header className={styles.top}>
        <Link to="/" aria-label="이현한방병원">
          <img src="/logo_ehyun.png" alt="E-Hyun Korean Medicine Hospital" />
        </Link>
        <LangSwitch current={page.lang} />
      </header>

      <section className={styles.hero}>
        <span>{page.hero.eyebrow}</span>
        <h1>{page.hero.h1}</h1>
        <p>{page.hero.lead}</p>
      </section>

      <main className={styles.main}>
        <dl className={styles.facts}>
          {page.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                {f.value.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <section className={styles.taxi}>
          <b>{page.taxi.label}</b>
          <small>{page.taxi.note}</small>
          <p lang="ko">{ADDRESS_KO}</p>
        </section>

        <section>
          <h2>{page.language.title}</h2>
          {page.language.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </section>

        <section>
          <h2>{page.clinics.title}</h2>
          <p className={styles.note}>{page.clinics.note}</p>
          <div className={styles.cards}>
            {page.clinics.items.map((c) => (
              <Link key={c.name} to={c.to} className={styles.card}>
                <strong>{c.name}</strong>
                <span>{c.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2>{page.bring.title}</h2>
          <ul className={styles.list}>
            {page.bring.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className={styles.cta}>
          <h2>{page.cta.title}</h2>
          <div>
            <a
              href={CONTACT.naverBooking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackNaverBookingClick}
            >
              <CalendarCheck size={18} /> {page.cta.booking}
            </a>
            <a
              href={CONTACT.kakao}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackKakaoClick}
            >
              <MessageCircle size={18} /> {page.cta.kakao}
            </a>
            <a href={`tel:${CONTACT.phone}`} onClick={trackPhoneClick}>
              <Phone size={18} /> {page.cta.call}
            </a>
            <a href={CONTACT.directions} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} /> {page.cta.map}
            </a>
          </div>
        </section>

        <p className={styles.notice}>※ {page.notice}</p>
      </main>
    </div>
  );
};
