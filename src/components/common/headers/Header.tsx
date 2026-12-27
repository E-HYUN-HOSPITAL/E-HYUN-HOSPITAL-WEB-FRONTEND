import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./header.module.scss";
import { withSlash } from "../../../lib/path";
import { LangSwitch } from "../../intl/IntlPage";
import { HEADER_MENU, MOBILE_MENU, type SubMenuItem } from "../../../data/menu";

type Props = {
  sectionRefs: {
    [key: string]: React.RefObject<HTMLDivElement | null>;
    introduce: React.RefObject<HTMLDivElement | null>;
    doctor: React.RefObject<HTMLDivElement | null>;
    equipment: React.RefObject<HTMLDivElement | null>;
    hospital: React.RefObject<HTMLDivElement | null>;
    noncovered: React.RefObject<HTMLDivElement | null>;
    route: React.RefObject<HTMLDivElement | null>;
  };
  activeSection: string;
  handleScroll: (ref: React.RefObject<HTMLDivElement | null>) => void;
};

export const Header = ({ sectionRefs, activeSection, handleScroll }: Props) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // 모바일 메뉴가 열려 있는 동안 뒤 페이지 스크롤 잠금
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    window.location.href = "/";
  };

  const handleMenuClick = (e: React.MouseEvent, item: SubMenuItem) => {
    if (item.type === "scroll") {
      e.preventDefault();

      if (location.pathname === "/") {
        const targetRef = sectionRefs[item.key];
        if (targetRef && targetRef.current) {
          handleScroll(targetRef);
        } else {
          console.warn(`Ref not found for key: ${item.key}`);
        }
      } else {
        // 다른 페이지에서 병원안내 항목을 누르면 메인으로 이동 후 해당 섹션으로 스크롤
        try {
          sessionStorage.setItem("scrollTo", item.key);
        } catch {
          /* ignore */
        }
        navigate("/");
      }

      setIsHovered(false);
      setMobileOpen(false);
    } else if (item.type === "link") {
      e.preventDefault();
      navigate(withSlash(item.key));
      setIsHovered(false);
      setMobileOpen(false);
    }
  };

  return (
    <div
      className={`${styles.container} ${isHovered ? styles.open : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.topBar}>
        <img
          src="/logo_ehyun.png"
          alt="메인 로고"
          className={styles.logo}
          onClick={goHome}
        />

        <ul className={styles.mainNav}>
          {HEADER_MENU.map((mainItem) => (
            <li
              key={mainItem.key}
              className={`${styles.navItem} ${
                mainItem.href && location.pathname.startsWith(mainItem.href)
                  ? styles.navItemActive
                  : ""
              }`}
              onClick={() => {
                if (mainItem.href) {
                  navigate(withSlash(mainItem.href));
                  setIsHovered(false);
                } else if (mainItem.key === "intro_main") {
                  goHome();
                }
              }}
            >
              <span>{mainItem.label}</span>
              {mainItem.children.length > 1 && (
                <ul className={styles.navSub}>
                  {mainItem.children.map((subItem) => (
                    <li key={subItem.label}>
                      <a
                        href={subItem.type === "link" ? withSlash(subItem.key) : "#"}
                        className={`${styles.subLink} ${
                          location.pathname === "/" &&
                          subItem.type === "scroll" &&
                          activeSection === subItem.key
                            ? styles.active
                            : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuClick(e, subItem);
                        }}
                      >
                        {subItem.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${styles.hamburger} ${mobileOpen ? styles.open : ""}`}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* 모바일 전체 메뉴 */}
      <nav
        className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div style={{ padding: "0 0 1rem" }}>
          <LangSwitch />
        </div>
        {MOBILE_MENU.map((section) => (
          <section key={section.title} className={styles.mobileSection}>
            <h3 className={styles.mobileSectionTitle}>{section.title}</h3>
            <ul className={styles.mobileList}>
              {section.items.map((subItem) => (
                <li key={subItem.label}>
                  <a
                    href={subItem.type === "link" ? withSlash(subItem.key) : "/"}
                    className={`${styles.mobileLink} ${
                      subItem.type === "link" &&
                      location.pathname.replace(/\/$/, "") ===
                        subItem.key.replace(/\/$/, "")
                        ? styles.mobileLinkActive
                        : ""
                    }`}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={(e) => handleMenuClick(e, subItem)}
                  >
                    {subItem.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>

      <div className={styles.dropdownContainer} />
    </div>
  );
};
